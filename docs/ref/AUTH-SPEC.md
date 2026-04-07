# Taillog Auth Spec

## 목적

이 문서는 로그인, 데모 세션, 온보딩 진입, 보호 라우트 전이를 잠근다.

## 공개 인증 라우트

- `/login`
- `/auth/callback`
- `/demo`

## 역할

| 라우트 | 역할 |
|-------|------|
| `/login` | 일반 사용자 인증 시작 |
| `/auth/callback` | OAuth 세션 수립 후 리다이렉트 |
| `/demo` | 심사위원용 프리셋 세션 진입 |

## 로그인 페이지 잠금

- `/login`에는 아래 CTA만 둔다.
  - Google OAuth
  - Kakao OAuth
  - Demo 진입 안내
- `/login`에는 강아지 데이터, 분석 결과, 설정 패널을 미리 섞지 않는다.

## 리다이렉트 규칙

| 상태 | 이동 |
|------|------|
| 비로그인 사용자가 보호 라우트 접근 | `/login` |
| 로그인 완료 + 1차 survey 미완료 | `/onboarding/basic` |
| 로그인 완료 + 1차 survey 완료 | `/dashboard` |
| 데모 세션 발급 성공 | 프리셋 `/dashboard` |
| 데모 세션 만료 | `/demo` 또는 `/login` |

## 데모 세션 규칙

- 기본 TTL: `8시간`
- 재발급: `/demo` 재진입 시 허용
- 회수: 수동 무효화 또는 TTL 만료
- 데모 세션은 일반 사용자 세션과 구분 가능한 actor/session 타입을 가진다.
- 이 `8시간`은 Supabase 기본 세션 수명이 아니라 Taillog 앱 운영 정책이다.

## 온보딩 규칙

- 일반 사용자만 1차 survey를 거친다.
- 데모 사용자는 survey를 생략한다.
- 심화 survey는 `/profile/survey-advanced`에서 후속 처리한다.

## 보호 라우트 규칙

- `(app)` 그룹 전체는 세션 가드 대상이다.
- 강아지 컨텍스트가 없는 사용자는 onboarding 또는 profile 보완 흐름으로 보낸다.

## OAuth 배포값 잠금

### 기본 원칙

- 앱 사용자가 최종적으로 돌아오는 경로는 Taillog 앱의 `/auth/callback`이다.
- OAuth provider 콘솔에는 Taillog 앱 경로가 아니라 `Supabase provider callback URL`을 등록한다.
- Supabase 프로젝트 설정에는 앱 origin과 `/auth/callback` redirect allow-list를 등록한다.
- 프로덕션은 exact path를 우선하고, preview wildcard는 꼭 필요한 경우에만 쓴다.

### 값 표

| 시스템 | 설정 항목 | 넣을 값 | 비고 |
|--------|-----------|--------|------|
| Supabase | `Site URL` | 프로덕션 앱 origin | 예: `https://taillog.example.com` |
| Supabase | `Redirect URLs` | 프로덕션 exact `/auth/callback` | 예: `https://taillog.example.com/auth/callback` |
| Supabase | `Redirect URLs` | 로컬 `/auth/callback` | 예: `http://localhost:3000/auth/callback` |
| Supabase | `Redirect URLs` | preview wildcard 필요 시 추가 | preview만 허용 |
| Google Cloud | Authorized JavaScript origins | 앱 origin | 예: `https://taillog.example.com` |
| Google Cloud | Authorized redirect URI | Supabase Dashboard의 Google provider callback URL | provider callback 그대로 사용 |
| Kakao Developers | Redirect URI | Supabase Dashboard의 Kakao provider callback URL | redirect URI 사전 등록 필요 |

### 로컬 개발 기본선

| 시스템 | 설정 항목 | 기본값 |
|--------|-----------|-------|
| Supabase | `Site URL` | `http://localhost:3000` |
| Supabase | `Redirect URLs` | `http://localhost:3000/auth/callback` |
| Google Cloud | Authorized redirect URI | `http://127.0.0.1:54321/auth/v1/callback` |
| Kakao Developers | Redirect URI | `http://localhost:54321/auth/v1/callback` |

### 환경변수 기본선

| 변수명 | 위치 | 공개 여부 | 설명 |
|-------|------|----------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | Next.js app env | public | 브라우저/SSR 공용 |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Next.js app env | public | publishable key만 사용 |
| `NEXT_PUBLIC_SITE_URL` | Next.js app env | public | callback/redirect 구성용 |
| `SUPABASE_SERVICE_ROLE_KEY` | 서버 runtime secret | private | 프론트 노출 금지 |
| Google client secret | Supabase provider 설정 또는 secret manager | private | 앱 repo `.env` 고정 금지 |
| Kakao client secret | Supabase provider 설정 또는 secret manager | private | 앱 repo `.env` 고정 금지 |

### 배포 체크 순서

1. 앱 프로덕션 origin 결정
2. Supabase `Site URL` 설정
3. Supabase `Redirect URLs` allow-list 설정
4. Supabase provider 화면에서 Google/Kakao callback URL 확인
5. Google Cloud와 Kakao Developers에 그 callback URL 등록
6. Next.js env 값 반영
7. `/login -> provider -> /auth/callback -> dashboard` 실제 흐름 점검

### 흔한 실수

- Google/Kakao에 앱 `/auth/callback`을 직접 넣는 경우
- Supabase `Redirect URLs`에 preview wildcard만 넣고 프로덕션 exact path를 빼는 경우
- `service_role`을 `NEXT_PUBLIC_*`로 노출하는 경우
- 로컬 callback은 `127.0.0.1`, 배포 callback은 실제 도메인인데 둘을 혼동하는 경우

## 공식 근거

- Supabase Redirect URLs  
  <https://supabase.com/docs/guides/auth/redirect-urls>
- Supabase Login with Google  
  <https://supabase.com/docs/guides/auth/social-login/auth-google>
- Supabase Login with Kakao  
  <https://supabase.com/docs/guides/auth/social-login/auth-kakao>
- Supabase User sessions  
  <https://supabase.com/docs/guides/auth/sessions>
- Next.js Environment Variables  
  <https://nextjs.org/docs/app/guides/environment-variables>
- Kakao Login Prerequisites  
  <https://developers.kakao.com/docs/latest/en/kakaologin/prerequisite>
- Kakao Security Guidelines  
  <https://developers.kakao.com/docs/latest/en/getting-started/security-guideline>

## 참고 소스

- `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/login/page.tsx`
- `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/app/auth/callback/page.tsx`
- `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/lib/auth-provider.tsx`
- `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/auth/router.py`
- `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/auth/service.py`
- `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/onboarding/router.py`
