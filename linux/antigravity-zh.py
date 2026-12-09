#!/usr/bin/env python3
"""Minimal zero-dependency Linux launcher & runtime localizer for Google Antigravity."""

from __future__ import annotations

import argparse
import base64
import json
import os
import pathlib
import shutil
import signal
import socket
import struct
import subprocess
import sys
import time
import urllib.parse
import urllib.request

VERSION = "0.6.51"
MANIFEST_URL = "https://raw.githubusercontent.com/CX-ARTLab/antigravity-zh-assistant/main/translation/manifest.json"
CACHE_DIR = pathlib.Path(os.environ.get("XDG_CACHE_HOME") or (pathlib.Path.home() / ".cache")) / "antigravity-zh-assistant"

BIN_CANDIDATES = [
    pathlib.Path("/usr/bin/antigravity"),
    pathlib.Path("/usr/local/bin/antigravity"),
    pathlib.Path("/opt/Antigravity/antigravity"),
    pathlib.Path("/opt/antigravity/antigravity"),
    pathlib.Path("/snap/bin/antigravity-ide"),
    pathlib.Path.home() / ".local/bin/antigravity",
    pathlib.Path("/usr/share/antigravity/antigravity"),
]


def _port_files() -> list[pathlib.Path]:
    xdg_cfg = pathlib.Path(os.environ.get("XDG_CONFIG_HOME") or (pathlib.Path.home() / ".config"))
    return [
        xdg_cfg / "Antigravity" / "DevToolsActivePort",
        pathlib.Path.home() / ".config" / "Antigravity" / "DevToolsActivePort",
        pathlib.Path.home() / ".config" / "antigravity" / "DevToolsActivePort",
        pathlib.Path.home() / "snap" / "antigravity-ide" / "common" / ".config" / "Antigravity" / "DevToolsActivePort",
    ]


def find_antigravity_bin(explicit: str | None) -> str | None:
    if explicit:
        p = pathlib.Path(explicit).expanduser()
        return str(p) if p.is_file() else shutil.which(explicit)
    env_bin = os.environ.get("ANTIGRAVITY_BIN")
    if env_bin:
        p = pathlib.Path(env_bin).expanduser()
        if p.is_file():
            return str(p)
        resolved = shutil.which(env_bin)
        if resolved:
            return resolved
    for name in ("antigravity", "antigravity-ide"):
        resolved = shutil.which(name)
        if resolved:
            return resolved
    for candidate in BIN_CANDIDATES:
        if candidate.is_file() and os.access(candidate, os.X_OK):
            return str(candidate)
    return None


def resolve_resource_paths() -> tuple[pathlib.Path, pathlib.Path, pathlib.Path | None]:
    here = pathlib.Path(__file__).resolve().parent
    js_candidates = [here / "translator.js", here.parent / "src" / "translator.js"]
    pack_candidates = [here / "translation-pack.json", here.parent / "translation" / "translation-pack.json"]
    manifest_candidates = [here / "manifest.json", here.parent / "translation" / "manifest.json"]
    js_path = next((p for p in js_candidates if p.is_file()), None)
    pack_path = next((p for p in pack_candidates if p.is_file()), None)
    manifest_path = next((p for p in manifest_candidates if p.is_file()), None)
    if not js_path or not pack_path:
        raise FileNotFoundError("找不到 translator.js 或 translation-pack.json，请确认安装包文件完整。")
    return js_path, pack_path, manifest_path


def _parse_ver(ver: str) -> tuple[int, ...]:
    parts: list[int] = []
    for piece in ver.strip().split("."):
        digits = "".join(ch for ch in piece if ch.isdigit())
        if not digits:
            break
        parts.append(int(digits))
    return tuple(parts)


def detect_antigravity_version(binary: str | None) -> str:
    candidates: list[pathlib.Path] = []
    if binary:
        real_bin = pathlib.Path(binary).resolve()
        candidates.extend([
            real_bin.parent / "resources" / "app" / "package.json",
            real_bin.parent.parent / "share" / "antigravity" / "resources" / "app" / "package.json",
        ])
    candidates.extend([
        pathlib.Path("/opt/Antigravity/resources/app/package.json"),
        pathlib.Path("/opt/antigravity/resources/app/package.json"),
        pathlib.Path("/usr/share/antigravity/resources/app/package.json"),
        pathlib.Path("/snap/antigravity-ide/current/resources/app/package.json"),
    ])
    for pkg in candidates:
        if pkg.is_file():
            try:
                ver = json.loads(pkg.read_text(encoding="utf-8")).get("version", "")
                if ver:
                    return str(ver)
            except Exception:
                continue
    return ""


