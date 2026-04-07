# Taillog Workflow

## 목적

이 문서는 에이전트가 어떤 순서로 작업해야 하는지 잠근다.

## 워크플로우 철학

Taillog의 워크플로우는 `야생마에게 안장을 채우는 방식`으로 설계한다.
즉, 에이전트가 똑똑하다는 가정에 기대지 않고 아래를 먼저 잠근다.

1. 어떤 문서를 먼저 읽는가
2. 이번 작업이 어느 change class인가
3. 어떤 스킬/하네스/플러그인을 붙이는가
4. 어디까지 구현하면 한 페이즈가 끝나는가
5. 어떤 검증을 통과해야 다음 페이즈로 넘어가는가
6. 어떤 문서를 같이 갱신해야 하는가

기본 루프:

`컨텍스트 수집 -> change class 분류 -> 액션 실행 -> 검증 -> 문서 동기화 -> 다음 페이즈`

외부 자산에서 가져온 핵심 원칙:

- Obsidian master harness: `읽기 전 편집 금지`, `검증 없는 완료 금지`, `정본 1곳 원칙`
- `big-task`: 큰 작업은 마일스톤으로 분해하고 페이즈별 검증을 붙인다
- `doc-sync`: 구현 후 필수 문서 누락을 자동으로 의심한다
- `design-sync`: 토큰 SSOT와 화면 표현의 드리프트를 체크한다
- `component-patterns`: Page/Feature/Component 경계를 먼저 잠근다
- `supabase-patterns`: client(RLS)와 server(admin) 경계를 먼저 잠근다
- `schema-mapping`: DB 컬럼명과 타입명 불일치를 만들지 않는다

추가 운영 원칙:

- 자동화는 `더 많은 로그 수집`이 아니라 `더 나은 다음 행동 선택`에 기여해야 한다.
- 기록은 많을수록 좋은 것이 아니라, 우선순위와 가중치가 있을 때만 의미가 생긴다.
- 하네스는 시간이 지나면 드리프트가 생기므로, 정기 점검과 정리가 없는 자동화는 신뢰하지 않는다.
- 요약과 추천은 어디까지나 보조 레이어이며, 제품 계약과 보안 판단은 SSOT 문서가 고정한다.

## 시작 전 필독

1. `/Users/family/jason/taillogproduction/AGENTS.md` 또는 `/Users/family/jason/taillogproduction/CLAUDE.md`
2. `/Users/family/jason/taillogproduction/overview-v3.md`
3. `/Users/family/jason/taillogproduction/docs/ref/PRD.md`
4. `/Users/family/jason/taillogproduction/docs/ref/ROUTE-MAP.md`
5. `/Users/family/jason/taillogproduction/docs/ref/AUTH-SPEC.md`
6. `/Users/family/jason/taillogproduction/docs/ref/PATTERNS.md`
7. `/Users/family/jason/taillogproduction/docs/ref/SOURCE-MAP.md`
8. `/Users/family/jason/taillogproduction/docs/ref/OFFICIAL-REFERENCES.md`
9. `/Users/family/jason/taillogproduction/docs/ref/API-CONTRACTS.md`
10. `/Users/family/jason/taillogproduction/docs/ref/ACCEPTANCE-CHECKLIST.md`
11. `/Users/family/jason/taillogproduction/docs/ref/FAMILY-API-CONTRACTS.md`
12. `/Users/family/jason/taillogproduction/docs/ref/DEPLOY-CHECKLIST.md`
13. 관련 세부 문서 1개

## Change Class 먼저 분류

구현 전에 이번 작업을 먼저 분류한다.
여러 class가 동시에 걸칠 수 있다.

- `route/surface`
- `auth/session`
- `design/token/ux`
- `schema/migration`
- `analysis/pipeline`
- `automation/agent-flow`
- `security/rls`
- `family/membership`
- `deploy/runtime`

분류 목적:

- 읽어야 할 문서를 줄인다
- 붙여야 할 검증을 정한다
- 한 페이즈에서 무엇을 안 할지도 정한다

예시:

- `Landing/Login` 구현 = `route/surface` + `auth/session` + `design/token/ux`
- `Profile/Family` 구현 = `route/surface` + `family/membership` + `security/rls`
- `Dashboard AI summary` 연결 = `route/surface` + `analysis/pipeline` + `automation/agent-flow`

## 스킬 / 하네스 / 플러그인 활용 원칙

Taillog에서 권장하는 안정형 조합:

### 1. 큰 작업

- 외부 패턴 기준으로 `big-task` 방식 사용
- 구현 전에 마일스톤을 먼저 적는다
- 마일스톤이 3개 이상이면 독립/의존 관계를 먼저 표시한다

### 2. 문서 드리프트 방지

