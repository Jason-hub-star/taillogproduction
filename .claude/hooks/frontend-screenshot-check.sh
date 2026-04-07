#!/bin/bash
# 프론트엔드 파일 편집 후 시각 점검 훅
# apps/web가 아직 없거나 Playwright 테스트가 없으면 안전하게 skip한다.

INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

if [[ -z "$FILE_PATH" ]]; then
  exit 0
fi

if [[ "$FILE_PATH" =~ ^.*/apps/web/.*(\.tsx?|\.css)$ ]]; then
  ROOT="/Users/family/jason/taillogproduction"
  WEB_DIR="$ROOT/apps/web"

  if [[ ! -d "$WEB_DIR" ]]; then
    echo "[screenshot-check] skip: apps/web does not exist yet" >&2
    exit 0
  fi

  if [[ -f "$WEB_DIR/package.json" ]] && [[ -d "$WEB_DIR/tests/e2e" ]]; then
    cd "$WEB_DIR" || exit 0
    if grep -q "playwright" package.json 2>/dev/null; then
      npx playwright test --reporter=line 2>&1 | tail -20 >&2
    else
      echo "[screenshot-check] skip: playwright dependency not found" >&2
    fi
  else
    echo "[screenshot-check] skip: package.json or tests/e2e missing" >&2
  fi
fi

exit 0
