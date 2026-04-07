# Taillog Agent Entry Index

이 파일은 Taillog의 루트 에이전트 진입점이다.
Codex 계열과 AGENTS.md를 읽는 에이전트는 이 파일을 먼저 기준으로 삼는다.

## 목적

- 루트에서 무엇을 먼저 읽어야 하는지 고정한다.
- 상위 SSOT와 작업 문서의 우선순위를 잠근다.
- 문서 간 드리프트를 줄인다.

## 최우선 규칙

1. 사용자를 항상 `주인님`이라고 부른다.
2. 구현 전 관련 파일과 관련 문서를 먼저 읽는다.
3. `overview-v3.md`보다 파생 문서가 우선할 수 없다.
4. 파괴적 git 조작은 명시 요청 없이는 금지한다.
5. 구현 후에는 검증과 문서 동기화를 같이 한다.

## 읽는 순서

1. `AGENTS.md`
2. `overview-v3.md`
3. `docs/ref/README.md`
4. `docs/ref/PRD.md`
5. `docs/ref/ROUTE-MAP.md`
6. `docs/ref/AUTH-SPEC.md`
7. `docs/ref/UI-SPEC.md`
8. `docs/ref/SCHEMA.md`
9. `docs/ref/SECURITY.md`
10. `docs/ref/WORKFLOW.md`

## 문서 역할

- `overview-v3.md`: 최신 제품/구현/보안 SSOT
- `docs/ref/README.md`: 작업용 문서 인덱스
- `docs/ref/PRD.md`: 제품 범위와 UX 루프
- `docs/ref/ROUTE-MAP.md`: 라우트와 리다이렉트 규칙
- `docs/ref/AUTH-SPEC.md`: 로그인, 데모, 온보딩
- `docs/ref/UI-SPEC.md`: 화면 블록 순서와 디자인 토큰
- `docs/ref/SCHEMA.md`: 데이터 모델과 API↔테이블 연결
- `docs/ref/SECURITY.md`: 멀티-guardian / RLS / agent security
- `docs/ref/WORKFLOW.md`: change class, phase, 검증 게이트
- `docs/status/PROJECT-STATUS.md`: 현재 진도와 실행 체크리스트
- `docs/status/DECISION-LOG.md`: pending 결정 관리 (resolved → archive)
- `docs/archive/decisions-resolved.md`: 해결된 결정 보관

## Change Class 먼저 적기

작업 전 이번 변경을 먼저 분류한다.

- `route/surface`
- `auth/session`
- `design/token/ux`
- `schema/migration`
- `analysis/pipeline`
- `automation/agent-flow`
- `security/rls`
- `family/membership`
- `deploy/runtime`

## Phase 먼저 확인하기

Taillog는 아래 순서로 완성한다.

1. 정본 고정
2. 디자인 토큰 / 공통 셸
3. 공개 진입 / 인증
4. 온보딩
5. 앱 셸 4탭
6. 핵심 분석 루프
7. Dashboard / 자동화 가시성
8. Profile / Family
9. 보안 / RLS / storage
10. Agent command / approval / audit
11. 수용 / 배포 / 파일럿 준비

상세 규칙은 `docs/ref/WORKFLOW.md`를 따른다.

## 구현 원칙

- 프론트는 `문서 -> 시안 -> 실제 컴포넌트` 순서로 구현한다.
- 디자인은 `UI-SPEC.md`의 S02 토큰을 SSOT로 삼는다.
- 백엔드는 `Router -> Service -> Repository` 패턴을 따른다.
- 권한의 최종 진실값은 `dog_memberships`다.
- `service_role`은 서버 내부에서만 사용한다.
- 자동화는 `command -> approval -> execute -> audit` 구조를 따른다.

## 문서 동기화

다음 상황이면 문서를 같이 고친다.

- 라우트/UI 변경: `ROUTE-MAP.md`, `UI-SPEC.md`
- 스키마/권한 변경: `SCHEMA.md`, `SECURITY.md`
- 새 참조 파일/패턴 추가: `SOURCE-MAP.md`, `PATTERNS.md`
- 상위 결정 변경: `overview-v3.md`

## 현재 프로젝트 상태에서 특히 중요한 것

- 메인 탭은 `Dashboard / Monitor / Training / Profile` 4개다.
- `Analysis`, `Report`는 상세 흐름이다.
- `profile/family*`는 별도 검토가 필요한 중요 흐름이다.
- S02 민트 스타일 7화면 시안은 `docs/design/s02-seven-screens-png/`에 있다.
- 운영 자동화 하네스는 `.claude/automations`, `.claude/commands`, `.claude/hooks`에 둔다.

## 하위 폴더 확장 원칙

- 나중에 `apps/web`, `apps/api`가 생기면 하위 폴더에 더 구체적인 `AGENTS.md` 또는 `CLAUDE.md`를 둘 수 있다.
- 하위 지침은 상위 지침보다 구체적일 때만 추가한다.
- 같은 내용을 여러 파일에 복붙하지 않는다.

## 운영 자동화 자산

- `.claude/automations/README.md`: 자동화 팩 인덱스
- `.claude/commands/doc-update.md`: 구현 후 문서 동기화 루틴
- `.claude/commands/self-review.md`: 자기 점검 루틴
- `.claude/hooks/frontend-screenshot-check.sh`: 프론트 변경 후 시각 점검 훅

원칙:

- 제품 자동화와 개발/운영 자동화를 구분한다.
- `.claude/*`는 `자기개선용 운영 하네스`이며, 제품 기능 자체의 진실 소스는 아니다.
- 자동화 루프를 추가할 때는 `WORKFLOW.md`의 phase와 change class에 연결한다.

## 자동화 하네스 원칙

- 에이전트는 `야생마`가 아니라 `안장을 채운 작업자`로 다룬다.
- 모든 로그를 같은 비중으로 쓰지 말고, 문서/코드/운영 신호에 우선순위를 둔다.
- 데이터가 많아질수록 `무조건 더 수집`보다 `무엇이 중요한가`를 먼저 정의한다.
- 자동화는 한 번 깔고 끝내지 않는다. 정기적으로 청소하고, 부정확한 입력과 낡은 규칙을 걷어낸다.
- 자기개선 루프는 `기록 -> 요약 -> 우선순위 재조정 -> 다음 행동` 순서로 닫는다.
- 자동화가 제안하는 인사이트는 참고값이며, 최종 제품 결정은 항상 `overview-v3.md`와 ref 문서가 고정한다.
