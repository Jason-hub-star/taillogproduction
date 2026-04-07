# Taillog v3 — Overview (SSOT)

> **Single Source of Truth** for the latest Taillog MVP direction.
> 정부 반려동물산업 스타트업 지원사업 발표/구현 기준 문서.
> 이 문서는 `overview-v2.md`를 대체하는 최신 SSOT이며, 제품 범위, UX 구조, 데이터 모델, 자동화, 보안 잠금을 함께 정의한다.

**최종 수정:** 2026-04-07
**작성자:** Claude (주인님 김주영 감수)

---

## §0. 문서 우선순위와 잠금 규칙

### 0-1. 문서 역할

| 문서 | 역할 | 상태 |
|------|------|------|
| `docs/사업계획서.md` | 외부 발표/심사용 약속 문서 | 수정하지 않음 |
| `overview-v3.md` | 최신 제품/구현/보안 SSOT | **최우선** |
| `docs/archive/overview-change-notes.md` | 조사 근거, 대안 비교, 적용 순서 메모 | 아카이브 |
| `docs/archive/supabase_migration_multiguardian_security_draft.sql` | 멀티-guardian + 보안 migration 초안 | 아카이브 |

### 0-2. 우선순위 규칙

1. 외부 약속은 `docs/사업계획서.md`를 따른다.
2. 실제 구현 선택과 구조 잠금은 `overview-v3.md`를 따른다.
3. 세부 근거와 폐기한 대안은 `docs/archive/overview-change-notes.md`를 따른다.
4. SQL 구조 예시는 `docs/archive/supabase_migration_multiguardian_security_draft.sql`을 참고하되, 실제 반영 전 최종 스키마와 다시 맞춘다.

### 0-3. 잠금 원칙

- 구조는 잠그고, 세부 수치와 최종 모델명은 열어둔다.
- 권한, 데이터 경계, 라우트 역할, 책임 분리는 문서에서 먼저 잠근다.
- 특정 신형 모델명, 세부 임계치, 최종 시각 스타일, 후속 파일럿 범위는 조정 가능 항목으로 둔다.
- 보안과 자동화는 후순위 부록이 아니라 본문 구조 안에서 함께 잠근다.

### 0-4. 현재 핵심 결정 요약

- 공개 시작점은 DogCoach 랜딩 감성을 계승한다.
- 로그인 후 앱 내부 UX 루프는 TaillogToss의 흐름을 최대한 유지한다.
- 발표용 MVP는 웹앱 우선이다.
- 입력은 영상 업로드 기반이지만, 결과 경험은 자동화 서비스처럼 보여야 한다.
- 권한 모델은 단일 owner보다 `membership 기반`으로 설계한다.
- 자동화 에이전트는 직접 광범위 CRUD를 하지 않고 `queue + approval + audit` 구조를 따른다.

### 0-5. 에이전트 필독 순서

새 작업을 시작하는 에이전트는 아래 순서로 문서를 읽는다.

1. `AGENTS.md` 또는 `CLAUDE.md`
2. `overview-v3.md`
3. `docs/ref/README.md`
4. `docs/ref/PRD.md`
5. `docs/ref/ROUTE-MAP.md`
6. `docs/ref/AUTH-SPEC.md`
7. `docs/ref/ARCHITECTURE.md`
8. `docs/ref/SCHEMA.md`
9. `docs/ref/SECURITY.md`
10. `docs/ref/PATTERNS.md`
11. `docs/ref/SOURCE-MAP.md`
12. `docs/ref/OFFICIAL-REFERENCES.md`
13. `docs/ref/API-CONTRACTS.md`
14. `docs/ref/FAMILY-API-CONTRACTS.md`
15. `docs/ref/ACCEPTANCE-CHECKLIST.md`
16. `docs/ref/DEPLOY-CHECKLIST.md`
17. `docs/ref/WORKFLOW.md`

### 0-6. 문서 분할 운영 원칙

- `overview-v3.md`는 결론과 잠금만 담는 상위 SSOT다.
- 구현자는 세부 작업 시 `docs/ref` 하위 문서를 먼저 참고한다.
- 라우트는 `ROUTE-MAP.md`, Auth는 `AUTH-SPEC.md`, UI는 `UI-SPEC.md`, 스키마는 `SCHEMA.md`, 보안은 `SECURITY.md`, 코드 패턴은 `PATTERNS.md`, 실제 참고 경로는 `SOURCE-MAP.md`, API 계약은 `API-CONTRACTS.md`와 `FAMILY-API-CONTRACTS.md`, 수용 기준은 `ACCEPTANCE-CHECKLIST.md`, 배포 운영 점검은 `DEPLOY-CHECKLIST.md`, 작업 순서는 `WORKFLOW.md`를 기준으로 삼는다.
- 공식문서/오픈소스 1차 링크는 `OFFICIAL-REFERENCES.md`에서 관리한다.
- `overview-change-notes.md`는 조사/논의/폐기안 보존용으로 유지한다.

---

## §1. 사업 컨텍스트

### 1-1. 사업 개요

- **창업과제명:** OpenClaw 연동 지능형 반려동물 모니터링 서비스
- **사업:** 반려동물산업 스타트업 발굴 및 창업지원
- **단계:** 2차 발표 준비
- **목표:** 심사위원이 직접 체험 가능한 웹 MVP 시연
- **현재 상태:** 반려견 훈련/추천 자산과 포즈 분석 자산을 결합해 Taillog MVP를 재구성하는 단계

### 1-2. 제품 비전

Taillog는 반려견 영상 분석, 행동 리포트, 가족 공동관리, 자동화 에이전트 코칭을 하나의 웹 경험으로 묶는 서비스다.

핵심 차별점은 세 가지다.

1. 영상 기반 행동/자세 해석
2. 분석 결과를 훈련과 코칭으로 연결하는 실행 구조
3. 자동화 에이전트가 알림과 다음 행동을 제안하는 경험

### 1-3. 발표용 가치 정의

심사위원은 5분 안에 아래를 이해해야 한다.

- 이 제품은 단순 기록 앱이 아니라 분석 앱이다.
- 이 제품은 단순 분석 앱이 아니라 자동화된 코칭 시스템이다.
- 이 제품은 보호자 1인용이 아니라 가족 공동관리까지 확장 가능한 구조다.

### 1-4. KPI 기준

| 지표 | 목표 | 측정 방식 |
|------|------|----------|
| 데모 이해도 | 5분 안에 제품 가치 설명 가능 | 발표 흐름 검증 |
| 분석 체험성 | 영상 업로드 후 결과 화면 도달 | 데모 시나리오 |
| 자동화 가시성 | 첫 화면에서 자동화 차별점 인지 가능 | Dashboard 구성 |
| 결과 연결성 | 분석 후 훈련/리포트로 이어짐 | 라우트 흐름 검증 |
| 보안 일관성 | 멀티-guardian/자동화 구조 충돌 없음 | 문서/SQL 계약 검토 |

### 1-5. 마일스톤 기준

| 단계 | 시기 | 핵심 산출물 |
|------|------|------------|
| 발표형 MVP | 즉시 | 랜딩, 대시보드, 모니터, 분석, 훈련, 프로필, 자동화 시연 |
| 파일럿 | 후속 | 실제 외부 메신저 연결, 권한 승인 흐름 강화, 데이터 품질 개선 |
| 확장 | 장기 | 센서 연동, 전문가 공유, 온디바이스 보조 추론 |

### 1-6. 사업계획서 정합 해석

- 외부 약속 문서의 협약기간 산출물에는 `OpenClaw 기반 메신저 연동 모바일 애플리케이션`과 `스마트 목걸이 시제품`이 포함되어 있다.
- 현재 `overview-v3`의 구현 우선순위는 그 약속을 부정하는 것이 아니라, 발표와 구현 리스크를 낮추기 위해 `웹 MVP + 자동화 시연 + 하드웨어/메신저 후속 연결` 순서로 분해한 내부 실행 기준이다.
- 따라서 `웹 MVP`, `메신저 UI 모의`, `하드웨어 후속`은 외부 약속 축소가 아니라 단계적 구현 해석으로 읽어야 한다.
- 발표 문맥에서는 `웹 기반 시연 MVP`, `후속 파일럿에서 실제 메신저/센서 연동 고도화`라는 문장으로 정렬한다.

