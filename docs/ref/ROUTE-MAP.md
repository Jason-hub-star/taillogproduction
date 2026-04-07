# Taillog Route Map

## 목적

이 문서는 프론트 라우트와 사용자 흐름을 잠근다.

## 공개 라우트

- `/`
- `/login`
- `/auth/callback`
- `/demo`

## 공개 라우트 규칙

- `/`는 DogCoach 랜딩 감성을 계승한 공개 진입점
- `/login`은 일반 사용자 로그인 전용
- `/auth/callback`은 OAuth 콜백 전용
- `/demo`는 심사위원용 프리셋 진입

## 로그인/Auth 잠금

- `/login`에는 아래 CTA만 둔다.
  - Google OAuth
  - Kakao OAuth
  - Demo entry
- `/login`에는 강아지 데이터 요약, 분석 결과, 설정 UI를 미리 노출하지 않는다.
- `/auth/callback`은 렌더 중심 페이지가 아니라 세션 확정과 리다이렉트 전용으로 취급한다.
- 데모 사용자는 `/demo`에서 직접 세션을 발급받는다.
- 일반 사용자 로그인 후 1차 survey가 비어 있으면 onboarding으로 보낸다.
- 일반 사용자 로그인 후 1차 survey가 완료되어 있으면 바로 `/dashboard`로 보낸다.

## 인증 상태별 리다이렉트

| 상태 | 라우트 | 이동 |
|------|-------|------|
| 비로그인 | `(app)` | `/login` |
| 로그인 완료 + survey 미완료 | `/login`, `/` | `/onboarding/basic` |
| 로그인 완료 + survey 완료 | `/login`, `/` | `/dashboard` |
| 데모 사용자 | `/demo` | 프리셋 `/dashboard` |
| 데모 세션 만료 | `(app)` | `/demo` 또는 `/login` |

## 온보딩 라우트

- `/onboarding/basic`
- `/onboarding/behavior`
- `/onboarding/environment`

## 메인 탭 라우트

- `/dashboard`
- `/monitor`
- `/training`
- `/profile`

## 상세 라우트

- `/analysis/[analysisId]`
- `/training/[curriculumId]`
- `/report/[analysisId]`
- `/profile/edit`
- `/profile/survey-advanced`
- `/profile/family`
- `/profile/family/invites`
- `/profile/family/approvals`

## 현재 MVP에서 명시적으로 닫는 해석

- `monitor/[sessionId]`는 현재 MVP 필수 라우트로 잠그지 않는다.
- 분석 결과 상세는 `analysis/[analysisId]`에서 우선 소비한다.
- `Breed`, `Exercise`, `Coaching`은 독립 메인 라우트로 복귀시키지 않는다.

## 지양 라우트

- `/breed`
- `/coaching`
- `/exercise`
- `/settings` 독립 탭

## 참고 문서

- 상위 SSOT: `/Users/family/jason/taillogproduction/overview-v3.md`
- UI 구조: `/Users/family/jason/taillogproduction/docs/ref/UI-SPEC.md`
- 작업 순서: `/Users/family/jason/taillogproduction/docs/ref/WORKFLOW.md`
