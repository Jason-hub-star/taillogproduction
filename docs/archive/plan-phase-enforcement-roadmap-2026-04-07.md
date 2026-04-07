# Taillog 페이즈별 강제력 로드맵

## Context

Taillog는 16개의 정교한 설계 문서를 가지고 있지만 실제 코드가 0줄인 상태.
문서가 코드를 강제(enforce)하지 못하면 드리프트가 생긴다.
이 플랜은 각 Phase에서 **문서 → 코드 강제 메커니즘**을 정의한다.

---

## 사전 세팅: 스킬 환경 구성

### 설치된 스킬 (39개, `.agents/skills/` + `.claude/skills/`)

**작업별 스킬 매핑** — CLAUDE.md에 추가하여 자동 참조:

| 작업 | 참조할 스킬 |
|------|-----------|
| Next.js 코드 작성 | `next-best-practices`, `nextjs-app-router-patterns`, `next-cache-components` |
| Tailwind/디자인 | `tailwind-design-system`, `design-system-patterns`, `visual-design-foundations` |
| Supabase/DB | `supabase`, `supabase-postgres-best-practices`, `postgresql-table-design`, `sql-optimization-patterns` |
| FastAPI 백엔드 | `fastapi-templates`, `python-project-structure`, `python-design-patterns`, `async-python-patterns` |
| 인증 | `auth-implementation-patterns`, `secrets-management` |
| API 설계 | `api-design-principles`, `error-handling-patterns` |
| TypeScript | `typescript-advanced-types`, `modern-javascript-patterns` |
| 테스트 | `python-testing-patterns`, `javascript-testing-patterns` |
| React | `react-state-management`, `responsive-design`, `accessibility-compliance` |
| 아키텍처 | `architecture-patterns`, `database-migration` |

### CLAUDE.md 업데이트 내용

CLAUDE.md에 아래를 추가:
1. 스킬 매핑 테이블 (위 표)
2. **구현 전 스킬 참조 규칙**: "해당 영역 스킬의 SKILL.md를 먼저 읽고 구현"
3. **스킬 우선순위**: 스킬 가이드 > 내부 기억 > 일반 지식

**새 Supabase**: `qufjlveukaoiokhpkhwj` (PG 17.6, 빈 DB, CLI 연결 완료)
**참고 자산**: DogCoach (Next.js 16 + FastAPI), TaillogToss, dogpose, dogfitai

---

## 강제력 6대 축

| 문서 | 강제 수단 | 활성 시점 |
|------|----------|----------|
| UI-SPEC.md | `tokens.css` + ESLint no-hardcoded-color | Phase 2 |
| ROUTE-MAP.md | Next.js 폴더구조 = 라우트 | Phase 3 |
| AUTH-SPEC.md | `middleware.ts` 리다이렉트 로직 | Phase 3 |
| API-CONTRACTS.md | Zod 스키마 (클라이언트/서버 공유) | Phase 4 |
| SCHEMA.md | `supabase gen types` → TypeScript 컴파일 에러 | Phase 4 |
| SECURITY.md | RLS policy (DB 레벨 차단) | Phase 4 (기본) / Phase 9 (강화) |

---

## Phase 2: 디자인 토큰 / 공통 셸

**Change Classes**: `design/token/ux`, `route/surface`
**참조 문서**: UI-SPEC.md, PATTERNS.md

### 생성할 파일

**모노레포 기반**
- `/package.json` (pnpm workspace root)
- `/pnpm-workspace.yaml`
- `/turbo.json` (build, lint, typecheck, dev pipeline)
- `/tsconfig.base.json`

