# Taillog Schema

## 목적

이 문서는 데이터 모델과 구현 기준 스키마를 요약한다.

## 유지 테이블

- `users`
- `dogs`
- `dog_env`
- `behavior_logs`
- `user_settings`
- `pose_sessions`
- `pose_keypoints`
- `muscle_analysis`
- `behavior_analysis`
- `reports`
- `agent_notifications`
- `agent_logs`

## 추가 테이블

- `dog_memberships`
- `dog_invites`
- `dog_notification_settings`
- `agent_commands`
- `agent_runs`
- `agent_approvals`
- `audit_logs`

## 권한 기준

기존:

`users -> dogs`

최신:

`users -> dog_memberships -> dogs`

## 핵심 원칙

- 권한의 최종 진실값은 `dog_memberships`
- `user_settings`와 `dog_notification_settings` 분리
- raw automation payload는 direct expose 금지
- `behavior_logs`와 `dog_env`는 가족 사용성을 위해 guardian writable 유지
- `dogs` 핵심 수정, 초대/권한 변경, 자동화 핵심 설정은 primary_guardian 기준
- `agent_commands`는 raw table 직접 노출 대신 summary view 우선

## 테이블별 잠금 메모

### `dogs`

- 읽기: active membership
- 핵심 수정: primary_guardian

### `dog_env`

- 읽기: active membership
- 일반 수정: guardian 허용
- 건강 민감 필드 확대 시 분리 테이블 후보

### `behavior_logs`

- 읽기: active membership
- 작성/수정: guardian 허용

### `dog_notification_settings`

- 읽기: active membership
- 수정: primary_guardian

### `agent_commands`

- 생성: agent/API
- 사용자 조회: summary view
- raw payload: private 경로 우선

## 테이블 책임 메모

| 테이블 | 책임 |
|--------|------|
| `dog_memberships` | 강아지-사용자 권한 진실값 |
| `dog_invites` | 공동관리 초대 상태 |
| `dog_notification_settings` | 강아지 단위 공용 자동화/알림 설정 |
| `agent_commands` | 자동화 요청 원본 |
| `agent_runs` | 실제 실행 기록 |
| `agent_approvals` | 승인 상태 |
| `audit_logs` | 사용자/워커/에이전트 감사로그 |

## 권한 해석 메모

- `behavior_logs`, `dog_env`는 guardian writable 유지
- `dogs`, `dog_notification_settings`, membership role/status 변경은 primary_guardian 전용
- `behavior_analysis`, `reports`는 read-many / write-internal 기본선

## API -> 테이블 매핑

| API | 주 읽기 테이블 | 주 쓰기 테이블 | 비고 |
|-----|---------------|---------------|------|
| `GET /api/v1/dashboard` | `dogs`, `dog_memberships`, `behavior_analysis`, `reports`, `agent_notifications` | 없음 | raw `agent_logs` 직접 노출 금지 |
| `POST /api/v1/monitor/analyze` | `dogs`, `dog_memberships` | `pose_sessions`, `behavior_analysis`, `private.video_ingest_jobs`, `audit_logs` | 원본 파일은 private bucket 기준 |
| `GET /api/v1/analysis/{analysis_id}` | `behavior_analysis`, `pose_sessions`, `reports`, `dogs`, `dog_memberships` | 없음 | evidence는 summary 중심 |
| `GET /api/v1/profile` | `dogs`, `dog_env`, `dog_memberships`, `dog_notification_settings`, `user_settings` | 없음 | 가족/설정 허브 |
| `PATCH /api/v1/profile` | `dogs`, `dog_env`, `dog_memberships` | `dogs`, `dog_env`, `audit_logs` | `dog_notification_settings` 고위험 필드 제외 |
| `POST /api/v1/profile/survey-advanced` | `dogs`, `dog_memberships` | `dog_env`, `user_settings`, `audit_logs` | survey snapshot 저장 |
| `POST /api/v1/demo/session` | 프리셋 dog seed, demo actor/session store | demo session store, `audit_logs` | 운영 구현은 app/session 계층 |
| `POST /api/v1/agent/evaluate` | `dogs`, `dog_memberships` | `agent_commands`, `agent_approvals`, `audit_logs` | raw payload는 private 취급 |
| `GET /api/v1/profile/family` | `dog_memberships`, `dogs` | 없음 | family summary |
| `POST /api/v1/profile/family/invites` | `dog_memberships`, `dogs` | `dog_invites`, `audit_logs` | `primary_guardian` 전용 |
| `POST /api/v1/profile/family/invites/{invite_id}/accept` | `dog_invites` | `dog_memberships`, `dog_invites`, `audit_logs` | invite 상태 전이 |
| `PATCH /api/v1/profile/family/members/{membership_id}` | `dog_memberships` | `dog_memberships`, `audit_logs` | role/status 변경 |
| `GET /api/v1/profile/family/approvals` | `agent_approvals`, `agent_commands`, `dogs`, `dog_memberships` | 없음 | summary view 우선 |
| `POST /api/v1/profile/family/approvals/{approval_id}/approve` | `agent_approvals` | `agent_approvals`, `agent_runs`, `audit_logs` | worker 실행으로 이어짐 |

## 구현 초안

- SQL 초안: `/Users/family/jason/taillogproduction/supabase_migration_multiguardian_security_draft.sql`
- 상위 SSOT: `/Users/family/jason/taillogproduction/overview-v3.md`
- 보안 세부: `/Users/family/jason/taillogproduction/docs/ref/SECURITY.md`
