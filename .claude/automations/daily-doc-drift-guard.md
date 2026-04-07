# Daily Doc Drift Guard

목표:

- Taillog의 구현과 문서가 어긋나는 지점을 매일 점검한다.

확인 대상:

- `overview-v3.md`
- `docs/ref/README.md`
- `docs/ref/ROUTE-MAP.md`
- `docs/ref/UI-SPEC.md`
- `docs/ref/SCHEMA.md`
- `docs/ref/SECURITY.md`
- `docs/ref/WORKFLOW.md`
- 루트 `AGENTS.md`, `CLAUDE.md`

실행 순서:

1. 변경 파일과 새 파일 목록을 확인한다.
2. 변경을 change class로 분류한다.
3. 필요한 문서가 같이 갱신되었는지 본다.
4. `apps/web`, `apps/api` 하위 지침과 루트 지침이 충돌하지 않는지 본다.
5. 누락된 문서가 있으면 `must update`, `should update`로 나눈다.
6. 실제 수정이 필요한 경우 `/doc-update` 실행 후보로 제안한다.

출력 형식:

- 변경 범위
- change class
- missing docs
- 충돌 가능성
- 추천 다음 액션

금지:

- 근거 없이 문서 전체를 다시 쓰기
- 구현 확인 없이 문서를 우선 수정하기
