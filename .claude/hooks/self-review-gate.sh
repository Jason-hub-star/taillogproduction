#!/bin/bash
# 자기리뷰 강제 훅 — PostToolUse:Write/Edit 후 실행
# TSX/CSS 파일 수정 횟수를 추적하고 임계값 도달 시 JSON 리마인더 출력
#
# 원리: /tmp에 프로젝트 고정 카운터 파일을 유지.
# 5개 이상 프론트 파일이 편집되면 additionalContext로 리마인드.

INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

if [[ -z "$FILE_PATH" ]]; then
  exit 0
fi

# 프론트 파일인지 확인 (.tsx, .ts, .css — node_modules 제외)
if [[ "$FILE_PATH" =~ apps/web/.+\.(tsx?|css)$ ]] && [[ ! "$FILE_PATH" =~ node_modules ]]; then
  COUNTER_FILE="/tmp/taillog-self-review-counter"

  # 카운터 읽기/증가
  if [[ -f "$COUNTER_FILE" ]]; then
    COUNT=$(cat "$COUNTER_FILE")
  else
    COUNT=0
  fi
  COUNT=$((COUNT + 1))
  echo "$COUNT" > "$COUNTER_FILE"

  # 임계값 체크 (5, 10, 15... 마다 리마인드)
  if [[ $((COUNT % 5)) -eq 0 ]]; then
    cat <<JSONEOF
{
  "hookSpecificOutput": {
    "hookEventName": "PostToolUse",
    "additionalContext": "[self-review-gate] 프론트 파일 ${COUNT}개 수정됨. /self-review 실행을 권장합니다. tokens.css 토큰 일관성, 하드코딩 hex, 4탭 오염을 점검하세요."
  }
}
JSONEOF
  fi
fi

exit 0
