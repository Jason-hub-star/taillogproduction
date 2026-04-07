# Taillog UI Spec

## 목적

이 문서는 각 화면의 역할과 우선 블록을 빠르게 확인하기 위한 UI 작업 기준이다.

## Stitch 시안 원칙

- Stitch 시안은 참고용이다. 실제 제품 코드는 Stitch HTML을 그대로 포함하지 않는다.
- 시안 생성 결과는 `/Users/family/jason/taillogproduction/docs/design/stitch-outputs/`에서 검토한다.
- 시안에서 채택한 레이아웃/카드 우선순위/톤은 이 문서에 다시 반영한 뒤 구현한다.
- 시안 생성 스크립트는 `/Users/family/jason/taillogproduction/scripts/` 작업공간에서 실행한다.

## Surface Layout Rules

- `Landing`은 `MarketingShell` 기준의 공개 캔버스를 사용한다.
- `Landing`은 `AppShell`의 `max-w-[430px]` 앱 뷰포트에 넣지 않는다.
- `Login`, `Demo`, `Onboarding`은 `AuthShell` 기준의 집중형 레이아웃을 사용한다.
- `Dashboard / Monitor / Training / Profile`만 `AppShell`을 사용한다.
- 공개 랜딩은 데스크톱과 모바일을 모두 고려한 넓은 섹션 리듬을 먼저 잡고, 앱 내부는 모바일 우선 카드 문법을 사용한다.

## Dashboard

우선 순서:

1. 강아지 요약
2. AI 상태 요약
3. 최근 분석 결과
4. AI 에이전트 알림
5. 분석 시작 CTA
6. 훈련 추천
7. 리포트 보조 CTA

## Login

우선 순서:

1. 제품 한 줄 가치
2. Google 로그인
3. Kakao 로그인
4. Demo entry
5. 약관/개인정보 고지

금지:

- 분석 결과 프리뷰를 로그인 화면에 과하게 섞기
- 설정/보조 메뉴를 메인 CTA보다 강하게 두기

## Demo

우선 순서:

1. 데모 세션 발급
2. 프리셋 강아지 로드
3. 즉시 Dashboard 진입

## Onboarding

우선 순서:

1. 기본 정보
2. 대표 문제행동
3. 생활 환경 핵심값

## Monitor

우선 순서:

1. 강아지 컨텍스트
2. 촬영/업로드 선택
3. 짧은 촬영 가이드
4. 영상 미리보기
5. 분석 시작 CTA
6. 진행 상태
7. 결과 프리뷰
8. Analysis CTA

## Analysis Detail

우선 순서:

1. 한 줄 요약
2. 핵심 점수
3. 대표 프레임 + 포즈 오버레이
4. 행동 해석
5. 위험 징후
6. 에이전트 알림
7. 코칭
8. 훈련 CTA
9. 리포트 CTA

## Training

우선 순서:

1. 오늘의 훈련
2. 추천 이유 + 진행률
3. 추천 커리큘럼
4. 운동 추천 요약
5. 전체 커리큘럼 목록

## Profile

우선 순서:

1. 프로필 헤더 + 멀티독 전환
2. 기본 정보
3. 건강/상태
4. 생활 환경
5. 수정 CTA
6. 알림/자동화 설정
7. 가족 공동관리 진입
8. 계정 설정

## Family Management

우선 순서:

1. 현재 멤버 목록
2. 역할 배지
3. 초대 CTA
4. pending invite 목록
5. approval 대기 항목

원칙:

- `primary_guardian`만 초대/역할 변경/승인 액션을 수행
- `guardian`과 `viewer`는 읽기 중심

## S02 기준 7화면 시안 계획

기준 스타일:

- 기준안은 [S02-mint-gentle.png](/Users/family/jason/taillogproduction/docs/design/mobile-renders-signalcraft/S02-mint-gentle.png)다.
- SignalCraft의 정돈된 카드 구조와 푸른 중성 배경을 유지하되, 민트 포인트와 둥근 배지로 약간 더 다정한 톤을 만든다.
- 공통 시각 규칙은 `흰 카드`, `옅은 블루-슬레이트 배경`, `큰 굵은 제목`, `작은 상태 배지`, `과한 장식 없는 귀여움`이다.