---

## §2. 제품 정의와 MVP 범위

### 2-1. 한 줄 정의

Taillog는 반려견 영상을 분석해 상태를 요약하고, 자동화 에이전트가 코칭과 다음 행동을 제안하며, 가족이 함께 관리할 수 있도록 설계된 웹 MVP다.

### 2-2. MVP에서 구현하는 것

| 기능 | 설명 | 우선순위 |
|------|------|---------|
| 랜딩 + 로그인 + 데모 진입 | 공개 진입, 일반 로그인, 심사위원 데모 흐름 | 높음 |
| Dashboard | 상태 요약, 최근 분석, 자동화 결과 허브 | 높음 |
| Monitor | 영상 촬영/업로드, 분석 시작점 | 높음 |
| Analysis Detail | 요약, 점수, 근거, 위험 징후, 코칭 | 높음 |
| Training | 추천 훈련, 이어서 하기, 실행 중심 흐름 | 높음 |
| Profile | 강아지 컨텍스트, 환경 정보, 가족 관리, 자동화 설정 | 높음 |
| Report | 분석 결과 기반 출력/공유 액션 | 중간 |
| 자동화 알림 UI | 메신저 미리보기, 승인형 액션 예시 | 높음 |
| 멀티-guardian 권한 모델 | 공동 보호자 구조와 보안 기준 | 높음 |

### 2-3. MVP에서 구현하지 않는 것

- 실제 카카오/텔레그램 발송의 필수화
- 결제/구독 시스템
- 네이티브 앱
- 완전 실시간 스트리밍 추론
- 하드웨어/웨어러블 필수 연동
- B2B 운영 콘솔 본 구현
- 견종 독립 탐색 앱 수준의 별도 제품화

### 2-4. 외부 약속과 내부 구현의 분리 기준

- `사업계획서.md`의 표현은 협약기간 전체 목표와 사업 비전을 포함한다.
- `overview-v3.md`는 지금 당장 팀과 에이전트가 무엇을 먼저 구현할지 정하는 문서다.
- 따라서 아래 항목은 `외부 약속상 유지`하되 `내부 구현 우선순위`는 늦춘다.
  - 실제 메신저 전송
  - 텔레그램 오케스트레이터 연동
  - 센서/목걸이 실연동
  - 모바일 앱 패키징
  - B2B 대시보드 본 구현
- 현재 기준에서 텔레그램은 `프로젝트 완성 후 운영 자동화 레이어`로 연결한다.
- 즉 지금은 앱 코어, 권한, 보안, 자동화 승인 구조를 먼저 완성하고, 그 다음에 텔레그램을 운영 콘솔/알림 채널로 붙인다.
- 반대로 아래 항목은 지금 즉시 잠근다.
  - 웹 기반 핵심 분석 경험
  - 자동화 결과 생성과 승인 구조
  - 가족 공동관리 권한 모델
  - 데이터/보안 구조
### 2-5. 자산 이식 원칙

| 출처 | 역할 | 사용 원칙 |
|------|------|----------|
| DogCoach | 랜딩 감성, AI 추천/예산/캐시 패턴 | 구조 참고, 그대로 복붙 금지 |
| TaillogToss | 행동 분류, 커리큘럼, 사용자 흐름 | 핵심 제품 자산 |
| dogpose | 포즈 분석 전처리/후처리, 시각화 참고 | 서버형 구조로 재작성 |
| dogfitai | 운동 추천 프롬프트/타입 구조 | Training 내부 추천 흐름으로 흡수 |
| dog-mcp | 견종 데이터베이스 | Profile/Survey 컨텍스트 자산으로 사용 |

### 2-6. 제품 표현 원칙

- 랜딩은 제품의 얼굴이다.
- 앱 내부는 설명보다 체험을 우선한다.
- 분석은 결과 중심, 훈련은 실행 중심, 프로필은 컨텍스트 중심으로 나눈다.
- 자동화는 부가 기능이 아니라 제품 정체성이다.

---

## §3. 사용자 유형과 사용 시나리오

### 3-1. 핵심 사용자

- 심사위원 데모 사용자
- 일반 보호자
- 가족 공동 보호자
- 장기적으로 자동화 에이전트/실행 워커

### 3-2. 기본 사용자 시나리오

#### 심사위원

- `/demo` 진입
- 프리셋 강아지 데이터 로드
- Dashboard에서 가치 인지
- Monitor에서 직접 영상 분석 체험
- Analysis와 Training, Report까지 연결 확인

#### 일반 보호자

- 랜딩 진입
- 로그인
- 1차 필수 survey 3-step
- Dashboard 진입
- Monitor 또는 대시보드 CTA를 통해 분석 경험

#### 가족 공동 보호자

- 기존 강아지에 초대됨
- 권한(role)에 맞는 범위만 접근
- 기록과 조회는 함께 하되, 공유/권한/핵심 설정은 제한

### 3-3. 기준 UX 루프

1. `landing -> login -> onboarding -> dashboard`
2. `dashboard -> monitor -> analysis detail`
3. `analysis detail -> coaching result -> training`
4. `dashboard -> dog switcher -> dashboard`

### 3-4. UX 설계 원칙

- 첫 로그인 후 사용자는 바로 핵심 가치에 도달해야 한다.
- 대시보드는 항상 현재 강아지 1마리 중심으로 보여준다.
- 사용자가 매번 가장 먼저 해야 할 행동은 하나만 크게 보인다.
- 코칭은 독립 기능이 아니라 분석의 다음 단계다.
- 훈련은 분석 결과의 자연스러운 후속 행동이어야 한다.

---

## §4. IA와 라우트 원칙

### 4-1. 하단 네비게이션

1. `Dashboard`
2. `Monitor`
3. `Training`
4. `Profile`

### 4-2. 메인 탭이 아닌 상세 흐름

- `analysis`
- `coaching-result`
- `report`
- `profile/edit`
- `profile/survey-advanced`
- `family invite / approvals`
- `demo`

### 4-3. 기능 흡수 원칙

| 기능 | 최종 위치 | 처리 원칙 |
|------|----------|----------|
| Analysis | 상세 화면 | Dashboard/Monitor 결과에서 진입 |
| Coaching | Analysis 흐름 내부 | 분석 결과의 다음 단계 |
| Report | Analysis 액션 | 출력/공유 액션 중심 |
| Breed | Survey/Profile 컨텍스트 | 독립 메인 탭으로 올리지 않음 |
| Exercise | Training 내부 추천 | 실행 흐름에 흡수 |
| Settings | Profile 내부 | 저빈도 기능 |

### 4-4. 라우트 맵

```text
apps/web/src/app/
├── (public)/
│   ├── page.tsx
│   └── login/page.tsx
├── auth/
│   └── callback/page.tsx
├── demo/
│   └── page.tsx
├── onboarding/
│   ├── basic/page.tsx
│   ├── behavior/page.tsx
│   └── environment/page.tsx
├── (app)/
│   ├── dashboard/page.tsx
│   ├── monitor/page.tsx
│   ├── training/page.tsx
│   ├── profile/page.tsx
│   ├── analysis/[analysisId]/page.tsx
│   ├── training/[curriculumId]/page.tsx
│   ├── report/[analysisId]/page.tsx
│   ├── profile/edit/page.tsx
│   ├── profile/survey-advanced/page.tsx
│   ├── profile/family/page.tsx
│   ├── profile/family/invites/page.tsx
│   └── profile/family/approvals/page.tsx
└── api/
```

### 4-5. 라우트 설계 원칙

- 메인 탭은 반복 방문하는 4개 축만 유지한다.
- 상세 화면은 URL로 명확히 분리한다.
- 보기와 수정은 분리한다.
- 설문, 분석 상세, 리포트는 메인 탭과 분리한다.
- 데모 흐름과 일반 사용자 흐름은 문서상 구분한다.

### 4-6. 로그인/Auth 잠금

- 로그인 페이지는 별도 라우트인 `/login`으로 고정한다.
- OAuth 콜백은 `/auth/callback`을 별도 라우트로 둔다.
- `/login`에는 아래 진입만 둔다.
  - Google OAuth
  - Kakao OAuth
  - 데모 진입 CTA
