# Taillog Claude Entry

이 파일은 Claude Code용 루트 진입점이다.
프로젝트 공통 지침의 정본은 `AGENTS.md`에 두고, Claude는 이 파일을 통해 그 지침을 읽는다.

@AGENTS.md

## Claude 전용 메모

- 프로젝트 공통 규칙은 `AGENTS.md`를 따른다.
- 세부 작업 문서 인덱스는 `docs/ref/README.md`를 따른다.
- 이 파일은 짧게 유지하고, 긴 규칙은 `AGENTS.md`와 `docs/ref/*`에 둔다.

## 문서 관리 체계

### 정본 1곳 원칙
- 하나의 사실은 하나의 문서에만 기록한다
- 구현과 문서가 충돌하면 구현을 먼저 확인하고 문서를 맞춘다

### 문서 계층
| Tier | 역할 | 읽는 시점 |
|------|------|----------|
| **Tier 1** | CLAUDE.md, AGENTS.md, PROJECT-STATUS.md | 매 세션 |
| **Tier 2** | SCHEMA.md, ROUTE-MAP.md, AUTH-SPEC.md, UI-SPEC.md | 관련 작업 시 |
| **Tier 3** | DECISION-LOG.md, SECURITY.md, API-CONTRACTS.md | 판단 필요 시 |

### 상태 추적
- `docs/status/PROJECT-STATUS.md` — 현재 진도 (done 항목에 날짜 필수)
- `docs/status/DECISION-LOG.md` — pending 결정만 (resolved → archive)
- `docs/archive/decisions-resolved.md` — 해결된 결정 보관

### 커맨드 / 스킬
| 이름 | 용도 | 시점 |
|------|------|------|
| `/learn` | 교정 사항을 feedback memory로 저장 | 교정 직후 |
| `/retro` | 세션 회고 → 스킬/피드백/자동화 추출 | 세션 종료 전 |
| `/doc-sync` | change class 기반 문서 누락 점검 | 코드 변경 후 |
| `/doc-update` | 문서 실제 갱신 | `/doc-sync` 후 |
| `/self-review` | 코드 + 문서 정합성 점검 | Phase 완료 시 |

### 자기개선 루프
```
작업 수행 → /doc-sync (누락 점검) → /doc-update (문서 갱신)
         → /self-review (코드 점검) → /retro (회고)
         → /learn (교정 저장) → 다음 세션에 반영
```

## 스킬 매핑 테이블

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

## 구현 전 스킬 참조 규칙

- 해당 영역 스킬의 SKILL.md를 먼저 읽고 구현한다.
- 스킬 우선순위: 스킬 가이드 > 내부 기억 > 일반 지식

## 강제 메커니즘 (Enforcement)

### 코드 레벨 강제 (turbo pipeline)
- `build`는 `typecheck`에 의존 → 타입 에러 시 빌드 차단
- Phase 4+: `gen-types` → `typecheck` → `build` 체인 활성화

### 자기리뷰 자동 트리거 (Hook)
- `.claude/settings.json`의 `PostToolUse` 훅이 Write/Edit 후 실행
- 프론트 파일(.tsx/.ts/.css) 5개 수정마다 `/self-review` 권장 알림
- Phase 완료 시에는 반드시 `/self-review` 실행

### 디자인 토큰 강제
- `tokens.css`가 유일한 색상/폰트/간격 소스
- 컴포넌트에서 hex 하드코딩 금지 → Tailwind @theme 유틸리티 사용
- 예: `bg-accent` (O), `bg-[#10b981]` (X)

## Supabase 프로젝트

- **프로젝트 ID**: `qufjlveukaoiokhpkhwj` (PG 17.6, 빈 DB, CLI 연결 완료)