- 구현 후에는 `doc-sync` 사고방식으로 문서 누락을 의심한다
- 최소한 아래 문서를 다시 본다
  - 라우트/UI 변경: `ROUTE-MAP.md`, `UI-SPEC.md`
  - 스키마/권한 변경: `SCHEMA.md`, `SECURITY.md`
  - 운영/배포 변경: `AUTH-SPEC.md`, `DEPLOY-CHECKLIST.md`

### 3. 디자인 정합성

- 토큰이나 카드 스타일을 바꾸면 `design-sync` 사고방식을 적용한다
- 토큰 파일에서 먼저 바꾸고, 페이지는 토큰을 소비만 한다
- 시안과 실제 코드가 어긋나면 시안보다 토큰 SSOT를 우선한다

### 4. 프론트 구현 패턴

- `component-patterns` 방식으로 `app -> features -> components -> lib` 경계를 지킨다
- `page.tsx`는 얇게 유지하고, 실제 조합은 `features/*`로 내린다

### 5. Supabase / 스키마 안정성

- `supabase-patterns` 방식으로 client(RLS) / server(service role) 경계를 강제한다
- `schema-mapping` 방식으로 DB 컬럼명과 타입 속성명을 최대한 일치시킨다

### 6. 플러그인 / 공식문서

- GitHub 관련 작업은 GitHub plugin/skill 우선
- 공식 문법/정책은 `OFFICIAL-REFERENCES.md`와 공식문서 우선
- 코드 참조는 `SOURCE-MAP.md`, 구조 참조는 `PATTERNS.md` 우선

### 7. 운영 자동화 하네스

- `.claude/automations/README.md`를 자동화 인덱스로 사용한다
- 구현 후 문서 동기화는 `.claude/commands/doc-update.md` 사고방식을 따른다
- 자기 점검은 `.claude/commands/self-review.md`를 따른다
- 프론트 시각 변경은 `.claude/hooks/frontend-screenshot-check.sh` 훅 연결 여부를 항상 확인한다
- 자동화 루프는 `기록 -> 요약 -> 우선순위 재조정 -> 다음 행동` 순서로 설계한다
- 자동화 결과가 시끄러워지면 수집을 더 늘리기보다 우선순위와 가중치를 먼저 조정한다

## 페이즈 지도

Taillog는 아래 11페이즈로 쪼개는 것이 가장 안정적이다.

### Phase 0. 정본 고정

목표:

- SSOT와 ref 문서를 더 흔들리지 않게 만든다

완료 기준:

- `overview-v3.md`
- `PRD.md`
- `ROUTE-MAP.md`
- `UI-SPEC.md`
- `SCHEMA.md`
- `SECURITY.md`
  의 최신 기준이 서로 충돌하지 않는다

주요 class:

- `route/surface`
- `design/token/ux`
- `schema/migration`
- `security/rls`

### Phase 1. 디자인 토큰 / 공통 셸

목표:

- `apps/web`의 시각 SSOT를 먼저 만든다

해야 할 것:

- `tokens.css`
- `globals.css`
- `AppShell`
- `TopHeroCard`
- `InfoCard`
- `StatusBadge`
- `BottomTabBar`

완료 기준:

- 화면이 없어도 토큰과 공통 컴포넌트만으로 기본 문법이 재사용 가능하다

### Phase 2. 공개 진입 / 인증

목표:

- 사용자가 앱 안으로 들어오는 길을 닫는다

해야 할 것:

- `/`
- `/login`
- `/demo`
- `/auth/callback`

완료 기준:

- 비로그인/로그인/데모 사용자의 이동이 [AUTH-SPEC.md](/Users/family/jason/taillogproduction/docs/ref/AUTH-SPEC.md)와 맞는다

### Phase 3. 온보딩

목표:

- 최소 컨텍스트를 수집해 대시보드로 보낸다

해야 할 것:

- `/onboarding/basic`
- `/onboarding/behavior`
- `/onboarding/environment`

완료 기준:

- survey 완료 여부가 리다이렉트와 프로필 기본값에 반영된다

### Phase 4. 앱 셸 4탭

목표:

- `Dashboard / Monitor / Training / Profile` 4탭 기본 골격을 만든다

해야 할 것:

- 앱 레이아웃
- 하단 탭
- route 보호
- 각 페이지의 빈 상태 / 로딩 상태

완료 기준:

- 4탭 구조가 실제로 오염 없이 이동한다

### Phase 5. 핵심 분석 루프

목표:

- `dashboard -> monitor -> analysis detail -> training`을 실제로 닫는다

해야 할 것:

- 업로드/분석 시작
- 분석 결과 저장
- 분석 상세 조회
- 훈련 추천 연결

완료 기준:

- 더미가 아닌 실제 분석 결과 1개가 끝까지 돈다

