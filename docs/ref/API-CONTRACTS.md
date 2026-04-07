# Taillog API Contracts

## 목적

이 문서는 MVP 핵심 API의 request/response 계약을 잠근다.

## 공통 원칙

- 모든 응답은 `success`, `data`, `error` 계층을 일관되게 유지한다.
- 인증이 필요한 API는 세션/토큰 가드가 선행된다.
- 강아지 접근권한은 `dog_memberships` 기준으로 판정한다.
- 분석/자동화 결과는 가능한 스냅샷 형태로 반환한다.

## 공통 헤더 계약

- 인증이 필요한 요청은 `Authorization: Bearer <access_token>` 또는 SSR cookie 세션이 선행된다.
- 상태를 바꾸는 `POST`, `PATCH`, `DELETE` 요청은 `Idempotency-Key` header를 받을 수 있어야 한다.
- `Idempotency-Key`는 body 필드가 아니라 HTTP header로 받는 것을 기본 계약으로 삼는다.
- 동일한 `Idempotency-Key`를 같은 payload로 재전송하면 서버는 기존 결과를 재사용하거나 같은 결과 스냅샷을 반환한다.
- 동일한 `Idempotency-Key`를 다른 payload와 함께 재사용하면 `409 Conflict`를 반환한다.
- Taillog 정책상 idempotency dedupe window는 기본 `24시간`으로 둔다.

## 공통 상태 코드 계약

- `200 OK`: 조회 또는 재시도 요청이 정상 처리됨
- `201 Created`: 새 리소스가 생성됨
- `202 Accepted`: 비동기 작업이 queue에 수락됨
- `401 Unauthorized`: 유효한 인증 자격이 없거나 세션이 만료됨
- `403 Forbidden`: 인증은 되었지만 membership/role 권한이 부족함
- `404 Not Found`: 리소스가 없거나 존재를 숨겨야 함
- `409 Conflict`: 현재 리소스 상태와 충돌하거나 idempotency key가 다른 payload와 충돌함
- `422 Unprocessable Content`: 요청 형식은 맞지만 의미상 처리할 수 없음

## 공통 에러 응답 형태

```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "forbidden",
    "message": "You do not have access to this dog.",
    "details": null
  }
}
```

## 1. `POST /api/v1/monitor/analyze`

### 목적

영상 업로드 후 분석 작업을 시작한다.

### request

- `multipart/form-data`
- `file`
- `dog_id`
- 권장 header:
  - `Idempotency-Key`
- 선택:
  - `source`
  - `captured_at`

### response

```json
{
  "success": true,
  "data": {
    "analysis_id": "uuid",
    "session_status": "queued",
    "dog_id": "uuid"
  },
  "error": null
}
```

### 상태 코드

- `202 Accepted`: 분석 작업 큐 적재 성공
- `401 Unauthorized`: 세션 만료 또는 인증 누락
- `403 Forbidden`: 해당 `dog_id`에 대한 active membership 없음
- `409 Conflict`: 동일 `Idempotency-Key`가 다른 파일/metadata와 충돌
- `422 Unprocessable Content`: 파일 형식 또는 필수 메타데이터가 계약과 맞지 않음

## 2. `GET /api/v1/analysis/{analysis_id}`

### 목적

Analysis 상세 화면이 소비하는 결과 스냅샷을 반환한다.

### response 핵심 필드

- `analysis_id`
- `dog_id`
- `status`
- `summary`
- `scores`
- `behavior_tags`
- `risk_flags`
- `evidence`
- `coaching_preview`
- `training_recommendation`
- `alert_draft`
- `created_at`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`

## 3. `GET /api/v1/dashboard`

### 목적

Dashboard 허브가 소비하는 요약 데이터를 반환한다.

### response 핵심 필드

- `current_dog`
- `ai_status_summary`
- `recent_analysis`
- `agent_alert_preview`
- `training_recommendation`
- `report_cta`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`

## 4. `GET /api/v1/profile`

### 목적

Profile 허브가 소비하는 강아지/가족/설정 컨텍스트를 반환한다.

### response 핵심 필드

- `dog_profile`
- `health_summary`
- `environment_summary`
- `family_members`
- `notification_settings`
- `account_summary`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`

## 5. `PATCH /api/v1/profile`

### 목적

강아지 기본 정보와 환경 정보의 일반 수정.

### 권한

- `primary_guardian`
- `guardian`

단, 공유/권한/고위험 자동화 설정은 이 엔드포인트에서 수정하지 않는다.

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`
- `409 Conflict`: 보호된 컬럼 변경 시도 또는 현재 상태와 충돌
- `422 Unprocessable Content`

## 6. `POST /api/v1/profile/survey-advanced`

### 목적

심화 survey 입력 저장 및 추천 정밀도 갱신.

### request 핵심 필드

