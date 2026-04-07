# Taillog Schema

## 목적

이 문서는 데이터 모델과 구현 기준 스키마를 요약한다.

## 명칭 변경 이력

- `users` → `profiles` (2026-04-07): Supabase auth.users와 혼동 방지. `profiles(id)` = `auth.users(id)` FK.
- `agent_logs` → 폐지 (2026-04-07): `agent_runs` (실행 기록) + `audit_logs` (감사) + `private.agent_reasoning_logs` (판단 근거)로 분리.

## 테이블 목록

### public 스키마 (API 노출)

**Core (Phase 4)**
- `profiles` — auth.users 확장, 온보딩 상태
- `dogs` — 강아지 기본 정보
- `dog_env` — 생활환경 (온보딩 2~3단계)
- `dog_memberships` — 강아지-사용자 권한 진실값
- `user_settings` — 개인 알림/AI 설정

**Behavior & Analysis (Phase 6)**
- `behavior_logs` — ABC 모델 행동 기록
- `pose_sessions` — 포즈 분석 세션 (Pass 1 입력)
- `pose_keypoints` — 프레임별 키포인트 (Pass 1 산출)
- `muscle_analysis` — 근육/자세 점수 (Pass 1 산출)
- `behavior_analysis` — 행동 분석 결과 9요소 (Pass 2 산출)
- `reports` — 리포트 출력/공유

**Family (Phase 8)**
- `dog_invites` — 공동관리 초대 토큰
- `dog_notification_settings` — 강아지 공용 자동화 설정

**Notification (Phase 7)**
- `agent_notifications` — 자동화 알림

**Automation (Phase 10)**
- `agent_commands` — 자동화 요청 원본 (raw payload 비노출)
- `agent_runs` — 실제 실행 기록
- `agent_approvals` — 고위험 작업 승인
- `audit_logs` — 감사 로그

### private 스키마 (API 비노출)

- `private.agent_reasoning_logs` — 자동화 판단 근거
- `private.video_ingest_jobs` — 영상 수집/정리 작업
- `private.idempotency_keys` — 범용 멱등성 저장소 (24시간 dedupe)
- `private.demo_sessions` — 데모 세션 TTL/rate-limit/revoke 추적

### api 스키마 (보안 뷰)

- `api.my_dogs` — 내 강아지 목록 (role 포함)
- `api.agent_command_summaries` — agent_commands 요약 (payload 비노출)

## 권한 기준

```
auth.users → profiles → dog_memberships → dogs
```

- 권한의 최종 진실값은 `dog_memberships`
- `profiles(id)` = `auth.users(id)` (Supabase 공식 패턴)
- 기존 `dogs.user_id` 단일 소유자 모델은 폐지, `primary_guardian_user_id` 편의 브릿지만 유지

## 핵심 원칙

- 권한의 최종 진실값은 `dog_memberships`
- 강아지당 `active primary_guardian`은 1명만 허용
- `user_settings`(개인)와 `dog_notification_settings`(공용) 분리
- raw automation payload는 direct expose 금지 → `api.agent_command_summaries` 뷰 사용
- `behavior_logs`와 `dog_env`는 가족 사용성을 위해 guardian writable 유지
- `dogs` 핵심 수정, 초대/권한 변경, 자동화 핵심 설정은 primary_guardian 기준
- RLS 성능: `(select auth.uid())` 래핑 필수
- RLS 헬퍼: `private.is_active_dog_member()`, `private.has_dog_role()` 사용

## 테이블별 잠금 메모

### `profiles`

- 읽기/수정: 본인만 (`(select auth.uid()) = id`)
- 자동 생성: `on_auth_user_created` trigger

### `dogs`

- 읽기: active membership
- 핵심 수정: primary_guardian
- INSERT: `primary_guardian_user_id = auth.uid()` 조건의 본인 강아지 등록만 허용

### `dog_env`

