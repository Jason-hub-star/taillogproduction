---
name: doc-sync
description: git diff 기반으로 Taillog의 ref/status 문서 drift를 change class 단위로 점검하고, 어떤 문서를 어느 섹션까지 봐야 하는지 좁혀준다.
user_invocable: true
---

# Doc Sync Check

코드 변경에 따라 어떤 문서를 같이 고쳐야 하는지 점검한다.
목표는 문서를 많이 쓰게 만드는 것이 아니라, 필수 문서 누락과 잘못된 문서 선택을 줄이는 것이다.

## When To Use

- 코드 변경 후 최종 정리 직전
- Phase 완료 후 `/self-review` 전에
- "PROJECT-STATUS만 고치면 되나?"가 헷갈릴 때

## Steps

### 1. 변경 파일 수집
```bash
git diff --name-only HEAD
git diff --name-only --cached
git status --porcelain
```

### 2. trivial 변경 필터링

아래만 해당하면 문서 갱신 불필요:
- 주석/오탈자/포맷팅만 변경
- 테스트 fixture, snapshot, 로그 파일만 변경
- generated file만 재생성

### 3. change class 분류 (AGENTS.md 기준)

#### A. route/surface
- 예시: `src/app/**`, page, layout, navigation
- 필수: `ROUTE-MAP.md`, `PROJECT-STATUS.md`
- 조건부: `UI-SPEC.md` (화면 구성 변경 시), `PRD.md` (UX 흐름 변경 시)

#### B. auth/session
- 예시: middleware, OAuth, session, demo
- 필수: `AUTH-SPEC.md`, `PROJECT-STATUS.md`
- 조건부: `ROUTE-MAP.md` (리다이렉트 변경 시), `SECURITY.md` (권한 변경 시)

#### C. design/token/ux
- 예시: tokens.css, globals.css, 공통 컴포넌트, 시안
- 필수: `PROJECT-STATUS.md`
- 조건부: `UI-SPEC.md` (토큰 추가/변경 시)
- companion: `/self-review` (토큰 일관성)

#### D. schema/migration
- 예시: supabase/migrations, database.types.ts
- 필수: `SCHEMA.md`, `PROJECT-STATUS.md`
- 조건부: `SECURITY.md` (RLS 변경 시), `DECISION-LOG.md` (경계 결정 시)

#### E. analysis/pipeline
- 예시: 영상 분석, 포즈 추정, 행동 분류
- 필수: `PROJECT-STATUS.md`
- 조건부: `API-CONTRACTS.md` (엔드포인트 변경 시)

#### F. automation/agent-flow
- 예시: agent_commands, approval, audit
- 필수: `PROJECT-STATUS.md`
- 조건부: `SECURITY.md` (agent 권한 변경 시), `.claude/automations/README.md`

#### G. security/rls
- 예시: RLS policy, 권한 체크, service_role 사용
- 필수: `SECURITY.md`, `PROJECT-STATUS.md`
- 조건부: `SCHEMA.md` (RLS 대상 테이블 변경 시)

#### H. family/membership
- 예시: dog_memberships, 초대, 역할 변경
- 필수: `PROJECT-STATUS.md`
- 조건부: `FAMILY-API-CONTRACTS.md`, `SECURITY.md`

#### I. deploy/runtime
- 예시: Vercel 설정, env, CI/CD
- 필수: `PROJECT-STATUS.md`
- 조건부: `DEPLOY-CHECKLIST.md`

### 4. 필수 문서 누락 점검

각 class에서 필요한 문서가 변경 목록에 들어 있는지 확인:
- 포함: `updated`
- 이미 일치: `not needed`
- 빠짐: `missing` (이유 + 섹션 힌트 필수)

### 5. companion skill 제안

| 상황 | 같이 제안할 것 |
|------|-------------|
| design/token 변경 | `/self-review` (토큰 검증) |
| route/surface 변경 | `dev/components` 시각 점검 |
| schema/migration 변경 | `supabase gen types` 확인 |
| 여러 class 동시 | 개별 문서 먼저 → `/self-review` |
| Phase 완료 | `/retro` (세션 회고) |

### 6. 결과 보고

```
## Doc Sync Report

### Change classes
- design/token/ux
- route/surface

### Must update
| 문서 | 이유 | 상태 | 섹션 힌트 |
|------|------|------|----------|
| docs/ref/UI-SPEC.md | 토큰 추가 | missing | S02 토큰 |
| docs/status/PROJECT-STATUS.md | Phase 2 완료 | updated | Active Tracks |

### Companion checks
- /self-review

### Safe skips
- docs/ref/SCHEMA.md — DB 변경 없음

### Verdict
- ⚠️ Doc sync: 1 doc(s) need update
```

### 7. DECISION-LOG 정리

점검 시 resolved 상태인 결정이 있으면 `docs/archive/decisions-resolved.md`로 이동 권장.

## 규칙

- `docs/status/*`는 구현과 충돌하면 구현을 먼저 확인하고 맞춘다
- `PROJECT-STATUS.md`는 기능/동작 변화가 있으면 거의 항상 후보에 넣는다
- `DECISION-LOG.md`는 경계/원칙/상태 의미가 바뀌었을 때만 요구한다
- 이 검사는 advisory다. 위반이 있어도 커밋을 막지는 않지만, evidence-first로 누락을 알린다