### Phase 6. 대시보드 / 자동화 가시성

목표:

- Dashboard에서 자동화 차별점을 보이게 만든다

해야 할 것:

- AI 상태 요약
- 최근 분석
- agent 알림 summary
- 리포트 보조 CTA

완료 기준:

- 첫 화면에서 “분석 앱”이 아니라 “자동화되는 케어 앱”처럼 보인다

### Phase 7. Profile / Family

목표:

- 멀티-guardian 모델을 프론트와 API에서 닫는다

해야 할 것:

- `profile`
- `profile/family`
- `profile/family/invites`
- `profile/family/approvals`

완료 기준:

- `primary_guardian / guardian / viewer` 차이가 UI와 API에서 동시에 보인다

### Phase 8. 보안 / RLS / storage

목표:

- 문서에 잠근 보안 모델을 실제 경계로 구현한다

해야 할 것:

- `dog_memberships` 기준 권한
- RLS
- private bucket
- signed URL
- raw payload 비노출

완료 기준:

- [ACCEPTANCE-CHECKLIST.md](/Users/family/jason/taillogproduction/docs/ref/ACCEPTANCE-CHECKLIST.md)의 권한/보안 항목을 통과한다

### Phase 9. Agent command / approval / audit

목표:

- 자동화를 위험하지 않게 붙인다

해야 할 것:

- `agent_commands`
- `agent_approvals`
- `agent_runs`
- `audit_logs`
- family approval UI

완료 기준:

- direct CRUD 없이 `command -> approval -> execute -> audit`가 보인다

### Phase 10. 수용 / 배포 / 파일럿 준비

목표:

- 데모 가능한 상태에서 운영 가능한 상태로 올린다

해야 할 것:

- acceptance 체크
- env 점검
- OAuth callback
- TTL / 로그 / 배포 점검
- 텔레그램 연동 여부 재판단
- 필요 시 텔레그램 오케스트레이터를 운영 자동화 레이어로 별도 연결

완료 기준:

- `ACCEPTANCE-CHECKLIST.md`
- `DEPLOY-CHECKLIST.md`
  기준으로 치명적 누락이 없다
- 텔레그램은 앱 코어 완성 이후에만 붙이며, 현재 빌드 경로의 선행 조건이 아니다

## 페이즈별 권장 문서 묶음

### P1 디자인 토큰 / 공통 셸

- `UI-SPEC.md`
- `PATTERNS.md`
- `SOURCE-MAP.md`

### P2 공개 진입 / 인증

- `ROUTE-MAP.md`
- `AUTH-SPEC.md`
- `UI-SPEC.md`

### P3 온보딩

- `ROUTE-MAP.md`
- `SCHEMA.md`
- `API-CONTRACTS.md`

### P4 앱 셸 4탭

- `ROUTE-MAP.md`
- `UI-SPEC.md`
- `ARCHITECTURE.md`

### P5 분석 루프

- `ARCHITECTURE.md`
- `SCHEMA.md`
- `API-CONTRACTS.md`
- `SOURCE-MAP.md`

### P6 Dashboard / 자동화

- `UI-SPEC.md`
- `API-CONTRACTS.md`
- `SECURITY.md`

### P7 Family

- `SCHEMA.md`
- `SECURITY.md`
- `FAMILY-API-CONTRACTS.md`
- `UI-SPEC.md`

### P8 보안 / RLS

- `SECURITY.md`
- `SCHEMA.md`
- `OFFICIAL-REFERENCES.md`
- `supabase_migration_multiguardian_security_draft.sql`

### P9 Agent workflow

- `SECURITY.md`
- `API-CONTRACTS.md`
- `FAMILY-API-CONTRACTS.md`
- `SCHEMA.md`

### P10 Acceptance / Deploy

- `ACCEPTANCE-CHECKLIST.md`
- `DEPLOY-CHECKLIST.md`
- `AUTH-SPEC.md`

## 작업 유형별 순서

### 라우트/UI 작업

1. `ROUTE-MAP.md` 확인
2. `UI-SPEC.md` 확인
3. `PATTERNS.md` 확인
4. `SOURCE-MAP.md`에서 참고 파일 확인
5. `API-CONTRACTS.md` 확인
6. 구현
7. `overview-v3.md`와 어긋나는지 검토
8. 로그인/Auth면 `/login`, `/auth/callback`, `/demo` 기준을 다시 확인
9. family 라우트면 `FAMILY-API-CONTRACTS.md`를 다시 확인
10. 토큰/CSS 변경이면 `UI-SPEC.md`의 디자인 토큰 섹션 기준으로 다시 점검

### 분석/백엔드 작업

