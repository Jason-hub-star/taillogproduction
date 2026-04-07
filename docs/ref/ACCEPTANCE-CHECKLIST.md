# Taillog Acceptance Checklist

## 목적

이 문서는 라우트, 권한, 데모, 보안의 최소 수용 기준을 체크리스트로 잠근다.

## 1. 공개 진입 / Auth

- [ ] `/`는 랜딩으로 보인다.
- [ ] `/login`은 일반 로그인 전용이다.
- [ ] `/auth/callback`은 리다이렉트 전용으로 동작한다.
- [ ] `/demo`는 프리셋 세션으로 바로 진입한다.
- [ ] 비로그인 사용자가 보호 라우트에 들어가면 `/login`으로 이동한다.
- [ ] 일반 로그인 사용자는 survey 상태에 따라 onboarding 또는 dashboard로 이동한다.

## 2. IA / 라우트

- [ ] 메인 탭은 `Dashboard / Monitor / Training / Profile` 4개다.
- [ ] `Analysis`, `Report`는 상세 라우트로만 접근한다.
- [ ] `Breed`, `Exercise`, `Coaching`, `Settings`는 독립 메인 탭이 아니다.
- [ ] 가족 관리 라우트는 `profile/family*` 상세 흐름으로 유지된다.

## 3. Dashboard

- [ ] 현재 강아지 컨텍스트가 가장 먼저 보인다.
- [ ] AI 상태 요약이 첫 화면에서 보인다.
- [ ] 최근 분석 결과가 보인다.
- [ ] 자동화 에이전트 알림이 보인다.
- [ ] 분석 시작 CTA가 명확하다.

## 4. Monitor / Analysis / Training

- [ ] Monitor는 촬영/업로드와 분석 시작 중심이다.
- [ ] Analysis는 결론과 액션이 상단에 온다.
- [ ] 대표 프레임 + 포즈 오버레이가 evidence로 보인다.
- [ ] Training은 오늘의 훈련과 이어서 하기가 상단에 온다.
- [ ] Exercise는 Training 내부 요약 블록으로 소비된다.

## 5. 멀티-guardian 권한

- [ ] `viewer`는 읽기만 가능하다.
- [ ] `guardian`은 `behavior_logs`, `dog_env` 일반 수정이 가능하다.
- [ ] `guardian`은 초대/권한 변경/고위험 자동화 정책 변경을 할 수 없다.
- [ ] `primary_guardian`만 가족 초대/역할 변경이 가능하다.
- [ ] membership 제거 후 접근이 차단된다.

## 6. 자동화 / agent

- [ ] 자동화는 `command -> approval -> execute -> audit` 구조를 따른다.
- [ ] raw `agent_commands` payload는 프론트에 직접 노출되지 않는다.
- [ ] 고위험 작업은 approval 상태를 가진다.
- [ ] `idempotency_key`가 중복 실행 방지에 사용된다.

## 7. Storage / privacy / RLS

- [ ] 사용자 데이터 테이블은 RLS 기본이다.
- [ ] `service_role`은 서버 내부에서만 사용한다.
- [ ] 원본 영상은 `private bucket + signed URL + TTL` 기준을 따른다.
- [ ] 권한 판정은 `dog_memberships` 기준이다.
- [ ] `dogs.user_id` 단독 비교는 최종 권한 기준이 아니다.

## 8. 문서 정합성

- [ ] 구현 전 `overview-v3.md`와 `docs/ref`를 먼저 읽는다.
- [ ] 새 소스 참조가 생기면 `SOURCE-MAP.md`를 갱신한다.
- [ ] 새 보안 결정이 생기면 `SECURITY.md`와 `SCHEMA.md`를 같이 갱신한다.
- [ ] 새 라우트가 생기면 `ROUTE-MAP.md`와 `UI-SPEC.md`를 같이 갱신한다.
