# Taillog Family API Contracts

## 목적

이 문서는 가족 공동관리와 approval 흐름의 API 계약을 잠근다.

## 공통 원칙

- 권한 판정은 `dog_memberships` 기준이다.
- `primary_guardian`만 초대, 역할 변경, 타인 제거, 고위험 승인 정책 변경을 수행한다.
- `guardian`은 self-leave를 요청할 수 있으나 self role escalation은 금지한다.
- raw approval/command payload는 summary 중심으로만 노출한다.

## 공통 헤더 계약

- 인증이 필요한 family API는 `Authorization: Bearer <access_token>` 또는 SSR cookie 세션이 선행된다.
- 상태를 바꾸는 `POST`, `PATCH` family API는 `Idempotency-Key` header를 받을 수 있어야 한다.
- 같은 `Idempotency-Key`와 같은 payload의 재시도는 기존 결과를 재사용한다.
- 같은 `Idempotency-Key`와 다른 payload 조합은 `409 Conflict`로 처리한다.

## 공통 상태 코드 계약

- `200 OK`
- `201 Created`
- `401 Unauthorized`: 인증 누락/세션 만료
- `403 Forbidden`: membership/role 부족
- `404 Not Found`: 초대/승인/멤버십이 없거나 숨겨야 함
- `409 Conflict`: 이미 처리된 초대, 이미 종료된 approval, successor 없는 primary self-leave 등 현재 상태 충돌
- `422 Unprocessable Content`: 허용되지 않는 role/status 값 또는 필수 필드 누락

## 1. `GET /api/v1/profile/family`

### 목적

현재 강아지의 가족 구성원과 역할 요약을 반환한다.

### response 핵심 필드

- `dog_id`
- `members[]`
  - `user_id`
  - `display_name`
  - `role`
  - `status`
  - `joined_at`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`

## 2. `POST /api/v1/profile/family/invites`

### 목적

가족 초대를 생성한다.

### 권한

- `primary_guardian`

### request 핵심 필드

- `dog_id`
- `invitee`
- `role`
- 권장 header:
  - `Idempotency-Key`

### response 핵심 필드

- `invite_id`
- `status`
- `expires_at`

### 상태 코드

- `201 Created`
- `401 Unauthorized`
- `403 Forbidden`
- `409 Conflict`: 이미 active membership이 있거나 동일 invite가 살아 있음
- `422 Unprocessable Content`

## 3. `GET /api/v1/profile/family/invites`

### 목적

대기 중인 초대 목록을 조회한다.

### 권한

- `primary_guardian`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`

## 4. `POST /api/v1/profile/family/invites/{invite_id}/accept`

### 목적

초대 수락 처리.

### 권한

- 초대 수신자 본인

### response 핵심 필드

- `membership_id`
- `dog_id`
- `role`
- `status`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `409 Conflict`: 이미 수락/철회/만료된 초대

## 5. `POST /api/v1/profile/family/invites/{invite_id}/revoke`

### 목적

초대 취소.

### 권한

- `primary_guardian`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `409 Conflict`: 이미 처리된 초대

## 6. `PATCH /api/v1/profile/family/members/{membership_id}`

### 목적

멤버 역할 변경 또는 상태 변경.

### 권한

- `primary_guardian`

### request 핵심 필드

- 선택:
  - `role`
  - `status`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `409 Conflict`: 현재 membership 상태와 충돌
- `422 Unprocessable Content`

## 7. `POST /api/v1/profile/family/members/{membership_id}/leave`

### 목적

본인 self-leave 처리.

### 권한

- 해당 membership의 본인

### 잠금 원칙

- `primary_guardian` self-leave는 다른 `active primary_guardian`이 없는 경우 바로 허용하지 않는다.
- 이 경우 먼저 위임 또는 강아지 관리 종료 절차를 요구한다.

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `409 Conflict`: successor 없는 `primary_guardian` self-leave

## 8. `GET /api/v1/profile/family/approvals`

### 목적

가족/자동화 관련 승인 대기 목록 조회.

### 권한

- `primary_guardian`
- 선택적으로 `guardian` summary read

### response 핵심 필드

- `approval_id`
- `dog_id`
- `command_type`
- `summary`
- `status`
- `created_at`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`

## 9. `POST /api/v1/profile/family/approvals/{approval_id}/approve`

### 목적

고위험 작업 승인.

### 권한

- `primary_guardian`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `409 Conflict`: 이미 승인/거절/실행된 approval

## 10. `POST /api/v1/profile/family/approvals/{approval_id}/reject`

### 목적

고위험 작업 거절.

### 권한

- `primary_guardian`

### 상태 코드

- `200 OK`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `409 Conflict`: 이미 승인/거절/실행된 approval

## 잠금 원칙

- `guardian`은 family membership을 직접 추가/변경/제거할 수 없다.
- `viewer`는 family API를 read-only 범위로만 소비한다.
- approval 상세는 summary 중심으로 노출하고 raw command payload는 노출하지 않는다.

## 공식 근거

- RFC 9110: `403`, `404`, `409`, `422` 의미  
  <https://datatracker.ietf.org/doc/html/rfc9110>
- IETF Idempotency-Key header field 초안  
  <https://www.ietf.org/archive/id/draft-ietf-httpapi-idempotency-key-header-07.html>
- FastAPI `HTTPException` 및 validation error handling  
  <https://fastapi.tiangolo.com/tutorial/handling-errors/>