def load_translation_pack(bundled_pack: pathlib.Path, bundled_manifest: pathlib.Path | None, allow_update: bool) -> tuple[dict[str, str], str]:
    pack_data = json.loads(bundled_pack.read_text(encoding="utf-8"))
    adapted_ver = ""
    if bundled_manifest and bundled_manifest.is_file():
        try:
            adapted_ver = json.loads(bundled_manifest.read_text(encoding="utf-8")).get("adaptedAntigravityVersion", "")
        except Exception:
            pass
    cached_pack = CACHE_DIR / "translation-pack.json"
    cached_manifest = CACHE_DIR / "manifest.json"
    if cached_manifest.is_file():
        try:
            c_adapted = json.loads(cached_manifest.read_text(encoding="utf-8")).get("adaptedAntigravityVersion", "")
            if c_adapted and (not adapted_ver or _parse_ver(c_adapted) > _parse_ver(adapted_ver)):
                adapted_ver = c_adapted
        except Exception:
            pass
    if cached_pack.is_file():
        try:
            pack_data = json.loads(cached_pack.read_text(encoding="utf-8"))
        except Exception:
            pass
    if not allow_update:
        return pack_data, adapted_ver
    try:
        manifest_url = f"{MANIFEST_URL}?t={int(time.time())}"
        req = urllib.request.Request(manifest_url, headers={"User-Agent": f"AntigravityZhAssistant/{VERSION}"})
        with urllib.request.urlopen(req, timeout=4) as resp:
            remote_manifest = json.loads(resp.read().decode("utf-8"))
        r_adapted = remote_manifest.get("adaptedAntigravityVersion", "")
        if r_adapted:
            adapted_ver = r_adapted
        local_version = ""
        if cached_manifest.is_file():
            try:
                local_version = json.loads(cached_manifest.read_text(encoding="utf-8")).get("version", "")
            except Exception:
                pass
        remote_version = remote_manifest.get("version", "")
        pack_url = remote_manifest.get("packUrl", "")
        if remote_version and pack_url and (remote_version != local_version or not cached_pack.is_file()):
            sep = "&" if "?" in pack_url else "?"
            pack_req = urllib.request.Request(f"{pack_url}{sep}t={int(time.time())}", headers={"User-Agent": f"AntigravityZhAssistant/{VERSION}"})
            with urllib.request.urlopen(pack_req, timeout=8) as p_resp:
                raw_pack = p_resp.read().decode("utf-8")
            parsed_pack = json.loads(raw_pack)
            CACHE_DIR.mkdir(parents=True, exist_ok=True)
            cached_pack.write_text(raw_pack, encoding="utf-8")
            cached_manifest.write_text(json.dumps(remote_manifest, ensure_ascii=False, indent=2), encoding="utf-8")
            pack_data = parsed_pack
    except Exception:
        pass
    return pack_data, adapted_ver


def build_injection_script(js_path: pathlib.Path, pack: dict[str, str]) -> str:
    template = js_path.read_text(encoding="utf-8")
    return (
        template.replace("__AUTO_ADAPT__", "true")
        .replace("__EXTRA_TRANSLATIONS__", json.dumps(pack, ensure_ascii=False))
    )


def discover_targets() -> list[dict]:
    seen_ports: list[int] = []
    for port_file in _port_files():
        if not port_file.is_file():
            continue
        try:
            first_line = port_file.read_text(encoding="utf-8").splitlines()[0].strip()
            port = int(first_line)
            if 1 <= port <= 65535 and port not in seen_ports:
                seen_ports.append(port)
        except Exception:
            continue
    for port in seen_ports:
        for host in ("127.0.0.1", "[::1]"):
            try:
                with urllib.request.urlopen(f"http://{host}:{port}/json", timeout=1.5) as resp:
                    items = json.loads(resp.read().decode("utf-8"))
                targets = [t for t in items if t.get("type") == "page" and t.get("webSocketDebuggerUrl")]
                if targets:
                    return targets
            except Exception:
                continue
    return []


