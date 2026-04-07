# Taillog Security

## 목적

이 문서는 멀티-guardian, RLS, agent 보안을 작업 가능한 수준으로 요약한다.

## 핵심 잠금

- 모든 사용자 데이터 테이블은 RLS 기본
- `service_role`은 서버 내부 전용
- exposed schema 최소화
- internal logs / raw payload / reasoning은 `private` schema 우선
- summary view 우선, raw table direct expose 지양
- 민감 테이블은 `FORCE ROW LEVEL SECURITY` 후보로 관리

## 멀티-guardian

역할:

- `primary_guardian`
- `guardian`
- `viewer`

원칙:

- 강아지당 `active primary_guardian`은 1명만 허용
- `behavior_logs`는 guardian writable 유지
- `dog_env`는 guardian writable 유지
- `dogs` 핵심 수정은 primary_guardian
- `dog_notification_settings`는 primary_guardian
- 초대/역할 변경/외부 공유/승인은 primary_guardian

## Storage / privacy

- 원본 영상은 `private bucket + signed URL + TTL` 기본
- 장기 보관은 메타데이터 우선
- 사업계획서의 장기 방향은 `엣지에서 메타데이터 추출 후 클라우드 최소 보관`
- 현재 웹 MVP는 업로드 기반이므로 `원본 최소 보관`으로 해석
- membership 제거 직후 권한 판정은 JWT 캐시보다 DB 조회를 우선
- raw payload, reasoning, ingest metadata는 프론트 direct expose 금지
- 외부 공유 리포트는 서버 route에서 exact `share_token` 검증으로만 노출하고, anon direct table select는 두지 않는다

## membership 상태 규칙

- `active` membership만 유효 권한으로 간주
- self leave는 제한적으로 허용할 수 있으나 역할 승격은 self-service 금지
- 타인 제거와 역할 변경은 primary_guardian만 허용

## agent 보안

구조:

`agent -> command -> worker -> approval -> execute -> audit`

금지:

- direct broad CRUD
- raw `agent_commands` direct expose
- agent에 `service_role` 직접 부여

## RLS 체크 포인트

- `dogs.user_id`를 최종 권한 기준으로 사용하지 않기
- `dog_memberships`의 `active membership` 기준 유지
- `dog_memberships` self-insert는 새로 만든 본인 dog에 대한 첫 `primary_guardian` 등록으로만 제한
- `dog_env`, `behavior_logs`만 guardian writable 예외
- `dog_notification_settings`, 초대, 권한 변경은 primary_guardian 유지

## approvals

- `agent_approvals` 조회는 관련 강아지 멤버에게 제한 노출
- 승인/거절은 기본적으로 primary_guardian
- worker만 executed 상태를 확정

## 보안 검증 테스트

`supabase/tests/`에 191건의 SQL 테스트로 다음을 자동 검증한다:

- **RLS 활성화**: public 18테이블 전체 RLS ON 확인
- **FORCE RLS**: dogs, dog_memberships, dog_invites, agent_commands, agent_approvals (service_role도 정책 적용)
- **정책 수**: 테이블별 정책 수 정확성 (agent_commands 0개 = service_role only 등)
- **anon 차단**: public 스키마에 anon 바인딩 정책 0개
- **private 접근**: anon/authenticated에 private 스키마 직접 USAGE 없음
- **GRANT**: RLS 헬퍼에 authenticated EXECUTE만, api 뷰에 authenticated SELECT만
- **데이터 무결성**: FK CASCADE, UNIQUE 위반, CHECK 위반, Enum 거부, 복합 FK 일관성
- **one_active_primary**: 같은 dog에 active primary_guardian 2명 차단 (UNIQUE partial index)

실행: `bash supabase/tests/run-all.sh`

## 실제 참고 자료

- SQL 초안: `/Users/family/jason/taillogproduction/supabase_migration_multiguardian_security_draft.sql`
- 근거 노트: `/Users/family/jason/taillogproduction/overview-change-notes.md`
- 상위 SSOT: `/Users/family/jason/taillogproduction/overview-v3.md`
- 공식문서 링크: `/Users/family/jason/taillogproduction/docs/ref/OFFICIAL-REFERENCES.md`