- 데모 사용자는 `/demo`에서 일반 로그인과 분리된 프리셋 세션으로 진입한다.
- 일반 사용자는 `login -> onboarding/basic -> onboarding/behavior -> onboarding/environment -> dashboard` 흐름을 따른다.
- 회원가입/로그인/데모를 하나의 화면에 무질서하게 섞지 않는다.
- Taillog 데모 세션 TTL은 기본 `8시간`으로 잠그고, 이 값은 Supabase 기본 세션 수명이 아니라 앱 운영 정책으로 관리한다.
- OAuth provider 콘솔에는 Supabase callback URL을 등록하고, Supabase Redirect URLs allow-list에는 앱의 `/auth/callback` exact path를 등록한다.

### 4-7. 현재 기준 지양 라우트

- `/breed`
- `/coaching`
- `/exercise`
- `/settings` 독립 탭
- `/dashboard/analysis`
- `/dashboard/training`

---

## §5. 화면 책임과 UX 구조

### 5-1. Dashboard의 역할

Dashboard는 앱의 메인 허브다.

- 현재 상태 파악
- 최근 분석 확인
- 자동화 결과 확인
- 다음 행동 선택

Dashboard는 상세 분석 화면을 대체하지 않는다. 요약과 진입 허브에 집중한다.

### 5-2. Dashboard 카드 우선순위

1. 강아지 요약 카드
2. AI 상태 요약 카드
3. 최근 분석 결과 카드
4. AI 에이전트 알림 카드
5. 바로 분석 시작 CTA
6. 훈련 추천 카드
7. 리포트/기록 보조 CTA

### 5-3. Dashboard 구조 원칙

- 상단일수록 현재 상태와 핵심 가치
- 중단은 최근 결과와 차별점
- 하단은 다음 행동과 보조 액션
- 복잡한 차트와 부가 정보는 첫 화면에서 뒤로 미룬다.

### 5-4. Dashboard 구조 초안

```text
[강아지 요약 카드]
[AI 상태 요약 카드]
[최근 분석 결과 카드]
[AI 에이전트 알림 카드]
[빠른 분석 시작 CTA]
[훈련 추천 카드]
[리포트/기록 보조 CTA]
```

### 5-5. Monitor의 역할

Monitor는 입력 시작점이다.

- 영상 촬영/업로드
- 분석 실행
- 결과 프리뷰
- Analysis 상세로 연결

설정보다 실행이 먼저 보여야 한다.

### 5-6. Monitor 블록 순서

1. 화면 헤더
2. 현재 강아지 컨텍스트
3. 촬영/업로드 선택
4. 짧은 촬영 가이드
5. 영상 미리보기
6. 분석 시작 CTA
7. 진행 상태
8. 결과 요약 프리뷰
9. 상세 분석 보기 CTA
10. 실패 대응 / 샘플 체험

### 5-7. Analysis 상세의 역할

Analysis 상세는 결론과 액션을 먼저 보여주고, 근거와 상세 데이터는 그 아래에 둔다.

### 5-8. Analysis 상세 블록 순서

1. 분석 헤더
2. 한 줄 요약
3. 핵심 점수 카드
4. 대표 프레임 + 포즈 오버레이
5. 행동 해석 블록
6. 위험 징후 블록
7. AI 에이전트 알림 블록
8. 코칭 추천 블록
9. 훈련 연결 CTA
10. 리포트 CTA
11. 기술 메타 / confidence / 원본 접힘

### 5-9. Analysis 정보 밀도 규칙

- 첫 화면에는 카드 4개 이하를 우선한다.
- 점수 카드는 최대 3개를 기본으로 한다.
- 시각 근거는 텍스트 해석보다 먼저 둔다.
- 차트와 기술 메타는 기본 접힘 상태로 둔다.

### 5-10. Training의 역할

Training은 실행 화면이다.

- 지금 무엇을 해야 하는가를 먼저 보여준다.
- 분석과 코칭의 결과를 실제 행동으로 연결한다.

### 5-11. Training 3층 구조

1. 실행층
2. 이해층
3. 탐색층

#### 실행층

- 오늘의 훈련
- 이어서 하기
- 가장 강한 CTA

#### 이해층

- 추천 이유
- 현재 진행률
- 분석/코칭과의 연결
- 운동 추천 요약

#### 탐색층

- 전체 커리큘럼 목록
- 세부 단계
- 팁과 확장 정보

### 5-12. Training 블록 순서

```text
[헤더 + 오늘의 훈련 통합 카드]
[추천 이유 + 진행률 카드]
[추천 커리큘럼 카드]
[운동 추천 요약 카드]
[전체 커리큘럼 목록]
[팁 / 세부 보기 CTA]
```

### 5-13. Profile의 역할

Profile은 단순 설정 화면이 아니다. 강아지 컨텍스트를 확인하고 관리하는 허브다.

### 5-14. Profile 블록 순서

1. 프로필 헤더 + 멀티독 전환
2. 기본 정보 카드
3. 건강/상태 요약 카드
4. 생활 환경 카드
5. 프로필 수정 CTA
6. 알림/자동화 설정 카드
7. 계정/앱 설정 카드

### 5-15. Profile 설계 원칙

- `Profile`은 보기/요약 중심
- `Profile Edit`는 실제 수정
- `심화 survey`는 추천 정밀도 향상용 입력
- `Settings`는 Profile 내부 하위 영역

---

## §6. 자동화 경험 원칙

### 6-1. 핵심 원칙

- Taillog는 수동 분석 도구에 머물면 안 된다.
- 입력은 수동일 수 있어도 결과 경험은 자동화되어 보여야 한다.
- 자동화는 후순위 장식이 아니라 제품의 핵심 정체성이다.

### 6-2. MVP에서 반드시 보여줄 두 축

#### 직접 체험 축

- 사용자가 `Monitor -> Analysis` 흐름을 직접 실행할 수 있다.

#### 자동화 가치 축

- Dashboard에는 이미 자동으로 축적된 결과가 보여야 한다.
- 최소한 아래 항목 중 여러 개가 자동 생성된 상태로 보여야 한다.
  - 최근 자동 분석 결과
  - 자동 감지된 이상 행동
  - 자동 생성된 에이전트 알림
  - 자동 추천 코칭
  - 자동 추천 훈련

### 6-3. 자동화 기본 플로우

`입력 발생 -> 분석 -> 판정 -> 알림 생성 -> 코칭 추천 -> 훈련 연결`

### 6-4. 화면별 역할

| 화면 | 자동화에서의 역할 |
|------|------------------|
| Monitor | 입력 발생 |
| Analysis | 결과와 판정 해석 |
| Dashboard | 자동화 결과 허브 |
| Training | 추천 결과 실행 |

### 6-5. MVP에서 우선 보여줄 상태

1. `분석 완료`
2. `주의/위험 판정`
3. `알림 생성됨`
4. `코칭 추천됨`
5. `훈련 연결됨`

### 6-6. MVP에서 하지 않아도 되는 자동화

- 실제 카카오/텔레그램 발송
- 실제 급식기/음악 실행
- 완전 실시간 스트리밍 감지
- 센서 실시간 연동

### 6-7. 사업계획서와의 정렬 문장

- 사업계획서가 약속한 `OpenClaw 기반 양방향 코칭` 방향은 유지한다.
- 다만 발표형 MVP에서는 `실제 외부 전송`보다 `자동화 판단 -> 알림 초안 -> 승인 -> 기록`의 구조를 먼저 보여준다.
- 실제 메신저 전송과 자동 장치 제어는 파일럿 단계에서 연결하는 것이 현재 내부 우선순위다.

---

## §7. Survey와 컨텍스트 입력

### 7-1. 기본 원칙

- survey는 없애지 않고 계층화한다.
- 첫 진입에서는 최소 추천 가능 수준의 정보만 받는다.
- 정밀 추천에 필요한 정보는 후속 심화 survey로 분리한다.

### 7-2. 1차 필수 survey 3-step

#### Step 1. 강아지 기본 정보

- 이름
- 견종
- 나이대
- 성별

