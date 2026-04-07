# Taillog Automation Handoff

현재 Taillog의 자동화 운영판 handoff는 아직 초기 상태다.

## 현재 자동화 범위

- 문서/워크플로우 하네스 골격만 존재
- 제품 자동화는 설계 중심
- 운영 자동화는 `.claude/automations`, `.claude/commands`, `.claude/hooks` 기본선만 존재

## 아직 수동인 영역

- 실제 반복 실행 스케줄 등록
- 프론트 수정 후 Playwright 스냅샷 검사
- weekly autoresearch 결과를 문서에 반영하는 루프
- family/approval 화면 검증 루프

## 다음 우선순위

1. `apps/web`가 생기면 screenshot hook과 UI smoke test를 실제 연결
2. `doc-update`, `self-review`를 실제 작업 종료 루틴에 편입
3. autoresearch 결과를 `OFFICIAL-REFERENCES.md`와 `WORKFLOW.md`로 환원
