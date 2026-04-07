# /doc-update — Taillog 문서 동기화

코드나 문서를 수정한 뒤 문서 동기화가 필요하면 이 프로세스를 따른다.

## 프로세스

### 1. 변경 범위 파악

```bash
git diff --name-only HEAD
git diff --name-only --cached
git status --porcelain
```

### 2. change class 분류

- `route/surface`
- `auth/session`
- `design/token/ux`
- `schema/migration`
- `analysis/pipeline`
- `automation/agent-flow`
- `security/rls`
- `family/membership`
- `deploy/runtime`

### 3. 필수 문서 판별

| 변경 영역 | 필수 갱신 | 조건부 갱신 |
| --- | --- | --- |
| route/page/ui | `ROUTE-MAP.md`, `UI-SPEC.md` | `PRD.md`, `overview-v3.md` |
| auth/demo/onboarding | `AUTH-SPEC.md`, `ROUTE-MAP.md` | `UI-SPEC.md` |
| schema/migration | `SCHEMA.md`, `SECURITY.md` | `overview-v3.md` |
| analysis/pipeline | `ARCHITECTURE.md`, `API-CONTRACTS.md` | `SCHEMA.md`, `SOURCE-MAP.md` |
| family | `FAMILY-API-CONTRACTS.md`, `SCHEMA.md`, `SECURITY.md` | `UI-SPEC.md` |
| design/token | `UI-SPEC.md` | `README.md`, `WORKFLOW.md` |
| automation/.claude | `.claude/automations/README.md`, `WORKFLOW.md` | `AGENTS.md`, `CLAUDE.md` |
| deploy/runtime | `DEPLOY-CHECKLIST.md`, `AUTH-SPEC.md` | `OFFICIAL-REFERENCES.md` |

### 4. 실제 수정 실행

원칙:

- 정본 1곳 원칙을 지킨다.
- 같은 사실을 여러 문서에 반복하지 않는다.
- 구현과 문서가 충돌하면 구현을 먼저 확인한다.

### 5. 보고

출력 형식:

```text
## Doc Update Report

변경 파일: N개
change classes: ...
갱신 문서:
- ...
남은 누락:
- ...
```