**apps/web (Next.js 16)**
- `package.json` (next@16, react@19, tailwindcss@4, framer-motion, @radix-ui/*, zod)
- `next.config.ts`
- `tsconfig.json`
- `src/styles/tokens.css` ← **UI-SPEC.md 토큰 SSOT**
- `src/styles/globals.css` ← @theme 블록으로 Tailwind 연결
- `src/app/layout.tsx` (Plus Jakarta Sans + Pretendard)
- `src/app/page.tsx` (placeholder)

**apps/api (FastAPI)**
- `pyproject.toml` (fastapi, sqlalchemy, asyncpg, pydantic)
- `app/main.py`, `app/core/config.py`, `app/core/db.py`

**공통 컴포넌트 7개** (`src/components/shared/`)
1. `AppShell.tsx` — 뷰포트 컨테이너
2. `TopHeroCard.tsx` — 상단 그라데이션 카드
3. `InfoCard.tsx` — 흰색 카드 (shadow-card, radius-md)
4. `StatusBadge.tsx` — 상태 배지 (pill)
5. `BottomTabBar.tsx` — 4탭 네비게이션
6. `StatBox.tsx` — 2열 통계
7. `SectionLabel.tsx` — 섹션 헤딩

### 강제 메커니즘
- `tokens.css`가 유일한 색상/폰트/간격 소스 → 컴포넌트는 `bg-accent` 사용, `bg-[#10b981]` 금지
- `/dev/components` 라우트에서 7개 컴포넌트 시각 검증

### 검증 게이트
- [ ] `pnpm turbo build` 성공
- [ ] 7개 컴포넌트 렌더 확인
- [ ] `tokens.css`에 UI-SPEC.md S02 토큰 전수 포함
- [ ] TSX 파일에 하드코딩 hex 없음

---

## Phase 3: 공개 진입 / 인증

**Change Classes**: `route/surface`, `auth/session`, `design/token/ux`
**참조 문서**: ROUTE-MAP.md, AUTH-SPEC.md, UI-SPEC.md

### 생성할 파일

**라우트 구조** (폴더 = 강제)
```
src/app/
├── (marketing)/page.tsx     → 랜딩 (/)
├── login/page.tsx           → 로그인
├── auth/callback/page.tsx   → OAuth 콜백
├── demo/page.tsx            → 데모 진입
└── (app)/layout.tsx         → 인증 가드 셸 (placeholder)
```

**랜딩 페이지** (`src/features/landing/`)
- DogCoach 12섹션 감정 흐름을 구조 참고하되, Taillog 민트 토큰 사용
- Hero → SocialProof → Problem → Solution → Process → Testimonials → FAQ → CTA

**인증**
- `src/lib/supabase/client.ts` (브라우저)
- `src/lib/supabase/server.ts` (SSR)
- `src/middleware.ts` — AUTH-SPEC.md 리다이렉트 테이블 구현:
  - 비로그인 + `(app)/*` → `/login`
  - 로그인 + survey 미완료 → `/onboarding/basic`
  - 로그인 + survey 완료 + `/login` 접근 → `/dashboard`
  - 데모 사용자 → 프리셋 `/dashboard`

**백엔드**
- `apps/api/app/features/demo/router.py` + `service.py` (8시간 TTL 데모 세션)

### 강제 메커니즘
- 폴더 구조 = ROUTE-MAP.md (폴더 없으면 라우트 없음)
- `middleware.ts` = AUTH-SPEC.md 리다이렉트 테이블의 코드 구현
- OAuth 콘솔 값: Supabase Redirect URLs에 exact `/auth/callback` 등록

### 검증 게이트
- [ ] 비로그인 `/dashboard` → `/login` 리다이렉트
- [ ] Google OAuth 전체 흐름 성공
- [ ] Kakao OAuth 전체 흐름 성공
- [ ] 데모 흐름: `/demo` → 프리셋 `/dashboard`
- [ ] 랜딩 민트 테마 렌더 확인
- [ ] 클라이언트 코드에 `service_role` 없음

---

## Phase 4: 온보딩

**Change Classes**: `route/surface`, `schema/migration`, `design/token/ux`
**참조 문서**: AUTH-SPEC.md, SCHEMA.md, UI-SPEC.md

### 첫 DB 마이그레이션 (여기서 적용)
```sql
CREATE EXTENSION IF NOT EXISTS pg_uuidv7;
CREATE SCHEMA IF NOT EXISTS api;
CREATE SCHEMA IF NOT EXISTS private;
-- users, dogs, dog_env, dog_memberships, user_settings
-- UUID v7, 복합 인덱스, RLS 기본 활성화
```

### 생성할 파일
- `src/app/(onboarding)/onboarding/basic/page.tsx`
- `src/app/(onboarding)/onboarding/behavior/page.tsx`
- `src/app/(onboarding)/onboarding/environment/page.tsx`
- Zod 스키마 (form validation + API 계약 공유)

### 강제 메커니즘
- `supabase gen types` → `database.types.ts` → TypeScript 컴파일 에러
- Zod 스키마 = API-CONTRACTS.md 강제
- survey 완료 여부 → middleware 리다이렉트 (Phase 3에서 이미 구현)

### 검증 게이트
- [ ] 3단계 완료 → `/dashboard` 리다이렉트
- [ ] 미완료 → `/onboarding/basic` 리다이렉트
- [ ] 데모 사용자는 온보딩 스킵

---

## Phase 5: 앱 셸 4탭

**Change Classes**: `route/surface`, `design/token/ux`

### 생성할 파일
- `(app)/dashboard/page.tsx`, `monitor/page.tsx`, `training/page.tsx`, `profile/page.tsx`
- `(app)/layout.tsx` — AppShell + BottomTabBar (정확히 4탭)

### 강제 메커니즘
- BottomTabBar에 4탭만 하드코딩 (Dashboard/Monitor/Training/Profile)
- `/breed`, `/coaching`, `/exercise`, `/settings` 라우트 폴더 금지

### 검증 게이트
- [ ] 4탭 이동 오염 없음
- [ ] 금지 라우트 404 확인

---

## Phase 6: 핵심 분석 루프

**Change Classes**: `route/surface`, `analysis/pipeline`, `schema/migration`

### 스키마 추가
- `pose_sessions`, `pose_keypoints`, `behavior_analysis`, `reports`, `muscle_analysis`

### 강제 메커니즘
- `POST /api/v1/monitor/analyze` → `202 Accepted` (비동기, API-CONTRACTS.md)
- Idempotency-Key 헤더 필수
- membership 체크 후 분석 접근 (SECURITY.md)

### 검증 게이트
- [ ] 영상 업로드 → analysis_id → 분석 상세 → 훈련 추천 (end-to-end 1회)

---

## Phase 7: Dashboard / 자동화 가시성

**Change Classes**: `route/surface`, `automation/agent-flow`, `design/token/ux`

### 강제 메커니즘
- Dashboard API에 `agent_alert_preview` 포함 (API-CONTRACTS.md)
- raw `agent_logs` 프론트 노출 금지 (SECURITY.md)
- UI 블록 순서 = UI-SPEC.md Dashboard 섹션

### 검증 게이트
- [ ] 첫 화면에서 "자동화 케어 앱" 느낌
- [ ] AI 요약 + 에이전트 알림 가시

---

## Phase 8: Profile / Family

**Change Classes**: `route/surface`, `family/membership`, `schema/migration`

### 스키마 추가
- `dog_invites`, `dog_notification_settings` + RLS policy 강화

### 강제 메커니즘
- `primary_guardian`/`guardian`/`viewer` 역할별 API 403 응답 (FAMILY-API-CONTRACTS.md)
- UI에서 역할별 버튼 hide/disable

### 검증 게이트
- [ ] viewer: 편집 불가
- [ ] guardian: behavior_logs, dog_env 편집 가능, 초대 불가
- [ ] primary_guardian: 초대, 역할 변경, 승인 가능

---

## Phase 9: 보안 / RLS / Storage

**Change Classes**: `security/rls`, `schema/migration`

### 강제 메커니즘 (최강)
- `FORCE ROW LEVEL SECURITY` 민감 테이블
- `(select auth.uid())` 래핑 (bare auth.uid() 금지)
- 복합 인덱스 `(dog_id, user_id, status)` RLS 최적 경로
- `private` 스키마로 raw payload 격리
- `security_invoker = true` 모든 view
- FK 인덱스 전수 확인
- Private bucket + signed URL + TTL (영상 스토리지)

### 검증 게이트
- [ ] RLS 우회 시도 → 차단 확인
- [ ] `service_role` = `apps/api`에서만 사용
- [ ] ACCEPTANCE-CHECKLIST 보안 항목 통과

---

## Phase 10: Agent command / approval / audit

**Change Classes**: `automation/agent-flow`, `security/rls`, `schema/migration`

### 스키마 추가
- `agent_commands`, `agent_runs`, `agent_approvals`, `audit_logs`
- `private.agent_reasoning_logs`, `private.video_ingest_jobs`

### 강제 메커니즘
- 상태 머신: `command → approval → execute → audit` (DB constraint)
- Direct CRUD 금지 (agent는 `agent_commands`로만 요청)
- `audit_logs` 파티셔닝 준비 (`created_at` range)

### 검증 게이트
- [ ] approval 상태 전이 UI 가시
- [ ] agent direct CRUD 시도 → 차단
- [ ] 모든 승인 액션에 audit_logs 생성

---

## Phase 11: 수용 / 배포 / 파일럿 준비

**Change Classes**: `deploy/runtime`, `security/rls`

### 검증 게이트
- [ ] ACCEPTANCE-CHECKLIST.md 전항목 통과
- [ ] DEPLOY-CHECKLIST.md 전항목 통과
- [ ] OAuth 콜백 URL 프로덕션 확인
- [ ] 전체 사용자 여정: 랜딩 → 로그인 → 온보딩 → 대시보드 → 모니터 → 분석 → 훈련 → 프로필

---

## 타입 생성 파이프라인 (Phase 4+)

```
migration 적용
  → supabase gen types typescript --schema api
  → apps/web/src/lib/supabase/database.types.ts
  → TypeScript 컴파일 (불일치 시 빌드 에러)
  → turbo pipeline: gen-types → typecheck → build
```

## Phase 의존 그래프

```
P2 (토큰/셸)
 └→ P3 (랜딩/인증)
     └→ P4 (온보딩) [첫 DB migration]
         └→ P5 (앱 셸 4탭)
              ├→ P6 (분석 루프) → P7 (대시보드/자동화)
              └→ P8 (프로필/가족)
                   └→ P9 (보안 강화)
                        └→ P10 (에이전트)
                             └→ P11 (배포)
```
