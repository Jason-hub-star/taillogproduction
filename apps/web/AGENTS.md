# Taillog Web Agent Guide

이 파일은 `apps/web` 전용 지침이다.
루트 공통 규칙은 상위 `/Users/family/jason/taillogproduction/AGENTS.md`를 따른다.

## 먼저 읽기

1. `/Users/family/jason/taillogproduction/AGENTS.md`
2. `/Users/family/jason/taillogproduction/overview-v3.md`
3. `/Users/family/jason/taillogproduction/docs/ref/ROUTE-MAP.md`
4. `/Users/family/jason/taillogproduction/docs/ref/UI-SPEC.md`
5. `/Users/family/jason/taillogproduction/docs/ref/PATTERNS.md`
6. `/Users/family/jason/taillogproduction/docs/ref/SOURCE-MAP.md`
7. `/Users/family/jason/taillogproduction/docs/ref/API-CONTRACTS.md`
8. `/Users/family/jason/taillogproduction/docs/ref/ACCEPTANCE-CHECKLIST.md`

## 역할

- Next.js App Router 기반 프론트엔드 구현
- 공개/인증/앱 라우트 분리
- `Dashboard / Monitor / Training / Profile` 4탭 구조 유지

## 웹 전용 규칙

1. `src/app`은 라우트 엔트리만 둔다.
2. 실제 화면 조합과 데이터 연결은 `src/features/*`로 내린다.
3. 디자인 토큰 SSOT는 `src/styles/tokens.css`다.
4. 페이지마다 새 색상과 새 radius를 정의하지 않는다.
5. 시안 HTML은 참고만 하고 실제 컴포넌트로 재구현한다.
6. 로그인/Auth 화면은 `ROUTE-MAP.md`, `AUTH-SPEC.md` 기준을 우선한다.
7. `profile/family*`는 `features/profile` 하위로 관리한다.

## 우선 구현 순서

1. `src/styles/tokens.css`
2. `src/styles/globals.css`
3. `components/shared` 공통 UI
4. `app/(public)` 라우트
5. `app/(onboarding)` 라우트
6. `app/(app)` 라우트

## 공통 컴포넌트 우선순위

- `AppShell`
- `TopHeroCard`
- `InfoCard`
- `StatBox`
- `StatusBadge`
- `PrimaryButton`
- `SecondaryButton`
- `BottomTabBar`
- `DogAvatarBadge`

## 금지

- `page.tsx`에 무거운 로직 몰아넣기
- 클라이언트에서 `service_role` 전제 설계
- 시안 복붙 구현
- `Analysis`, `Report`, `Settings`를 메인 탭으로 다시 승격