### 1. Landing

목적:

- 첫 진입에서 제품 가치와 신뢰감을 짧게 전달한다.
- 현재 구현 상태: DogCoach 랜딩 리듬 기반 포팅 완료 (2026-04-08), 토큰 정합성 정책(strict/hybrid)은 결정 대기.

핵심 요소:

1. 반려견 상태 요약이라는 한 줄 가치
2. 가족 공동관리와 AI 분석을 함께 보여주는 메인 카피
3. 앱 미리보기 한 장
4. `로그인 시작` CTA
5. `데모 보기` CTA

보조 요소:

1. 짧은 기능 3개
2. 개인정보/영상 최소보관 메시지

금지 요소:

- 대시보드 카드 전체를 랜딩에 과하게 노출
- 기술 설명을 첫 화면에 길게 노출
- `AppShell`에 랜딩 전체를 감싸 넣기

### 2. Login

목적:

- 가장 빠르게 인증 진입을 유도한다.

핵심 요소:

1. 짧은 가치 문장
2. Google 로그인
3. Kakao 로그인
4. Demo entry
5. 약관/개인정보 고지

보조 요소:

1. 간단한 신뢰 배지
2. 너무 크지 않은 강아지 일러스트 또는 배지

금지 요소:

- 분석 결과 프리뷰
- 설정 메뉴
- 복잡한 기능 소개

### 3. Dashboard

목적:

- 로그인 직후 오늘 상태와 다음 행동을 한 번에 이해시킨다.

핵심 요소:

1. 강아지 요약 hero
2. AI 상태 요약
3. 최근 분석 결과
4. 에이전트 알림
5. 분석 시작 CTA
6. 훈련 추천

보조 요소:

1. 가족 메모 한 줄
2. 리포트 CTA

금지 요소:

- 세부 그래프 과다 노출
- 카드 수를 너무 많이 늘리는 구성

### 4. Monitor

목적:

- 촬영/업로드에서 분석 시작까지의 입력 경험을 매끄럽게 만든다.

핵심 요소:

1. 현재 선택된 강아지 컨텍스트
2. 촬영 / 업로드 선택
3. 짧은 촬영 가이드
4. 영상 미리보기
5. 분석 시작 CTA
6. 진행 상태

보조 요소:

1. 샘플 영상 가이드
2. 업로드 규격 요약

금지 요소:

- 카메라 권한 설명 과다
- 분석 결과 카드가 입력 화면을 압도하는 구조

### 5. Analysis Detail

목적:

- 분석 결론, 근거, 다음 액션을 가장 설득력 있게 보여준다.

핵심 요소:

1. 한 줄 요약
2. 핵심 점수
3. 대표 프레임 + 포즈 오버레이
4. 행동 해석
5. 위험 징후
6. 훈련 CTA
7. 리포트 CTA

보조 요소:

1. 에이전트 알림
2. 가족 공유 메모

금지 요소:

- 점수만 있고 해석이 없는 화면
- 근거보다 CTA가 먼저 튀는 구조

### 6. Training

목적:

- 결과를 실제 행동으로 연결하는 실행 화면이 된다.

핵심 요소:

1. 오늘의 훈련
2. 추천 이유
3. 진행률
4. 추천 커리큘럼
5. 운동 추천 요약

보조 요소:

1. 이어서 하기
2. 세션 길이와 난이도

금지 요소:

- 코스 목록만 길게 보여주는 학습관리 페이지화
- 설명 없이 운동 카드만 나열하는 구조

### 7. Profile / Family

목적:

- 강아지 컨텍스트와 가족 공동관리 설정을 함께 관리한다.

핵심 요소:

1. 프로필 헤더
2. 기본 정보
3. 건강/생활 환경
4. 알림/자동화 설정
5. 가족 멤버 목록
6. 역할 배지
7. 초대 CTA

보조 요소:

1. pending invite
2. approval 대기 항목

금지 요소:

- 단순 설정 페이지처럼만 보이는 구조
- `primary_guardian` 권한 액션과 일반 조회 정보를 같은 무게로 섞는 구성

