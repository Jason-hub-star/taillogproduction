# Taillog Ref Docs

## 목적

이 디렉터리는 `overview-v3.md`를 보조하는 작업용 참조 문서 모음이다.

루트 에이전트 진입점은 아래 두 파일이다.

- `/Users/family/jason/taillogproduction/AGENTS.md`
- `/Users/family/jason/taillogproduction/CLAUDE.md`

## 읽는 순서

1. `../AGENTS.md` 또는 `../CLAUDE.md`
2. `PRD.md`
3. `ROUTE-MAP.md`
4. `AUTH-SPEC.md`
5. `ARCHITECTURE.md`
6. `SCHEMA.md`
7. `SECURITY.md`
8. `PATTERNS.md`
9. `SOURCE-MAP.md`
10. `OFFICIAL-REFERENCES.md`
11. `API-CONTRACTS.md`
12. `UI-SPEC.md`
13. `ACCEPTANCE-CHECKLIST.md`
14. `FAMILY-API-CONTRACTS.md`
15. `DEPLOY-CHECKLIST.md`
16. `WORKFLOW.md`

## 문서 역할

- `PRD.md`: 제품 범위와 UX 루프
- `ROUTE-MAP.md`: 라우트와 Auth 흐름
- `AUTH-SPEC.md`: 로그인, 데모, 온보딩
- `ARCHITECTURE.md`: 시스템 구조
- `SCHEMA.md`: 데이터 모델
- `SECURITY.md`: 멀티-guardian / RLS / agent security
- `PATTERNS.md`: 실제 코드 패턴
- `SOURCE-MAP.md`: 실제 참고 파일 경로
- `OFFICIAL-REFERENCES.md`: 공식문서 링크
- `API-CONTRACTS.md`: 핵심 API request/response 계약
- `UI-SPEC.md`: 화면별 책임
- `ACCEPTANCE-CHECKLIST.md`: 수용 기준 점검표
- `FAMILY-API-CONTRACTS.md`: 가족 공동관리/approval API 계약
- `DEPLOY-CHECKLIST.md`: 배포 전후 점검표
- `WORKFLOW.md`: 구현 순서와 금지사항

## 하위 폴더 지침

- 루트 공통 지침: `/Users/family/jason/taillogproduction/AGENTS.md`, `/Users/family/jason/taillogproduction/CLAUDE.md`
- 프론트 전용 지침: `/Users/family/jason/taillogproduction/apps/web/AGENTS.md`, `/Users/family/jason/taillogproduction/apps/web/CLAUDE.md`
- API 전용 지침: `/Users/family/jason/taillogproduction/apps/api/AGENTS.md`, `/Users/family/jason/taillogproduction/apps/api/CLAUDE.md`

## 운영 자동화 자산

- `.claude/automations/README.md`: 자동화 팩 인덱스
- `.claude/automations/daily-doc-drift-guard.md`: 문서 드리프트 감시
- `.claude/automations/weekly-autoresearch-loop.md`: 공식문서/오픈소스 조사 루프
- `.claude/automations/weekly-harness-review.md`: 하네스 개선 루프
- `.claude/commands/doc-update.md`: 문서 동기화 커맨드
- `.claude/commands/self-review.md`: 자기 점검 커맨드
- `.claude/hooks/frontend-screenshot-check.sh`: 프론트 시각 점검 훅

## 무엇을 먼저 보면 되는가

작업자가 가장 먼저 판단해야 하는 것은 `이번 작업이 어떤 페이즈와 change class에 속하는가`이다.

빠른 판단 순서:

1. `PRD.md`
2. `ROUTE-MAP.md`
3. `UI-SPEC.md`
4. `SCHEMA.md`
5. `SECURITY.md`
6. `WORKFLOW.md`

핵심 질문:

- 이 작업은 어느 UX 루프를 닫는가
- 이 작업은 어느 라우트를 바꾸는가
- 이 작업은 어떤 권한 모델을 건드리는가
- 이 작업은 어느 acceptance 항목을 만족시키는가

## 페이즈 압축 지도

상세한 실행 규칙은 `WORKFLOW.md`를 따르되, 큰 그림은 아래 11페이즈다.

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

주의:

- 한 페이즈 안에서 UI, 스키마, 자동화, 권한을 한꺼번에 다 닫으려 하지 않는다.
- 구현보다 `검증 가능한 완료 기준`을 먼저 본다.
