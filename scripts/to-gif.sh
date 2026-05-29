#!/usr/bin/env bash
# Usage: ./scripts/to-gif.sh <input> [width] [fps]
#   input : 動画ファイルパス（.mov / .webm / .mp4 など）
#   width : 出力幅 px（デフォルト 640）
#   fps   : フレームレート（デフォルト 10）

set -euo pipefail

INPUT="${1:?Usage: $0 <input> [width] [fps]}"
WIDTH="${2:-640}"
FPS="${3:-10}"
PALETTE="$(mktemp /tmp/palette_XXXXXX.png)" || PALETTE="/tmp/palette_$$_${RANDOM}.png"
OUTPUT="${INPUT%.*}.gif"

echo "→ パレット生成中..."
ffmpeg -y -i "$INPUT" \
  -vf "fps=${FPS},scale=${WIDTH}:-1:flags=lanczos,palettegen" \
  "$PALETTE" 2>&1 | grep -E "frame=|error|Error" || true

echo "→ GIF 変換中..."
ffmpeg -y -i "$INPUT" -i "$PALETTE" \
  -lavfi "fps=${FPS},scale=${WIDTH}:-1:flags=lanczos[x];[x][1:v]paletteuse" \
  "$OUTPUT" 2>&1 | grep -E "frame=|error|Error" || true

rm -f "$PALETTE"

SIZE=$(du -sh "$OUTPUT" | cut -f1)
echo "✓ 完了: $OUTPUT ($SIZE)"