#### Step 2. 주요 문제행동

- 대표 문제행동 1~2개
- 가장 걱정되는 행동 1개

#### Step 3. 생활 환경 핵심값

- 혼자 있는 시간
- 주거 형태 또는 활동 환경
- 보호자 우선 목표 1개

### 7-3. 심화 survey 항목

- 세부 트리거
- 건강/통증/비만 여부
- 과거 훈련 이력
- 사회성/에너지
- 보호자 목표 세부값
- 보상 선호
- 생활 패턴

### 7-4. UX 원칙

- 첫 로그인 직후 모든 정보를 강제로 받지 않는다.
- 첫 추천을 빠르게 경험하게 하고, 이후 정확도 향상용 입력을 유도한다.
- 심화 survey는 `더 정확한 추천 받기` 같은 보상형 문구로 안내한다.

### 7-5. 데모 원칙

- 데모 사용자는 survey를 끝까지 강제하지 않는다.
- 데모는 프리셋 강아지 데이터로 바로 가치 경험이 가능해야 한다.

---

## §8. 시스템 아키텍처와 기술 방향

### 8-1. 전체 구조

```text
Frontend (Next.js 웹앱)
  -> REST API
Backend (FastAPI)
  -> Pose Engine + Rule Engine + Optional LLM + Agent Loop
Supabase
  -> Auth + DB + Storage
```

### 8-2. 제품 기술 기본선

- 클라이언트: Next.js 웹앱
- 백엔드: FastAPI
- DB/Auth/Storage: Supabase
- AI 분석: 서버 기준 2-pass 파이프라인
- 자동화: FastAPI + queue/approval/audit 구조

### 8-3. 서버 전략

| 구간 | 기본선 | 비고 |
|------|--------|------|
| 메인 서버 | Modal 또는 동급 GPU/서버 환경 | 데모형 분석 서버 |
| 백업 서버 | 로컬 또는 경량 서버 fallback | 발표 안정성 확보 |
| DB/Auth | Supabase 신규 인스턴스 | 멀티-guardian/RLS 기준 |

### 8-4. 기술 방향 원칙

- 모델명보다 출력 계약과 데모 안정성을 우선 잠근다.
- 단일 LLM 올인보다 `규칙 기반 + 선택적 LLM 설명` 구조를 우선한다.
- 프론트 실시간 추론보다 서버 분석 중심 경로를 기준선으로 삼는다.
- 자동화 실행은 앱 전체 관리자 방식이 아니라 제한된 역할 구조로 설계한다.

---

## §9. AI 분석 전략과 2-pass 파이프라인

### 9-1. MVP 기본선

사용자에게 약속하는 것은 특정 모델명이 아니라 **일관된 결과 계약과 안정적인 데모 흐름**이다.

기본 경로:

`서버 포즈 엔진 1종 -> 규칙 기반 행동 분류 -> 선택적 LLM 설명 생성`

### 9-2. 2-pass 구조

#### Pass 1. 포즈 추정

- 프레임별 keypoints 추출
- confidence 필터링
- 파생 특성 계산
- 근육/자세/대칭 지표 계산

#### Pass 2. 행동 해석

- 규칙 기반 분류
- 위험도 판정
- 요약 문장 생성
- 선택적 LLM 설명 및 코칭 제안

### 9-3. 파이프라인 개요

```text
[웹캠/업로드 영상]
    ->
[전처리: 프레임 추출]
    ->
[Pass 1: 포즈 추정]
    ->
[점수/파생 특성 계산]
    ->
[Pass 2: 행동 해석]
    ->
[상태/요약/위험도/코칭/훈련 연결]
```

### 9-4. 출력 계약 원칙

모델이 바뀌어도 아래 계층은 유지한다.

- `status`
- `summary`
- `scores`
- `behaviorTags`
- `riskFlags`
- `evidence`
- `coachingPreview`
- `trainingRecommendationId`
- `alertDraft`

### 9-5. 상태 모델

분석 작업 상태:

- `queued`
- `processing`
- `completed`
- `failed`

분석 결과 상태:

- `normal`
- `caution`
- `risk`

### 9-6. 폴백 순서

1. 규칙 기반 최소 판정
2. 점수 생성
3. 요약 생성
4. 알림 초안 생성
5. 훈련 추천 연결

고급 엔진이 실패해도 최소 결과는 항상 반환해야 한다.

---

## §10. 포즈 추정과 시각 근거

### 10-1. 포즈 추정 목표

- 영상에서 강아지 자세와 움직임을 안정적으로 읽는다.
- 프론트에는 대표 프레임과 오버레이 근거를 제공한다.
- 점수와 서술이 모두 시각 근거를 가지도록 한다.

### 10-2. 현재 기준 입력

- 15~60초 업로드 영상
- 강아지 전신이 보이는 구도 권장
- 밝기와 배경 가이드를 짧게 제시

### 10-3. 산출물

- 프레임별 keypoints
- 대표 프레임
- 자세 안정성 / 활동성 / 휴식 또는 유사 지표
- 근육/관절 기반 해석 보조 지표

### 10-4. 프론트 시각화 원칙

- 대표 프레임 1개를 먼저 보여준다.
- 포즈 오버레이는 시각 근거 블록의 핵심 증거다.
- 여러 프레임을 한 번에 나열하지 않는다.
- 상세 프레임과 기술 메타는 접힘 영역으로 내린다.

### 10-5. 점수 카드 규칙

- 점수 카드는 최대 3개를 기본으로 한다.
- 추천 축:
  - 스트레스 또는 긴장
  - 활동성
  - 안정성/휴식

### 10-6. 시각 근거 표현 원칙

- 시각 근거는 텍스트 해석보다 먼저 온다.
- 해석과 위험 징후는 같은 카드에 섞지 않는다.
- 진단처럼 읽히지 않도록 `주의`, `조기 징후`, `상담 권고` 표현을 우선한다.

---

## §11. 행동 분석 엔진과 데이터 자산

### 11-1. 핵심 자산 원칙

행동 분석은 새로 전부 만드는 것이 아니라, 기존 검증 자산을 구조적으로 재사용한다.

- TaillogToss: 분류 체계, 커리큘럼, 분석 카피
- DogCoach: 규칙 기반 분석, AI 심화 패턴, Budget/Cache 패턴

### 11-2. 행동 유형 분류 체계

기본 행동 유형 후보:

- `aggression`
- `anxiety`
- `barking`
- `destructive`
- `reactivity`
- `separation`
- `resource_guarding`
- `leash_pulling`
- `jumping`
- `other`

### 11-3. 대표 분류 축

| 분류 | 의미 |
|------|------|
| `separation` | 분리불안형 |
| `anxiety` | 불안형 |
| `dominance` | 주도형/자원 보호 계열 |
| `energy` | 에너지 과잉형 |
| `complex` | 복합형 |
| `other` | 일반형 |

### 11-4. 위험도 축

| 위험도 | 의미 |
|--------|------|
| `low` | 낮음 |
| `medium` | 중간 |
| `high` | 높음 |
| `critical` | 심각 |

### 11-5. 분석 결과가 가져야 할 최소 단위

- 분류 유형
- 위험도
- 요약 문장
- 핵심 점수
- 근거 evidence
- 코칭 preview
- 훈련 연결

### 11-6. 행동 -> 훈련 연결 원칙

분석은 설명에서 끝나지 않고 커리큘럼으로 이어져야 한다.

예시:

- `separation` -> 분리불안 커리큘럼
- `anxiety` -> 공포/탈감작 계열 커리큘럼
- `reactivity` -> 반응성 관리 훈련
- `destructive` -> 충동 조절 계열 훈련

### 11-7. 규칙 엔진과 AI 심화의 역할 분리

| 계층 | 역할 |
|------|------|
| 규칙 기반 | 최소 분류, 위험도, 폴백 |
| AI 심화 | 서술, 코칭, 패턴 인사이트 |

### 11-8. Budget Gating 원칙

- 같은 요청은 캐시를 우선한다.
- 비용 예산을 넘기면 규칙 기반 결과로 폴백한다.
- AI 실패가 전체 분석 실패를 의미해서는 안 된다.

### 11-9. 행동분석 엔진 계약 7요소

