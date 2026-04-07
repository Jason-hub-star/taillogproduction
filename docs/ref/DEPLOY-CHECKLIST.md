# Taillog Deploy Checklist

## 목적

이 문서는 MVP 배포 전후에 빠뜨리기 쉬운 환경/보안/세션/스토리지 점검을 잠근다.

## 1. Auth / OAuth

- [ ] `/login`, `/auth/callback`, `/demo` 라우트가 실제 배포 라우트와 일치한다.
- [ ] Supabase `Site URL`이 프로덕션 앱 origin으로 설정되어 있다.
- [ ] Supabase `Redirect URLs` allow-list에 프로덕션의 정확한 `/auth/callback` 경로가 들어 있다.
- [ ] preview 배포가 필요하면 wildcard를 preview URL에만 사용하고, 프로덕션은 exact path로 유지한다.
- [ ] Google OAuth Authorized JavaScript origins에 앱 origin이 들어 있다.
- [ ] Google OAuth Authorized redirect URI에 Supabase provider callback URL이 들어 있다.
- [ ] Kakao Login Redirect URI에 Supabase provider callback URL이 들어 있다.
- [ ] 세션 가드가 `(app)` 보호 라우트에 적용된다.
- [ ] 데모 세션 발급 API가 배포 환경에서 동작한다.

### callback / redirect 분리 규칙

- 앱 사용자가 최종적으로 돌아오는 경로: `/auth/callback`
- Supabase 프로젝트 URL 설정:
  - `Site URL`: 프로덕션 앱 origin
  - `Redirect URLs`: 프로덕션 exact `/auth/callback`, 로컬 `/auth/callback`, 필요 시 preview wildcard
- OAuth provider 콘솔에 등록하는 값:
  - Google: Supabase Dashboard에 표시되는 provider callback URL
  - Kakao: Supabase Dashboard에 표시되는 provider callback URL

### 로컬 개발 callback 기본선

- Google provider local callback: `http://127.0.0.1:54321/auth/v1/callback`
- Kakao provider local callback: `http://localhost:54321/auth/v1/callback`

## 2. Demo session 운영 규칙

- 기본 TTL: `8시간`
- 재발급: `/demo` 재진입 시 허용
- 회수: 수동 무효화 또는 TTL 만료
- [ ] `demo_session_token`
- [ ] `expires_at`
- [ ] `redirect_to`

### 세션 잠금 메모

- 이 `8시간`은 Taillog 데모 세션 운영 정책이다.
- Supabase 기본 세션은 기본적으로 무기한이며, 프로젝트 설정에서 time-box, inactivity timeout, single-session 정책을 따로 걸 수 있다.

## 3. Supabase / RLS

- [ ] 사용자 데이터 테이블 RLS 활성화 확인
- [ ] `service_role`이 프론트 환경변수에 노출되지 않음
- [ ] `dog_memberships` 기반 권한 판정이 API와 SQL에 일치
- [ ] `dog_notification_settings` 고위험 필드가 `primary_guardian` 전용
- [ ] raw `agent_commands` direct select 비노출 확인

## 4. Storage / privacy

- 기본 원본 영상 TTL: `72시간`
- [ ] 원본 영상 버킷이 private bucket
- [ ] signed URL 또는 서버 프록시만 사용
- [ ] 원본 영상 자동 정리 job 존재 또는 수동 운영 절차 존재
- [ ] 영상 메타데이터와 원본 파일 보관 정책이 문서와 일치

### 스토리지 잠금 메모

- `72시간`은 Taillog 원본 영상 운영 정책이다.
- Supabase private bucket은 기본적으로 public URL로 서빙되지 않으며, private 자산은 signed URL 또는 인증된 download 경로로만 제공한다.

## 5. API / agent

- [ ] `monitor/analyze`
- [ ] `analysis/{id}`
- [ ] `dashboard`
- [ ] `profile`
- [ ] `demo/session`
- [ ] `agent/evaluate`
- [ ] family/approval API가 계약 문서와 어긋나지 않음

### idempotency / 에러 코드

- [ ] 상태 변경 API가 `Idempotency-Key` header를 처리한다.
- [ ] 동일 key + 다른 payload는 `409 Conflict`
- [ ] 인증 실패는 `401`, 권한 부족은 `403`, 상태 충돌은 `409`, 의미상 유효하지 않은 요청은 `422`

## 6. 데모 데이터

- [ ] 프리셋 강아지 데이터 존재
- [ ] 최근 분석 결과 존재
- [ ] agent alert preview 존재
- [ ] training recommendation 존재
- [ ] report CTA가 깨지지 않음

## 7. 운영 점검

- [ ] 배포 직전 walkthrough 1회
- [ ] 비로그인 -> login -> onboarding -> dashboard 흐름 확인
- [ ] `/demo -> dashboard` 흐름 확인
- [ ] guardian / primary_guardian 권한 시나리오 확인
- [ ] approval 생성/조회/승인/거절 흐름 확인

## 8. Environment variables

- [ ] Next.js `.env*` 파일이 프로젝트 루트에 있고 `/src` 하위에 두지 않는다.
- [ ] 브라우저에 노출 가능한 값만 `NEXT_PUBLIC_` prefix를 사용한다.
- [ ] `NEXT_PUBLIC_SUPABASE_URL` 설정됨
- [ ] `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` 설정됨
- [ ] `NEXT_PUBLIC_SITE_URL` 설정됨
- [ ] `SUPABASE_SERVICE_ROLE_KEY`는 서버 런타임 전용으로만 설정됨
- [ ] provider client secret은 앱 repo `.env`가 아니라 Supabase Dashboard 또는 배포 secret manager에서 관리한다

## 공식 근거

- Supabase Redirect URLs  
  <https://supabase.com/docs/guides/auth/redirect-urls>
- Supabase Login with Google  
  <https://supabase.com/docs/guides/auth/social-login/auth-google>
- Supabase Login with Kakao  
  <https://supabase.com/docs/guides/auth/social-login/auth-kakao>
- Supabase User sessions  
  <https://supabase.com/docs/guides/auth/sessions>
- Supabase Storage Access Control  
  <https://supabase.com/docs/guides/storage/security/access-control>
- Supabase Storage Buckets fundamentals  
  <https://supabase.com/docs/guides/storage/buckets/fundamentals>
- Supabase Serving assets from Storage  
  <https://supabase.com/docs/guides/storage/serving/downloads>
- Next.js Environment Variables  
  <https://nextjs.org/docs/app/guides/environment-variables>

## 참고 문서

- `/Users/family/jason/taillogproduction/docs/ref/AUTH-SPEC.md`
- `/Users/family/jason/taillogproduction/docs/ref/API-CONTRACTS.md`
- `/Users/family/jason/taillogproduction/docs/ref/FAMILY-API-CONTRACTS.md`
- `/Users/family/jason/taillogproduction/docs/ref/SECURITY.md`
- `/Users/family/jason/taillogproduction/docs/ref/OFFICIAL-REFERENCES.md`