- 읽기: active membership
- 수정: guardian, primary_guardian
- 건강 민감 필드 확대 시 분리 테이블 후보

### `behavior_logs`

- 읽기: active membership
- 작성/수정: guardian 허용

### `dog_notification_settings`

- 읽기: active membership
- 수정: primary_guardian

### `agent_commands`

- 생성: agent/API (service_role)
- 사용자 조회: `api.agent_command_summaries` 뷰
- raw payload: private 취급

## 테이블 책임 메모

| 테이블 | 책임 |
|--------|------|
| `profiles` | auth.users 확장, 온보딩 상태 추적 |
| `dog_memberships` | 강아지-사용자 권한 진실값 |
| `dog_invites` | 공동관리 초대 상태 |
| `dog_notification_settings` | 강아지 단위 공용 자동화/알림 설정 |
| `agent_commands` | 자동화 요청 원본 |
| `agent_runs` | 실제 실행 기록 |
| `agent_approvals` | 승인 상태 |
| `audit_logs` | 사용자/워커/에이전트 감사로그 |
| `private.idempotency_keys` | 범용 멱등성 (family invite, profile patch 등) |
| `private.demo_sessions` | 데모 TTL/rate-limit/revoke |

## 권한 해석 메모

- `behavior_logs`, `dog_env`는 guardian writable 유지
- `dogs`, `dog_notification_settings`, membership role/status 변경은 primary_guardian 전용
- `behavior_analysis`, `reports`는 read-many / write-internal 기본선
- 외부 공유 리포트는 서버 route의 exact `share_token` 조회로만 노출하고, anon direct table select는 두지 않는다

## API → 테이블 매핑

| API | 주 읽기 테이블 | 주 쓰기 테이블 | 비고 |
|-----|---------------|---------------|------|
| `GET /api/v1/dashboard` | `dogs`, `dog_memberships`, `behavior_analysis`, `reports`, `agent_notifications` | 없음 | `api.agent_command_summaries` 뷰 사용 |
| `POST /api/v1/monitor/analyze` | `dogs`, `dog_memberships` | `pose_sessions`, `behavior_analysis`, `private.video_ingest_jobs`, `audit_logs` | `private.idempotency_keys` 체크 |
| `GET /api/v1/analysis/{analysis_id}` | `behavior_analysis`, `pose_sessions`, `reports`, `dogs`, `dog_memberships` | 없음 | evidence는 summary 중심 |
| `GET /api/v1/profile` | `dogs`, `dog_env`, `dog_memberships`, `dog_notification_settings`, `user_settings` | 없음 | 가족/설정 허브 |
| `PATCH /api/v1/profile` | `dogs`, `dog_env`, `dog_memberships` | `dogs`, `dog_env`, `audit_logs` | `private.idempotency_keys` 체크 |
| `POST /api/v1/profile/survey-advanced` | `dogs`, `dog_memberships` | `dog_env`, `user_settings`, `audit_logs` | survey snapshot 저장 |
| `POST /api/v1/demo/session` | 프리셋 dog seed | `private.demo_sessions`, `audit_logs` | TTL 8시간, rate limit |
| `POST /api/v1/agent/evaluate` | `dogs`, `dog_memberships` | `agent_commands`, `agent_approvals`, `audit_logs` | raw payload는 private |
| `GET /api/v1/profile/family` | `dog_memberships`, `dogs` | 없음 | family summary |
| `POST /api/v1/profile/family/invites` | `dog_memberships`, `dogs` | `dog_invites`, `audit_logs` | `private.idempotency_keys` 체크 |
| `POST /api/v1/profile/family/invites/{invite_id}/accept` | `dog_invites` | `dog_memberships`, `dog_invites`, `audit_logs` | invite 상태 전이 |
| `PATCH /api/v1/profile/family/members/{membership_id}` | `dog_memberships` | `dog_memberships`, `audit_logs` | role/status 변경 |
| `GET /api/v1/profile/family/approvals` | `agent_approvals`, `agent_commands`, `dogs`, `dog_memberships` | 없음 | summary view 우선 |
| `POST /api/v1/profile/family/approvals/{approval_id}/approve` | `agent_approvals` | `agent_approvals`, `agent_runs`, `audit_logs` | worker 실행 |

