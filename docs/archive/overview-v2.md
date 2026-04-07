# Taillog v2 — Overview (Legacy Reference)

> **구버전 문서** — 최신 SSOT는 `overview-v3.md`다.
> 이 문서는 과거 기준 보존용 참조 문서이며, 최신 구현 결정과 보안 잠금에는 사용하지 않는다.
> 아래 본문에는 당시 표현이 그대로 남아 있어 `SSOT`, `실제 빌드 계약서` 같은 문구가 등장할 수 있다.
> 그런 표현은 모두 **역사적 맥락 보존용**으로만 읽고, 현재 결정에는 적용하지 않는다.

> **Single Source of Truth** for Taillog v2 MVP.
> 정부 반려동물산업 스타트업 지원사업 2차 발표용 심사위원 체험 MVP.
> **사업계획서 정합 문서** — `사업계획서.md`와 1:1 대응 유지.
> 이 문서를 기반으로 세부 문서(ARCHITECTURE, SCHEMA, ROUTE-MAP 등)가 파생된다.
> 문서 분리 시 각 파일 상단에 `> 원본: overview-v2.md §[섹션번호]` 명시.

**최종 수정:** 2026-04-07
**작성자:** Claude (주인님 김주영 감수)

---

## §0. 문서 역할 & 잠금 규칙

### 문서 역할 분리
| 문서 | 역할 | 반드시 잠그는 것 | 잠그지 않는 것 |
|------|------|----------------|---------------|
| **사업계획서.md** | 외부 발표/심사용 약속 문서 | 문제 정의, 고객, 차별점, KPI, 예산, 단계별 로드맵 | 구현 세부 기술선택, 파일 구조, API, 실제 개발 순서 |
| **overview-v2.md** | **레거시 참조 문서** | 과거 범위, 당시 라우트/데이터 모델/아키텍처 판단의 맥락 보존 | 최신 구현 결정, 최신 보안 잠금, 현재 에이전트 작업 기준 |
| **파생 문서** | 세부 구현/검증 문서 | 당시 `overview-v2.md`에서 어떻게 분화됐는지 추적 | 현재 정본인 `overview-v3.md`를 덮어쓰는 독자 결정 |

### 빌드 잠금 매트릭스
| 영역 | 지금 잠그는 결정 | 이유 | 에이전트 금지 사항 |
|------|----------------|------|------------------|
| **제품 목표** | 심사위원이 5분 안에 이해하고 체험 가능한 **웹 MVP** | 발표 성공이 최우선 | B2B 운영도구, 커뮤니티, 결제 추가 |
| **핵심 사용자** | 심사위원 데모 사용자 1명 + 보호자 시나리오 1마리 | 데모 동선 단순화 | 멀티테넌트/B2B 운영자 흐름 선행 구현 |
| **클라이언트** | **Next.js 웹앱 고정** | 가장 빠른 검증 경로 | 네이티브 앱, RN, 토스 미니앱 재확장 |
| **입력 방식** | 15~60초 업로드 영상 분석 | 브라우저/발표장 안정성 우선 | 실시간 스트리밍, 브라우저 추론 복귀 |
| **분석 방식** | 서버 기준 2-pass 파이프라인 + 규칙 엔진 폴백 | 정확도/안정성 확보 | 단일 LLM 추론만으로 전체 판단 |
| **알림 경험** | 대시보드 기록 + 메신저 **UI 모의** | 사업계획서 정합성과 데모 안정성 동시 확보 | 실제 카카오/텔레그램 발송을 MVP 필수로 승격 |
| **데이터 경계** | 신규 Supabase, 데모 프리셋, 샘플 강아지 기준 | 레거시 오염 방지 | DogCoach/기존 운영 데이터 직접 이관 |
| **하드웨어** | 목걸이/센서는 발표 서사와 로드맵으로만 유지 | 협약 정합성 유지 | MVP 완료 전 하드웨어 연동을 선행 조건화 |
| **모델 선택** | 포즈 모델은 **검증된 개 포즈 모델**, 행동 모델은 **검증된 Gemma 계열 또는 동급 모델 + 규칙 폴백** | 미검증 모델명 고정은 재작업 유발 | 공식 문서/벤치 없이 특정 신형 모델에 종속 |

### 레거시 자산 사용 규칙
- **TaillogToss / DogCoach**: 제품 자산의 핵심 원본. 행동 분류, 커리큘럼, 추천 엔진, Budget/Cache 패턴을 우선 이식.
- **dogpose / dogfitai**: **참고용 연구 자산**. 아이디어와 실험 흔적만 참고하고 그대로 복붙하지 않는다.
- **openclaw / jasonob / vibehub-media / unityctl / daykervibe / vibecoding**: 에이전트 운영 규칙, SSOT 구조, 발표형 데모 설계, 제출 증빙 구조를 차용한다.
- 레거시 코드를 가져올 때는 항상 `출처 → 왜 가져오는지 → 무엇을 수정할지 → 무엇을 버릴지` 4가지를 함께 기록한다.

### AI 에이전트 작업 가드레일
1. 코딩 시작 전 반드시 `§0 → §B → §C → §D → §E → §J` 순으로 읽는다.
2. 새 기능/새 테이블/새 라우트 추가 전, 이 문서에 범위와 이유를 먼저 반영한다.
3. `후순위`, `프로덕션 비전`, `로드맵`, `연구`, `확장성` 표시는 **지금 구현하지 않는 것**으로 간주한다.
4. 사업계획서와 충돌하면: **외부 약속은 사업계획서**, **현재 구현 선택은 overview-v3.md**를 따른다.
5. 새 모델이나 새 프레임워크는 "기존 잠금보다 명확히 낫다"는 근거 없이는 도입하지 않는다.
6. 실험은 허용하되, MVP 기본 경로를 바꾸는 실험은 별도 표기로 격리한다.
7. 모든 구현은 데모 시나리오 1개 이상과 연결되어야 한다.

### 권장 서브에이전트 분업
| 역할 | 책임 | 권한 범위 |
|------|------|----------|
| **spec-agent** | 요구사항 충돌 확인, 문서 잠금 갱신 | 문서 읽기/수정 |
| **porting-agent** | TaillogToss/DogCoach 레거시 이식 설계 | 지정 소스 코드 읽기, 타깃 코드 수정 |
| **research-agent** | 모델/법규/벤치마크 확인 | 웹 검색, 읽기 전용 |
| **demo-qa-agent** | 심사 동선 검증, fallback 점검 | 실행/테스트, 체크리스트 갱신 |

### 증빙 원칙
- 기능 추가보다 **재현 가능한 검증**을 우선한다.
- 최소 증빙 세트는 `데모 동선 1개 + 분석 샘플 비디오 10개 + 실패/폴백 케이스 3개`로 고정한다.
- 모델/프롬프트/룰 변경 시, 같은 샘플 세트로 전후 비교를 남긴다.
- 발표용 수치는 공식 문서, 실측 로그, 또는 캡처 가능한 테스트 결과가 있을 때만 확정 문구로 승격한다.

### 현재 열어둘 결정
| 항목 | 현재 기본값 | 잠금 해제 조건 |
|------|-----------|---------------|
| 포즈 모델 최종본 | 현재 서버 포즈 baseline 유지, SuperAnimal은 연구 브랜치 평가 | 20개 샘플 비디오 정확도/속도 + 라이선스 검토 완료 |
| 행동 LLM 최종본 | Gemma 계열 우선, 규칙 엔진 폴백 유지 | 공식 문서 + 실제 추론 테스트 + 비용 검증 완료 |
| 실제 메신저 연동 | UI 모의 | 발표 이후 텔레그램 봇부터 별도 검증 |
| 하드웨어/센서 스키마 | 로드맵만 유지 | MVP 웹 시연 안정화 이후 |
| B2B 대시보드 | 소개 수준만 유지 | 보호자용 코어 플로우 완성 후 |

> **주의:** 본 문서의 일부 `Gemma 4`, `E2B/E4B`, 비디오 이해 관련 표기는 연구 가설이 섞여 있다.
> **MVP 잠금 기준은 "Gemma 계열 또는 동급 검증 모델 + 규칙 폴백"** 이며, 특정 신형 모델명은 공식 문서/실측 전까지 구현 고정값으로 간주하지 않는다.

---

## 목차

- §0. 문서 역할 & 잠금 규칙
- §A. 사업 컨텍스트
- §B. 제품 정의 & MVP 범위
- §C. 사용자 흐름
- §D. 시스템 아키텍처 & AI 모델 전략
- §E. 데이터 모델
- §F. 포즈 추정 파이프라인 (★ 핵심)
- §G. 행동 분석 엔진 & 데이터 자산
- §H. 견종 데이터베이스
- §I. AI 운동 추천
- §J. 페이지 & 라우트 맵
- §K. UI/UX 설계
- §L. 기술 스택 & 코드 패턴
- §M. 심사 기준 대응
- §N. 시연 시나리오
- §O. 하드웨어 웨어러블 확장성 (프로덕션 비전)
- §P. Gemma 계열 파인튜닝 로드맵
- §Q. 인프라 & 배포 전략

---

## §A. 사업 컨텍스트

> **정합 참조:** `사업계획서.md` 전체

