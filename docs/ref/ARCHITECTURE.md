# Taillog Architecture

## 목적

이 문서는 프론트, 백엔드, 분석 파이프라인, 자동화 구조를 잠근다.

## 전체 구조

```text
Frontend (Next.js)
  -> FastAPI
  -> Supabase Auth / DB / Storage
  -> Optional GPU/analysis worker
```

## 프론트 기본선

- Next.js App Router
- 공개/인증/앱 라우트 분리
- Dashboard, Monitor, Training, Profile 4탭 구조

## 백엔드 기본선

- FastAPI
- `Router -> Service -> Repository`
- feature 단위 폴더 구조
- agent는 `queue + approvals + audit` 구조

## 분석 기본선

`video upload -> frame extraction -> pose inference -> rule classification -> optional LLM explanation`

## 자동화 기본선

`input -> analysis -> judgement -> alert draft -> coaching -> training link`

## 실제 참고 경로

- DogCoach feature 구조 참고:
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/auth/`
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/dashboard/`
  - `/Users/family/jason/taillogproduction/DogCoach/Backend/app/features/onboarding/`
- dogpose 포즈 API 참고:
  - `/Users/family/jason/taillogproduction/dogpose/backend/api/routes.py`
  - `/Users/family/jason/taillogproduction/dogpose/frontend/src/components/PoseAnalysis.jsx`

## 현재 프로젝트가 따라야 할 구조

```text
apps/api/app/
├── core/
├── security/
├── shared/
└── features/
    ├── auth/
    ├── demo/
    ├── dashboard/
    ├── monitor/
    ├── analysis/
    ├── training/
    ├── profile/
    ├── report/
    └── agent/
```

## 예상 파일 맵

새 문서를 더 만들기보다, 구현자는 아래 파일 맵을 기본선으로 삼는다.

### `apps/web`

```text
apps/web/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── login/page.tsx
│   │   │   ├── auth/callback/page.tsx
│   │   │   └── demo/page.tsx
│   │   ├── (onboarding)/
│   │   │   ├── onboarding/basic/page.tsx
│   │   │   ├── onboarding/behavior/page.tsx
│   │   │   └── onboarding/environment/page.tsx
│   │   └── (app)/
│   │       ├── dashboard/page.tsx
│   │       ├── monitor/page.tsx
│   │       ├── analysis/[analysisId]/page.tsx
│   │       ├── training/page.tsx
│   │       ├── profile/page.tsx
│   │       ├── profile/family/page.tsx
│   │       ├── profile/family/invites/page.tsx
│   │       └── profile/family/approvals/page.tsx
│   ├── features/
│   │   ├── auth/
│   │   ├── demo/
│   │   ├── dashboard/
│   │   ├── monitor/
│   │   ├── analysis/
│   │   ├── training/
│   │   └── profile/
│   ├── components/
│   │   ├── layout/
│   │   ├── charts/
│   │   └── shared/
│   ├── lib/
│   │   ├── api/
│   │   ├── auth/
│   │   ├── supabase/
│   │   └── utils/
│   └── styles/
└── public/
```

### `apps/web` 배치 원칙

- `src/app`은 라우트 엔트리만 둔다.
- 실제 화면 조합, 섹션, 훅, API 호출은 `src/features/*`로 내린다.
- Supabase 브라우저/서버 클라이언트와 세션 유틸은 `src/lib/supabase`, `src/lib/auth`에 둔다.
- `profile/family*` 라우트는 `features/profile` 안에서 family 하위 모듈로 관리한다.
- 폴더 지침은 `apps/web/AGENTS.md`, `apps/web/CLAUDE.md`를 따른다.

### `apps/api`

```text
apps/api/
├── app/
│   ├── main.py
│   ├── core/
│   │   ├── config.py
│   │   ├── db.py
│   │   ├── logging.py
│   │   └── audit.py
│   ├── security/
│   │   ├── deps.py
│   │   ├── claims.py
│   │   ├── policies.py
│   │   ├── secrets.py
│   │   └── idempotency.py
│   ├── shared/
│   │   ├── schemas/
│   │   ├── repositories/
│   │   ├── services/
│   │   └── queues/
│   └── features/
│       ├── auth/
│       │   ├── router.py
│       │   └── service.py
│       ├── demo/
│       │   ├── router.py
│       │   └── service.py
│       ├── dashboard/
│       │   ├── router.py
│       │   ├── service.py
│       │   └── repository.py
│       ├── monitor/
│       │   ├── router.py
│       │   ├── service.py
│       │   └── repository.py
│       ├── analysis/
│       │   ├── router.py
│       │   ├── service.py
│       │   └── repository.py
│       ├── training/
│       │   ├── router.py
│       │   ├── service.py
│       │   └── repository.py
│       ├── profile/
│       │   ├── router.py
│       │   ├── service.py
│       │   ├── repository.py
│       │   ├── family_router.py
│       │   └── family_service.py
│       ├── report/
│       │   ├── router.py
│       │   └── service.py
│       └── agent/
│           ├── router.py
│           ├── service.py
│           ├── repository.py
│           ├── jobs.py
│           └── approvals.py
└── tests/
```

### `apps/api` 배치 원칙

- HTTP 진입점은 각 feature의 `router.py`에서만 받는다.
- 상태 전이와 권한 검사는 `service.py`에 둔다.
- DB 조회/저장은 `repository.py`에 둔다.
- `profile/family*` API는 `profile` feature 안에 같이 두되, family 전용 router/service로 분리한다.
- `agent`는 direct CRUD가 아니라 `router -> service -> repository -> jobs/approvals` 흐름을 따른다.
- 공통 인증/권한/idempotency는 feature 안에 흩뿌리지 말고 `security/*`와 `core/audit.py`에서 재사용한다.
- 폴더 지침은 `apps/api/AGENTS.md`, `apps/api/CLAUDE.md`를 따른다.

### 시작점 우선순위

- 프론트 작업자는 먼저 `app` 라우트 파일보다 대응 `features/*` 설계부터 잡는다.
- 백엔드 작업자는 먼저 `router.py`를 만들기보다 대응 `service.py`, `repository.py`, request/response schema 계약을 함께 본다.
- 새 파일이 이 맵을 벗어나야 하면 먼저 `overview-v3.md`, `PATTERNS.md`, `WORKFLOW.md`와 충돌하는지 검토한다.