## JSONB 필드 구조 계약

### `behavior_analysis.scores`
```json
{
  "stress": { "value": 72, "label": "높음", "trend": "up" },
  "activity": { "value": 45, "label": "보통", "trend": "stable" },
  "stability": { "value": 61, "label": "보통", "trend": "down" }
}
```

### `behavior_analysis.risk_flags`
```json
[{ "level": "high", "description": "분리불안 징후", "evidence_ref": "frame_42" }]
```

### `behavior_analysis.evidence`
```json
{
  "representative_frames": [{ "frame_number": 42, "url": "...", "overlay_url": "..." }],
  "key_moments": [{ "timestamp_ms": 12400, "description": "과도한 핥기 행동" }]
}
```

### `behavior_analysis.training_recommendation`
```json
{ "curriculum_id": "uuid", "reason": "분리불안 완화 훈련 권장", "priority": "high" }
```

### `behavior_analysis.alert_draft`
```json
{ "type": "anomaly", "severity": "high", "message": "...", "suggested_actions": ["..."] }
```

## 대용량 관리 계획 (Phase 10+)

- `pose_keypoints`: created_at 기준 월별 range partitioning
- `audit_logs`: created_at 기준 월별 range partitioning
- `private.agent_reasoning_logs`: 90일 TTL + pg_cron 자동 정리
- `private.idempotency_keys`: 24시간 TTL + pg_cron 정리

## 미래 후보 테이블

- `training_progress` / `training_sessions`: Training 탭 반복 사용 흐름 시 필요
- `analysis_artifacts`: 대표 프레임/오버레이/썸네일 메타 분리 시 필요

## TypeScript 타입 생성 규칙

- 명령어: `supabase gen types typescript --project-id qufjlveukaoiokhpkhwj --schema public,api`
- 출력: `apps/web/src/lib/supabase/database.types.ts` (git 커밋 대상)
- 제네릭 주입: `client.ts`, `server.ts`, `middleware.ts` 3곳에 `<Database>` 주입
- turbo 체인: `gen-types → typecheck → build` (타입 없이 빌드 불가)
- 타입 속성명 = DB 컬럼명 (snake_case 유지, camelCase 변환 금지)
- Python(FastAPI)은 SQLAlchemy 모델로 자체 관리

## 스키마 검증 테스트

`supabase/tests/` 디렉토리에 SQL 기반 검증 스위트가 있다.

| 파일 | 테스트 수 | 범위 |
|------|----------|------|
| `00_schema_validation.sql` | 140 | 테이블/뷰 존재, 제약조건(FK/UNIQUE/CHECK/NOT NULL), Enum 9종+값 수, 인덱스 16개, 트리거 12개, 함수 5개, RLS 활성화/FORCE, 정책 수, anon 차단, private 접근, GRANT, security_invoker |
| `02_data_integrity.sql` | 51 | FK CASCADE, CHECK 위반, UNIQUE 위반, 트리거 바인딩, Enum 거부, FK 미존재 참조+RESTRICT, 복합 FK 일관성, 멱등성/데모 TTL, purge 함수, DEFAULT 값, security_invoker |

실행: `bash supabase/tests/run-all.sh`
- 데이터 무결성 테스트는 `BEGIN → ROLLBACK`으로 감싸서 DB에 잔존 데이터 없음

## 구현 파일

- 마이그레이션: `supabase/migrations/20260407000000_initial_schema.sql`
- 테스트: `supabase/tests/` (191건)
- 상위 SSOT: `overview-v3.md`
- 보안 세부: `docs/ref/SECURITY.md`
- 폐기 초안: `docs/archive/supabase_migration_multiguardian_security_draft.sql`