1. `ARCHITECTURE.md` 확인
2. `SCHEMA.md` 확인
3. `PATTERNS.md` 확인
4. `SOURCE-MAP.md`에서 포즈/분석/규칙 엔진 참고 경로 확인
5. `API-CONTRACTS.md` 확인
6. `Router -> Service -> Repository` 패턴으로 구현
7. 폴백/캐시/예산 게이트 여부 검토
8. 대응되는 legacy source path를 commit/PR 설명에 남길 수 있게 기록
9. 배포 가까운 작업이면 `DEPLOY-CHECKLIST.md`와 `AUTH-SPEC.md`까지 확인

### 보안/RLS 작업

1. `SECURITY.md` 확인
2. `SCHEMA.md` 확인
3. `OFFICIAL-REFERENCES.md` 확인
4. `/Users/family/jason/taillogproduction/supabase_migration_multiguardian_security_draft.sql` 확인
5. `dog_memberships` 기준인지 검토
6. raw payload 노출 여부 재확인
7. 사업계획서의 엣지/메타데이터 프라이버시 약속과 충돌하는지 재검토
8. `ACCEPTANCE-CHECKLIST.md`의 권한/RLS 항목으로 자가 점검
9. TTL/세션/스토리지 운영은 `DEPLOY-CHECKLIST.md` 기준도 함께 확인
10. Auth/OAuth 관련이면 `AUTH-SPEC.md`를 함께 확인

## 페이즈 진행 규칙

- 한 페이즈에서 change class를 3개 넘기지 않는다.
- 한 페이즈의 목표가 UI, 스키마, 자동화를 동시에 다 바꾸기 시작하면 다시 쪼갠다.
- 각 페이즈는 `구현 완료`가 아니라 `검증 기준 충족`으로 닫는다.
- 다음 페이즈는 이전 페이즈 acceptance가 통과된 뒤 시작한다.

## 검증 게이트

가능한 범위에서 아래 순서를 따른다.

1. 문서 정합성
2. 라우트/권한 정합성
3. 타입/린트
4. 빌드
5. 수동 스모크 테스트
6. acceptance 체크

페이즈별 최소 게이트:

- P1: 토큰/공통 컴포넌트 렌더 확인
- P2: 로그인 리다이렉트 확인
- P3: 온보딩 완료 후 dashboard 이동 확인
- P4: 4탭 이동 확인
- P5: 분석 결과 1회 end-to-end 확인
- P6: dashboard에서 자동화 summary 확인
- P7: family role 차이 확인
- P8: 권한 우회 불가 확인
- P9: approval 상태 전이 확인
- P10: deploy checklist 확인

## 작업 중 금지

- `service_role`을 프론트 기준으로 설계
- `dogs.user_id`를 최종 권한 기준으로 고정
- `Analysis`, `Exercise`, `Breed`를 다시 독립 메인 탭으로 승격
- 레거시 파일을 통째로 복붙

## 공식문서 확인이 필요한 경우

- Auth / OAuth / 세션 처리
- Supabase RLS / Storage / JWT claim
- Queue / background execution

이 경우 `/Users/family/jason/taillogproduction/docs/ref/OFFICIAL-REFERENCES.md`를 먼저 확인한다.

## 구현 후 문서 반영 루프

1. 구현이 `overview-v3.md`를 깨지 않았는지 확인
2. 새 참조 경로나 패턴이 생기면 `SOURCE-MAP.md` 또는 `PATTERNS.md`에 추가
3. 새 보안 결정이면 `SECURITY.md`와 `SCHEMA.md`에 반영
4. 새 라우트면 `ROUTE-MAP.md`와 `UI-SPEC.md`에 반영
5. 마지막으로 `overview-v3.md`에 잠금이 필요한지 검토

## Taillog용 안정형 기본 루틴

매 작업마다 아래를 기본값으로 삼는다.

1. change class를 먼저 적는다
2. 이번 페이즈의 완료 기준을 한 줄로 적는다
3. 관련 문서를 읽는다
4. 구현한다
5. 검증한다
6. 문서 sync를 확인한다
7. 남은 리스크와 다음 페이즈를 남긴다

## 작업 기록 원칙

- 구현자는 작업마다 최소 1개의 참조 경로를 남긴다.
- 참조 경로가 전혀 없으면 `greenfield 구현`이라고 명시한다.
- 보안/권한 작업은 공식문서 기준을 함께 남긴다.

## 구현 후 체크

- 라우트가 `Dashboard / Monitor / Training / Profile` 4탭 구조를 오염시키지 않는가
- 로그인/Auth 흐름이 `/login`, `/auth/callback`, `/demo` 기준과 맞는가
- 공동 보호자 권한이 `primary_guardian / guardian / viewer` 기준과 맞는가
- 자동화가 direct CRUD가 아니라 command/approval/audit 구조를 따르는가
