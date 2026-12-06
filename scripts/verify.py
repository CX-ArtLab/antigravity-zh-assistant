#!/usr/bin/env python3
"""Pre-release and CI verification gate for AntigravityZhAssistant."""

from __future__ import annotations

import argparse
import hashlib
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def fail(msg: str) -> None:
    print(f"[FAIL] {msg}", file=sys.stderr)
    raise SystemExit(1)


def check_syntax() -> None:
    js_path = ROOT / "src" / "translator.js"
    res = subprocess.run(["node", "--check", str(js_path)], capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"node --check failed on {js_path}:\n{res.stderr}")

    for py_rel in ("linux/antigravity-zh.py", "scripts/verify.py"):
        py_path = ROOT / py_rel
        source = py_path.read_text(encoding="utf-8")
        try:
            compile(source, str(py_path), "exec")
        except SyntaxError as exc:
            fail(f"Python syntax error in {py_rel}: {exc}")
    print("[OK] JS and Python syntax checks passed")


def check_json_and_pack() -> dict[str, dict]:
    loaded: dict[str, dict] = {}
    for rel in ("translation/translation-pack.json", "translation/manifest.json", "updates/latest.json"):
        p = ROOT / rel
        try:
            data = json.loads(p.read_text(encoding="utf-8"))
        except Exception as exc:
            fail(f"Invalid JSON in {rel}: {exc}")
        if not isinstance(data, dict) or not data:
            fail(f"{rel} must be a non-empty JSON object")
        loaded[rel] = data

    pack = loaded["translation/translation-pack.json"]
    keys = list(pack.keys())
    for k, v in pack.items():
        if not isinstance(k, str) or not k.strip():
            fail("Empty key found in translation-pack.json")
        if not isinstance(v, str) or not v.strip():
            fail(f"Empty translation value for key {k!r}")
    sorted_keys = sorted(keys, key=lambda s: s.lower())
    if keys != sorted_keys:
        fail("translation-pack.json keys are not sorted case-insensitively")

    manifest = loaded["translation/manifest.json"]
    for req_key in ("version", "adaptedAntigravityVersion", "packUrl", "minimumAssistantVersion"):
        if not str(manifest.get(req_key, "")).strip():
            fail(f"translation/manifest.json missing required field: {req_key}")

    latest = loaded["updates/latest.json"]
    for req_key in ("version", "releaseUrl", "downloadUrl", "macosDownloadUrl"):
        if not str(latest.get(req_key, "")).strip():
            fail(f"updates/latest.json missing required field: {req_key}")

    print(f"[OK] JSON schemas & dictionary verified ({len(pack)} entries)")
    return loaded


def check_resource_parity() -> None:
    pairs = [
        ("src/translator.js", "macOS/Resources/translator.js"),
        ("translation/translation-pack.json", "macOS/Resources/translation-pack.json"),
        ("translation/manifest.json", "macOS/Resources/translation-manifest.json"),
    ]
    for a_rel, b_rel in pairs:
        a_bytes = (ROOT / a_rel).read_bytes()
        b_bytes = (ROOT / b_rel).read_bytes()
        ha = hashlib.sha256(a_bytes).hexdigest()
        hb = hashlib.sha256(b_bytes).hexdigest()
        if ha != hb:
            fail(f"Resource out of sync: {a_rel} ({ha[:10]}) != {b_rel} ({hb[:10]})")
    print("[OK] macOS/Resources SHA-256 parity verified")


def check_dead_code() -> None:
    dead_file = ROOT / "macOS" / "Sources" / "AntigravityZhAssistantMac" / "PrivateDevTools.swift"
    if dead_file.exists():
        fail("Deprecated PrivateDevTools.swift still exists")
    swift_src = (ROOT / "macOS" / "Sources" / "AntigravityZhAssistantMac" / "AssistantApp.swift").read_text(encoding="utf-8")
    if "PrivateDevTools" in swift_src:
        fail("AssistantApp.swift still references deprecated PrivateDevTools")
    print("[OK] No deprecated pipe code present")