1. 입력 계약
2. 출력 계약
3. 상태 모델
4. 판정 기준
5. 폴백 순서
6. 화면 책임
7. 저장 단위

### 11-10. 저장 단위 원칙

최소 저장 단위 후보:

- `analysis_session`
- `analysis_scores`
- `analysis_alert`
- `analysis_coaching`
- `analysis_training_link`

이 저장 단위는 구현 시 테이블 분리 여부와 무관하게 개념 단위로 유지한다.

---

## §12. Training과 Exercise 추천 구조

### 12-1. Training의 제품적 역할

- 분석 결과를 실제 행동으로 바꾸는 화면
- 코칭을 실행 가능한 단계로 변환하는 화면
- 반복 방문이 많은 독립 축

### 12-2. 커리큘럼 자산 원칙

- TaillogToss의 검증된 훈련 자산을 우선 이식한다.
- 훈련은 무작정 많은 콘텐츠보다 `오늘 해야 할 것`이 먼저 보여야 한다.

### 12-3. Exercise 위치 원칙

- Exercise는 독립 메인 탭으로 두지 않는다.
- Training 내부 추천 블록으로 흡수한다.
- 긴 설명은 상세 화면으로 보내고, 첫 화면은 요약형으로 제한한다.

### 12-4. 운동 추천 출력 원칙

- 추천 요약
- 1~3개 운동 추천
- 난이도
- 시간
- 단계형 설명
- 기대 효과

### 12-5. 화면 책임

| 화면 | 책임 |
|------|------|
| Training 홈 | 오늘의 훈련, 추천 이유, 이어서 하기 |
| Training 상세 | 단계 실행, 팁, 세부 루틴 |
| Exercise 추천 블록 | 상태와 연결된 보조 운동 제안 |

---

## §13. 견종 데이터와 Profile 컨텍스트

### 13-1. Breed의 위치

- Breed는 독립 메인 기능이 아니다.
- Survey와 Profile의 입력 컨텍스트다.
- 추천과 해석의 보조 자산으로 유지한다.

### 13-2. 견종 데이터의 역할

- 자동완성
- 기본 성향 참고
- 환경 적합성 해석 보조
- 운동/훈련 추천 맥락 보조

### 13-3. 현재 우선안

- 견종 선택은 survey에서 간단히 처리한다.
- MVP 범위에서는 별도 `breed-search`, `breed-detail`, `breed-compare`를 메인 흐름에 올리지 않는다.

### 13-4. Profile에서 보여줄 것

- 강아지 기본 정보
- 견종 / 나이 / 성별
- 건강 메모와 상태 요약
- 생활 환경
- 멀티독 전환
- 자동화/알림 설정

---

## §14. 데이터 모델 핵심 구조

### 14-1. public 스키마 테이블

> **명칭 변경 (2026-04-07)**: `users` → `profiles` (auth.users FK 패턴). `agent_logs` 폐지 → `agent_runs` + `audit_logs` + `private.agent_reasoning_logs`로 분리.

**Core**
- `profiles` — auth.users 확장, 온보딩 상태
- `dogs`
- `dog_env`
- `dog_memberships` — 권한 진실값
- `user_settings`

**Analysis**
- `behavior_logs`
- `pose_sessions`, `pose_keypoints`, `muscle_analysis`
- `behavior_analysis`
- `reports`

**Family**
- `dog_invites`
- `dog_notification_settings`

**Notification & Automation**
- `agent_notifications`
- `agent_commands`, `agent_runs`, `agent_approvals`
- `audit_logs`

### 14-2. private 스키마 테이블

- `private.agent_reasoning_logs` — 판단 근거 (프론트 비노출)
- `private.video_ingest_jobs` — 영상 처리 작업
- `private.idempotency_keys` — 범용 멱등성 저장소
- `private.demo_sessions` — 데모 TTL/rate-limit/revoke

### 14-3. 관계 원칙

```
auth.users → profiles → dog_memberships → dogs
```

### 14-4. 핵심 해석

- `dogs`는 강아지 엔티티다.
- 강아지 접근권한의 최종 진실값은 `dog_memberships`에 둔다.
- `dogs.user_id` 또는 동급 owner 컬럼이 있더라도, 최종 권한 판정 기준으로 삼지 않는다.
- 필요하면 `primary_guardian_user_id` 같은 편의 컬럼은 유지할 수 있다.

### 14-5. 설정 분리 원칙

| 테이블 | 의미 |
|--------|------|
| `user_settings` | 사용자 개인 설정 |
| `dog_notification_settings` | 강아지 단위 공용 자동화/알림 설정 |

### 14-6. 공통 컬럼/운영 원칙

- PK는 UUID 기준을 우선한다.
- 시간 컬럼은 `created_at`, `updated_at`를 기본으로 둔다.
- 사용자 데이터 테이블은 RLS를 기본으로 한다.
- 내부 운영 테이블은 private schema 후보로 분리한다.

---

## §15. 가족 공동관리(Multi-Guardian) 모델

### 15-1. 기본 전제

Taillog는 `1 dog : N guardians` 구조를 기본 전제로 설계한다.

### 15-2. 왜 보안 이슈인가

이 문제는 단순 기능 추가가 아니라 권한 모델 변경이다.

- 여러 사용자가 같은 강아지를 본다.
- 그러나 모두가 같은 수준으로 수정하면 안 된다.
- 초대, 제거, 공유, 자동화 승인 정책은 더 좁은 권한으로 제한해야 한다.

### 15-3. 역할

| 역할 | 의미 |
|------|------|
| `primary_guardian` | 강아지 단위 관리자 |
| `guardian` | 공동 보호자 |
| `viewer` | 읽기 전용 사용자 |

### 15-4. 역할별 원칙

#### `primary_guardian`

- 가족 초대/제거
- 역할 변경
- 외부 공유 정책 변경
- 자동화 승인 정책 변경
- 강아지 핵심 설정 변경

#### `guardian`

- 강아지 상태 조회
- 행동 로그 기록
- 생활환경 일반 정보 수정
- 리포트/분석 열람

#### `viewer`

- 조회 전용

### 15-5. 가족 사용성 원칙

- `behavior_logs`는 여러 보호자가 기록할 수 있어야 하므로 `guardian` 허용을 유지한다.
- `dog_env`는 일상 관리 편의를 위해 `guardian` 수정 허용을 유지한다.
- 다만 건강 민감 필드가 많아지면 `dog_env`를 별도 민감 테이블로 분리하는 방향을 우선 검토한다.

### 15-6. 예상 충돌 사례

- 가족 구성원 중 한 명이 알림 설정을 꺼버리는 경우
- 가족 구성원 중 한 명이 리포트를 외부에 공유하는 경우
- 보호자 관계 종료 후 접근권한 회수가 누락되는 경우
- 자동화 에이전트가 강아지 단위 관리자 권한을 잘못 위임받는 경우

### 15-7. 데이터 구조 원칙

#### `dog_memberships` 최소 의미

- `dog_id`
- `user_id`
- `role`
- `status`
- `invited_by`
- `accepted_at`
- `revoked_at`

#### `dog_invites` 최소 의미

- `dog_id`
- `email_or_phone`
- `invite_token`
- `role`
- `status`
- `expires_at`
- `accepted_by`
- `created_by`

---

## §16. 권한 매트릭스

| 역할 | 허용 범위 | 금지 범위 |
|------|----------|----------|
| `anonymous` | 공개 랜딩, 로그인 진입, 데모 안내 | 사용자 데이터 접근 |
| `demo_user` | 프리셋 데이터 읽기, 제한된 데모 액션 | 실제 외부 발송, 실제 사용자 데이터 변경 |
| `authenticated_user` | 본인 계정 영역 접근 | membership 없는 강아지 데이터 접근 |
| `primary_guardian` | 가족/공유/자동화 핵심 설정 포함 강아지 관리자 권한 | 시스템 운영 권한 |
| `guardian` | 일상 입력과 일반 조회/수정 | 초대/제거/권한 변경/고위험 자동화 정책 변경 |
| `viewer` | 읽기 전용 | 쓰기/공유/승인 |
| `agent_runner` | 제한된 명령 생성, 저위험 평가 요청 | direct CRUD, 승인 우회 |
| `worker` | 내부 실행, queue 소비, 결과 기록 | 사용자 가장, 광범위 탐색 |
| `service_role` | 서버 내부 유지보수/백엔드 전용 | 프론트/외부 에이전트 사용 |

