#!/bin/bash
# Taillog DB 테스트 러너
# 실행: bash supabase/tests/run-all.sh

set -euo pipefail

TESTS_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(cd "$TESTS_DIR/../.." && pwd)"

echo "========================================"
echo " Taillog DB Test Runner"
echo " $(date '+%Y-%m-%d %H:%M:%S')"
echo "========================================"
echo ""

TOTAL_PASS=0
TOTAL_FAIL=0
TOTAL_TESTS=0

for test_file in "$TESTS_DIR"/[0-9]*.sql; do
  name=$(basename "$test_file")
  echo "▶ Running: $name"
  echo "----------------------------------------"

  # 마지막 결과셋 (요약)이 JSON으로 나옴
  output=$(cd "$PROJECT_DIR" && npx supabase db query --linked < "$test_file" 2>&1 | grep -v "^WARN\|^npm\|^Initialising\|^Connecting")

  # total_pass/total_fail 파싱
  pass=$(echo "$output" | grep -o '"total_pass": *[0-9]*' | grep -o '[0-9]*' || echo "0")
  fail=$(echo "$output" | grep -o '"total_fail": *[0-9]*' | grep -o '[0-9]*' || echo "0")
  tests=$(echo "$output" | grep -o '"total_tests": *[0-9]*' | grep -o '[0-9]*' || echo "0")

  if [ "$fail" = "0" ]; then
    echo "  ✅ $pass/$tests PASS"
  else
    echo "  ❌ $pass/$tests PASS, $fail FAIL"
  fi

  TOTAL_PASS=$((TOTAL_PASS + pass))
  TOTAL_FAIL=$((TOTAL_FAIL + fail))
  TOTAL_TESTS=$((TOTAL_TESTS + tests))

  echo ""
done

echo "========================================"
echo " 최종 결과: $TOTAL_PASS/$TOTAL_TESTS PASS"
if [ "$TOTAL_FAIL" -gt 0 ]; then
  echo " ❌ FAIL: $TOTAL_FAIL"
  exit 1
else
  echo " ✅ ALL PASS"
fi
echo "========================================"
