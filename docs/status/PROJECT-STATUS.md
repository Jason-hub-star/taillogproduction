# Taillog Project Status

## Current Phase
- Phase 2 (디자인 토큰 / 공통 셸): done (2026-04-07)
- Phase 3 (공개 진입 / 인증): in progress — 구조 완료, 랜딩 레거시 포팅 완료, 로그인/데모 2차 UI 진행 대기
- Phase 4 (온보딩): in progress — DB 마이그레이션 완료, 프론트 미구현

## Active Tracks

### Phase 2 — 디자인 토큰 / 공통 셸
- 모노레포 scaffolding (pnpm + turbo): done (2026-04-07)
- apps/web Next.js 16 초기화: done (2026-04-07)
- apps/api FastAPI 스켈레톤: done (2026-04-07)
- tokens.css UI-SPEC.md S02 전수 토큰: done (2026-04-07)
- globals.css @theme Tailwind v4 연결: done (2026-04-07)
- 공통 컴포넌트 10개 (7 + PrimaryButton/SecondaryButton/DogAvatarBadge): done (2026-04-07)
- /dev/components 시각 검증 라우트: done (2026-04-07)
- Pretendard 로컬 폰트 로딩: done (2026-04-07)
- self-review hook + turbo gate 강제 메커니즘: done (2026-04-07)

### Phase 3 — 공개 진입 / 인증

#### 3A. 구조/배관 (scaffolding) — done
- Supabase 패키지 설치 (@supabase/ssr + supabase-js): done (2026-04-07)
- Supabase 클라이언트 3종 (browser, SSR, middleware helper): done (2026-04-07)
- supabase init + config.toml (redirect URL, 익명 로그인, Google/Kakao provider): done (2026-04-07)
- proxy.ts 인증 가드 (Next.js 16, AUTH-SPEC.md 리다이렉트): done (2026-04-07)
- 라우트 구조: (marketing)/, login/, auth/callback/, demo/, (app)/: done (2026-04-07)
- (app) 그룹 레이아웃 + BottomTabBar (pathname 자동 감지): done (2026-04-07)
- 4탭 placeholder (dashboard, monitor, training, profile): done (2026-04-07)
- features 폴더 분리 (landing, login, demo): done (2026-04-07)
- FastAPI 데모 라우터 (프리셋 강아지 데이터): done (2026-04-07)
- .env.local 생성 (실제 anon key): done (2026-04-07)
- Supabase config push (redirect URL + 익명 로그인 활성화): done (2026-04-07)
- turbo build 통과 (10 라우트): done (2026-04-07)
- Google OAuth 파이프라인 검증 (login → Google → callback 도달): done (2026-04-07)

#### 3B. 외부 설정 — 부분 완료
- .env.local 실제 값 설정: done (2026-04-07)
- Google OAuth 클라이언트 생성 + Supabase 등록: done (2026-04-07)
- Supabase Auth > Redirect URLs + 익명 로그인: done (2026-04-07)
- Kakao OAuth 앱 생성 + Supabase 등록: pending (주인님 작업)
- Google 계정 실제 로그인 E2E 테스트: pending (주인님 작업)

#### 3C. 프론트엔드 UI 구현 — 진행중
- 랜딩 페이지 레거시(DogCoach) 전체 섹션 포팅 + Taillog 카피 반영: done (2026-04-08)
  - Hero / ValueProps / Solution / Problem / ABCSolution / SocialProof / BehaviorMap / Seamless / Process / ExpertSynergy / Testimonials / Pricing / FAQ / FinalCTA
- 랜딩 Hero/Problem/FAQ/CTA 중심 인터랙션 복원: done (2026-04-08)
- 랜딩 shared primitive 도입 (Card, Avatar): done (2026-04-08)
- 랜딩 토큰 정합성 정책 확정 (strict token-only vs hybrid): pending (주인님 결정)
- 로그인 페이지 시안 디테일 반영: planned
- 데모 진입 페이지 UX 보강: planned
- 반응형/모바일 최적화 점검: in progress
- ESLint 설정: planned

### 현재 프론트 파일 구조 (Phase 3 기준)
- app route groups
  - `apps/web/src/app/(marketing)/`
  - `apps/web/src/app/(auth)/login`
  - `apps/web/src/app/(auth)/demo`
  - `apps/web/src/app/(app)/dashboard|monitor|training|profile`