def _recv_exact(sock: socket.socket, n: int) -> bytes:
    buf = bytearray()
    while len(buf) < n:
        chunk = sock.recv(n - len(buf))
        if not chunk:
            raise EOFError("WebSocket connection closed")
        buf.extend(chunk)
    return bytes(buf)


def _ws_send_frame(sock: socket.socket, opcode: int, payload: bytes) -> None:
    mask_key = os.urandom(4)
    length = len(payload)
    header = bytearray([0x80 | (opcode & 0x0F)])
    if length < 126:
        header.append(0x80 | length)
    elif length <= 0xFFFF:
        header.append(0x80 | 126)
        header.extend(struct.pack("!H", length))
    else:
        header.append(0x80 | 127)
        header.extend(struct.pack("!Q", length))
    header.extend(mask_key)
    masked = bytes(b ^ mask_key[i % 4] for i, b in enumerate(payload))
    sock.sendall(bytes(header) + masked)


def _ws_recv_frame(sock: socket.socket) -> tuple[int, bytes]:
    while True:
        b1, b2 = _recv_exact(sock, 2)
        fin = (b1 & 0x80) != 0
        opcode = b1 & 0x0F
        masked = (b2 & 0x80) != 0
        length = b2 & 0x7F
        if length == 126:
            (length,) = struct.unpack("!H", _recv_exact(sock, 2))
        elif length == 127:
            (length,) = struct.unpack("!Q", _recv_exact(sock, 8))
        mask_key = _recv_exact(sock, 4) if masked else b""
        payload = _recv_exact(sock, length)
        if masked:
            payload = bytes(b ^ mask_key[i % 4] for i, b in enumerate(payload))
        if opcode == 0x9:  # ping -> pong
            _ws_send_frame(sock, 0xA, payload)
            continue
        if not fin:
            full = bytearray(payload)
            while True:
                fb1, fb2 = _recv_exact(sock, 2)
                ffin = (fb1 & 0x80) != 0
                flength = fb2 & 0x7F
                if flength == 126:
                    (flength,) = struct.unpack("!H", _recv_exact(sock, 2))
                elif flength == 127:
                    (flength,) = struct.unpack("!Q", _recv_exact(sock, 8))
                fmask = _recv_exact(sock, 4) if (fb2 & 0x80) else b""
                fpay = _recv_exact(sock, flength)
                if fmask:
                    fpay = bytes(b ^ fmask[i % 4] for i, b in enumerate(fpay))
                full.extend(fpay)
                if ffin:
                    return opcode, bytes(full)
        return opcode, payload


def cdp_evaluate(ws_url: str, expression: str, timeout: float = 5.0) -> dict | None:
    parsed = urllib.parse.urlparse(ws_url)
    host = parsed.hostname or "127.0.0.1"
    port = parsed.port or 80
    path = parsed.path or "/"
    if parsed.query:
        path = f"{path}?{parsed.query}"
    ws_key = base64.b64encode(os.urandom(16)).decode("ascii")
    with socket.create_connection((host, port), timeout=timeout) as sock:
        sock.settimeout(timeout)
        req = (
            f"GET {path} HTTP/1.1\r\n"
            f"Host: {host}:{port}\r\n"
            f"Upgrade: websocket\r\n"
            f"Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {ws_key}\r\n"
            f"Sec-WebSocket-Version: 13\r\n\r\n"
        )
        sock.sendall(req.encode("ascii"))
        resp_buf = bytearray()
        while b"\r\n\r\n" not in resp_buf:
            chunk = sock.recv(4096)
            if not chunk:
                raise EOFError("Handshake closed")
            resp_buf.extend(chunk)
        if b" 101 " not in bytes(resp_buf).split(b"\r\n", 1)[0]:
            raise RuntimeError("WebSocket handshake rejected")
        msg = json.dumps({
            "id": 1,
            "method": "Runtime.evaluate",
            "params": {"expression": expression, "returnByValue": True},
        }).encode("utf-8")
        _ws_send_frame(sock, 0x1, msg)
        while True:
            opcode, data = _ws_recv_frame(sock)
            if opcode == 0x8:
                return None
            if opcode != 0x1:
                continue
            parsed_msg = json.loads(data.decode("utf-8"))
            if parsed_msg.get("id") == 1:
                return parsed_msg