### 16-1. 핵심 권한 원칙

- `agent_runner`는 `service_role`의 축소판이 아니다.
- `worker`와 `agent_runner`는 분리한다.
- 프론트의 읽기 권한과 자동화 에이전트의 명령 권한은 분리한다.
- 승인 우회가 가능한 단일 관리자 토큰 구조는 피한다.

---

## §17. 데이터베이스 보안 잠금

### 17-1. 핵심 원칙

- 모든 사용자 데이터 테이블은 RLS를 기본으로 한다.
- 정책 없는 공개 사용자 테이블은 만들지 않는다.
- exposed schema는 최소화한다.
- 내부 운영 테이블과 에이전트 내부 근거는 `private` schema로 분리한다.
- `service_role`은 서버 내부 전용이다.

### 17-2. schema 원칙

- `public` 또는 `api`에는 사용자에게 필요한 최소 결과만 둔다.
- `private`에는 아래 항목을 우선 둔다.
  - 내부 판단 근거
  - raw automation payload
  - approval/audit/queue 보조 정보
  - 원본 영상 처리 내부 메타

### 17-3. exposed schema 원칙

- 프론트가 읽어야 하는 최소 결과만 노출한다.
- 가능한 경우 summary view를 우선하고 raw table 직접 노출은 줄인다.
- `api.my_dogs`, `api.agent_command_summaries` 같은 읽기 전용 뷰 전략을 우선한다.

### 17-4. Storage 원칙

- 원본 영상은 private bucket 기본
- signed URL 또는 서버 프록시로 접근
- overwrite 허용 범위는 별도 검토
- 장기 보관보다 요약 메타데이터 보관을 우선

### 17-4.1. 사업계획서의 프라이버시 약속과의 정렬

- 사업계획서에서는 장기적으로 `엣지에서 포즈/메타데이터를 추출하고 클라우드에는 익명화된 메타데이터 중심으로 보관`하는 방향을 약속한다.
- 현재 웹 MVP에서는 업로드된 원본 영상을 서버 분석에 사용할 수 있으므로, 원본 보관이 필요할 경우에도 `private bucket + TTL + 최소 보관`을 기본으로 한다.
- 즉, 프로덕션 비전은 `메타데이터 우선`, 현재 구현 기본선은 `원본 최소 보관`으로 정리한다.
- Taillog 운영 기본선으로 원본 영상 TTL은 `72시간`을 사용한다.

### 17-5. 함수와 view 보안 원칙

- 민감 함수는 기본적으로 넓게 실행 권한을 열지 않는다.
- `security definer` 함수가 필요하면 `search_path = ''`와 명시적 스키마를 사용한다.
- view는 가능한 `security_invoker` 성격을 유지하거나 unexposed schema에 둔다.

### 17-6. 시크릿/토큰 원칙

- 외부 연동 비밀값은 코드나 SQL 파일에 직접 넣지 않는다.
- 환경변수, Vault 또는 동급 계층을 사용한다.
- 에이전트 토큰은 장기 고정 토큰보다 짧은 만료 + 회전 가능한 구조를 우선 검토한다.

---

## §18. RLS 최신 권장안

### 18-1. 공통 원칙

- 모든 사용자 데이터 테이블은 `ENABLE ROW LEVEL SECURITY`를 기본값으로 둔다.
- `status = active`인 membership만 유효한 접근권한으로 본다.
- 읽기와 쓰기 정책을 분리한다.
- `viewer`는 조회 전용, `guardian`은 일반 수정 가능, `primary_guardian`은 핵심 권한을 가진다.

### 18-2. 테이블별 방향

#### `dogs`

- 조회: `active membership` 사용자 모두
- 수정: `primary_guardian`만

#### `dog_memberships`

- 조회: 같은 강아지의 `active membership` 사용자
- 역할 변경/타인 제거/추가: `primary_guardian`
- self 탈퇴 처리: 제한적으로 허용 가능

#### `dog_invites`

- 생성/취소/관리: `primary_guardian`
- 수락: 초대 대상 검증 후 허용

#### `behavior_analysis`

- 조회: 같은 강아지의 `active membership` 사용자
- 생성/정정: API/worker 중심
- 사용자 직접 수정: 기본 금지

#### `reports`

- 조회: 같은 강아지의 `active membership` 사용자
- 외부 공유 정책 변경: `primary_guardian`

#### `user_settings`

- 조회/수정: 본인만

#### `dog_notification_settings`

- 조회: 같은 강아지의 `active membership` 사용자
- 수정: 현재 최신 권장안은 `primary_guardian`만

#### `agent_commands`

- 생성: `agent_runner` 또는 내부 API만
- 조회: raw table 직접 노출 금지
- 요약 정보만 summary view로 노출

#### `agent_approvals`

- 조회: 관련 강아지의 `primary_guardian` 중심
- 승인/거절: `primary_guardian` 기본
- 실행 완료 표시: worker만

#### `audit_logs`

- 생성: API/worker/system만
- 조회: 필요한 범위로 제한 노출

### 18-3. 가족 사용성과 보안의 균형

- `behavior_logs`: guardian 허용 유지
- `dog_env`: guardian 허용 유지
- `dogs` 핵심 수정: primary_guardian 전용
- `dog_notification_settings`: primary_guardian 전용
- 초대/공유/권한 변경: primary_guardian 전용

---

## §19. 자동화 에이전트 보안 구조

### 19-1. 기본 판단

자동화 에이전트가 자주 앱을 컨트롤하는 구조는 가능하다. 다만 `에이전트 = 서비스 전체 관리자` 구조는 피한다.

### 19-2. 권장 구조

`Agent -> command queue -> validator/worker -> execute -> audit log`

### 19-3. 역할 분리

| 주체 | 역할 |
|------|------|
| Frontend | 사용자 인증, 최소 조회 |
| FastAPI | 쓰기 작업, 외부 연동, 상태 전이 |
| Automation Agent | 제한된 전용 토큰으로 명령 요청 생성 |
| Worker | queue 소비, 검증 후 실행 |

### 19-4. 고위험 작업 예시

- 보호자 설정 변경
- 외부 메신저 실제 발송
- 리포트 외부 공유
- 자동화 규칙 변경
- 데이터 삭제 또는 보관기간 변경

### 19-5. 저위험 작업 예시

- 분석 재실행 요청
- 알림 초안 생성
- 대시보드 추천 갱신
- 훈련 연결 제안

### 19-6. 자동화 테이블 책임

#### `agent_commands`

- 에이전트가 제출한 요청 원본
- 직접 실행 결과를 기록하는 테이블이 아니다.

#### `agent_runs`

- 실제 워커 실행 단위
- 시작/종료/재시도/실패를 기록

#### `agent_approvals`

- 고위험 작업 승인 상태
- `proposed`, `approved`, `rejected`, `executed`, `expired` 후보

#### `audit_logs`

- 사람, 워커, 에이전트의 주요 행위를 공통 포맷으로 기록

#### `private.agent_reasoning_logs`

- 내부 판단 근거
- 프론트 직접 노출 금지

### 19-7. 승인 구조

- 사람 대신 외부에 영향을 주는 작업은 `proposed -> approved -> executed` 단계로 나눈다.
- MVP에서는 메신저 발송이 UI 모의이므로 실제 외부 발송은 필수 아님
- 그러나 승인 구조 자체는 지금 문서에서 먼저 잠근다.

### 19-8. idempotency와 재실행 안전성

- 외부 발송과 상태 변경 작업에는 `Idempotency-Key` header를 기본 적용한다.
- 동일 명령 중복 실행은 안전하게 무시되거나 하나만 반영되도록 설계한다.
- queue ack/archive 전략과 함께 설계한다.
- 동일 키가 다른 payload와 충돌하면 `409 Conflict`로 처리한다.

---

## §20. 감사로그와 운영 추적

### 20-1. 감사 대상

