# Weekly Autoresearch Loop

목표:

- Taillog에 영향을 주는 공식문서, 오픈소스, 운영 패턴 변화를 주기적으로 흡수한다.

조사 축:

1. Supabase Auth / RLS / Storage / Queue / Security
2. Next.js App Router / auth / env / deployment
3. FastAPI error handling / background tasks / API patterns
4. agent workflow / approval / audit / idempotency
5. 반려동물 앱 UX, 케어 UX, family management 패턴

실행 순서:

1. 공식문서 우선으로 변경 가능성이 큰 항목을 조사한다.
2. Taillog 현재 문서와 충돌하는지 확인한다.
3. 실제로 바꿔야 할 것과 참고만 할 것을 구분한다.
4. keep / discard / investigate later 로 분류한다.
5. 필요한 경우 `OFFICIAL-REFERENCES.md`, `SECURITY.md`, `UI-SPEC.md`, `WORKFLOW.md` 갱신 후보를 제안한다.

출력 형식:

- 조사한 소스
- 바뀐 점 또는 새로 확인한 점
- Taillog에 미치는 영향
- keep / discard / later 판정
- 문서 반영 후보

원칙:

- 공식문서가 있으면 공식문서 우선
- 오픈소스는 `패턴 참고`로만 사용
- 변화가 있어도 바로 제품화하지 말고 작은 실험 후보로 남긴다
