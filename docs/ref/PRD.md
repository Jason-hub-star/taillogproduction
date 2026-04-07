# Taillog PRD

## 역할

이 문서는 제품 범위와 화면 책임을 빠르게 이해하기 위한 압축 PRD다.
상위 결정은 `/Users/family/jason/taillogproduction/overview-v3.md`를 따른다.

## 제품 한 줄 정의

Taillog는 반려견 영상을 분석해 상태를 요약하고, 자동화 에이전트가 코칭과 다음 행동을 제안하며, 가족이 함께 관리할 수 있도록 설계된 웹 MVP다.

## MVP 핵심 축

1. `Dashboard`
2. `Monitor`
3. `Analysis Detail`
4. `Training`
5. `Profile`
6. `Automation`
7. `Multi-Guardian Security`

## 지금 구현하는 것

- 공개 랜딩
- `/login`
- `/demo`
- 1차 필수 survey 3-step
- 영상 업로드 기반 분석
- 자동화 결과가 보이는 Dashboard
- Analysis -> Training 연결
- 가족 공동관리 권한 모델

## 지금 구현하지 않는 것

- 실제 카카오/텔레그램 발송 필수화
- 텔레그램 오케스트레이터 본 연결
- 하드웨어 실연동 필수화
- 네이티브 앱 완성
- B2B 운영 콘솔 본 구현

운영 메모:

- 텔레그램은 현재 MVP 필수 요소가 아니다.
- 앱 코어 완성 후 운영 자동화 레이어로 별도 연결한다.

## 기본 UX 루프

1. `landing -> login -> onboarding -> dashboard`
2. `dashboard -> monitor -> analysis detail`
3. `analysis detail -> coaching/result -> training`
4. `dashboard -> dog switcher -> dashboard`

## 핵심 문서

- 상위 SSOT: `/Users/family/jason/taillogproduction/overview-v3.md`
- 라우트: `/Users/family/jason/taillogproduction/docs/ref/ROUTE-MAP.md`
- Auth: `/Users/family/jason/taillogproduction/docs/ref/AUTH-SPEC.md`
- 아키텍처: `/Users/family/jason/taillogproduction/docs/ref/ARCHITECTURE.md`
- 스키마: `/Users/family/jason/taillogproduction/docs/ref/SCHEMA.md`
- 보안: `/Users/family/jason/taillogproduction/docs/ref/SECURITY.md`
- 소스 참조: `/Users/family/jason/taillogproduction/docs/ref/SOURCE-MAP.md`
- 공식문서: `/Users/family/jason/taillogproduction/docs/ref/OFFICIAL-REFERENCES.md`
- 핵심 API 계약: `/Users/family/jason/taillogproduction/docs/ref/API-CONTRACTS.md`
- 가족/approval API 계약: `/Users/family/jason/taillogproduction/docs/ref/FAMILY-API-CONTRACTS.md`
- 수용 기준: `/Users/family/jason/taillogproduction/docs/ref/ACCEPTANCE-CHECKLIST.md`
- 배포 점검: `/Users/family/jason/taillogproduction/docs/ref/DEPLOY-CHECKLIST.md`
- 작업 순서: `/Users/family/jason/taillogproduction/docs/ref/WORKFLOW.md`
