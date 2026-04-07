# Taillog Automation Pack

이 폴더는 Taillog를 `자동으로 관리되고, 자동으로 자기개선되는 프로젝트`로 만들기 위한 운영 프롬프트 모음이다.

현재 목적:

- 문서와 구현 드리프트를 자동으로 감시한다.
- 공식문서/오픈소스 변화를 주기적으로 조사한다.
- 작업 방식 자체를 회고하고 하네스를 개선한다.

## Recommended Set

| File | Purpose | Suggested cadence |
| --- | --- | --- |
| `daily-doc-drift-guard.md` | 코드/문서/라우트/권한 드리프트 감시 | 매일 1회 |
| `weekly-autoresearch-loop.md` | Supabase, Next.js, agent security, 디자인 패턴 변화 조사 | 주 1회 |
| `weekly-harness-review.md` | 반복 수작업과 실패 패턴을 스킬/하네스/체크리스트로 환원 | 주 1회 |

## Execution Order

```text
daily-doc-drift-guard
weekly-autoresearch-loop
weekly-harness-review
```

## 커맨드 / 스킬 (자기개선 루프)

| 이름 | 위치 | 용도 |
|------|------|------|
| `/learn` | `.claude/commands/learn.md` | 교정 사항 → feedback memory |
| `/retro` | `.claude/skills/retro/SKILL.md` | 세션 회고 → 스킬/피드백/자동화 추출 |
| `/doc-sync` | `.claude/skills/doc-sync/SKILL.md` | change class 기반 문서 누락 점검 |
| `/doc-update` | `.claude/commands/doc-update.md` | 문서 실제 갱신 |
| `/self-review` | `.claude/commands/self-review.md` | 코드 + 문서 정합성 점검 |

### 자기개선 루프 흐름
```
작업 → /doc-sync → /doc-update → /self-review → /retro → /learn
```

## Why These Automations

- `daily-doc-drift-guard`는 문서가 오래 살아남는 프로젝트에서 가장 흔한 실패인 `구현과 문서의 분리`를 줄인다.
- `weekly-autoresearch-loop`는 주인님이 원하는 `자동 자기개선`의 입력층이다. 공식문서, 오픈소스, 패턴 변화를 주기적으로 흡수한다.
- `weekly-harness-review`는 프로젝트 자체의 작업 방식을 개선한다. 좋은 패턴은 스킬로, 반복 작업은 자동화로, 위험한 패턴은 체크리스트로 승격한다.

## Handoff Rule

- 새 handoff는 `HANDOFF-TEMPLATE.md`를 복사해서 작성한다.
- 운영판 `HANDOFF.md`에는 현재 수동 경계, 자동화 범위, 남은 리스크를 적는다.
- handoff 내용이 구현과 충돌하면 구현을 먼저 확인하고 handoff를 수정한다.

## Operating Rule

- 한 자동화는 한 번에 하나의 판단만 내리게 한다.
- 자동화는 바로 코드나 문서를 고치는 것보다 `문제 발견 -> 근거 제시 -> 다음 액션 제안`을 우선한다.
- 구조 변경이 큰 경우에는 바로 수정하지 말고 `WORKFLOW.md` 기준 change class와 phase를 먼저 제안한다.
- 자동화가 발견한 변경 후보는 반드시 `overview-v3.md`, `docs/ref/*`, 실제 파일 상태와 교차 검증한다.