- 사용자 주요 변경
- 가족 멤버십 변경
- 자동화 명령 제출
- 승인/거절
- 외부 영향 작업
- worker 실행 결과

### 20-2. 최소 로그 필드

- `actor_type`
- `actor_id`
- `action`
- `target_type`
- `target_id`
- `result_status`
- `command_type`
- `idempotency_key`
- `created_at`

### 20-3. 로그 분리 원칙

| 로그 | 목적 |
|------|------|
| Auth 감사 로그 | 인증 이벤트 추적 |
| 앱 `audit_logs` | 제품 행위 감사 |
| `agent_reasoning_logs` | 내부 판단 근거 |

### 20-4. 데모 세션 구분 원칙

- 데모 세션은 실제 사용자 세션과 분리한다.
- 감사로그에서도 `actor_type` 또는 동급 구분값으로 식별 가능해야 한다.

---

## §21. 프론트엔드와 백엔드 구조

### 21-1. 저장소 구조 우선안

```text
taillog/
├── apps/
│   ├── web/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── features/
│   │   │   ├── components/
│   │   │   ├── lib/
│   │   │   └── types/
│   │   └── public/
│   └── api/
│       ├── app/
│       │   ├── core/
│       │   ├── security/
│       │   ├── features/
│       │   ├── shared/
│       │   └── main.py
│       ├── tests/
│       └── migrations/
├── packages/
│   ├── contracts/
│   ├── config/
│   └── ui/
├── docs/
│   └── security/
└── legacy/
```

### 21-2. 기능명 일치 규칙

- 프론트 기능 폴더명 = 백엔드 feature 폴더명 = API path 세그먼트
- 임시 이름 `v2`, `new`, `real`, `final` 같은 표현은 지양한다.

### 21-3. 백엔드 feature 맵

```text
apps/api/
├── app/
│   ├── main.py
│   ├── core/
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── security.py
│   │   ├── audit.py
│   │   └── errors.py
│   ├── security/
│   │   ├── claims.py
│   │   ├── policies.py
│   │   ├── secrets.py
│   │   └── idempotency.py
│   ├── shared/
│   │   ├── models/
│   │   ├── enums/
│   │   ├── queues/
│   │   └── utils/
│   └── features/
│       ├── auth/
│       ├── demo/
│       ├── dashboard/
│       ├── monitor/
│       ├── analysis/
│       ├── training/
│       ├── profile/
│       ├── report/
│       └── agent/
└── tests/
```

### 21-4. Feature별 책임

| feature | 책임 |
|--------|------|
| `auth` | 로그인/세션/권한 확인 |
| `demo` | 데모 세션과 프리셋 진입 |
| `dashboard` | 상태 요약과 자동화 허브 데이터 |
| `monitor` | 영상 업로드, 분석 job 시작, 상태 확인 |
| `analysis` | 분석 상세, 규칙 기반 판정, evidence |
| `training` | 추천 훈련, 커리큘럼, 운동 추천 요약 |
| `profile` | 프로필, 생활 환경, 심화 survey |
| `report` | 분석 기반 PDF/공유 출력 |
| `agent` | 자동화 판정, 알림 초안, 코칭/훈련 연결 |

### 21-5. 보안/자동화 전용 파일 책임

| 파일 | 책임 |
|------|------|
| `core/security.py` | 사용자/데모 토큰 검증 |
| `core/audit.py` | 공통 감사로그 기록 |
| `security/claims.py` | 사용자/에이전트 claim 구분 |
| `security/policies.py` | 역할별 허용 액션 매핑 |
| `security/secrets.py` | 비밀값 조회와 회전 전략 |
| `security/idempotency.py` | 중복 실행 방지 |
| `shared/queues/` | queue, 재시도, enqueue/dequeue |
| `features/agent/repository.py` | agent/audit 관련 DB 접근 |
| `features/agent/jobs.py` | queue 소비와 재실행 |
| `features/agent/approvals.py` | 승인 상태 전이 |
| `features/agent/triggers.py` | 분석 완료 등 이벤트 연결 |

### 21-6. API 경로 우선안

- `POST /api/v1/monitor/analyze`
- `GET /api/v1/dashboard`
- `GET /api/v1/analysis/{analysis_id}`
- `GET /api/v1/training`
- `GET /api/v1/training/{curriculum_id}`
- `GET /api/v1/profile`
- `PATCH /api/v1/profile`
- `POST /api/v1/profile/survey-advanced`
- `GET /api/v1/report/{analysis_id}`
- `POST /api/v1/demo/session`
- `POST /api/v1/agent/evaluate`

### 21-7. 실제 참고 소스 원칙

구현자는 막연히 "레거시 참고"라고 쓰지 않는다. 실제 참고할 파일은 `docs/ref/SOURCE-MAP.md`에 적힌 절대 경로를 기준으로 확인한다.

핵심 예시:

- 랜딩 참고: `/Users/family/jason/taillogproduction/DogCoach/Frontend/src/components/features/landing/`
- 포즈 전처리/시각화 참고: `/Users/family/jason/taillogproduction/dogpose/frontend/src/components/PoseAnalysis.jsx`
- 포즈 API 구조 참고: `/Users/family/jason/taillogproduction/dogpose/backend/api/routes.py`
- 행동 분류/카피 참고: `/Users/family/jason/TaillogToss/src/lib/data/analysis/`
- 커리큘럼/매핑 참고: `/Users/family/jason/TaillogToss/src/lib/data/mappings/behaviorToCurriculum.ts`
- 규칙 엔진/예산 게이트 참고: `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/ai_recommendations/`
- 운동 추천 참고: `/Users/family/jason/taillogproduction/dogfitai/dogfit-app/app/api/exercises/route.ts`
- 견종 데이터 참고: `/Users/family/jason/taillogproduction/dog-mcp/server.py`

### 21-8. 코드 패턴/공식문서 참고 원칙

- 실제 구현 패턴은 `docs/ref/PATTERNS.md`를 따른다.
- 프레임워크와 보안 관련 공식 근거는 `docs/ref/OFFICIAL-REFERENCES.md`를 따른다.
- 참고 소스가 실제로 없으면 `없는 패턴`으로 명시하고 새 구현으로 처리한다.
- 참고 소스가 있는데 문서에 경로가 없으면 먼저 `SOURCE-MAP.md`를 갱신한 뒤 작업한다.

---

## §22. UI/UX와 디자인 시스템 원칙

### 22-1. 디자인 목표

- 발표형 제품으로서 첫 인상이 명확해야 한다.
- 자동화, 건강, 반려견 컨텍스트가 동시에 느껴져야 한다.
- 카드 수를 늘리기보다 정보 계층을 분명히 한다.

### 22-2. UI 작업 방식

권장 순서:

1. 시안 생성
2. HTML 구조 참고
3. 이미지/분위기 참고
4. 디자인 토큰 정리
5. 실제 컴포넌트 구현

### 22-3. 토큰 원칙

- 색상, 타이포, 간격, radius, shadow, 상태 색상은 토큰으로 먼저 정의한다.
- 기능별 화면에서 임의 스타일을 새로 늘리지 않는다.
- CTA, 카드, 배지, 탭, 섹션 헤더는 같은 토큰 체계를 공유한다.

### 22-4. 레이아웃 원칙

| 뷰포트 | 레이아웃 |
|--------|---------|
| Desktop | 좌측 내비 + 메인 콘텐츠 |
| Mobile | 하단 탭 바 + 풀스크린 콘텐츠 |
| Monitor | 입력/결과 중심 스플릿 레이아웃 우선 |

### 22-5. 상태 처리 원칙

- 로딩: skeleton
- 에러: 재시도 가능한 에러 카드
- 빈 상태: CTA가 있는 빈 상태
- 분석 중: 단계가 보이는 진행 상태
- 실패: 재시도 + 샘플 체험

---

## §23. 기술 스택과 코드 패턴

### 23-1. 프론트엔드 스택

- Next.js
- React
- TanStack Query
- Tailwind CSS
- shadcn/ui
- Recharts
- Framer Motion
- Supabase JS

### 23-2. 백엔드 스택

- FastAPI
- Python 3.11+
- SQLAlchemy async
- asyncpg
- OpenCV
- 포즈 추정 엔진
- 선택적 LLM 어댑터