## 시안 제작 순서

1. `Login`
2. `Dashboard`
3. `Monitor`
4. `Analysis Detail`
5. `Training`
6. `Profile / Family`
7. `Landing`

원칙:

- 먼저 앱 내부 핵심 루프를 닫고, 랜딩은 마지막에 톤을 맞춘다.
- 모든 화면은 `S02`의 민트 포인트와 둥근 상태 배지 문법을 공유한다.
- 시안 단계에서는 실제 구현 가능한 카드 우선순위를 유지하고, 장식 요소는 최소화한다.

## S02 프론트 구현 규칙

원칙:

- 구현 우선순위는 `문서 -> 시안 -> 실제 컴포넌트`다.
- 시안 HTML은 복붙하지 않고, 실제 프론트 구조에 맞게 재구현한다.
- 레이아웃, 간격, 카드 우선순위는 시안을 따르되, 데이터 흐름과 상태 처리는 앱 구조를 따른다.
- 시안에서 보이는 모든 값은 더미로 취급하고, 실데이터 연결 전까지는 계약된 placeholder만 사용한다.

권장 구현 흐름:

1. `ROUTE-MAP.md` 기준으로 페이지 라우트 골격 생성
2. `UI-SPEC.md` 기준으로 화면 블록 순서 고정
3. `디자인 토큰` 먼저 적용
4. 공통 컴포넌트 생성
5. 화면별 섹션 조립
6. API 연결
7. empty / loading / error 상태 추가

시안 반영 방식:

- `Landing`, `Login`, `Dashboard`, `Monitor`, `Analysis Detail`, `Training`, `Profile / Family`를 각각 페이지 단위로 구현한다.
- 시안의 큰 제목, 히어로 카드, 2열 통계 박스, 상태 배지, 하단 탭은 공통 UI 패턴으로 승격한다.
- `Profile / Family`는 한 화면 안에 다 넣기보다 실제 구현에서는 `Profile` 본문과 `Family Management` 서브 영역으로 나눠도 된다.

금지:

- 시안 HTML 전체를 페이지 컴포넌트에 그대로 붙여넣기
- 화면마다 임의 색상과 임의 radius를 새로 정의하기
- 페이지별로 다른 버튼 스타일을 만드는 것

## S02 디자인 토큰

토큰 SSOT 원칙:

- 디자인 토큰은 `apps/web/src/styles/tokens.css` 또는 동등한 전역 토큰 파일을 SSOT로 둔다.
- 페이지 로컬 CSS에서 색상값과 radius를 직접 박지 않는다.
- semantic token 이름을 우선하고, raw color는 토큰 정의 파일에서만 관리한다.

권장 토큰 파일 위치:

- `apps/web/src/styles/tokens.css`
- `apps/web/src/styles/globals.css`

### 1. Color Tokens

raw:

- `--mint-500: #10b981`
- `--mint-600: #059669`
- `--mint-50: #ecfdf5`
- `--teal-500: #0ea5a4`
- `--blue-50: #eff6ff`
- `--slate-50: #f6f9fc`
- `--slate-100: #e2e8f0`
- `--slate-400: #94a3b8`
- `--slate-500: #64748b`
- `--slate-900: #0f172a`
- `--white: #ffffff`
- `--amber-50: #fff7ed`
- `--amber-600: #d97706`
- `--yellow-kakao: #fee500`
- `--kakao-text: #191919`

semantic:

- `--color-bg: var(--slate-50)`
- `--color-surface: var(--white)`
- `--color-surface-soft: var(--mint-50)`
- `--color-surface-info: var(--blue-50)`
- `--color-border: var(--slate-100)`
- `--color-text-primary: var(--slate-900)`
- `--color-text-secondary: var(--slate-500)`
- `--color-accent: var(--mint-500)`
- `--color-accent-strong: var(--mint-600)`
- `--color-accent-soft: var(--mint-50)`
- `--color-success-bg: var(--mint-50)`
- `--color-success-text: var(--mint-600)`
- `--color-warning-bg: var(--amber-50)`
- `--color-warning-text: var(--amber-600)`
- `--color-kakao-bg: var(--yellow-kakao)`
- `--color-kakao-text: var(--kakao-text)`