- `dog_id`
- `triggers`
- `health_flags`
- `training_history`
- `energy_level`
- `reward_preferences`
- `guardian_goal`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`
- `422 Unprocessable Content`

## 7. `POST /api/v1/demo/session`

### 목적

심사위원용 프리셋 세션 발급.

### response 핵심 필드

- `demo_session_token`
- `expires_at`
- `redirect_to`

### 상태 코드

- `201 Created`
- `429 Too Many Requests`: 데모 발급 제한 초과

### 운영 계약

- Taillog 데모 세션 TTL은 기본 `8시간`이다.
- 이 TTL은 Supabase 기본 세션 수명이 아니라 Taillog 앱 정책이다.
- `redirect_to`는 `/dashboard` 또는 데모 첫 진입 경로처럼 앱 내부 경로만 반환한다.

## 8. `POST /api/v1/agent/evaluate`

### 목적

자동화 에이전트가 제한된 명령 또는 평가 요청을 생성한다.

### request 핵심 필드

- `dog_id`
- `command_type`
- `payload`
- 권장 header:
  - `Idempotency-Key`

### response 핵심 필드

- `command_id`
- `approval_state`
- `status`

### 상태 코드

- `202 Accepted`
- `401 Unauthorized`
- `403 Forbidden`
- `409 Conflict`: 동일 `Idempotency-Key`가 다른 payload와 충돌
- `422 Unprocessable Content`

## 잠금 원칙

- raw `agent_commands` 전체 payload는 프론트에 직접 반환하지 않는다.
- `profile` API는 `dog_notification_settings`의 고위험 필드를 직접 수정하지 않는다.
- `analysis` 응답은 화면 계약을 우선하고 내부 모델 세부를 노출하지 않는다.

## 에러 코드 표준

### 기본 원칙

- HTTP status는 transport/권한/상태 충돌의 큰 분류다.
- `error.code`는 프론트, 로그, 에이전트가 같은 의미로 해석할 수 있는 앱 계약이다.
- 같은 상황에서 엔드포인트마다 다른 `error.code`를 만들지 않는다.
- FastAPI 구현에서는 `HTTPException` 또는 공통 예외 핸들러를 통해 일관된 JSON 형태를 유지한다.

### 권장 status -> code 매핑

| HTTP status | `error.code` | 의미 | 대표 상황 |
|------------|--------------|------|----------|
| `400` | `bad_request` | 잘못된 일반 요청 | 필수 query/body 구조 자체가 틀림 |
| `401` | `unauthenticated` | 인증 없음/세션 만료 | access token 없음, demo 세션 만료 |
| `403` | `membership_required` | 강아지 접근권한 없음 | active membership 없음 |
| `403` | `primary_guardian_required` | 더 높은 role 필요 | 초대 생성, 역할 변경, approval 승인 |
| `403` | `approval_scope_denied` | approval 범위 부족 | guardian이 approve/reject 시도 |
| `404` | `resource_not_found` | 리소스 없음 또는 숨김 | analysis/invite/approval 없음 |
| `409` | `idempotency_conflict` | 같은 key에 다른 payload | 상태 변경 API 재시도 충돌 |
| `409` | `invite_already_exists` | 이미 살아 있는 초대/멤버십 | 같은 dog에 invite 중복 |
| `409` | `membership_state_conflict` | membership 상태 충돌 | 이미 left/revoked 상태 전환 |
| `409` | `primary_guardian_transfer_required` | successor 없이 leave 불가 | primary_guardian self-leave |
| `409` | `approval_state_conflict` | 이미 승인/거절/실행됨 | approval 중복 처리 |
| `422` | `validation_failed` | semantic validation 실패 | 허용되지 않는 role/status 값 |
| `422` | `unsupported_media` | 지원하지 않는 파일/입력 | monitor 분석 파일 형식 오류 |
| `429` | `rate_limited` | 과도한 요청 | demo session 발급 제한 |
| `500` | `internal_error` | 서버 내부 예외 | 예기치 못한 처리 실패 |
| `503` | `service_unavailable` | 일시적 불가 | 분석 워커/외부 의존성 장애 |

### 엔드포인트별 우선 code

#### `POST /api/v1/monitor/analyze`

- `unauthenticated`
- `membership_required`
- `unsupported_media`
- `validation_failed`
- `idempotency_conflict`

#### `PATCH /api/v1/profile`

- `unauthenticated`
- `membership_required`
- `primary_guardian_required`
- `membership_state_conflict`
- `validation_failed`

#### `POST /api/v1/profile/family/invites`

- `unauthenticated`
- `primary_guardian_required`
- `invite_already_exists`
- `validation_failed`

#### `PATCH /api/v1/profile/family/members/{membership_id}`

- `unauthenticated`
- `primary_guardian_required`
- `resource_not_found`
- `membership_state_conflict`
- `validation_failed`

#### `POST /api/v1/profile/family/members/{membership_id}/leave`

- `unauthenticated`
- `resource_not_found`
- `primary_guardian_transfer_required`
- `membership_state_conflict`

#### `POST /api/v1/profile/family/approvals/{approval_id}/approve`

- `unauthenticated`
- `primary_guardian_required`
- `resource_not_found`
- `approval_state_conflict`

#### `POST /api/v1/agent/evaluate`

- `unauthenticated`
- `membership_required`
- `validation_failed`
- `idempotency_conflict`

### 구현 메모

- `403`과 `404`를 섞어 쓰지 않는다.
- 권한은 있는데 상태가 충돌하면 `409`를 우선 사용한다.
- 요청 형식은 맞지만 business rule에 맞지 않으면 `422`를 사용한다.
- `error.message`는 사용자 친화적으로, `error.code`는 기계 친화적으로 유지한다.

## 공식 근거

- Supabase SSR Next.js: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, cookie 기반 SSR 클라이언트  
  <https://supabase.com/docs/guides/auth/server-side/creating-a-client?queryGroups=framework&framework=nextjs>
- FastAPI `HTTPException` 및 validation error handling  
  <https://fastapi.tiangolo.com/tutorial/handling-errors/>
- RFC 9110: `401`, `403`, `404`, `409`, `422` 의미  
  <https://datatracker.ietf.org/doc/html/rfc9110>
- IETF Idempotency-Key header field 초안  
  <https://www.ietf.org/archive/id/draft-ietf-httpapi-idempotency-key-header-07.html>
