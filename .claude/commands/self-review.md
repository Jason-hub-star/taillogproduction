# /self-review — Taillog 자기 점검

현재 working tree 변경사항에 대해 자기 리뷰를 수행한다.

## 수행 순서

### 1. 변경 규모 파악

- `git diff --stat`
- `git diff --cached --stat`
- `git status --porcelain`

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

### 3. 정합성 점검

- `overview-v3.md`와 충돌하는가
- 관련 ref 문서가 같이 갱신되었는가
- 루트 `AGENTS.md`, `CLAUDE.md`와 하위 폴더 지침이 충돌하는가

### 4. 보안 점검

- `service_role`이 프론트 전제로 노출되지 않는가
- 권한 판정이 `dog_memberships` 기준인가
- raw `agent_commands` payload가 직접 노출되지 않는가
- 시크릿이 하드코딩되지 않았는가

### 5. 프론트 점검

- 디자인 토큰을 우회한 하드코딩이 없는가
- 4탭 구조를 오염시키지 않는가
- `Landing / Login / Dashboard / Monitor / Analysis / Training / Profile/Family` 흐름이 맞는가

### 6. 백엔드 점검

- `Router -> Service -> Repository` 경계를 지켰는가
- family 권한 변경이 primary_guardian 전용으로 유지되는가
- approval 없는 고위험 자동화가 없는가

### 7. 검증

- 가능한 범위에서 lint / typecheck / build / focused test
- 실행하지 못한 검증은 명시

## 출력 형식

```text
## Self-Review Report

변경 규모:
change classes:

PASS:
- ...

WARN:
- ...

MUST FIX:
- ...
```