### 2. Typography Tokens

- `--font-heading: "Plus Jakarta Sans", "Pretendard Variable", Pretendard, sans-serif`
- `--font-body: "Pretendard Variable", Pretendard, -apple-system, sans-serif`
- `--text-hero: clamp(2rem, 1.7rem + 1.8vw, 2.7rem)`
- `--text-title-1: 1.75rem`
- `--text-title-2: 1.25rem`
- `--text-body: 0.95rem`
- `--text-caption: 0.75rem`
- `--tracking-tight: -0.04em`
- `--tracking-ui: -0.01em`

타이포 원칙:

- hero/title은 `Plus Jakarta Sans`
- 본문과 설명은 `Pretendard`
- 억지 serif는 넣지 않는다

### 3. Radius Tokens

- `--radius-sm: 12px`
- `--radius-md: 18px`
- `--radius-lg: 28px`
- `--radius-pill: 999px`

적용 기준:

- 배지/작은 버튼: `sm`
- 카드/입력/CTA 버튼: `md`
- 히어로/큰 패널: `lg`

### 4. Spacing Tokens

- `--space-1: 4px`
- `--space-2: 8px`
- `--space-3: 12px`
- `--space-4: 16px`
- `--space-5: 20px`
- `--space-6: 24px`
- `--space-7: 32px`

적용 기준:

- 카드 내부 기본 패딩: `16px` 또는 `20px`
- 화면 좌우 여백: `16px`
- 카드 간 세로 간격: `14px ~ 16px`
- 히어로 패딩: `20px ~ 24px`

### 5. Shadow Tokens

- `--shadow-card: 0 1px 3px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.05)`
- `--shadow-none: none`

원칙:

- 기본 카드는 `shadow-card`
- 분석용 다크 화면이 아니면 그림자를 과하게 키우지 않는다

### 6. Motion Tokens

- `--duration-fast: 120ms`
- `--duration-normal: 220ms`
- `--ease-standard: cubic-bezier(0.25, 1, 0.5, 1)`

원칙:

- 탭 전환, 버튼 탭, 카드 등장 정도만 사용
- 배경이 떠다니는 과한 motion은 금지

## 공통 컴포넌트 매핑

토큰을 먼저 적용할 공통 컴포넌트:

1. `AppShell`
2. `TopHeroCard`
3. `InfoCard`
4. `StatBox`
5. `StatusBadge`
6. `PrimaryButton`
7. `SecondaryButton`
8. `BottomTabBar`
9. `SectionLabel`
10. `DogAvatarBadge`

화면별 조립 원칙:

- `Dashboard`는 `TopHeroCard + StatBox + InfoCard` 중심
- `Monitor`는 `TopHeroCard + ModeSelector + VideoPreviewCard + PrimaryButton`
- `Analysis Detail`은 `TopHeroCard + StatBox + PoseFrameCard + InfoCard + CTA pair`
- `Training`은 `TopHeroCard + CurriculumCard + ProgressRow + PrimaryButton`
- `Profile / Family`는 `TopHeroCard + ProfileInfoCard + FamilyMembersCard + SettingsCard`

## 코드 이행 메모

권장 코드 위치:

- `apps/web/src/styles/tokens.css`
- `apps/web/src/app/(marketing)/page.tsx`
- `apps/web/src/app/login/page.tsx`
- `apps/web/src/app/(app)/dashboard/page.tsx`
- `apps/web/src/app/(app)/monitor/page.tsx`
- `apps/web/src/app/(app)/analysis/[analysisId]/page.tsx`
- `apps/web/src/app/(app)/training/page.tsx`
- `apps/web/src/app/(app)/profile/page.tsx`
- `apps/web/src/app/(app)/profile/family/page.tsx`

에이전트 작업 원칙:

- 먼저 토큰과 공통 컴포넌트를 만든 뒤 페이지를 만든다.
- 페이지를 먼저 복붙 스타일로 만들고 나중에 토큰화하는 순서는 지양한다.
- 최종 목표는 `시안 비슷함`이 아니라 `문서와 맞는 일관된 제품 UI`다.
