# Taillog Project Status

## Current Phase
- Phase 2 (디자인 토큰 / 공통 셸): done (2026-04-07)

## Active Tracks

### Phase 2 — 디자인 토큰 / 공통 셸
- 모노레포 scaffolding (pnpm + turbo): done (2026-04-07)
- apps/web Next.js 16 초기화: done (2026-04-07)
- apps/api FastAPI 스켈레톤: done (2026-04-07)
- tokens.css UI-SPEC.md S02 전수 토큰: done (2026-04-07)
- globals.css @theme Tailwind v4 연결: done (2026-04-07)
- 공통 컴포넌트 7개: done (2026-04-07)
- /dev/components 시각 검증 라우트: done (2026-04-07)
- Pretendard 로컬 폰트 로딩: done (2026-04-07)
- self-review hook + turbo gate 강제 메커니즘: done (2026-04-07)

### Phase 3 — 공개 진입 / 인증
- 랜딩 페이지: planned
- 로그인 (Google + Kakao OAuth): planned
- Auth callback: planned
- 데모 진입: planned
- middleware 리다이렉트: planned

### Phase 4 — 온보딩
- 첫 DB 마이그레이션: planned
- 온보딩 3단계: planned
- Zod 스키마: planned

## Execution Checklist

### P0 — Immediate (Phase 3 착수 전)
- [ ] PrimaryButton / SecondaryButton / DogAvatarBadge 컴포넌트 추가
- [ ] ESLint 설정 추가
- [ ] git 초기 커밋 + GitHub push

### P1 — Phase 3 Core
- [ ] Supabase Auth 설정 (Google + Kakao)
- [ ] 랜딩 페이지 (DogCoach 12섹션 감정 흐름 참고)
- [ ] 로그인 페이지
- [ ] middleware.ts AUTH-SPEC.md 리다이렉트 테이블
- [ ] 데모 세션 백엔드

### P2 — Phase 4 Core
- [ ] 첫 마이그레이션 (users, dogs, dog_env, dog_memberships, user_settings)
- [ ] supabase gen types → database.types.ts 파이프라인
- [ ] 온보딩 3단계 UI + Zod validation