def check_versions(expected_tag: str | None, latest_json: dict) -> None:
    versions: dict[str, str] = {}

    prog_cs = (ROOT / "src" / "Program.cs").read_text(encoding="utf-8")
    m_asm = re.search(r'\[assembly:\s*AssemblyVersion\("(\d+\.\d+\.\d+)\.0"\)\]', prog_cs)
    m_file = re.search(r'\[assembly:\s*AssemblyFileVersion\("(\d+\.\d+\.\d+)\.0"\)\]', prog_cs)
    m_ua = re.search(r'AntigravityZhAssistant/(\d+\.\d+\.\d+)', prog_cs)
    if not (m_asm and m_file and m_ua):
        fail("Could not parse version strings in src/Program.cs")
    if len({m_asm.group(1), m_file.group(1), m_ua.group(1)}) != 1:
        fail(f"Internal version mismatch in src/Program.cs: {m_asm.group(1)}, {m_file.group(1)}, {m_ua.group(1)}")
    versions["src/Program.cs"] = m_asm.group(1)

    app_manifest = (ROOT / "src" / "app.manifest").read_text(encoding="utf-8")
    m_man = re.search(r'assemblyIdentity\s+version="(\d+\.\d+\.\d+)\.0"', app_manifest)
    if not m_man:
        fail("Could not parse version in src/app.manifest")
    versions["src/app.manifest"] = m_man.group(1)

    trans_js = (ROOT / "src" / "translator.js").read_text(encoding="utf-8")
    m_js = re.search(r'const\s+VERSION\s*=\s*"(\d+\.\d+\.\d+)";', trans_js)
    if not m_js:
        fail("Could not parse VERSION in src/translator.js")
    versions["src/translator.js"] = m_js.group(1)

    plist = (ROOT / "macOS" / "Info.plist").read_text(encoding="utf-8")
    plist_vers = re.findall(r"<key>CFBundle(?:ShortVersionString|Version)</key>\s*<string>(\d+\.\d+\.\d+)</string>", plist)
    if len(plist_vers) != 2 or plist_vers[0] != plist_vers[1]:
        fail(f"Could not verify both version keys in macOS/Info.plist: {plist_vers}")
    versions["macOS/Info.plist"] = plist_vers[0]

    swift_src = (ROOT / "macOS" / "Sources" / "AntigravityZhAssistantMac" / "AssistantApp.swift").read_text(encoding="utf-8")
    m_swift = re.search(r'CFBundleShortVersionString"\)\s*as\?\s*String\)\s*\?\?\s*"(\d+\.\d+\.\d+)"', swift_src)
    if not m_swift:
        fail("Could not parse fallback version in AssistantApp.swift")
    versions["AssistantApp.swift"] = m_swift.group(1)

    linux_py = (ROOT / "linux" / "antigravity-zh.py").read_text(encoding="utf-8")
    m_lin = re.search(r'^VERSION\s*=\s*"(\d+\.\d+\.\d+)"', linux_py, re.MULTILINE)
    if not m_lin:
        fail("Could not parse VERSION in linux/antigravity-zh.py")
    versions["linux/antigravity-zh.py"] = m_lin.group(1)

    versions["updates/latest.json"] = str(latest_json.get("version", ""))

    unique = set(versions.values())
    if len(unique) != 1:
        details = ", ".join(f"{k}={v}" for k, v in versions.items())
        fail(f"Version mismatch across files: {details}")

    canonical = next(iter(unique))
    if expected_tag and expected_tag.startswith("v"):
        tag_ver = expected_tag[1:]
        if tag_ver != canonical:
            fail(f"Git tag {expected_tag} does not match code version {canonical}")

    print(f"[OK] All 7 version locations match: v{canonical}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify repository integrity before build/release")
    parser.add_argument("--tag", default="", help="Optional git tag (e.g. v0.6.47) to validate against file versions")
    args = parser.parse_args()

    check_syntax()
    loaded = check_json_and_pack()
    check_resource_parity()
    check_dead_code()
    check_versions(args.tag.strip() or None, loaded["updates/latest.json"])
    print("[PASS] All pre-release checks succeeded.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