### 23-3. 기본 코드 패턴

#### 프론트

- App Router
- feature 단위 폴더 구조
- 서버 상태와 UI 상태 분리

#### 백엔드

`Router -> Service -> Repository`

### 23-4. 설계 패턴 원칙

- Router는 HTTP 진입점만 담당
- Service는 비즈니스 로직
- Repository는 DB 접근
- jobs/triggers는 후속 비동기 처리를 분리
- 공통 보안 로직은 `core`와 `security` 계층에서 재사용

---

## §24. 시연 시나리오와 데모 전략

### 24-1. 데모 진입 전략

- 권장 경로: `/demo`
- 역할:
  - 심사위원용 고정 진입점
  - 프리셋 강아지 / 샘플 데이터 / 데모 세션 로딩
  - 일반 로그인 흐름과 분리된 발표용 체험 시작

### 24-2. 데모 설계 원칙

- 데모 사용자는 복잡한 회원가입/설문 과정을 거치지 않는다.
- 데모 진입 후에는 별도 소개 화면 없이 프리셋 Dashboard로 바로 진입한다.
- 발표 리허설과 실제 발표에서 동일 URL을 반복 사용할 수 있어야 한다.

### 24-3. 데모 대시보드 첫 화면 원칙

- 정체성 -> 분석 결과 -> 자동화 차별점 -> 직접 체험 CTA 순서
- 설명보다 즉시 이해와 즉시 체험 우선
- 복잡한 차트와 부가 정보는 첫 화면에서 뒤로 미룬다.

### 24-4. 5분 데모 흐름

1. 로그인/데모 진입
2. Dashboard에서 상태/자동화 차별점 확인
3. Monitor에서 영상 분석 실행
4. Analysis에서 결과와 근거 확인
5. Training 또는 Report로 후속 행동 연결

### 24-5. 데모 데이터 기본선

- 강아지 프로필 2마리 내외
- 과거 분석 세션 여러 건
- 행동 로그와 자동화 알림 프리셋
- 훈련 추천 1건 이상
- 리포트 1건 이상

---

## §25. 인프라와 배포 전략

### 25-1. MVP 구성

| 계층 | 역할 |
|------|------|
| Frontend | 정적/SSR 웹앱 배포 |
| Backend 메인 | 분석 API와 자동화 서버 |
| Backend 백업 | 발표 안정성용 fallback |
| Supabase | Auth, DB, Storage |

### 25-2. 운영 원칙

- 발표형 MVP에서는 안정성이 최우선이다.
- 메인 API 장애 시 fallback 경로를 준비한다.
- Storage와 DB는 분리된 책임으로 유지한다.
- 데모 전 워밍업과 데이터 점검을 필수 절차로 둔다.
- 환경변수는 Next.js 루트 `.env*`에서 관리하고, 브라우저에 노출 가능한 값만 `NEXT_PUBLIC_` prefix를 사용한다.

### 25-3. 비용/운영 관점 원칙

- 데모 기간에는 최소 비용 구조를 우선한다.
- AI 호출은 캐시와 예산 게이트로 통제한다.
- 무료/저비용 구간을 우선하되, 발표 실패 위험을 줄이는 안정성 장치를 함께 둔다.

### 25-4. 모바일/하드웨어 약속과의 관계

- 사업계획서상 산출물에는 모바일 앱과 스마트 목걸이 시제품이 포함되어 있다.
- 현재 내부 구현 계약은 `웹 MVP를 먼저 완성하고, 이후 모바일 포장과 하드웨어 프로토타입을 연결하는 순서`를 기준으로 한다.
- 따라서 인프라 문서에서는 웹/서버 구조를 먼저 잠그고, 하드웨어와 모바일 패키징은 파일럿/후속 단계의 연결 과제로 남긴다.

---

## §26. 하드웨어와 장기 로드맵

### 26-1. 현재 판단

하드웨어/웨어러블은 제품 서사와 장기 비전으로 유지하되, MVP 완료 전 필수 선행 조건으로 만들지 않는다.

### 26-2. 장기 방향

- 센서 데이터 연동
- 장기 건강 패턴 추적
- 온디바이스 보조 추론
- 전문가 공유/상담 흐름

### 26-3. 문서상 표현 원칙

- 현재 구현 범위와 장기 비전을 분리해서 쓴다.
- `로드맵`, `확장`, `파일럿`, `후속`이라는 표현을 명확히 사용한다.

---

## §27. 적용 순서 체크리스트

### 27-1. 멀티-guardian + 보안 적용 순서

1. 테이블 추가
2. membership 백필
3. 읽기 경로 전환
4. 쓰기 경로 전환
5. 에이전트 경로 전환
6. RLS 강화
7. 레거시 owner 정리

### 27-2. 상세 순서

#### 1단계. 사전 잠금

- 기존 owner 컬럼 의존 경로 식별
- `agent_notifications`의 `dog_id` 계약 확인
- 개인 설정과 강아지 공용 설정 혼동 경로 식별

#### 2단계. 스키마 추가

- `dog_memberships`
- `dog_invites`
- `dog_notification_settings`
- `agent_commands`
- `agent_runs`
- `agent_approvals`
- `audit_logs`
- `private` schema와 helper function 추가

#### 3단계. 백필

- 기존 `dogs.user_id`를 `primary_guardian membership`으로 백필
- orphan dog, 중복 membership, 관리자 부재 검증

#### 4단계. 읽기 경로 전환

- Dashboard
- Analysis
- Report
- Pose session
- 강아지 목록

#### 5단계. 쓰기 경로 전환

- `behavior_logs`
- `dog_env`
- `dog_notification_settings`
- 멤버십 변경/초대 API 분리

#### 6단계. 에이전트 경로 전환

- direct CRUD -> `agent_commands`
- approval/audit 선부착
- summary view 노출

#### 7단계. RLS 강화

- SELECT 정책 검증 후 UPDATE/INSERT
- 민감 테이블 FORCE RLS 후보 검토
- MFA 요구 후보 분리

### 27-3. 위험한 적용 순서

- RLS를 먼저 세게 걸고 앱 읽기 경로는 나중에 바꾸는 순서
- owner 백필 전에 owner 컬럼을 지우는 순서
- `agent_commands`를 열고 audit/approval을 나중에 붙이는 순서
- `guardian`과 `primary_guardian` 권한 분리 없이 가족 공유를 먼저 여는 순서

---

## §28. 구현 참고 초안

### 28-1. 참고 문서

- 세부 조사/근거/대안 비교: `overview-change-notes.md`
- SQL/RLS 구현 초안: `supabase_migration_multiguardian_security_draft.sql`

### 28-2. 현재 구현 시 주의사항

- SQL 초안은 계약용 초안이며 실제 컬럼명과 enum명에 맞춰 검증해야 한다.
- `agent_notifications`의 최종 `dog_id` 계약이 잠기기 전까지 일부 정책은 선택 적용 상태다.
- `dog_env`는 guardian writable로 유지하지만, 건강 민감 필드가 늘어나면 분리 후보로 관리한다.

### 28-3. 최신 보안 기준 한 줄 요약

- 권한의 최종 진실값은 JWT가 아니라 `dog_memberships`
- 공동 보호자 구조는 `primary_guardian / guardian / viewer`
- 사용자 직접 쓰기보다 `API/worker` 경로 우선
- 에이전트는 direct CRUD 대신 `queue/approval/audit`
- raw `agent_commands`와 내부 reasoning은 프론트 비노출

---

## 변경 이력

| 날짜 | 내용 |
|------|------|
| 2026-04-07 | `overview-v3`를 최신 SSOT로 재정의. 문서 우선순위, IA 4탭 구조, 분석/훈련/프로필 책임, 자동화 경험 원칙, survey 3-step, 2-pass 분석 전략, 멀티-guardian 권한 모델, DB 보안 잠금, agent queue/approval/audit 구조를 통합 반영. |
| 2026-04-07 | `overview-v2`의 사업/아키텍처/데모/분석 파이프라인 본문을 재승격하고, `overview-change-notes`의 최신 IA/자동화/멀티-guardian/보안 결정을 반영해 확장판으로 재작성. |
