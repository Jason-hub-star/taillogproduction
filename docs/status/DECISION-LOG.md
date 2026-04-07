# Decision Log

이 문서는 현재 진행 중(pending)인 결정만 관리한다.
완료된 결정은 `docs/archive/decisions-resolved.md`에 보관.

## Pending

### 2026-04-07 — @theme 토큰 연결 방식
- **상태**: resolved
- **Context**: Tailwind v4 @theme에서 tokens.css의 CSS 변수를 어떻게 연결할지
- **Options**: A) var(--color-bg) 참조 vs B) raw 값 직접 지정
- **Decision**: B — raw 값 직접 지정
- **Rationale**: A는 순환참조 발생 (자기 자신을 var()로 참조). Tailwind @theme은 CSS 변수 생성 레이어이므로 raw 값이 필요
- **Date**: 2026-04-07

### 2026-04-07 — Pretendard 로딩 방식
- **상태**: resolved
- **Context**: UI-SPEC.md 지정 본문 폰트(Pretendard)를 어떻게 로딩할지
- **Options**: A) CDN link vs B) next/font/local (woff2)
- **Decision**: B — next/font/local
- **Rationale**: next/font로 최적화, 외부 요청 없음, self-hosted. PretendardVariable.woff2 (2MB) 번들
- **Date**: 2026-04-07
