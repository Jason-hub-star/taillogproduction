# Taillog Source Map

## 목적

이 문서는 구현자가 "무엇을 어디서 참고해야 하는지"를 절대 경로 기준으로 잠근다.

## 1. 랜딩 참고

- DogCoach 랜딩 컴포넌트:
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/components/features/landing/HeroSection.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/components/features/landing/ProblemSection.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/components/features/landing/SolutionSection.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/components/features/landing/ProcessSection.tsx`
- Taillog 현재 랜딩 파일 구조 (포팅 결과):
  - `/Users/family/jason/taillogproduction/apps/web/src/app/(marketing)/page.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingHero.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingValueProps.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingSolution.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingProblem.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingABCSolution.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingSocialProof.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingBehaviorMap.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingSeamless.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingFlow.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingExpertSynergy.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingTestimonials.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingPricing.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingFAQ.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingFinalCta.tsx`
- DogCoach dashboard UI 참고:
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/(app)/dashboard/page.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/components/features/dashboard/MainDashboardTab.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/components/features/dashboard/DashboardHeader.tsx`

## 2. 로그인/온보딩 참고

- DogCoach frontend login/callback:
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/login/page.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/auth/callback/page.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/lib/auth-provider.tsx`
- DogCoach auth feature:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/auth/router.py`
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/auth/service.py`
- DogCoach onboarding feature:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/onboarding/router.py`
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/onboarding/service.py`

## 2-1. Surface layout 참고

- DogCoach public/app layout 분리:
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/(public)/layout.tsx`
  - `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/(app)/layout.tsx`
- Taillog 현재 shell 분리:
  - `/Users/family/jason/taillogproduction/apps/web/src/components/shared/MarketingShell.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/components/shared/AuthShell.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/components/shared/AppShell.tsx`

## 2-2. Shared UI primitive 참고

- Taillog shared primitive:
  - `/Users/family/jason/taillogproduction/apps/web/src/components/shared/Card.tsx`
  - `/Users/family/jason/taillogproduction/apps/web/src/components/shared/Avatar.tsx`
- 랜딩 적용 예시:
  - `/Users/family/jason/taillogproduction/apps/web/src/features/landing/LandingTestimonials.tsx`

## 3. 포즈 분석 참고

- 포즈 전처리/후처리/시각화:
  - `/Users/family/jason/taillogproduction/dogpose/frontend/src/components/PoseAnalysis.jsx`
- 포즈 API 구조:
  - `/Users/family/jason/taillogproduction/dogpose/backend/api/routes.py`
- 포즈 DB/구조 참고:
  - `/Users/family/jason/taillogproduction/dogpose/db/schema.sql`

## 4. 행동 분석 참고

- 분류/카피/트리거:
  - `/Users/family/jason/TaillogToss/src/lib/data/analysis/engine.ts`
  - `/Users/family/jason/TaillogToss/src/lib/data/analysis/analysisCopy.ts`
  - `/Users/family/jason/TaillogToss/src/lib/data/analysis/triggerLabels.ts`
- 행동 -> 커리큘럼 매핑:
  - `/Users/family/jason/TaillogToss/src/lib/data/mappings/behaviorToCurriculum.ts`
- 프리셋:
  - `/Users/family/jason/TaillogToss/src/lib/data/presets.ts`

## 5. 훈련/커리큘럼 참고

- published curriculum:
  - `/Users/family/jason/TaillogToss/src/lib/data/published/runtime.ts`
  - `/Users/family/jason/TaillogToss/src/lib/data/published/v2026-03-01-seed/curriculum.ts`
  - `/Users/family/jason/TaillogToss/src/lib/data/published/v2026-03-02-auto-080532/curriculum.ts`

## 6. 규칙 엔진 / AI 예산 / 코칭 참고

- 규칙 엔진:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/ai_recommendations/rule_engine.py`
- 예산 게이트:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/ai_recommendations/budget.py`
- 추천 service:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/ai_recommendations/service.py`
- 코칭 프롬프트:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/coach/prompts.py`
- 코칭 service:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/coach/service.py`

## 7. 견종 참고

- 견종 검색/추천:
  - `/Users/family/jason/taillogproduction/dog-mcp/server.py`
- 견종 데이터:
  - `/Users/family/jason/taillogproduction/dog-mcp/breeds.csv`

## 8. 운동 추천 참고

- 운동 API:
  - `/Users/family/jason/taillogproduction/dogfitai/dogfit-app/app/api/exercises/route.ts`
- 타입:
  - `/Users/family/jason/taillogproduction/dogfitai/dogfit-app/lib/types.ts`
- 견종 운동 데이터:
  - `/Users/family/jason/taillogproduction/dogfitai/dogfit-app/Data/DogBreedData.ts`

## 9. 스키마/RLS 참고

- 기존 Supabase 패턴:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/supabase_schema.sql`
- 최신 멀티-guardian 초안:
  - `/Users/family/jason/taillogproduction/supabase_migration_multiguardian_security_draft.sql`

## 10. 참고 원칙

- 위 경로는 "그대로 복사"가 아니라 "패턴을 읽고 재구성"하기 위한 기준이다.
- 새 구현은 현재 타깃 구조와 네이밍에 맞게 다시 작성한다.
- 경로가 있는 패턴만 레거시 참고로 사용한다.
- 경로가 없는 패턴은 문서 기준으로 greenfield 구현한다.

## 11. 먼저 볼 파일 우선순위

### 로그인/Auth 작업

1. `/Users/family/jason/taillogproduction/docs/ref/ROUTE-MAP.md`
2. `/Users/family/jason/taillogproduction/docs/ref/UI-SPEC.md`
3. `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/auth/router.py`
4. `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/auth/service.py`
5. `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/onboarding/router.py`

### 분석/훈련 작업

1. `/Users/family/jason/taillogproduction/docs/ref/ARCHITECTURE.md`
2. `/Users/family/jason/taillogproduction/dogpose/frontend/src/components/PoseAnalysis.jsx`
3. `/Users/family/jason/TaillogToss/src/lib/data/analysis/engine.ts`
4. `/Users/family/jason/TaillogToss/src/lib/data/mappings/behaviorToCurriculum.ts`
5. `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/ai_recommendations/rule_engine.py`

### 보안/RLS 작업

1. `/Users/family/jason/taillogproduction/docs/ref/SECURITY.md`
2. `/Users/family/jason/taillogproduction/docs/ref/SCHEMA.md`
3. `/Users/family/jason/taillogproduction/supabase_migration_multiguardian_security_draft.sql`
4. `/Users/family/jason/taillogproduction/overview-change-notes.md`
