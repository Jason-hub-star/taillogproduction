# Taillog API Agent Guide

이 파일은 `apps/api` 전용 지침이다.
루트 공통 규칙은 상위 `/Users/family/jason/taillogproduction/AGENTS.md`를 따른다.

## 먼저 읽기

1. `/Users/family/jason/taillogproduction/AGENTS.md`
2. `/Users/family/jason/taillogproduction/overview-v3.md`
3. `/Users/family/jason/taillogproduction/docs/ref/ARCHITECTURE.md`
4. `/Users/family/jason/taillogproduction/docs/ref/SCHEMA.md`
5. `/Users/family/jason/taillogproduction/docs/ref/SECURITY.md`
6. `/Users/family/jason/taillogproduction/docs/ref/API-CONTRACTS.md`
7. `/Users/family/jason/taillogproduction/docs/ref/FAMILY-API-CONTRACTS.md`
8. `/Users/family/jason/taillogproduction/docs/ref/ACCEPTANCE-CHECKLIST.md`

## 역할

- FastAPI 기반 API와 분석/자동화 백엔드 구현
- `Router -> Service -> Repository` 패턴 유지
- 멀티-guardian 권한과 agent workflow를 안전하게 구현

## API 전용 규칙

1. HTTP 진입점은 각 feature의 `router.py`에서만 받는다.
2. 상태 전이와 권한 검사는 `service.py`에 둔다.
3. DB 읽기/쓰기는 `repository.py`에 둔다.
4. `dog_memberships`를 최종 권한 기준으로 사용한다.
5. `service_role`은 서버 내부에서만 사용한다.
6. `agent`는 `command -> approval -> execute -> audit` 구조를 따른다.
7. `profile/family*` API는 `profile` feature 내부에서 family 전용 서비스로 분리한다.

## 우선 구현 순서

1. `core/config.py`, `core/db.py`, `core/audit.py`
2. `security/*`
3. `features/auth`, `features/demo`
4. `features/dashboard`, `features/monitor`, `features/analysis`, `features/training`
5. `features/profile` + family
6. `features/agent`

## 금지

- router에서 직접 DB 접근
- raw `agent_commands` payload 프론트 직접 노출 전제
- `dogs.user_id` 단독 비교로 권한 판정
- 고위험 자동화를 approval 없이 실행
