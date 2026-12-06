#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

DATA_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/antigravity-zh-assistant"
BIN_DIR="$HOME/.local/bin"
APP_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/applications"

mkdir -p "$DATA_DIR" "$BIN_DIR" "$APP_DIR"

cp "$SCRIPT_DIR/antigravity-zh.py" "$DATA_DIR/antigravity-zh.py"
chmod +x "$DATA_DIR/antigravity-zh.py"

if [ -f "$SCRIPT_DIR/translator.js" ]; then
  cp "$SCRIPT_DIR/translator.js" "$DATA_DIR/translator.js"
elif [ -f "$REPO_ROOT/src/translator.js" ]; then
  cp "$REPO_ROOT/src/translator.js" "$DATA_DIR/translator.js"
fi

if [ -f "$SCRIPT_DIR/translation-pack.json" ]; then
  cp "$SCRIPT_DIR/translation-pack.json" "$DATA_DIR/translation-pack.json"
elif [ -f "$REPO_ROOT/translation/translation-pack.json" ]; then
  cp "$REPO_ROOT/translation/translation-pack.json" "$DATA_DIR/translation-pack.json"
fi

if [ -f "$SCRIPT_DIR/manifest.json" ]; then
  cp "$SCRIPT_DIR/manifest.json" "$DATA_DIR/manifest.json"
elif [ -f "$REPO_ROOT/translation/manifest.json" ]; then
  cp "$REPO_ROOT/translation/manifest.json" "$DATA_DIR/manifest.json"
fi

ICON_LINE=""
if [ -f "$SCRIPT_DIR/assistant-icon.png" ]; then
  cp "$SCRIPT_DIR/assistant-icon.png" "$DATA_DIR/assistant-icon.png"
  ICON_LINE="Icon=$DATA_DIR/assistant-icon.png"
elif [ -f "$REPO_ROOT/src/Assets/assistant-icon.png" ]; then
  cp "$REPO_ROOT/src/Assets/assistant-icon.png" "$DATA_DIR/assistant-icon.png"
  ICON_LINE="Icon=$DATA_DIR/assistant-icon.png"
fi

ln -sf "$DATA_DIR/antigravity-zh.py" "$BIN_DIR/antigravity-zh"

cat > "$APP_DIR/antigravity-zh.desktop" <<EOF
[Desktop Entry]
Type=Application
Name=Antigravity 中文助手
Comment=Google Antigravity 外挂式实时界面汉化启动器
Exec=$BIN_DIR/antigravity-zh
Terminal=false
Categories=Development;IDE;
StartupNotify=false
${ICON_LINE}
EOF

echo "安装完成："
echo "  启动汉化版 Antigravity：antigravity-zh"
echo "  一键还原为原版英文：antigravity-zh --restore"
echo "  卸载清理命令：rm -rf \"$DATA_DIR\" \"$BIN_DIR/antigravity-zh\" \"$APP_DIR/antigravity-zh.desktop\""
