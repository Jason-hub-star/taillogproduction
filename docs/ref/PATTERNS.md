# Taillog Patterns

## 목적

이 문서는 실제 구현 시 따라야 할 코드 패턴과 대표 참고 파일을 잠근다.

## 프론트 패턴

### App Router 분리

- 공개 영역, auth callback, app 영역을 분리한다.
- 참고:
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/(public)/page.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/login/page.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/auth/callback/page.tsx`

### Surface Shell 분리

- `Landing`은 `MarketingShell`, `Login/Demo/Onboarding`은 `AuthShell`, 앱 내부 4탭은 `AppShell`을 사용한다.
- `AppShell`은 `Dashboard / Monitor / Training / Profile` 전용이다.
- 공개 랜딩이나 인증 화면을 `AppShell`의 430px 앱 뷰포트에 넣지 않는다.
- 참고:
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/(public)/layout.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/(app)/layout.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/components/shared/MarketingShell.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/components/shared/AuthShell.tsx`

### feature 단위 컴포넌트 분리

- 화면 컴포넌트는 feature 폴더 아래 둔다.
- 참고:
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/components/features/dashboard/`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/components/features/survey/`
  - `/Users/family/jason/taillogproduction/dogpose/frontend/src/components/`

### shared UI primitive 재사용

- 반복되는 카드/아바타 표시는 feature 안에서 직접 다시 만들지 말고 `shared` primitive로 묶는다.
- 현재 랜딩 후기 섹션은 `Card`, `CardContent`, `Avatar`, `AvatarFallback`을 재사용 기준으로 삼는다.
- 참고:
  - `/Users/family/jason/taillogproduction/apps/web/src/components/shared/Card.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/components/shared/Avatar.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingTestimonials.tsx`

### 로그인/온보딩 패턴

- auth provider + hook + 페이지를 분리한다.
- 참고:
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/lib/auth-provider.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/hooks/useAuth.ts`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/components/features/survey/SurveyContainer.tsx`

## 백엔드 패턴

### Router -> Service -> Repository

- HTTP 진입점, 비즈니스 로직, DB 접근을 분리한다.
- 참고:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/auth/router.py`
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/auth/service.py`
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/auth/repository.py`

### 규칙 엔진 + AI 심화

- zero-cost 규칙 분류를 먼저 두고, 이후 AI 심화를 붙인다.
- 참고:
  - `/Users/family/jason/TaillogToss/src/lib/data/analysis/engine.ts`
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/ai_recommendations/rule_engine.py`
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/coach/prompts.py`

### Budget Gating + Cache-first

- AI 호출 전 dedupe와 예산 게이트를 둔다.
- 참고:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/ai_recommendations/budget.py`
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/ai_recommendations/service.py`
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/ai_recommendations/repository.py`

### 포즈 분석 파이프라인

- 영상 전처리, 포즈 추정, 후처리, 저장을 분리한다.
- 참고:
  - `/Users/family/jason/taillogproduction/dogpose/frontend/src/components/PoseAnalysis.jsx`
  - `/Users/family/jason/taillogproduction/dogpose/backend/api/routes.py`
  - `/Users/family/jason/taillogproduction/dogpose/db/schema.sql`

### 업로드/녹화/시각화 우선순위

1. 브라우저 녹화
   - `OFFICIAL-REFERENCES.md`의 MDN MediaRecorder
2. 업로드 API
   - `OFFICIAL-REFERENCES.md`의 FastAPI request-files
3. 오버레이 렌더링
   - 로컬 참고: `PoseAnalysis.jsx`
   - 공식문서: MDN Canvas API

## 데이터/보안 패턴

### membership 기반 권한

- `dogs.user_id`를 최종 권한 기준으로 쓰지 않는다.
- `dog_memberships` 기준으로 권한을 판정한다.

### agent 분리

- direct CRUD 대신 `command -> worker -> approval -> audit`
- 참고:
  - `/Users/family/jason/taillogproduction/supabase_migration_multiguardian_security_draft.sql`
  - `/Users/family/jason/taillogproduction/docs/ref/SECURITY.md`

## 없는 패턴

아래는 현재 레거시에서 바로 가져올 실제 파일 패턴이 없거나 약하다.

- `useMediaRecorder` 전용 hook
- `apps/web/src/features/monitor` 기준의 완성된 Next.js 구현
- 멀티-guardian UI
- agent approvals UI

이 항목들은 기존 코드를 찾는 대신 `overview-v3.md`, `UI-SPEC.md`, `SECURITY.md`, `OFFICIAL-REFERENCES.md`를 기준으로 새로 구현한다.

## 패턴 사용 규칙

- 로컬 참고 파일이 있으면 먼저 읽고, 그 다음 공식문서를 확인한다.
- 로컬 참고 파일이 없으면 공식문서를 기준으로 greenfield 구현한다.
- 구현 후 새 패턴이 재사용 가치가 있으면 `PATTERNS.md`와 `SOURCE-MAP.md`에 추가한다.