def inject_all(script: str) -> int:
    count = 0
    for target in discover_targets():
        ws_url = target.get("webSocketDebuggerUrl")
        if not ws_url:
            continue
        try:
            res = cdp_evaluate(ws_url, script)
            val = (res or {}).get("result", {}).get("result", {}).get("value")
            if isinstance(val, dict) and val.get("ok") and val.get("translatedCount", 1) > 0:
                count += 1
        except Exception:
            continue
    return count


def restore_all() -> int:
    expr = "(() => window.__antigravityZhAssistant ? window.__antigravityZhAssistant.restore() : { ok: false })()"
    return inject_all(expr)


def main() -> int:
    parser = argparse.ArgumentParser(description="Antigravity 中文助手 (Linux 轻量启动器)")
    parser.add_argument("--bin", help="手动指定 Antigravity 可执行文件路径")
    parser.add_argument("--attach-only", action="store_true", help="仅附加到已开启调试端口的 Antigravity，不自动拉起")
    parser.add_argument("--once", action="store_true", help="注入一次后立即退出")
    parser.add_argument("--restore", action="store_true", help="还原所有页面为原版英文并退出")
    parser.add_argument("--no-update", action="store_true", help="跳过在线词典更新检查")
    args, extra_args = parser.parse_known_args()

    if args.restore:
        restored = restore_all()
        print(f"已还原 {restored} 个页面为原版英文。")
        return 0

    js_path, pack_path, manifest_path = resolve_resource_paths()
    pack, adapted_ver = load_translation_pack(pack_path, manifest_path, allow_update=not args.no_update)
    script = build_injection_script(js_path, pack)

    binary = find_antigravity_bin(args.bin)
    installed_ver = detect_antigravity_version(binary)
    if installed_ver and adapted_ver and _parse_ver(installed_ver) > _parse_ver(adapted_ver):
        print(
            f"提示：检测到本机 Antigravity {installed_ver} 超出当前已适配版本 ({adapted_ver})，部分新界面可能暂未汉化。",
            file=sys.stderr,
        )

    targets = discover_targets()
    if not targets:
        if args.attach_only:
            has_port_file = any(p.is_file() for p in _port_files())
            msg = (
                "检测到端口文件但本地调试接口无响应，请确认 Antigravity 以 --remote-debugging-port=0 启动。"
                if has_port_file
                else "未检测到调试端口文件（DevToolsActivePort），请通过本启动器打开 Antigravity。"
            )
            print(msg, file=sys.stderr)
            return 1
        if not binary:
            print("未找到 Antigravity 可执行文件，请使用 --bin 或 ANTIGRAVITY_BIN 环境变量指定路径。", file=sys.stderr)
            return 1
        cmd = [binary, "--remote-debugging-port=0", *extra_args]
        subprocess.Popen(
            cmd,
            start_new_session=True,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        deadline = time.monotonic() + 20.0
        while time.monotonic() < deadline:
            targets = discover_targets()
            if targets:
                break
            time.sleep(0.5)
        if not targets:
            print("启动超时：尚未发现可连接的 Antigravity 调试页面（若此前已打开无调试端口的实例，请先退出后再试）。", file=sys.stderr)

    injected = inject_all(script)
    if args.once:
        print(f"已注入 {injected} 个页面。")
        return 0 if injected > 0 else 1

    stop = False

    def _on_signal(_signum: int, _frame: object) -> None:
        nonlocal stop
        stop = True

    signal.signal(signal.SIGINT, _on_signal)
    signal.signal(signal.SIGTERM, _on_signal)

    had_targets = injected > 0 or bool(targets)
    empty_streak = 0
    while not stop:
        time.sleep(2.5)
        current_targets = discover_targets()
        if current_targets:
            had_targets = True
            empty_streak = 0
            inject_all(script)
        elif had_targets:
            empty_streak += 1
            if empty_streak >= 3:
                break
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