### 사업 개요
- **창업과제명:** Openclaw 연동 지능형 반려동물 모니터링 서비스
- **사업:** 반려동물산업 스타트업 발굴 및 창업지원 (정부)
- **단계:** 2차 발표 준비
- **목표:** 심사위원이 직접 체험 가능한 MVP 시연 (QR코드 → 즉시 접근)
- **예산:** 총 2,500만원 (도지원금 2,000만 + 자부담 500만)
- **현재 상태:** 반려견 훈련데이터 AI 추천 크로스 플랫폼 70% 완료 (https://mungai.co.kr)

### 제품 비전
**Taillog** — AI 기반 반려견 행동 분석 + 자동화 에이전트 플랫폼
- CCTV/웹캠 영상 → AI 포즈 추정 → 행동 자동 분석
- **AI 에이전트가 이상 행동 감지 시 보호자에게 메신저로 자동 알림 + 양방향 코칭** (사업 핵심 차별점)
- 행동 패턴 AI 분석 (분리불안, 짖음, 수면, 파괴 행동 등)
- 견종 맞춤 정보 + AI 운동 코칭
- 전문가(수의사/훈련사) 연계 리포트

> **"OpenClaw"란?** 사업계획서에서 사용한 명칭으로, 자동화 AI 에이전트의 대명사.
> 실제 구현은 **FastAPI 기반 자체 에이전트 루프**로 구축한다.
> 별도의 에이전트 프레임워크(LangChain, CrewAI 등)는 사용하지 않는다.

### 핵심 KPI (사업계획서 + 심사 기준)
| 지표 | 목표 | 측정 방법 |
|------|------|----------|
| 포즈 분석 데모 안정성 | 15-30초 영상 업로드 → 분석 → 오버레이 렌더 완료 | 데모 시나리오 |
| 분석 응답 시간 | < 10초 (15초 영상 기준, Modal T4 GPU) | API 응답 시간 |
| 핵심 기능 체험 | 6개 기능 모두 시연 | 데모 시나리오 완료 |
| 행동 분류 정확도 | 6가지 유형 자동 분류 | 기존 데이터 기반 검증 |
| 기초 행동 감지 정확도 | 80% 이상 (짖음, 활동량, 휴식) | 사업계획서 v1.0 목표 |
| AI 에이전트 알림 | 이상 행동 감지 → 메신저 알림 시연 | 데모 시나리오 |

### 협약기간 내 마일스톤 (사업계획서 기준)
| 단계 | 시기 | 산출물 | KPI |
|------|------|--------|-----|
| **v1.0 MVP** | 협약 후 1~3개월 | 데이터 수집 파이프라인 + 기초 행동 감지 + 메신저 알림 | 감지 정확도 80% |
| **v2.0 파일럿** | 협약 후 4~6개월 | 양방향 챗봇 + 웹 대시보드 + 행동 유형 확대 | 오탐률 10% 이하, 만족도 4점+ |

---

## §B. 제품 정의 & MVP 범위

### 전략 전환 (2026-04-07)
```
[이전] DogCoach 프로젝트에 (v2)/ 라우트 추가
[현재] /Users/family/jason/taillogproduction 에 신규 프로젝트 구축
       → DogCoach 랜딩페이지 + TaillogToss 핵심 기능 참조
       → 더 나은 UX로 새로 구축
       → 레거시 프로젝트는 참조 전용 유지
```

> **TaillogToss는 토스 미니앱(Granite.js + React Native)** 이므로 직접 확장 불가.
> TaillogToss의 핵심 로직(행동 분류 엔진, 커리큘럼, 분석 엔진)을 **Next.js 웹앱에 이식**한다.
> `dogfitai`, `dogpose`는 **연구 메모/알고리즘 참고용**으로만 사용하며 그대로 재사용하지 않는다.

### MVP에서 구현하는 것
| 기능 | 설명 | 우선순위 | 사업계획서 대응 |
|------|------|---------|---------------|
| **AI 에이전트 (자동화)** | 행동 감지 → 자동 판단 → 메신저 알림 + 코칭 | ★★★ **핵심 차별점** | OpenClaw 에이전트 |
| **Monitor (포즈 분석)** | 웹캠 영상 녹화(~15-60초) → 서버 GPU 분석 → 스켈레톤 + 근육 + 점수 | ★★★ 핵심 | CCTV 영상 분석 |
| **Dashboard** | 건강 요약, 행동 트렌드, 에이전트 알림 이력, 최근 분석 | ★★★ | 웹 대시보드 |
| **Analysis (행동 분석)** | TaillogToss 분류 엔진 + DogCoach AI 분석 통합 | ★★☆ | 행동분류 AI 모델 |
| **Training (훈련 커리큘럼)** | 7종 커리큘럼 × 35일 × A/B/C 변형 (TaillogToss 이식) | ★★☆ | 맞춤형 훈련 코칭 |
| **Breed (견종)** | 견종 검색, 환경 추천, 비교 (200종) | ★★☆ | 견종 맞춤 추천 |
| **Exercise (운동)** | AI 맞춤 운동 3개 추천 (Gemma) | ★★☆ | AI 운동 코칭 |
| **Report** | 종합 PDF 리포트 (수의사/훈련사 연계용) | ★☆☆ | 전문가 공유 확장 |
| **메신저 알림 UI** | 카카오톡/텔레그램 알림 미리보기 (UI 모의, 실제 발송은 후순위) | ★★☆ | 메신저 연동 시연 |

### MVP에서 구현하지 않는 것
- 결제/구독 시스템 (프리미엄은 후순위)
- 소셜 기능 (커뮤니티, 공유)
- 실제 메신저 발송 (UI 모의로 시연, 실제 연동은 텔레그램 봇부터 후순위)
- 다국어 지원 (한국어 only)
- 네이티브 앱 (웹앱 고정, 크로스앱은 추후 결정)
- ONNX 클라이언트 실시간 추론 (실패 확인됨 → 서버 분석만)
- 스마트 목걸이 하드웨어 (사업계획서에는 있지만 MVP 범위 밖, §O 참조)

### 프로젝트 구조
```
/Users/family/jason/taillogproduction/ ← 프로젝트 루트
├── Frontend/                          ← Next.js 16 웹앱 (신규)
├── Backend/                           ← FastAPI (신규)
├── DogCoach/                          ← 레거시 (랜딩 참조용, 완성 후 삭제)
├── TaillogToss/                       ← 레거시 (기능 이식 참조, 완성 후 삭제)
├── dogpose/                           ← 레거시 (포즈 코드 참조, 완성 후 삭제)
├── dog-mcp/                           ← 레거시 (견종 데이터 참조, 완성 후 삭제)
└── dogfitai/                          ← 레거시 (운동 프롬프트 참조, 완성 후 삭제)
```

### Supabase 인스턴스
- **URL:** `https://qufjlveukaoiokhpkhwj.supabase.co`
- **참고:** DogCoach와 **다른 계정/인스턴스**. 스키마 새로 구축.

### 데모 접근 전략 (심사위원용)
```
PPT에 QR코드 → https://taillog.app?token=DEMO_2026
  → 데모 토큰으로 자동 세션 발급
  → 샘플 강아지 데이터 프리셋 로딩
  → 로그인 없이 전체 기능 체험
```

### 이식할 자산 (검증됨)
| 출처 프로젝트 | 자산 | 이식 대상 | 경로 |
|-------------|------|----------|------|
| **dogpose** | PoseAnalysis.jsx (전처리/후처리 로직 참고) | Backend v2_pose (재작성 포팅) | `/Users/family/jason/taillogproduction/dogpose/frontend/src/components/PoseAnalysis.jsx` |
| **dogpose** | FastAPI 세션/생체 API 구조 | Backend v2_pose/router.py | `/Users/family/jason/taillogproduction/dogpose/backend/api/routes.py` |
| **dogpose** | YOLO 기반 포즈 설정 참조 | Backend 모델 config | `/Users/family/jason/taillogproduction/dogpose/model/config.yaml` |
| **dog-mcp** | 200종 견종 CSV + 검색/추천 로직 | Backend v2_breed | `/Users/family/jason/taillogproduction/dog-mcp/server.py`, `breeds.csv` |
| **dogfitai** | 운동 추천 프롬프트 + 타입 구조 | Backend v2_exercise | `/Users/family/jason/taillogproduction/dogfitai/dogfit-app/app/api/exercises/route.ts` |
| **TaillogToss** | 행동 분류 엔진 (10→6→4단계) | Backend v2_analysis | `/Users/family/jason/TaillogToss/src/lib/data/` |
| **TaillogToss** | 7종 커리큘럼 + 분석 카피 | Backend v2_analysis | `/Users/family/jason/TaillogToss/src/lib/data/analysis/` |
| **DogCoach** | AI 추천 파이프라인 (Budget + Cache) | Backend v2_analysis 재활용 | `DogCoach/Backend/app/features/ai_recommendations/` |
| **DogCoach** | 규칙 기반 행동 분류 + 프롬프트 | Backend v2_analysis 재활용 | `DogCoach/Backend/app/features/coach/prompts.py` |

---

## §C. 사용자 흐름

### 메인 흐름
```
[QR코드 스캔 or URL 접속] → 데모 토큰 자동 로그인 (심사위원)
                          → 카카오/구글 OAuth (일반 사용자)
    ↓
[대시보드] — 건강 요약 + 행동 트렌드 + AI 에이전트 알림 이력 + 최근 분석
    ↓ (사이드바 네비게이션)
    ├── [Monitor] — 웹캠 ON → 녹화(15-60초) → Modal GPU 서버 전송 → 분석 결과
    │       └── [세션 상세] — 스켈레톤 + 근육 오버레이 + 행동 분석 카드
    ├── [Analysis] — 행동 분석 목록 → 분석 상세 (AI 인사이트 + 위험도 + 커리큘럼 추천)
    ├── [Training] — 커리큘럼 목록(7종) → 일별 훈련 스텝 → A/B/C 변형 선택
    ├── [Breed] — 견종 검색/추천 → 견종 상세 (환경 적합도 점수)
    ├── [Exercise] — AI 운동 추천 → 운동 상세 가이드 (5단계 이상)
    └── [Report] — 종합 PDF 다운로드 (수의사/훈련사 연계 리포트)
```

### AI 에이전트 흐름 (★ 사업 핵심)
```
[백그라운드 자동화 루프]
    ↓
[영상 분석 완료] → AI 행동 판단 (Gemma)
    ↓
[이상 감지?]
    ├── YES → [메신저 알림 UI 표시]
    │         "강아지의 스트레스 지수가 높습니다.
    │          안정화 음악을 틀까요? [승인] [거부]"
    │         → 보호자 승인 시 자동 조치
    │         → 상세 분석 리포트 대시보드 기록
    └── NO  → 정상 기록 저장, 다음 분석 대기
```

> **MVP 범위:** 메신저 알림은 **UI 모의 화면**으로 시연.
> 실제 카카오톡/텔레그램 발송은 후순위. 대시보드에서 알림 미리보기 모달로 충분.

---

## §D. 시스템 아키텍처 & AI 모델 전략

### D-1. AI 모델 통일 전략

> **MVP 잠금:** 사용자에게 약속하는 것은 특정 모델명이 아니라 **일관된 결과 JSON과 안정적인 데모 흐름**이다.
> 기본 경로는 `서버 포즈 엔진 1종 → 규칙 기반 행동 분류 → 선택적 LLM 설명 생성`으로 고정한다.
> `SuperAnimal`, `Gemma` 멀티모달 고도화, 파인튜닝, 온디바이스는 검증 완료 전까지 연구선으로 취급한다.

#### 기존 문제: 모델 파편화
```
DogCoach Backend  → OpenAI gpt-4o-mini ($0.75/M) + Ollama qwen2.5 폴백
DogFitAI          → Google Vertex gemini-2.0-flash-lite (비용 미추적!)
DogPose           → ONNX YOLOv11-pose 브라우저 (실패)
TaillogToss       → AI 없음 (순수 규칙 기반 — 이것이 자산)
```
4개 다른 AI 제공자, 비용 추적 분산, 프롬프트 일관성 없음.

#### 새 전략: 2-Pass 하이브리드 (MVP 기본선 + 연구선)
```
┌─────────────────────────────────────────────────────────┐
│  🦴 Pass 1: 포즈 추정 (MVP 기본선)                           │
│  현재 서버 포즈 baseline 1종 유지                            │
│  → 출력 계약 고정: keypoints, scores, confidence            │
│  → 연구 후보: SuperAnimal, 커스텀 개 포즈 모델               │
│  → 교체 조건: 정확도/속도/라이선스 검증 완료                 │
└─────────────────────────────────────────────────────────┘
         ↓ 키포인트 JSON + 키프레임 이미지
┌─────────────────────────────────────────────────────────┐
│  🧠 Pass 2: 행동 해석/설명 엔진                             │
│  baseline: 규칙 기반 행동 분류 + 템플릿 생성                │
│  연구 후보: Gemma 계열 또는 동급 멀티모달 모델               │
│                                                          │
│  [역할 1] 행동 해석                                         │
│  → 키프레임 이미지 분석: 꼬리 위치, 귀 방향, 입 상태, 눈 상태  │
│  → 불안 수준, 활동 유형, 카밍 시그널 감지                     │
│  → 시간적 변화 추론 ("30초간 불안 수준이 상승")                │
│                                                          │
│  [역할 2] 한국어 설명 생성                                  │
│  → 행동 분석 인사이트, 훈련 추천, 운동 코칭                   │
│  → 출력 계약 고정: summary, risk_level, recommendations     │
└─────────────────────────────────────────────────────────┘
```

> **의사결정 근거:**
> - **MVP 우선:** 먼저 시연 가능한 기본선(서버 포즈 + 규칙 엔진)을 잠근다.
> - **모델명보다 계약 우선:** 포즈/설명 엔진은 교체 가능하지만 출력 스키마는 고정한다.
> - **SuperAnimal는 기술적으로 매력적이지만 상용 사용 전 라이선스 검토가 필요하다.**
> - **Gemma 계열은 유력 후보지만, MVP에서는 자동 분기보다 규칙 폴백과 비용 통제가 더 중요하다.**
> - TaillogToss 데이터 자산은 파인튜닝보다 먼저 규칙/카피/매핑으로 즉시 활용한다.

#### 포즈 모델 비교 (실제 개 포즈 지원 검증됨)
| 모델 | 개 지원 | 키포인트 | AP (동물) | 바로 사용? | 비고 |
|------|--------|---------|----------|----------|------|
| **DeepLabCut SuperAnimal** | ★★★ 제로샷 | **39개** | **84.6 mAP** | ✅ HF 다운로드 | **v2 1순위 — Nature 2024, 45+종** |
| ViTPose++ AP-10K | ★★☆ | 17개 | 82.4 AP | ✅ (디텍터 필요) | 최고 정밀도, 무거움 |
| RTMPose-M AP-10K | ★★☆ | 17개 | 72.2 AP | ✅ (디텍터 필요) | M 사이즈만 동물용 존재 |
| 현재 dogpose YOLO | ★☆☆ | 17개 | 미측정 | ✅ 이미 보유 | `yolov11_pose_dog.onnx` |
| YOLO11 Dog-Pose | ★★☆ | 24개 | 미측정 | ❌ 직접 학습 | Ultralytics 데이터셋만 제공 |

> **SuperAnimal 선택 근거:**
> - 39개 키포인트 (기존 17개 대비 꼬리 전체, 귀 세부, 발가락 등 추가)
> - 45+ 사족동물 종에 학습 → 개 제로샷 84.6 mAP (학습 없이 바로 사용)
> - HRNet-w32 + Faster-RCNN 디텍터 내장 (별도 디텍터 불필요)
> - Nature Communications 피어리뷰 (2024): https://www.nature.com/articles/s41467-024-48792-2
> - HuggingFace: `mwmathis/DeepLabCutModelZoo-SuperAnimal-Quadruped`
> - 📖 공식문서: https://deeplabcut.github.io/DeepLabCut/docs/ModelZoo.html
>
> **RTMPose 정정:** RTMPose는 주로 사람용 프레임워크. AP-10K 동물 가중치는 M 사이즈 1개만 존재.
> 이전 문서에서 RTMPose-x를 권장했으나, 동물용 RTMPose-x는 존재하지 않아 정정함.
>
> **전략:** SuperAnimal은 연구 브랜치에서 성능/라이선스 검토 후 채택 여부를 결정한다.
> MVP 기본 경로는 현재 서버 포즈 baseline을 유지하고, 교체는 동일 출력 계약을 만족할 때만 허용한다.

#### Gemma 비디오 이해 출력 구조 (예시)
```json
{
  "anxiety_level": 7,
  "activity_type": "stressed",
  "body_language": {
    "tail_position": "tucked",
    "ear_position": "pinned_back",
    "body_posture": "crouched",
    "mouth": "lip_licking",
    "eye_state": "whale_eye"
  },
  "calming_signals": ["lip_licking", "yawning", "turning_away"],
  "temporal_changes": "처음 10초는 경계 상태, 20초부터 불안 신호 증가",
  "confidence": 0.82,
  "summary_ko": "꼬리를 내리고 귀를 뒤로 젖힌 상태로 입술을 핥는 불안 신호가 관찰됩니다"
}
```

#### 모델 선택 규칙 (MVP)
- **자동 분기 없음.** 서버 기본 모델 1개만 사용한다.
- 멀티모달 LLM은 선택 기능이며, 실패 시 규칙 기반 템플릿으로 폴백한다.
- 온디바이스/모바일 최적화는 파일럿 이후 로드맵으로 이동한다.

#### Gemma 계열 후보 (공식 문서 재검증 기준)
| 후보 | 공식 확인 범위 | 용도 |
|------|--------------|------|
| **Gemma 3n E2B** | 비디오 프레임 + 오디오 예시 문서 존재 | 경량 연구 후보 |
| **Gemma 3 4B+** | 이미지 입력 공식 지원 | 키프레임 기반 설명 생성 후보 |
| **기타 공급자** | 동일 JSON 계약 충족 시 대체 가능 | 비용/지연 최적화 후보 |

### D-2. 전체 시스템 구조
```
┌────────────────────────────────────────────────────────────┐
│  Frontend (Next.js 16 + React 19)                          │
│  ├── App Router (메인 라우트)                                │
│  ├── TanStack Query 5.x (서버 상태)                          │
│  ├── Supabase Auth (카카오 + 구글 OAuth)                     │
│  ├── MediaRecorder API (영상 녹화)                           │
│  ├── Canvas API (스켈레톤/근육 오버레이 렌더링)                  │
│  └── 메신저 알림 미리보기 UI (모의 화면)                        │
└──────────────┬─────────────────────────────────────────────┘
               │ REST API (Bearer Token, multipart/form-data)
               ▼
┌────────────────────────────────────────────────────────────┐
│  Backend — Modal (GPU 서버, T4) ← 메인                      │
│  ├── FastAPI + Python 3.11+                                │
│  ├── /api/ 라우터 (pose, analysis, breed, exercise, agent)  │
│  ├── 3-Layer: Router → Service → Repository                │
│  ├── 🦴 Pose Engine Adapter (GPU 포즈 추론, ~3-8초)          │
│  ├── 🧠 Narrative Engine Adapter (규칙 + 선택적 LLM)          │
│  ├── 🤖 AI 에이전트 루프 (FastAPI 직접 구현, 프레임워크 없음)    │
│  ├── OpenCV (영상 프레임 추출)                                │
│  └── Budget Gating + Cache-first + Rule Engine             │
├── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ──│
│  Backend — MacBook 로컬 (Cloudflare Tunnel) ← 백업          │
│  ├── 동일 FastAPI 코드                                      │
│  ├── Apple MPS GPU (YOLO 추론)                              │
│  └── Modal 장애 시 자동 fallback                             │
└──────────────┬─────────────────────────────────────────────┘
               │ AsyncPG (SQLAlchemy 2.0 async)
               ▼
┌────────────────────────────────────────────────────────────┐
│  Supabase (새 인스턴스: qufjlveukaoiokhpkhwj)               │
│  ├── 신규 스키마 (users, dogs, pose_sessions, ...)          │
│  ├── Auth (카카오 + 구글 + 데모 토큰)                        │
│  ├── RLS + service_role 정책                               │
│  └── Storage: 영상 파일 버킷 (pose-videos)                   │
└────────────────────────────────────────────────────────────┘
```

### D-2.5. AI 에이전트 구현 (★ 사업 핵심 — "OpenClaw")

> **사업계획서의 "OpenClaw 에이전트" = FastAPI에서 직접 구현하는 자동화 루프.**
> 별도 프레임워크(LangChain, CrewAI 등) 없이 Python 코드로 구현.

```python
# 이것이 "OpenClaw 에이전트"의 실체
async def behavior_monitoring_agent(dog_id: str):
    """AI 에이전트: 행동 감지 → 판단 → 알림"""

    # 1. 최근 분석 데이터 확인
    recent_data = await get_recent_behavior_data(dog_id)

    # 2. 규칙 엔진 + 선택적 LLM으로 행동 판단
    analysis = await analyze_behavior(recent_data)

    # 3. 이상 감지 시 알림 생성
    if analysis.stress_level > THRESHOLD:
        notification = await generate_coaching_message(analysis)
        await create_notification(dog_id, notification)
        # MVP: 대시보드 알림 + 메신저 UI 모의
        # 프로덕션: 실제 카카오톡/텔레그램 발송

    # 4. 결과 저장
    await save_agent_log(dog_id, analysis)
```

**에이전트 트리거 방식:**
| 트리거 | 설명 | MVP |
|--------|------|-----|
| **영상 분석 완료 후** | 포즈 분석 결과에서 이상 감지 → 즉시 에이전트 실행 | ✅ 이벤트 드리븐 |
| **주기적 확인** | 크론잡으로 5분마다 축적된 데이터 패턴 확인 | ⚠️ 후순위 |
| **사용자 질문** | 대시보드에서 "우리 강아지 상태 어때?" → 에이전트 응답 | ⚠️ 후순위 |

### D-3. 포즈 + 행동 분석 파이프라인 (★ 핵심 — 2-Pass)
```
[웹캠] → MediaRecorder (15-60초 녹화, webm/mp4)
    ↓ multipart/form-data upload
[FastAPI POST /api/v2/pose/analyze]
    ↓
[전처리] — 임시파일 저장 → OpenCV → 프레임 추출 (2fps)
    ↓
┌─── Pass 1: 포즈 추정 (빠름) ──────────────────────────┐
│ 현재 서버 포즈 baseline — 프레임별 키포인트 추출          │
│ → 파생 특성: 꼬리 각도, 귀 대칭, 관절각, 보행 패턴         │
│ → confidence 필터링 → 스코어링 → 근육 그룹 매핑          │
└───────────────────────────────────────────────────────┘
    ↓ keypoints JSON + 키프레임 이미지 (전환 시점 4-8장)
┌─── Pass 2: 행동 이해 (깊음) ──────────────────────────┐
│ 규칙 엔진 + 선택적 LLM 설명 생성                         │
│ [입력 1] 키프레임 이미지 → 정성적 행동 분석               │
│   → 꼬리 위치, 귀 방향, 카밍 시그널, 불안 수준            │
│ [입력 2] 키포인트 JSON → 정량적 해석                     │
│   → "자세 안정적, 좌측 앞다리 관절각 정상 범위"           │
│ [출력] 통합 행동 리포트 (한국어)                          │
└───────────────────────────────────────────────────────┘
    ↓
[응답] — JSON {keypoints[], scores{}, muscles{}, behavior_analysis, narrative_ko}
    ↓
[프론트엔드] — Canvas 스켈레톤 + 근육 오버레이 + 행동 분석 카드
```

> **의사결정 기록:**
> 1. ONNX Runtime Web 클라이언트 실시간 추론 → **실패**.
> 2. 서버 영상 분석 → **성공** (정확도 + 안정성 우수).
> 3. 포즈 모델 업그레이드 후보: **DeepLabCut SuperAnimal** (39키포인트, 제로샷)이나 상용 사용 전 라이선스 검토 필요.
> 4. Gemma 계열 멀티모달 후보는 키포인트 외 정성적 행동 신호 감지 연구선으로 유지.
> 5. 예전에 Gemini로 영상 분석 서버를 빌려 사용한 경험 있음 → HF Spaces 또는 서버 재검토.
> 6. 2-Pass 하이브리드 = ChatPose 패턴 참고 (pose keypoints → LLM narrative).

### D-4. AI 추론 배포 전략 (MVP → 프로덕션)

| 단계 | 포즈 모델 | 텍스트/에이전트 | 서버 | 비용 |
|------|---------|----------------|------|------|
| **MVP 데모** | 서버 baseline 1종 (dogpose 계열 재작성) | 규칙 엔진 + 선택적 LLM 설명 | Modal + MacBook 백업 | **$0** (월 $30 무료 크레딧 가정) |
| **초기 서비스** | 검증된 서버 모델 | LLM 어댑터 + 규칙 폴백 | Modal | ~$5-20/월 |
| **프로덕션** | 라이선스/성능 검증된 모델 | 필요 시 온디바이스 후보 검토 | Modal + 엣지 | 부하 분산 |
| **하드웨어 연동** | 서버 유지 | 모바일/웨어러블 연동 후보 | 3-Tier (디바이스→폰→서버) | 센서 데이터 통합 |

> **Fly.io GPU는 2025.08 이후 중단됨 → Modal로 교체.**
> Railway도 GPU 미지원. Modal이 월 $30 무료 + T4 GPU + 콜드스타트 2-4초로 MVP에 최적.

---

## §E. 데이터 모델

> **새 Supabase 인스턴스:** `https://qufjlveukaoiokhpkhwj.supabase.co`
> DogCoach와 다른 계정. 스키마를 처음부터 새로 구축한다.
> 기존 DogCoach 스키마(`supabase_schema.sql`)의 좋은 패턴(RLS, updated_at 트리거 등)은 재활용.

### 기본 테이블 (DogCoach 패턴 참조하여 신규 생성)

| 테이블 | 용도 | 비고 |
|--------|------|------|
| `users` | 사용자 (id, role, provider, kakao_sync_id) | Supabase Auth 연동 |
| `dogs` | 강아지 (name, breed, birth_date, sex, profile_image_url) | 사용자당 N마리 |
| `dog_env` | 환경 메타 (household, health, triggers, temperament) | Analysis 컨텍스트 |
| `behavior_logs` | ABC 행동 기록 (antecedent, behavior, consequence, intensity) | 핵심 데이터 |
| `user_settings` | 사용자 설정 (notification_pref, ai_persona) | - |

### AI/분석 테이블

| 테이블 | 용도 | 비고 |
|--------|------|------|
| `ai_recommendation_snapshots` | AI 추천 캐시 (dedupe_key, expires_at) | Budget Gating 패턴 |
| `ai_cost_usage_daily/monthly` | AI 비용 추적 | 예산 관리 |
| `agent_notifications` | **AI 에이전트 알림 기록** | ★ 신규 — 에이전트가 생성한 알림 |
| `agent_logs` | **에이전트 실행 로그** | ★ 신규 — 판단 근거, 트리거 유형 |

### 포즈/분석/기능 테이블 (신규)
| 테이블 | 용도 | 주요 컬럼 |
|--------|------|----------|
| `pose_sessions` | 포즈 분석 세션 | dog_id(FK), video_url, status(enum: recording/uploading/analyzing/completed/failed), avg_score(JSONB), duration_sec, frame_count |
| `pose_keypoints` | 프레임별 키포인트 | session_id(FK), frame_idx, keypoints(JSONB: [{x,y,conf}x24]), confidence_avg |
| `muscle_analysis` | 근육 그룹 분석 | session_id(FK), group_name(enum), activation_score, symmetry_score |
| `behavior_analysis` | AI 행동 분석 결과 | dog_id(FK), analysis_type(enum), classified_type, risk_level, result(JSONB), source(ai/rule), dedupe_key |
| `breed_recommendations` | 견종 추천 캐시 | user_id(FK), dedupe_key, environment_input(JSONB), result(JSONB), expires_at |
| `exercise_plans` | AI 운동 계획 | dog_id(FK), exercises(JSONB: [{name, difficulty, steps[], duration}]), source(gemini), prompt_version |
| `reports` | 리포트 메타 | dog_id(FK), report_url, report_type(enum: comprehensive/pose/behavior), data_snapshot(JSONB) |

### 공통 컬럼 규칙
- PK: `id UUID DEFAULT gen_random_uuid()`
- 시간: `created_at TIMESTAMPTZ DEFAULT now()`, `updated_at TIMESTAMPTZ DEFAULT now()`
- RLS: 모든 테이블 `ENABLE ROW LEVEL SECURITY`
- 정책: `service_role full access` + 사용자 본인 데이터 읽기

### ER 다이어그램 (v2 신규 테이블 관계)
```
users ──┬──< dogs ──┬──< pose_sessions ──┬──< pose_keypoints
        │           │                    └──< muscle_analysis
        │           ├──< behavior_analysis
        │           ├──< exercise_plans
        │           └──< reports
        └──< breed_recommendations
```

---

## §F. 포즈 추정 파이프라인 (상세)

### 원본 코드 참조
| 파일 | 경로 | 역할 |
|------|------|------|
| PoseAnalysis.jsx | `dogpose/frontend/src/components/PoseAnalysis.jsx` | ONNX 전처리/후처리/시각화 (→ 서버로 포팅) |
| VideoFeed.jsx | `dogpose/frontend/src/components/VideoFeed.jsx` | 웹캠 + 캔버스 오버레이 |
| routes.py | `dogpose/backend/api/routes.py` | 세션/생체 CRUD API |
| config.yaml | `dogpose/model/config.yaml` | 17개 키포인트 맵 + 21개 스켈레톤 연결 |

### 모델 스펙
- **모델:** YOLOv11n-pose (dog pose variant)
- **입력:** 640x640 RGB
- **출력:** 24 키포인트 (17 COCO 기본 + 7 dog-specific)
- **키포인트 맵** (config.yaml 기준):
  ```
  0: nose, 1: left_eye, 2: right_eye, 3: left_ear, 4: right_ear,
  5: left_shoulder, 6: right_shoulder, 7: left_elbow, 8: right_elbow,
  9: left_wrist, 10: right_wrist, 11: left_hip, 12: right_hip,
  13: left_knee, 14: right_knee, 15: left_ankle, 16: right_ankle,
  17~23: tail_start, tail_end, ... (dog-specific)
  ```
- **스켈레톤 연결:** 21개 (config.yaml skeleton 배열)
- **서버 실행:** Python ultralytics 또는 ONNX Runtime Python

### 전처리 (서버 — Python)
```python
# 공식문서: https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html
import cv2, tempfile, os

def extract_frames(video_bytes: bytes, target_fps: int = 2) -> list:
    """영상 바이트 → 프레임 리스트 추출"""
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".webm")
    tmp.write(video_bytes)
    tmp.close()

    cap = cv2.VideoCapture(tmp.name)
    fps = cap.get(cv2.CAP_PROP_FPS)
    interval = max(1, int(fps / target_fps))

    frames = []
    idx = 0
    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break
        if idx % interval == 0:
            resized = cv2.resize(frame, (640, 640), interpolation=cv2.INTER_AREA)
            frames.append(resized)
        idx += 1

    cap.release()
    os.unlink(tmp.name)
    return frames
```

> **주의:** OpenCV는 바이트 버퍼에서 직접 비디오를 읽을 수 없음 → 반드시 임시파일 저장 필요.
> WebM 파일은 OpenCV가 FFmpeg 지원으로 빌드된 경우 읽기 가능 (`opencv-python-headless` 포함).

### 추론 (서버 — ultralytics)
```python
# 공식문서: https://docs.ultralytics.com/tasks/pose/
# https://docs.ultralytics.com/modes/predict/
from ultralytics import YOLO

model = YOLO("yolov11n-pose-dog.pt")  # dog-specific 모델

results = model.predict(
    source=frames,      # 리스트 또는 비디오 경로
    stream=True,        # 메모리 효율 (generator)
    conf=0.5,           # detection confidence
    device="cpu",       # Fly.io CPU 환경
)

for result in results:
    keypoints = result.keypoints    # Keypoints object
    xy = keypoints.xy               # (N, 24, 2) 픽셀 좌표
    conf = keypoints.conf           # (N, 24) 신뢰도
    xyn = keypoints.xyn             # (N, 24, 2) 정규화 [0-1]
```

> **주의:** `stream=True`는 비디오 추론 시 필수 — 전체 프레임 메모리 로딩 방지.
> CPU 환경(Fly.io)에서 yolov11n-pose → 프레임당 ~200-500ms 예상.

### 후처리 & 스코어링
> 원본 로직: `dogpose/frontend/src/components/PoseAnalysis.jsx` 라인 108-173

| 점수 | 계산 방법 | 원본 코드 위치 |
|------|----------|--------------|
| **Stability** | 프레임 간 척추각(shoulders→hips) 표준편차 — 작을수록 안정 | PoseAnalysis.jsx `calculateStabilityScore()` |
| **Posture** | 척추 곡률 계산 (어깨-엉덩이 중심선 편차) | PoseAnalysis.jsx (플레이스홀더 상태, 구현 필요) |
| **Symmetry** | 좌/우 대응 키포인트 거리 비율 | 신규 구현 |

### 근육 그룹 매핑 (신규 기능)
| 근육 그룹 | 키포인트 인덱스 | 계산 |
|-----------|---------------|------|
| Spine (척추) | shoulders(5,6), hips(11,12) | 중심선 각도 변화량 |
| Forelimbs (앞다리) | 5→7→9, 6→8→10 | 관절 각도 + 좌우 대칭 비율 |
| Hindlimbs (뒷다리) | 11→13→15, 12→14→16 | 관절 각도 + 좌우 대칭 비율 |
| Core (코어) | shoulders + hips | torso 길이 변화율 (수축/이완) |
| Neck (목) | nose(0), shoulders(5,6) | 목 각도 + 안정성 (표준편차) |

### 스켈레톤 시각화 (프론트엔드 Canvas)
> 공식문서: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API

```typescript
// 원본 색상 규칙: PoseAnalysis.jsx drawPose()
// 좌측(L): 핑크 #FF69B4 / 우측(R): 파랑 #4169E1 / 중앙(C): 초록 #00FF00
// 스켈레톤 연결선: 흰색 #FFFFFF, lineWidth=3
// confidence > 0.3만 렌더링

const SKELETON_CONNECTIONS = [
  [0, 1], [0, 2], [1, 3], [2, 4],       // head
  [5, 6],                                  // shoulders
  [5, 7], [7, 9], [6, 8], [8, 10],       // arms
  [5, 11], [6, 12], [11, 12],            // torso
  [11, 13], [13, 15], [12, 14], [14, 16] // legs
];

function drawSkeleton(ctx: CanvasRenderingContext2D, keypoints: Keypoint[], minConf = 0.3) {
  // 1. 연결선 (흰색)
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 3;
  for (const [i, j] of SKELETON_CONNECTIONS) {
    if (keypoints[i].conf < minConf || keypoints[j].conf < minConf) continue;
    ctx.beginPath();
    ctx.moveTo(keypoints[i].x, keypoints[i].y);
    ctx.lineTo(keypoints[j].x, keypoints[j].y);
    ctx.stroke();
  }
  // 2. 키포인트 (색상 구분)
  for (let i = 0; i < keypoints.length; i++) {
    if (keypoints[i].conf < minConf) continue;
    const isLeft = [1, 3, 5, 7, 9, 11, 13, 15].includes(i);
    const isRight = [2, 4, 6, 8, 10, 12, 14, 16].includes(i);
    ctx.fillStyle = isLeft ? '#FF69B4' : isRight ? '#4169E1' : '#00FF00';
    ctx.beginPath();
    ctx.arc(keypoints[i].x, keypoints[i].y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}
```

### 근육 활성화 오버레이
- 활성화 점수에 따라 초록(0%)→노랑(50%)→빨강(100%) 그라데이션
- Canvas `globalAlpha=0.3`으로 반투명 오버레이
- 각 근육 그룹 영역을 키포인트 기반 다각형으로 렌더링

---

## §G. 행동 분석 엔진 & 데이터 자산 (★ 핵심 자산)

> **v2의 행동 분석은 TaillogToss + DogCoach 양쪽의 검증된 엔진을 통합한다.**

### G-1. 행동 유형 분류 체계 (TaillogToss 원본)

#### 10가지 BehaviorType
> 원본: `/Users/family/jason/TaillogToss/src/types/dog.ts` 라인 142-152

```typescript
type BehaviorType =
  | 'aggression'      // 공격성
  | 'anxiety'         // 불안
  | 'barking'         // 짖음
  | 'destructive'     // 파괴 행동
  | 'reactivity'      // 반응성
  | 'separation'      // 분리불안
  | 'resource_guarding' // 자원 보호
  | 'leash_pulling'   // 줄 당김
  | 'jumping'         // 점프
  | 'other';          // 기타
```

#### 6가지 분류 유형 (Classification)
> 원본: `/Users/family/jason/TaillogToss/src/components/features/survey/BehaviorTypeBadge.tsx` 라인 40-48

```typescript
function classifyBehaviorType(behaviors: BehaviorType[]): string {
  if (behaviors.length >= 3) return 'complex';              // 복합형 (3개+)
  if (behaviors.includes('separation')) return 'separation'; // 분리불안형 (최우선)
  if (behaviors.includes('anxiety') && (behaviors.includes('barking') || behaviors.length === 1))
    return 'anxiety';                                        // 불안형
  if (behaviors.includes('aggression') || behaviors.includes('resource_guarding'))
    return 'dominance';                                      // 주도형
  if (behaviors.includes('reactivity') || behaviors.includes('destructive'))
    return 'energy';                                         // 에너지 과잉형
  if (behaviors.length === 1 && behaviors[0] === 'other') return 'other';
  return 'anxiety';                                          // 기본값
}
```

| 분류 | 라벨 | 색상 | 조건 |
|------|------|------|------|
| `separation` | 분리불안형 | purple | `separation` 포함 |
| `anxiety` | 불안형 | amber | `anxiety` + (`barking` or 단독) |
| `dominance` | 주도형 | red | `aggression` or `resource_guarding` |
| `energy` | 에너지 과잉형 | blue | `reactivity` or `destructive` |
| `complex` | 복합형 | pink | 행동 3개 이상 |
| `other` | 일반형 | grey | `other` 단독 |

#### 4단계 위험도 (Risk Level)
> 원본: 같은 파일 라인 51-62

```typescript
function estimateRiskLevel(behaviors: BehaviorType[]): 'low' | 'medium' | 'high' | 'critical' {
  const highRisk = ['aggression', 'resource_guarding'];
  const mediumRisk = ['separation', 'anxiety', 'destructive'];

  const hasHigh = behaviors.some(b => highRisk.includes(b));
  const hasMedium = behaviors.some(b => mediumRisk.includes(b));

  if (hasHigh && behaviors.length >= 2) return 'critical'; // 90점
  if (hasHigh) return 'high';                              // 70점
  if (hasMedium || behaviors.length >= 2) return 'medium'; // 50점
  return 'low';                                             // 25점
}
```

| 위험도 | 라벨 | 점수 | 조건 |
|--------|------|------|------|
| `critical` | 심각 | 90 | 고위험 행동 + 2개 이상 |
| `high` | 높음 | 70 | 고위험 행동 (aggression/resource_guarding) |
| `medium` | 중간 | 50 | 중위험 행동 or 2개 이상 |
| `low` | 낮음 | 25 | 단일 저위험 |

### G-2. 행동 → 커리큘럼 매핑 (SSOT)
> 원본: `/Users/family/jason/TaillogToss/src/lib/data/mappings/behaviorToCurriculum.ts`

| BehaviorType | CurriculumId | 커리큘럼명 |
|-------------|-------------|-----------|
| `separation` | `separation_anxiety` | 혼자 있는 시간을 편안하게 |
| `anxiety` | `fear_desensitization` | 공포 반응 부드럽게 줄여가기 |
| `barking` | `reactivity_management` | 자극에 차분하게 반응하기 |
| `destructive` | `impulse_control` | 참을성을 키우는 충동 조절 |
| `reactivity` | `reactivity_management` | 자극에 차분하게 반응하기 |
| `aggression` | `socialization` | 다른 강아지와 사람에게 익숙해지기 |
| `resource_guarding` | `impulse_control` | 참을성을 키우는 충동 조절 |
| `leash_pulling` | `leash_manners` | 매너 있는 산책의 즐거움 |
| `jumping` | `basic_obedience` | 우리 아이 화장실 가이드 |
| `other` | `basic_obedience` | 우리 아이 화장실 가이드 |

### G-3. 분석 결과 텍스트 템플릿
> 원본: `/Users/family/jason/TaillogToss/src/lib/data/analysis/analysisCopy.ts`

| 분류 | headline | nextAction |
|------|----------|------------|
| `separation` | 혼자 있는 상황에서 불안 신호가 보여요 | 아주 짧은 분리 연습(10~30초)부터 차근히 시작 |
| `anxiety` | 소리 자극에 예민하게 반응하는 상태 | 소리 자극 전환 루틴(자리 이동 + 보상) 고정 |
| `dominance` | 자원 보호 행동이 나타나는 상태 | 짧은 거리에서 보행 템포 맞추기 반복 |
| `energy` | 물건 물기·파괴 행동 관리 필요 | 대체 행동(노즈워크/장난감) 루틴 배치 |
| `complex` | 여러 요인이 함께 작동하는 복합 이슈 | 우선순위 1개 행동부터 1주 단위 확인 |

### G-4. 트리거 라벨 (10가지 상황)
> 원본: `/Users/family/jason/TaillogToss/src/lib/data/analysis/triggerLabels.ts`

| key | 한글 | key | 한글 |
|-----|------|-----|------|
| `doorbell` | 초인종 | `alone` | 혼자 있을 때 |
| `strangers` | 낯선 사람 | `car_ride` | 차량 탑승 |
| `other_dogs` | 다른 강아지 | `vet_visit` | 병원 방문 |
| `loud_noise` | 큰 소리 | `meal_time` | 식사 시간 |
| `walk` | 산책 | `grooming` | 미용/목욕 |

### G-5. DogCoach 규칙 기반 행동 분류 (Backend)
> 원본: `DogCoach/Backend/app/features/ai_recommendations/rule_engine.py`

**규칙 템플릿 5가지 카테고리:** Barking, SeparationAnxiety, Biting, Toilet, Excitement
- 각 카테고리에 5개 추천 항목 (title + description + priority 1~5)
- AI 실패 시 or 예산 소진 시 Fallback으로 사용

### G-6. DogCoach AI 분석 프롬프트
> 원본: `DogCoach/Backend/app/features/coach/prompts.py`

```python
SYSTEM_PROMPT = """당신은 반려견 행동 전문가이자 'DogCoach' 서비스의 AI 코치입니다.
사용자가 제공하는 강아지 정보, 환경 정보, 그리고 최근 행동 로그를 분석하여
전문적인 리포트를 작성하는 것이 임무입니다.

필수 JSON 키:
- insight: string (분석 인사이트)
- action_plan: string (실행 계획)
- dog_voice: string (강아지 시점 한마디)
- top_patterns: string[] (3개 패턴)
- next_7_days_plan: string[] (3개 계획)
- risk_signals: string[] (2개 위험 신호)
- consultation_questions: string[] (2개 상담 질문)
"""
```

**입력 데이터 구조:**
```
[강아지 프로필] 이름, 품종, 나이, 성별
[환경 및 기질] 성향, 자극원, 거주 환경
[최근 행동 로그] 최대 10개: occurred_at → antecedent → behavior → consequence (강도)
```

### G-7. DogCoach 패턴 분석 로직 (Rule-Based Fallback)
> 원본: `DogCoach/Backend/app/features/coach/service.py` 라인 72-142

AI 실패 시 규칙 기반 분석:
1. **선행자극 빈도** — `Counter(antecedent)` → 가장 잦은 트리거
2. **행동 빈도** — `Counter(behavior)` → 가장 잦은 문제 행동
3. **시간대 분석** — `Counter(hour)` → 재발 가능 시간대
4. **강도 평균** — `avg(intensity)` → 전체 심각도
5. **조합 인사이트** — "'{top_antecedent}' 상황에서 '{top_behavior}' 반응이 가장 자주, 평균 강도 {avg}, {top_hour}시 전후 재발 가능"

### G-8. Budget Gating + Cache-first 패턴 (v2 재활용)
> 원본: `DogCoach/Backend/app/features/ai_recommendations/budget.py`, `service.py`

```
[요청] → dedupe_key 계산 (SHA256: dog_id|window|issue|summary_hash|prompt_version|model)
    ↓
[캐시 조회] → expires_at > now? → HIT: 즉시 반환 (zero-call)
    ↓ MISS
[예산 게이트] → get_budget_mode()
    ├── "normal" → AI 호출 허용
    ├── "saving_mode" → 7일만 허용 (15/30일 비활성화)
    └── "rule_only" → 규칙 엔진만 (100% 예산 소진)
    ↓
[사용자 할당량] → 일일 6회, 버스트 2회/10분
    ↓
[AI 호출 or 규칙 엔진] → 결과 스냅샷 저장 + 비용 기록
```

**설정값** (config.py):
| 설정 | 기본값 | 설명 |
|------|--------|------|
| `AI_DAILY_BUDGET_USD` | 5.0 | 일일 예산 |
| `AI_MONTHLY_BUDGET_USD` | 30.0 | 월간 예산 |
| `AI_USER_DAILY_LIMIT` | 6 | 사용자 일일 한도 |
| `AI_USER_BURST_LIMIT` | 2 | 10분 내 버스트 한도 |
| `AI_TTL_7D_HOURS` | 72 | 7일 분석 캐시 TTL |
| `AI_TTL_15D_HOURS` | 168 | 15일 분석 캐시 TTL |
| `AI_LLM_TIMEOUT_SEC` | 8 | LLM 타임아웃 |
| `AI_MAX_INPUT_TOKENS` | 1200 | 입력 토큰 제한 |
| `OPENAI_MODEL` | gpt-4o-mini | 기본 모델 |

### G-9. 행동 카테고리 한국어 라벨 (Frontend)
> 원본: `DogCoach/Frontend/src/lib/localization.ts`

**행동:** Barking→짖음, Biting→입질, Toileting→배변, Anxiety→분리불안, Excitement→흥분, destructive→파괴 행동, aggression→공격성, jumping→점프/뛰어오르기, pulling→줄 당기기
**자극원:** doorbell→초인종, stranger→낯선 사람, dog→다른 개, loud_noise→큰 소리, vacuum→청소기, delivery→택배/오토바이 소리

### G-10. B2B 프리셋 (TaillogToss 퀵 로그)
> 원본: `/Users/family/jason/TaillogToss/src/lib/data/presets.ts`

**6카테고리 21옵션:**
- 산책(4): 정상, 리드 당김, 반응성, 거부
- 놀이(3): 정상, 과잉흥분, 자원 지킴
- 컨디션(4): 좋음, 피곤, 불안, 활발
- 이상징후(5): 구토, 설사, 절뚝, 공격, 식욕부진
- 식사(3): 완식, 반식, 거부
- 사회성(4): 타견 우호, 회피, 반응, 사람 우호

### G-11. 훈련 효과 측정 (Before/After)
> 원본: `/Users/family/jason/TaillogToss/src/lib/charts/filters.ts`

```typescript
interface TrainingEffect {
  curriculumTitle: string;
  behaviorLabel: string;
  beforeCount: number;    // 훈련 전 기간 로그 수
  afterCount: number;     // 훈련 후 기간 로그 수
  changePercent: number;  // (after - before) / before × 100 (음수 = 개선)
}
```
- 비교 윈도우: min(경과일, 14일)
- 최소 표본: 훈련 전 기록 2회 이상

### v2 Analysis 통합 전략
```
[v2 Analysis 요청]
    ↓
[1단계: 규칙 기반] — TaillogToss classifyBehaviorType() + estimateRiskLevel()
    → 즉시 분류 + 위험도 + 커리큘럼 매핑 (zero-cost)
    ↓
[2단계: AI 심화] — DogCoach 프롬프트 + behavior_logs 데이터
    → Budget Gating → AI 호출 or Rule Engine Fallback
    → 상세 인사이트 + 7일 계획 + 위험 신호
    ↓
[결과 저장] — behavior_analysis 테이블 (classified_type, risk_level, result JSONB)
```

---

## §H. 견종 데이터베이스

### 원본 코드 참조
| 파일 | 경로 |
|------|------|
| server.py | `/Users/family/jason/taillogproduction/dog-mcp/server.py` |
| breeds.csv | `/Users/family/jason/taillogproduction/dog-mcp/breeds.csv` |

### 데이터 스펙
- **200개 견종** (CSV)
- **컬럼:** id, name_ko, name_en, thumbnail_url, summary, history, size_type, avg_life_expectancy, avg_weight, popularity_score, energy_level, shedding_level, barking_level, trainability

### 4가지 API 기능 (dog-mcp 포팅)
| 기능 | 원본 함수 | 설명 |
|------|----------|------|
| **search_breed_by_name** | 이름/별명/오타 검색 | 별명 사전 포함 (인절미=골든리트리버, 소시지독=닥스훈트 등) |
| **recommend_by_environment** | 환경 맞춤 추천 | 아파트 여부, 활동량, 짖음 허용, 털빠짐, 초보자 여부 |
| **compare_breeds** | 2개 견종 비교 | 사이즈, 에너지, 털빠짐, 짖음, 훈련성 비교표 |
| **get_top_popularity** | 인기 순위 | popularity_score 기준 상위 N종 |

### 별명 사전 (주요)
```python
ALIASES = {
    "인절미": "골든리트리버",
    "소시지독": "닥스훈트",
    "누렁이": "진돗개",
    "비숑": "비숑 프리제",
    # ... 등
}
```

---

## §I. AI 운동 추천

### 원본 코드 참조
| 파일 | 경로 |
|------|------|
| exercises/route.ts | `/Users/family/jason/taillogproduction/dogfitai/dogfit-app/app/api/exercises/route.ts` |
| types.ts | `/Users/family/jason/taillogproduction/dogfitai/dogfit-app/lib/types.ts` |
| DogBreedData.ts | `/Users/family/jason/taillogproduction/dogfitai/dogfit-app/Data/DogBreedData.ts` |

### AI 엔진
- **원본 모델:** Google Vertex AI — Gemini 2.0 Flash Lite (dogfitai)
- **v2 모델:** Gemma 계열 또는 동급 모델 (공식 문서/실측 후 확정) — 행동 분석과 동일 출력 계약
- **역할 프롬프트:** "10년 경력 강아지 피트니스 전문가" (원본 유지, Gemma용으로 포팅)

### 입력 프로필
```typescript
interface DogProfile {
  name: string;
  age_months: number;
  breed: string;
  weight: number;
  sex: 'male' | 'female';
  health_values: string[];       // 건강 이슈 (관절, 비만 등)
  performance_values: string[];  // 운동 능력 (균형감각, 지구력 등)
  equipment_keys: string[];      // 보유 기구 (donut_ball, step_box 등)
}
```

### 출력 구조
```typescript
interface ExerciseRecommendation {
  summary: string;               // 분석 요약 (3~5문장, 한글)
  recommendations: Exercise[];   // 3개 맞춤 운동
}

interface Exercise {
  id: string;
  name: string;                  // "도넛볼 균형 잡기"
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;              // 분
  equipment: string[];
  steps: ExerciseStep[];         // 5단계 이상
  totalDuration: number;         // 초
  benefits: string[];            // ["균형감각", "근력강화"]
  contact: string;               // "frontlegs" | "hindlegs" | "core"
}

interface ExerciseStep {
  step: string;                  // "단계 설명"
  stepDuration: number;          // 초
}
```

### v2 포팅 방식
- TypeScript 프롬프트 → Python 프롬프트로 변환
- **모델:** Gemma 계열 또는 동급 모델 (공식 문서/실측 후 확정) — `llama.cpp` 서버 또는 HF Inference
- Budget Gating 적용 (DogCoach 패턴 재활용)
- 결과 캐싱: `exercise_plans` 테이블 (dedupe_key: dog_id + health + equipment)
- 규칙 엔진 Fallback 유지 (Gemma 응답 실패 시)

---

## §J. 페이지 & 라우트 맵

### Frontend 라우트 (App Router)
```
app/
├── layout.tsx                # 다크모드, 폰트, Supabase Provider
├── page.tsx                  # 랜딩 페이지 (DogCoach 참조하여 개선)
├── (auth)/
│   ├── login/page.tsx        # 카카오/구글 OAuth + 데모 토큰 로그인
│   └── callback/page.tsx     # OAuth 콜백
├── (app)/                    # 인증 필요 영역
│   ├── layout.tsx            # 사이드바, 인증 가드
│   ├── dashboard/page.tsx    # 종합 대시보드 + 에이전트 알림 이력
│   ├── monitor/
│   │   ├── page.tsx          # ★ 영상 녹화 → Modal GPU 서버 분석
│   │   └── [sessionId]/page.tsx  # 세션 상세 리뷰
│   ├── analysis/
│   │   ├── page.tsx          # 행동 분석 목록
│   │   └── [id]/page.tsx     # 분석 상세
│   ├── training/
│   │   ├── page.tsx          # 커리큘럼 목록 (7종)
│   │   └── [curriculumId]/page.tsx  # 일별 훈련 스텝 + A/B/C 변형
│   ├── breed/
│   │   ├── page.tsx          # 견종 검색 + 추천
│   │   └── [breedId]/page.tsx  # 견종 상세
│   ├── exercise/
│   │   ├── page.tsx          # AI 운동 추천
│   │   └── [id]/page.tsx     # 운동 상세
│   ├── report/page.tsx       # 종합 PDF 리포트
│   └── settings/page.tsx     # 설정
└── api/                      # Next.js API Routes (프록시용)
    └── [...proxy]/route.ts   # Backend FastAPI로 프록시
```

### Frontend 컴포넌트 `components/features/v2/`
```
v2/
├── dashboard/  — HealthSummaryCard, BehaviorTrendChart, RecentPoseHistory, AlertBanner
├── monitor/    — WebcamRecorder, PoseCanvas, MuscleOverlay, ScorePanel, SessionControls
│   └── hooks/  — useMediaRecorder, usePoseAnalysis, useSessionManager
├── analysis/   — BehaviorCard, PatternTimeline, AnomalyAlert, RiskBadge
├── report/     — ReportBuilder, ReportPDF
├── breed/      — BreedSearch, BreedCard, BreedCompare, EnvironmentMatcher
└── exercise/   — ExerciseCard, ExerciseTimer, ExerciseComplete
```

### Backend API `/api/v2/`
| Method | Path | 설명 | 핵심 |
|--------|------|------|------|
| `POST` | `/pose/analyze` | 영상 업로드 + 분석 (multipart) | ★ |
| `GET` | `/pose/sessions` | 세션 목록 (dog_id query) | |
| `GET` | `/pose/sessions/{id}` | 세션 상세 (키포인트 + 점수 + 근육) | |
| `POST` | `/analysis/run` | 행동 분석 실행 (dog_id + type) | |
| `GET` | `/analysis` | 분석 목록 | |
| `GET` | `/analysis/{id}` | 분석 상세 | |
| `GET` | `/breed/search` | 견종 검색 (q= 파라미터) | |
| `POST` | `/breed/recommend` | 환경 기반 추천 | |
| `GET` | `/breed/{id}` | 견종 상세 | |
| `POST` | `/breed/compare` | 2종 비교 | |
| `POST` | `/exercise/recommend` | AI 운동 추천 | |
| `GET` | `/exercise/plans` | 운동 계획 목록 | |
| `GET` | `/exercise/plans/{id}` | 계획 상세 | |
| `POST` | `/report/generate` | PDF 생성 | |
| `GET` | `/report/{id}` | 리포트 조회 | |
| `GET` | `/dashboard/summary` | 대시보드 요약 | |
| `GET` | `/dashboard/trends` | 행동 트렌드 (7/15/30일) | |

### Backend 디렉터리 구조
```
Backend/app/
├── main.py                # FastAPI 앱 + Modal 엔트리포인트
├── core/
│   ├── config.py          # 환경변수, AI 예산 설정
│   ├── database.py        # AsyncSession (Supabase PostgreSQL)
│   ├── security.py        # Supabase 토큰 검증 + 데모 토큰
│   └── modal_app.py       # Modal 배포 설정 (@modal.web_endpoint)
├── features/
│   ├── pose/
│   │   ├── router.py      # FastAPI 라우터
│   │   ├── schemas.py     # Pydantic 모델
│   │   ├── service.py     # 전처리 → GPU 추론 → 후처리 → 스코어링
│   │   └── repository.py  # pose_sessions, pose_keypoints, muscle_analysis
│   ├── analysis/
│   │   ├── router.py
│   │   ├── schemas.py
│   │   ├── service.py     # 규칙분류(TaillogToss) + AI심화(DogCoach) 이중 엔진
│   │   ├── classifier.py  # classifyBehaviorType + estimateRiskLevel (Python 포팅)
│   │   ├── prompts.py     # AI 프롬프트
│   │   └── repository.py
│   ├── agent/              # ★ AI 에이전트 ("OpenClaw")
│   │   ├── router.py       # 에이전트 트리거 API
│   │   ├── schemas.py
│   │   ├── service.py      # 행동 감지 → 판단 → 알림 생성 루프
│   │   ├── prompts.py      # 에이전트 코칭 프롬프트
│   │   └── repository.py   # agent_notifications, agent_logs
│   ├── training/           # ★ TaillogToss 커리큘럼 이식
│   │   ├── router.py
│   │   ├── schemas.py
│   │   ├── service.py      # 커리큘럼 조회 + 진행 추적
│   │   ├── data/           # 7종 커리큘럼 JSON (TaillogToss에서 변환)
│   │   └── repository.py
│   ├── breed/
│   │   ├── router.py
│   │   ├── schemas.py
│   │   ├── service.py     # search, recommend, compare (dog-mcp 포팅)
│   │   ├── data_loader.py # breeds.csv 메모리 로딩 + 별명 사전
│   │   └── repository.py
│   ├── exercise/
│   │   ├── router.py
│   │   ├── schemas.py
│   │   ├── service.py     # Gemma 호출 + Budget Gating
│   │   ├── prompts.py     # 운동 추천 프롬프트 (dogfitai 포팅)
│   │   └── repository.py
│   └── report/
│       ├── router.py
│       ├── schemas.py
│       └── service.py     # 데이터 수집 + PDF 생성
└── data/
    └── breeds.csv          # 200종 견종 데이터 (dog-mcp에서 복사)
```

---

## §K. UI/UX 설계

### 디자인 토큰
| 요소 | 값 | 용도 |
|------|-----|------|
| 배경 (base) | `zinc-900` (#18181b) | 페이지 배경 |
| 배경 (card) | `zinc-800` (#27272a) | 카드, 패널 |
| 배경 (hover) | `zinc-700` (#3f3f46) | 호버 상태 |
| 액센트 | `emerald-400` (#34d399) | 건강/생명/긍정 |
| 위험 | `red-400` (#f87171) | 이상 알림/critical |
| 경고 | `amber-400` (#fbbf24) | 주의/high |
| 정보 | `blue-400` (#60a5fa) | 정보/링크 |
| 텍스트 (primary) | `zinc-100` (#f4f4f5) | 본문 |
| 텍스트 (secondary) | `zinc-400` (#a1a1aa) | 보조 텍스트 |
| 보더 | `zinc-700` (#3f3f46) | 구분선, 카드 테두리 |
| 폰트 (UI) | Geist Sans | 모든 인터페이스 텍스트 |
| 폰트 (데이터) | Geist Mono | 점수, 시간, ID, 코드 |
| 라운딩 (카드) | `rounded-xl` (12px) | 카드, 모달 |
| 라운딩 (버튼) | `rounded-lg` (8px) | 버튼, 입력 |
| 라운딩 (뱃지) | `rounded-full` | 상태 뱃지 |

### 컴포넌트 라이브러리
| 라이브러리 | 용도 | 기존 의존성 확인 |
|-----------|------|----------------|
| shadcn/ui + Radix UI | UI 컴포넌트 | ✅ Frontend/package.json |
| recharts 3.x | 차트 (트렌드, 점수) | ✅ Frontend/package.json |
| Framer Motion | 애니메이션 (카드 진입, 게이지) | ✅ Frontend/package.json |
| @react-pdf/renderer 4.x | PDF 리포트 생성 | ✅ Frontend/package.json |
| Tailwind CSS 4.x | 스타일링 | ✅ Frontend/package.json |

### 레이아웃 패턴
| 뷰포트 | 레이아웃 | 네비게이션 |
|--------|---------|-----------|
| Desktop (md+) | 좌측 사이드바(240px) + 메인 콘텐츠 | 사이드바 고정 |
| Mobile (<md) | 풀스크린 콘텐츠 | 하단 탭 바 (5탭) |
| Monitor (md+) | 좌측 영상/우측 분석 결과 스플릿 | 사이드바 축소 |

### 상태 처리 (모든 페이지 공통)
| 상태 | UI |
|------|-----|
| 로딩 | Skeleton loader (shadcn) |
| 에러 | 에러 카드 (재시도 버튼) |
| 빈 상태 | 일러스트 + CTA 버튼 |
| Monitor 녹화 중 | 빨간 점 + 타이머 (15초 카운트다운) |
| Monitor 업로드 중 | 프로그레스 바 |
| Monitor 분석 중 | 스피너 + "AI가 분석 중..." |
| Monitor 결과 | 스켈레톤 오버레이 + 점수 패널 |

---

## §L. 기술 스택 & 코드 패턴

### Frontend 기술 스택
| 기술 | 버전 | 공식 문서 |
|------|------|----------|
| Next.js | 16.1.1 | https://nextjs.org/docs |
| React | 19.2.3 | https://react.dev |
| TanStack Query | 5.90.20 | https://tanstack.com/query |
| Tailwind CSS | 4.x | https://tailwindcss.com/docs |
| shadcn/ui | latest | https://ui.shadcn.com |
| recharts | 3.7.0 | https://recharts.org |
| Framer Motion | latest | https://www.framer.com/motion |
| @react-pdf/renderer | 4.3.2 | https://react-pdf.org |
| Supabase.js | 2.91.1 | https://supabase.com/docs/reference/javascript |

### Backend 기술 스택
| 기술 | 버전 | 공식 문서 |
|------|------|----------|
| FastAPI | 0.100+ | https://fastapi.tiangolo.com |
| Python | 3.11+ | https://docs.python.org/3 |
| SQLAlchemy | 2.0+ | https://docs.sqlalchemy.org/en/20 |
| asyncpg | latest | https://magicstack.github.io/asyncpg |
| ultralytics | latest | https://docs.ultralytics.com |
| OpenCV | latest | https://docs.opencv.org/4.x |
| Modal | latest | https://modal.com/docs |
| DeepLabCut | latest | https://deeplabcut.github.io/DeepLabCut |
| google-generativeai | latest | https://ai.google.dev/gemma/docs |

### 핵심 코드 패턴

#### L-1. MediaRecorder (영상 녹화 → 업로드)
> 공식문서: https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder

```typescript
// Frontend: hooks/useMediaRecorder.ts
async function startRecording(duration: number = 15000) {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { width: 640, height: 480, facingMode: 'environment' },
    audio: false,
  });

  // Safari는 video/mp4만 지원, Chrome/Firefox는 video/webm
  const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/mp4';

  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: 2_500_000,
  });

  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  recorder.start(1000); // 1초마다 chunk

  // duration 후 자동 정지
  setTimeout(() => recorder.stop(), duration);

  return new Promise<Blob>((resolve) => {
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType });
      stream.getTracks().forEach(t => t.stop()); // 카메라 해제
      resolve(blob);
    };
  });
}

async function uploadAndAnalyze(blob: Blob, dogId: string) {
  const formData = new FormData();
  formData.append('file', blob, `recording.${blob.type.includes('webm') ? 'webm' : 'mp4'}`);
  formData.append('dog_id', dogId);

  const response = await apiClient.post('/v2/pose/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}
```

#### L-2. FastAPI 영상 업로드 + 분석
> 공식문서: https://fastapi.tiangolo.com/tutorial/request-files/

```python
# Backend: v2_pose/router.py
from fastapi import APIRouter, UploadFile, File, Form, BackgroundTasks, Depends
from sqlalchemy.ext.asyncio import AsyncSession

router = APIRouter(prefix="/api/v2/pose", tags=["v2-pose"])

@router.post("/analyze")
async def analyze_pose(
    file: UploadFile = File(...),
    dog_id: str = Form(...),
    bg: BackgroundTasks = BackgroundTasks(),
    db: AsyncSession = Depends(get_db),
    user_id: str = Depends(get_current_user_id),
):
    # 1. 파일 유효성 검증
    if not file.content_type.startswith("video/"):
        raise HTTPException(400, "Video files only")

    # 2. 영상 바이트 읽기 (chunk)
    video_bytes = b""
    while chunk := await file.read(1024 * 1024):  # 1MB씩
        video_bytes += chunk

    # 3. 동기적 분석 (15초 영상 → ~30초 이내 응답)
    result = await service.analyze_video(db, video_bytes, dog_id, user_id)
    return result
```

> **주의:** `python-multipart` 패키지 필수 (`pip install python-multipart`).
> Uvicorn 기본 body 제한은 ~1MB → 영상 업로드를 위해 `--limit-max-header-size` 조정 또는 nginx `client_max_body_size 50m` 설정 필요.

#### L-3. ultralytics YOLO 서버 추론
> 공식문서: https://docs.ultralytics.com/tasks/pose/

```python
# Backend: v2_pose/service.py
from ultralytics import YOLO
import cv2, tempfile, os

# 앱 시작 시 모델 로딩 (싱글턴)
model = YOLO("models/yolov11n-pose-dog.pt")

async def analyze_video(db, video_bytes: bytes, dog_id: str, user_id: str):
    # 1. 프레임 추출
    frames = extract_frames(video_bytes, target_fps=2)

    # 2. 추론 (CPU)
    all_keypoints = []
    for frame in frames:
        results = model.predict(source=frame, conf=0.5, device="cpu", verbose=False)
        for result in results:
            if result.keypoints is not None:
                kpts = result.keypoints.xyn[0].tolist()  # 정규화 좌표
                confs = result.keypoints.conf[0].tolist()
                keypoints = [
                    {"x": kpts[i][0], "y": kpts[i][1], "conf": confs[i]}
                    for i in range(len(kpts))
                ]
                all_keypoints.append(keypoints)

    # 3. 스코어링
    scores = calculate_scores(all_keypoints)
    muscles = calculate_muscle_groups(all_keypoints)

    # 4. DB 저장
    session = await repository.create_session(db, dog_id, user_id, scores, len(frames))
    await repository.save_keypoints(db, session.id, all_keypoints)
    await repository.save_muscles(db, session.id, muscles)

    return {"session_id": session.id, "keypoints": all_keypoints, "scores": scores, "muscles": muscles}
```

> **주의:** `stream=True`는 비디오 파일 경로 입력 시 사용. 프레임 리스트 입력 시에는 개별 predict 호출.
> CPU 환경에서 yolov11n-pose → 프레임당 ~200-500ms (Fly.io 기준).

#### L-4. Canvas 스켈레톤 렌더링
> 공식문서: https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D

```typescript
// Frontend: components/features/v2/monitor/PoseCanvas.tsx
// 상세 코드: §F 스켈레톤 시각화 섹션 참조
// Canvas에 이미지 (분석된 프레임) + 스켈레톤 오버레이 + 근육 오버레이 합성
```

#### L-5. 3-Layer Backend 패턴 (기존 DogCoach 표준)
```
Router (HTTP 진입점, Depends 주입)
  → Service (비즈니스 로직, 오케스트레이션)
    → Repository (순수 DB CRUD, SQLAlchemy async)
```

모든 v2 feature는 이 패턴을 따름. 기존 코어 모듈 재활용:
- `app/core/config.py` — Pydantic Settings (환경변수)
- `app/core/database.py` — AsyncSession 팩토리 (Supabase pgbouncer 감지)
- `app/core/security.py` — Supabase 원격 토큰 검증 (`get_current_user_id`)
- `app/shared/utils/ownership.py` — `verify_dog_ownership()`

---

## §M. 심사 기준 대응

| 심사 항목 | MVP 대응 | 시연 포인트 | 데이터 자산 근거 |
|----------|---------|------------|----------------|
| 기술 혁신성 | 서버 AI 포즈 분석 + 근골격 매핑 | Monitor 라이브 데모 | dogpose 검증 완료 |
| 시장성 | 반려동물 헬스케어 시장 | 대시보드 데이터 시각화 | TaillogToss 행동 데이터 기반 |
| 실현 가능성 | 동작하는 MVP 5개 기능 | 전체 플로우 시연 | 4개 프로젝트 자산 이식 |
| 사업 모델 | 프리미엄 분석 + 리포트 | Report PDF 다운로드 | Budget Gating으로 비용 제어 |
| 팀 역량 | 1인 풀스택 + AI + 견종 전문성 | 기술 스택 설명 | 200종 견종 DB + 커리큘럼 7종 |
| 데이터 기반 | 행동 분류 10→6→4 체계 | 분석 알고리즘 설명 | TaillogToss + DogCoach 검증 |

---

## §N. 시연 시나리오

### 데모 스크립트 (5분)

**1. 로그인 (30초)**
> "Google 로그인 후 바로 v2 대시보드로 이동합니다."

**2. 대시보드 (30초)**
> "등록된 반려견의 건강 요약, 최근 행동 트렌드, 포즈 분석 이력을 한눈에 봅니다."
> "10가지 행동을 6가지 유형으로 자동 분류하고, 4단계 위험도를 표시합니다."

**3. Monitor — 포즈 분석 (2분) ★**
> "웹캠을 켜고 반려견 영상을 15초간 녹화합니다."
> "서버에 전송하면 AI가 24개 관절점을 프레임별로 분석합니다."
> "스켈레톤 오버레이와 5개 근육 그룹 활성화 맵, 안정성/자세/대칭 점수가 표시됩니다."

**4. 행동 분석 (30초)**
> "축적된 행동 로그를 AI가 패턴 분석합니다."
> "분리불안형으로 분류 → 위험도 '중간' → '혼자 있는 시간을 편안하게' 커리큘럼 자동 추천."

**5. 견종 + 운동 (1분)**
> "'골든 리트리버'를 검색하면 200종 DB에서 상세 정보와 환경 적합도를 보여줍니다."
> "AI가 이 견종과 건강 상태에 맞는 운동 3가지를 5단계 이상으로 추천합니다."

**6. 리포트 (30초)**
> "모든 분석 결과를 종합한 PDF를 즉시 다운로드할 수 있습니다."

### 데모 데이터 시딩
- 강아지 프로필 2마리 (골든리트리버 3세, 포메라니안 1세)
- 과거 포즈 세션 5개 (점수: 65~92점 범위)
- 행동 로그 30개 (분리불안 패턴 포함: separation + anxiety)
- 사전 생성 분석 결과 2개 (분리불안형/에너지 과잉형)
- 사전 생성 운동 계획 1개
- 사전 생성 리포트 1개

---

## Infra
| 서비스 | 용도 | 비고 |
|--------|------|------|
| Vercel | Frontend 배포 | 기존 DogCoach 프로젝트 |
| Fly.io | Backend 배포 | CPU 추론 (GPU 없음), ~200-500ms/frame |
| Supabase | DB + Auth + Storage | 기존 프로젝트 + pose-videos 버킷 추가 |

---

## §O. 하드웨어 웨어러블 확장성 (프로덕션 비전)

> MVP에는 미포함. 사업계획서의 하드웨어 개발 비전과 연계.
> 심사위원에게는 "로드맵"으로 제시.

### O-1. 제품 컨셉
강아지에 부착하는 웨어러블 디바이스 → 행동/건강 신호 실시간 전송 → AI 분석

### O-2. 센서 구성 (타당성 검증됨)

| 센서 | 부품 | 용도 | 타당성 | 단가 |
|------|------|------|--------|------|
| **가속도계 + 자이로 (IMU)** | Bosch BMI270 | 행동 분류 (걷기/달리기/수면/...) | ★★★ 높음 — CNN/LSTM 85-95% 정확도 | ~$2 |
| **온도 센서** | NTC 서미스터 | 체온 모니터링 (열사병/저체온 경고) | ★★★ 높음 — 저전력, 저가 | ~$0.1 |
| **GPS** | u-blox MAX-M10S | 위치 추적, 산책 경로 | ★★☆ 높음 — 전력 소모 큼 | ~$8 |
| **심박 (PPG)** | MAX30102 | 심박수, HRV | ★☆☆ 중간 — 털 관통 문제 (2차 버전) | ~$3 |

### O-3. 하드웨어 플랫폼

```
[센서들] → [nRF52840 MCU] →(BLE 5.0)→ [스마트폰 앱] →(Wi-Fi/LTE)→ [클라우드]
               │
               └── 엣지 AI: TFLite Micro (행동 분류, ~50KB 모델)
```

| 항목 | 프로토타입 | 양산 |
|------|----------|------|
| MCU | ESP32-S3 ($2.5) | nRF52840 ($5.5) |
| 배터리 | 300mAh LiPo | 500mAh LiPo |
| 하우징 | 3D 프린팅 | 사출 성형 (IP67 방수) |
| 충전 | USB-C | Pogo pin (방수) |

### O-4. 원가 & 가격
| 구성 | BOM | 소비자가 (예상) |
|------|-----|----------------|
| 기본형 (IMU + 온도 + BLE) | ~$17 (약 2만원) | 12-15만원 |
| GPS형 (+ GPS) | ~$28 (약 3.6만원) | 15-18만원 |
| 풀옵션 (+ PPG) | ~$31.5 | 18-22만원 |

**초기 투자:** 금형 + 인증 + 소량생산(100개) = ~1,500-3,000만원
**구독:** 월 6,500-13,000원 (클라우드/AI 서비스)

### O-5. 3-Tier AI 아키텍처 (웨어러블 연동 시)
```
Tier 1: 디바이스 (nRF52840)
  └── TFLite Micro: 실시간 행동 분류 (~50KB, <10ms)
      → 걷기, 달리기, 수면, 긁기, 흔들기, 짖음(진동 패턴)

Tier 2: 스마트폰
  └── Gemma 4 E2B (1.5GB, 온디바이스)
      → 일일 패턴 분석, 이상 감지, 자연어 인사이트
      → "오늘 초코는 평소보다 30% 덜 움직였어요"

Tier 3: 클라우드 (최소 사용)
  └── Gemma 4 26B-A4B (필요 시)
      → 장기 건강 트렌드, 다견 비교, 수의사 대시보드
```

### O-6. 규제 (한국)
| 항목 | 요구사항 | 비고 |
|------|---------|------|
| KC 인증 | BLE/Wi-Fi 사용 시 필수 | 인증 모듈(Raytac) 사용으로 간소화, ~200-500만원 |
| 배터리 인증 | UN38.3 + KC 62133 | ~100-200만원 |
| 동물용 의료기기 | "웰니스/활동 추적"으로 포지셔닝 → 미해당 | "진단/치료" 용어 사용 자제 |
| 위치정보 | GPS 탑재 시 위치정보사업자 신고 검토 | |

### O-7. 경쟁 제품 벤치마크
| 제품 | 센서 | 가격 | 차별점 대비 Taillog |
|------|------|------|-------------------|
| FitBark 2 | 가속도계 | $70 | Taillog: AI 행동 분석 + 훈련 코칭 |
| Whistle Health | GPS+가속도계+온도 | $150+구독 | Taillog: 포즈 분석 + 파인튜닝 AI |
| PetPace | 온도+맥박+호흡+자세 | $150+구독 | Taillog: 온디바이스 AI, 커리큘럼 |
| Fi Series 3 | GPS (듀얼밴드) | $150+구독 | Taillog: 행동 수정 전문, 과학 기반 |

**Taillog 차별점:** 웨어러블 센서 데이터 + 카메라 포즈 분석 + TaillogToss 과학 기반 커리큘럼 + 온디바이스 Gemma AI = **진단에서 치료(행동 수정)까지 일관된 파이프라인**

---

## §P. Gemma 계열 파인튜닝 로드맵

> 공식문서: https://ai.google.dev/gemma/docs
> 파인튜닝 가이드: https://ai.google.dev/gemma/docs/core/huggingface_text_finetune_qlora
> Unsloth: https://unsloth.ai/docs/models/gemma-4/train

### P-1. 학습 데이터 구성

#### 원본 데이터 (TaillogToss — 권위적 소스)
| 데이터 | 경로 | 규모 |
|--------|------|------|
| 커리큘럼 7종 × 35일 × 109스텝 × 3변형 | `TaillogToss/src/lib/data/published/` | ~327 base examples |
| 행동 분류 엔진 (10→6→4) | `TaillogToss/src/lib/data/analysis/engine.ts` | 6 분류 템플릿 |
| 분석 카피 템플릿 | `TaillogToss/src/lib/data/analysis/analysisCopy.ts` | 6 분석 텍스트 |
| 트리거 라벨 | `TaillogToss/src/lib/data/analysis/triggerLabels.ts` | 10 트리거 |
| 추천 엔진 | `TaillogToss/src/lib/data/recommendation/engine.ts` | 10 매핑 |
| B2B 프리셋 | `TaillogToss/src/lib/data/presets.ts` | 21 옵션 |

> **핵심:** TaillogToss 데이터는 AI가 생성한 게 아니라, **Karen Pryor, University of Lincoln 등 과학 논문 기반 검증된 데이터**.
> 4단계 품질 파이프라인 (raw → candidates → approved → published) 거친 것.

#### 데이터 확장 전략 (327 → 1,000+)

| 전략 | 방법 | 목표 |
|------|------|------|
| Survey 조합 | 8 steps × 10 behaviors × 6 classifications × 3 variants | +500 |
| 견종별 변형 | 소형/중형/대형 × 나이 (퍼피/성견/노견) | +300 |
| 합성 생성 | Claude API로 시나리오 생성 → 주인님 검수 | +200 |
| **합계** | | **~1,300** |

#### 학습 데이터 형식 (Gemma ChatML)
```jsonl
{"conversations": [
  {"role": "system", "content": "당신은 한국의 반려견 행동 전문 트레이너입니다. 과학 기반 양성 강화(R+) 훈련 프로토콜을 따릅니다."},
  {"role": "user", "content": "3살 골든리트리버가 혼자 두면 30분 뒤부터 짖고 문을 긁어요. 분리불안인 것 같아요."},
  {"role": "assistant", "content": "## 행동 분석\n- 유형: 분리불안 (separation)\n- 위험도: 중간 (50점)\n- 분류: 분리불안형\n\n## 분석\n혼자 있는 상황에서 불안 신호가 보여요. 분리 상황에서 긴장이 올라가며 짖음/초조 행동이 반복될 수 있습니다.\n\n## 추천 커리큘럼\n**혼자 있는 시간을 편안하게** (separation_anxiety)\n\n### Day 1: 짧은 분리 연습\n- Step 1: 현관문 앞에서 5초만 있다가 돌아오기 (10분)\n  - 팁: 들어올 때 무심하게, 과도한 이별인사가 불안 증폭\n..."}
]}
```

### P-2. 파인튜닝 실행

#### 하드웨어 요구사항
| 환경 | Gemma E2B QLoRA | Gemma E4B QLoRA | 비용 |
|------|----------------|----------------|------|
| **Google Colab (T4)** | ✅ ~6-8GB VRAM | ❌ 부족 | 무료 |
| **Colab Pro (A100)** | ✅ | ✅ | $12/월 |
| **Mac MLX (M2+ 16GB)** | ✅ 느리지만 가능 | ✅ (32GB+) | 하드웨어 보유 시 $0 |
| **RTX 4090 (24GB)** | ✅ | ✅ | 하드웨어 보유 시 $0 |

#### Unsloth QLoRA 코드 패턴
```python
# 공식문서: https://unsloth.ai/docs/models/gemma-4/train
from unsloth import FastLanguageModel

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="unsloth/gemma-4-e2b",  # 또는 e4b
    max_seq_length=2048,
    load_in_4bit=True,  # QLoRA
)

model = FastLanguageModel.get_peft_model(
    model,
    r=16,           # LoRA rank
    lora_alpha=16,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj",
                     "gate_proj", "up_proj", "down_proj"],
)

# 학습
from trl import SFTTrainer
trainer = SFTTrainer(
    model=model,
    train_dataset=dataset,     # JSONL conversations
    max_seq_length=2048,
    args=TrainingArguments(
        per_device_train_batch_size=4,
        num_train_epochs=3,
        learning_rate=2e-4,
        output_dir="./gemma-dog-trainer",
    ),
)
trainer.train()
```

### P-3. 배포 파이프라인
```
LoRA Adapter (수 MB)
    ↓ merge (base + LoRA)
Merged Model (~4GB FP16)
    ↓ quantize
GGUF Q4_K_M (~1.5GB)  ←── MVP: 서버 llama.cpp
    ↓                       또는 HF Spaces
LiteRT / MLX              ←── 프로덕션: 스마트폰 온디바이스
```

#### MVP 서빙 옵션
| 옵션 | 월 비용 | 지연 | 비고 |
|------|--------|------|------|
| **Modal T4 GPU** | **$0 (월 $30 무료)** | 3-8초 | ★ MVP 채택 |
| **MacBook 로컬 + Cloudflare Tunnel** | $0 | <1초 | ★ 백업 |
| **HF Spaces (ZeroGPU)** | $0-50 | 5-30초 (불안정) | 쿼터 위험 |
| **서버 llama.cpp** | Modal 내 포함 | <1초 | Modal 컨테이너에 포함 |

> **Fly.io GPU 중단됨(2025.08).** Railway/Render도 GPU 미지원. Modal이 유일한 무료 GPU 옵션.

### P-4. 파인튜닝 로드맵 일정

| 단계 | 기간 | 산출물 |
|------|------|--------|
| 데이터 준비 (JSONL 변환 + 확장) | 1-2주 | train.jsonl (~1,000개) + eval.jsonl (~50개) |
| 1차 파인튜닝 (E2B, Colab) | 2-3일 | LoRA adapter |
| 평가 (블라인드 테스트) | 3-5일 | Base vs Fine-tuned 비교 리포트 |
| GGUF 변환 + 서빙 | 1-2일 | gemma-dog-trainer.gguf |
| 통합 테스트 (Backend 연동) | 3-5일 | /api/v2/ 전 엔드포인트 Gemma 연동 |

### P-5. Gemma로 대체되는 기존 AI 의존성

| 기존 | 용도 | → Gemma 대체 |
|------|------|-------------|
| OpenAI gpt-4o-mini | 행동 분석 인사이트 | ✅ Gemma 파인튜닝 모델 |
| OpenAI gpt-4o-mini | AI 추천 생성 | ✅ Gemma 파인튜닝 모델 |
| Google Gemini 2.0 Flash | 운동 추천 | ✅ Gemma 파인튜닝 모델 |
| Ollama qwen2.5:1.5b | 로컬 폴백 | ✅ Gemma E2B (더 나은 대체) |
| ONNX YOLOv11 (브라우저) | 실시간 포즈 | ❌ 유지 — YOLO 서버 |

---

---

## §Q. 인프라 & 배포 전략

### MVP 서버 구성

```
[Frontend: Vercel]
  → Next.js 16 정적/SSR 배포 (무료)
  → 도메인: taillog.app (또는 Vercel 기본 URL)

[Backend 메인: Modal]
  → FastAPI + Pose Engine Adapter + 규칙 엔진 + 선택적 LLM
  → GPU: NVIDIA T4 ($0.59/hr, 월 $30 무료 크레딧)
  → 배포: @modal.web_endpoint 데코레이터
  → 콜드스타트: 2-4초 (워밍업으로 해결)

[Backend 백업: MacBook 로컬]
  → 동일 FastAPI 코드
  → Cloudflare Tunnel (무료, ngrok보다 안정)
  → Apple MPS GPU (YOLO 추론)
  → Modal 장애 시 프론트엔드에서 자동 fallback

[DB: Supabase]
  → URL: https://qufjlveukaoiokhpkhwj.supabase.co
  → Auth: 카카오 + 구글 + 데모 토큰
  → Storage: 영상 파일 버킷
```

### 비용 예상 (MVP)
| 항목 | 서비스 | 월 비용 |
|------|--------|--------|
| Frontend | Vercel (Hobby) | $0 |
| Backend GPU | Modal (T4) | **$0** (무료 $30 크레딧, 데모 50회 = $0.12) |
| DB | Supabase (Free) | $0 |
| 도메인 | 선택 | ~$12/년 |
| **합계** | | **$0/월** (데모 기간) |

### 데모 안정성 극대화 전략

| 단계 | 시점 | 작업 |
|------|------|------|
| 1 | 발표 전날 | Modal에 최신 코드 배포 + 테스트 |
| 2 | 발표 30분 전 | Modal 워밍업 요청 3-5회 (컨테이너 활성화) |
| 3 | 발표 시작 | MacBook에 동일 서버 로컬 실행 + Cloudflare Tunnel 대기 |
| 4 | 백업 | 모바일 핫스팟 준비 (발표장 Wi-Fi 장애 대비) |
| 5 | 프론트엔드 | Modal API 실패 시 자동 fallback → MacBook 로컬 서버 |

```typescript
// 프론트엔드 fallback 로직
const API_URLS = {
  primary: 'https://taillog--api.modal.run',
  fallback: 'https://taillog-local.cfargotunnel.com',
};

async function apiCall(path: string, options: RequestInit) {
  try {
    return await fetch(`${API_URLS.primary}${path}`, { ...options, signal: AbortSignal.timeout(10000) });
  } catch {
    console.warn('Modal 장애 → MacBook fallback');
    return fetch(`${API_URLS.fallback}${path}`, options);
  }
}
```

### Modal 배포 설정
```python
# Backend/app/core/modal_app.py
import modal

app = modal.App("taillog-api")

image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install("fastapi", "uvicorn", "ultralytics", "opencv-python-headless",
                 "sqlalchemy[asyncio]", "asyncpg", "python-multipart")
    .pip_install("deeplabcut")  # SuperAnimal 모델
)

@app.function(image=image, gpu="T4", timeout=300)
@modal.web_endpoint(method="POST")
async def analyze_pose(request):
    from app.main import app as fastapi_app
    # FastAPI 앱 실행
    ...
```

---

## 변경 이력
| 날짜 | 내용 |
|------|------|
| 2026-04-06 | v2 초안. ONNX 실시간 → 서버 영상 분석 전환. TaillogToss/DogCoach 행동 데이터 자산 통합. 공식문서 링크 + 코드 패턴 포함. |
| 2026-04-06 | AI 모델 통일 (Gemma 4 + YOLO 하이브리드). §D 재작성. §O 하드웨어 웨어러블 확장성 추가. §P 파인튜닝 로드맵 추가. TaillogToss를 권위적 훈련 데이터 소스로 확정. |
| 2026-04-06 | RTMPose는 사람용으로 정정. 포즈 모델 1순위를 DeepLabCut SuperAnimal-Quadruped(39키포인트, 제로샷 84.6mAP)로 변경. |
| 2026-04-07 | **전략 전환:** DogCoach v2 라우트 → /taillog 신규 프로젝트. DogCoach 랜딩 + TaillogToss 기능 이식 + 영상분석 추가. 새 Supabase 인스턴스(qufjlveukaoiokhpkhwj). AI 에이전트("OpenClaw")를 MVP 핵심으로 격상. |
| 2026-04-07 | **서버 전략:** Fly.io GPU 중단 확인 → Modal(T4 GPU, $0 무료) + MacBook 로컬 백업 조합. Railway/Render GPU 미지원 확인. |
| 2026-04-07 | **에이전트 구현:** OpenClaw = FastAPI 직접 구현 (LangChain/CrewAI 불필요). 이벤트 드리븐 자동화 루프. 메신저 연동은 UI 모의로 MVP 시연. |
| 2026-04-07 | **사업계획서 정합:** 사업계획서.md SSOT 생성. §A에 예산/마일스톤/KPI 사업계획서 기준으로 통일. §B에 Training(커리큘럼) 기능 추가. §Q 인프라 & 배포 전략 신규 추가. |