- shared shells
  - `apps/web/src/components/shared/MarketingShell.tsx`
  - `apps/web/src/components/shared/AuthShell.tsx`
  - `apps/web/src/components/shared/AppShell.tsx`
- landing features
  - `apps/web/src/features/landing/` (Hero~FinalCta, 총 15개 파일)

### Phase 4 — 온보딩

#### 4A. DB 스키마 — done
- 종합 마이그레이션 (23테이블 + 9 enum + RLS): done (2026-04-07)
  - profiles (auth.users FK), dogs, dog_env, dog_memberships, user_settings
  - behavior_logs, pose_sessions, pose_keypoints, muscle_analysis, behavior_analysis, reports
  - dog_invites, dog_notification_settings, agent_notifications
  - agent_commands, agent_runs, agent_approvals, audit_logs
  - private.idempotency_keys, private.demo_sessions
  - private.agent_reasoning_logs, private.video_ingest_jobs
- RLS 헬퍼 함수 (private.is_active_dog_member, private.has_dog_role): done (2026-04-07)
- RLS 정책 전체 (membership 기반 + primary_guardian 제한): done (2026-04-07)
- API 뷰 (api.my_dogs, api.agent_command_summaries): done (2026-04-07)
- primary_guardian 1명 unique index: done (2026-04-07)
- 문서 동기화 (SCHEMA.md 재작성, overview-v3.md §14 갱신): done (2026-04-07)

#### 4A-2. DB 스키마 검증 테스트 — done
- SQL 기반 스키마 검증 스위트 (191건): done (2026-04-07)
  - 00_schema_validation.sql: 140건 (테이블/뷰/제약/Enum/인덱스/트리거/함수/RLS/GRANT)
  - 02_data_integrity.sql: 51건 (CASCADE/CHECK/UNIQUE/Enum거부/복합FK/멱등성TTL/DEFAULT)
  - run-all.sh 러너: 191/191 ALL PASS 확인

#### 4B. 타입 생성 파이프라인 — done

**잠금 결정 (2026-04-07):**
1. 스키마 대상: `--schema public,api` (api 뷰 2개뿐이라 public 필수)
2. 제네릭 주입: `createClient<Database>()` (안 하면 타입 생성 무의미)
3. turbo 체인: `gen-types → typecheck → build` 강제
4. Python 타입: SQLAlchemy 자체관리 (Phase 5 재검토)
5. git 정책: `database.types.ts` 커밋 (1인개발, 오프라인 빌드)
6. 주입 대상: client.ts + server.ts + middleware.ts 3곳 전부
7. 파일 경로: `apps/web/src/lib/supabase/database.types.ts`

**구현 완료 (2026-04-07):**
- database.types.ts 생성 (1290줄, 22테이블+2뷰+9enum): done
- 제네릭 주입 3곳 (client/server/middleware): done
- turbo 체인 gen-types→typecheck→build: done (11.9초 전체 빌드 통과)
- apps/web/package.json gen-types 스크립트: done

#### 4C. 온보딩 UI — planned
- Zod 스키마 (form validation + API 계약): planned
- /onboarding/basic (강아지 기본 정보): planned
- /onboarding/behavior (대표 문제행동): planned
- /onboarding/environment (생활 환경): planned
- proxy.ts survey 완료 분기 구현: planned

## Execution Checklist

### P0 — Phase 3 남은 주인님 작업
- [x] `.env.local` 생성
- [x] Google OAuth 클라이언트 + Supabase 등록
- [x] Supabase Auth URL + 익명 로그인 설정
- [ ] Kakao OAuth 앱 생성 + Supabase 등록
- [ ] Google 계정 실제 로그인 → `/dashboard` 도착 E2E

### P1 — Phase 3 프론트 UI 구현
- [x] 랜딩 레거시 섹션 포팅 + 카피 교체
- [ ] 랜딩 토큰 strict 일치 여부 결정
- [ ] 로그인 페이지 시안 매칭
- [ ] 데모 페이지 UX
- [ ] 애니메이션/반응형

### P2 — Phase 4 나머지
- [x] 첫 마이그레이션 (profiles, dogs, dog_env, dog_memberships + 전체 스키마)
- [x] DB 스키마 검증 테스트 191건 (supabase/tests/)
- [ ] supabase gen types → database.types.ts 파이프라인
- [ ] Zod 스키마 (온보딩 form validation)
- [ ] 온보딩 3단계 UI
- [ ] proxy.ts survey 완료 분기
