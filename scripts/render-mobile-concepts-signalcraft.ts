/**
 * @file scripts/render-mobile-concepts-signalcraft.ts
 * @description SignalCraft 스타일을 참고한 Taillog 모바일 시안 5종 렌더링
 * @access server-only
 */

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const HTML_DIR = join(import.meta.dirname, "../docs/design/mobile-concepts-signalcraft");
const PNG_DIR = join(import.meta.dirname, "../docs/design/mobile-renders-signalcraft");

type Concept = {
  id: string;
  label: string;
  accent: string;
  accentSoft: string;
  heroClass: string;
  subtitle: string;
  title: string;
  description: string;
  cards: string;
};

const concepts: Concept[] = [
  {
    id: "S01-classic-blue",
    label: "SignalCraft x Taillog 01",
    accent: "#3b82f6",
    accentSoft: "#eaf3ff",
    heroClass: "hero-classic",
    subtitle: "가장 안정적인 메인 대시보드형",
    title: "루나가 오늘은\n안정적인 편이에요",
    description: "가족이 함께 보는 핵심 상태와 오늘의 AI 브리프를 가장 직관적으로 정리한 타입입니다.",
    cards: `
      <article class="card metrics-row">
        <div class="mini-stat">
          <span class="section-label">안정 지수</span>
          <strong>87</strong>
        </div>
        <div class="mini-stat">
          <span class="section-label">오늘 알림</span>
          <strong>2</strong>
        </div>
        <div class="mini-stat">
          <span class="section-label">가족 참여</span>
          <strong>3명</strong>
        </div>
      </article>
      <article class="card detail-card">
        <span class="section-label">AI 요약</span>
        <h2>분리불안 신호는 낮고, 저녁 자극 반응만 짧게 남아 있습니다.</h2>
        <div class="status-badge badge-info">안정 추세</div>
      </article>
      <article class="card action-row">
        <div>
          <span class="section-label">추천 루틴</span>
          <p>19시 전에 5분 칭찬 루틴을 먼저 진행해보세요.</p>
        </div>
        <button class="primary-button">보기</button>
      </article>
    `
  },
  {
    id: "S02-mint-gentle",
    label: "SignalCraft x Taillog 02",
    accent: "#10b981",
    accentSoft: "#ecfdf5",
    heroClass: "hero-mint",
    subtitle: "조금 더 부드럽고 귀여운 케어형",
    title: "오늘 루나는\n차분하게 잘 적응했어요",
    description: "SignalCraft의 정돈된 구조는 유지하되, 민트 톤과 둥근 배지로 살짝 더 다정한 분위기를 준 타입입니다.",
    cards: `
      <article class="card summary-card">
        <div class="dog-pill">
          <span class="avatar">L</span>
          <div>
            <span class="section-label">공동 보호자 메모</span>
            <p>아침 산책 이후 낮잠이 길어졌어요.</p>
          </div>
        </div>
      </article>
      <article class="card grid-two">
        <div class="soft-box">
          <span class="section-label">스트레스</span>
          <strong>낮음</strong>
        </div>
        <div class="soft-box">
          <span class="section-label">짖음 변화</span>
          <strong>-18%</strong>
        </div>
      </article>
      <article class="card detail-card">
        <span class="section-label">에이전트 알림</span>
        <h2>오늘은 경고 대신 부드러운 칭찬 알림을 보냈어요.</h2>
        <div class="status-badge badge-success">자동화 정상</div>
      </article>
    `
  },
  {
    id: "S03-apricot-buddy",
    label: "SignalCraft x Taillog 03",
    accent: "#f59e0b",
    accentSoft: "#fff7ed",
    heroClass: "hero-apricot",
    subtitle: "따뜻한 생활기록형",
    title: "가족이 함께 보는\n루나의 오늘 기록",
    description: "시설 모니터링 앱의 또렷함은 살리고, 반려 생활 기록앱답게 조금 더 따뜻한 보조색을 넣은 타입입니다.",
    cards: `
      <article class="card timeline-card">
        <span class="section-label">오늘 타임라인</span>
        <ul class="timeline-list">
          <li><strong>07:20</strong><span>산책 후 안정</span></li>
          <li><strong>13:10</strong><span>낮잠 길어짐</span></li>
          <li><strong>18:40</strong><span>방문 벨에 짧은 반응</span></li>
        </ul>
      </article>
      <article class="card detail-card">
        <span class="section-label">AI 해석</span>
        <h2>자극 반응은 있었지만 회복 속도가 빨라 전반적 상태는 좋습니다.</h2>
        <div class="status-badge badge-warning">저녁 주의</div>
      </article>
      <article class="card action-row">
        <div>
          <span class="section-label">다음 액션</span>
          <p>저녁 방문 전 간식 퍼즐을 먼저 배치해보세요.</p>
        </div>
        <button class="secondary-button">저장</button>
      </article>
    `
  },
  {
    id: "S04-night-monitor",
    label: "SignalCraft x Taillog 04",
    accent: "#60a5fa",
    accentSoft: "#172554",
    heroClass: "hero-night",
    subtitle: "딥블루 분석형",
    title: "저녁 민감 구간을\n정밀 추적 중입니다",
    description: "SignalCraft의 상태 모니터링 느낌을 가장 직접적으로 이어온 타입입니다. Taillog에선 분석 중심 화면으로 어울립니다.",
    cards: `
      <article class="card dark-card metric-band">
        <div class="mini-stat dark">
          <span class="section-label">Calm</span>
          <strong>74</strong>
        </div>
        <div class="mini-stat dark">
          <span class="section-label">Peak</span>
          <strong>12m</strong>
        </div>
        <div class="mini-stat dark">
          <span class="section-label">Recovery</span>
          <strong>4m</strong>
        </div>
      </article>
      <article class="card dark-card detail-card">
        <span class="section-label">핵심 인사이트</span>
        <h2>놀이 직후보다 방문 벨 직후에 긴장 상승폭이 더 큽니다.</h2>
        <div class="status-badge badge-dark">정밀 분석</div>
      </article>
      <article class="card dark-card action-row">
        <div>
          <span class="section-label">승인 대기</span>
          <p>벨 감지 후 가족 채팅에 안정 루틴을 전송하도록 제안 중입니다.</p>
        </div>
        <button class="mint-button">검토</button>
      </article>
    `
  },
  {
    id: "S05-sky-minimal",
    label: "SignalCraft x Taillog 05",
    accent: "#38bdf8",
    accentSoft: "#f0f9ff",
    heroClass: "hero-sky",
    subtitle: "가장 미니멀한 리포트형",
    title: "중요한 정보만\n빠르게 보는 홈",
    description: "불필요한 장식 없이 핵심 문장과 숫자만 크게 보여주는, 가장 미니멀한 방향입니다.",
    cards: `
      <article class="card statement-card">
        <span class="section-label">메인 브리프</span>
        <h2>오늘은 안정이 우세하고, 저녁 외부 소음만 조심하면 됩니다.</h2>
      </article>
      <article class="card grid-two">
        <div class="soft-box">
          <span class="section-label">오늘 훈련</span>
          <strong>칭찬 루틴</strong>
        </div>
        <div class="soft-box">
          <span class="section-label">알림 방식</span>
          <strong>가족 공유</strong>
        </div>
      </article>
      <article class="card summary-card">
        <span class="section-label">멀티-guardian</span>
        <p>엄마, 아빠, 형제가 같은 강아지를 함께 관리하는 구조를 전제로 한 홈 화면입니다.</p>
      </article>
    `
  },
  {
    id: "S06-olive-sage",
    label: "SignalCraft x Taillog 06",
    accent: "#6f8f62",
    accentSoft: "#f2f6ee",
    heroClass: "hero-sage",
    subtitle: "올리브 세이지 케어형",
    title: "자연스럽고 차분한\n돌봄 홈",
    description: "반려동물 서비스에 잘 맞는 세이지 톤으로, 안정감과 생활 밀착감을 가장 자연스럽게 보여주는 타입입니다.",
    cards: `
      <article class="card metrics-row">
        <div class="mini-stat">
          <span class="section-label">오늘 컨디션</span>
          <strong>좋음</strong>
        </div>
        <div class="mini-stat">
          <span class="section-label">활동량</span>
          <strong>72%</strong>
        </div>
        <div class="mini-stat">
          <span class="section-label">긴장 변화</span>
          <strong>-12%</strong>
        </div>
      </article>
      <article class="card detail-card">
        <span class="section-label">케어 포인트</span>
        <h2>산책과 휴식 리듬이 안정적이라 오늘은 평소 루틴을 유지해도 좋습니다.</h2>
        <div class="status-badge badge-success">편안한 하루</div>
      </article>
      <article class="card action-row">
        <div>
          <span class="section-label">가족 메모</span>
          <p>저녁 놀이 시간을 조금만 짧게 가져가면 더 편안할 것 같아요.</p>
        </div>
        <button class="secondary-button">공유</button>
      </article>
    `
  },
  {
    id: "S07-teal-aqua",
    label: "SignalCraft x Taillog 07",
    accent: "#14b8a6",
    accentSoft: "#effcf9",
    heroClass: "hero-aqua",
    subtitle: "청량한 헬스 인사이트형",
    title: "깨끗하고 선명한\n헬스 인사이트 홈",
    description: "민트보다 한 단계 더 또렷한 아쿠아 톤으로, 건강 관리 앱 같은 맑고 현대적인 인상을 주는 타입입니다.",
    cards: `
      <article class="card grid-two">
        <div class="soft-box">
          <span class="section-label">집중 구간</span>
          <strong>18:10</strong>
        </div>
        <div class="soft-box">
          <span class="section-label">회복 속도</span>
          <strong>빠름</strong>
        </div>
      </article>
      <article class="card detail-card">
        <span class="section-label">AI 브리프</span>
        <h2>짧은 자극 반응은 있었지만 회복이 빨라 전체 컨디션은 좋은 편입니다.</h2>
        <div class="status-badge badge-info">선명한 추세</div>
      </article>
      <article class="card action-row">
        <div>
          <span class="section-label">추천 액션</span>
          <p>저녁 루틴 전 3분 정리 시간을 추가해 주세요.</p>
        </div>
        <button class="primary-button">추가</button>
      </article>
    `
  },
  {
    id: "S08-rose-coral",
    label: "SignalCraft x Taillog 08",
    accent: "#f06f83",
    accentSoft: "#fff1f4",
    heroClass: "hero-rose",
    subtitle: "조금 더 귀엽고 친근한 생활형",
    title: "조금 더 귀엽지만\n여전히 깔끔한 홈",
    description: "코랄 로즈 포인트로 살짝 더 친근하고 사랑스러운 감도를 넣었지만, 전체 구조는 여전히 정돈된 타입입니다.",
    cards: `
      <article class="card summary-card">
        <div class="dog-pill">
          <span class="avatar">L</span>
          <div>
            <span class="section-label">오늘 한 줄</span>
            <p>루나는 오늘 가족 곁에서 꽤 편안해 보였어요.</p>
          </div>
        </div>
      </article>
      <article class="card detail-card">
        <span class="section-label">AI 코멘트</span>
        <h2>과한 경고 없이, 필요한 순간만 다정하게 알려주는 방향이 잘 맞습니다.</h2>
        <div class="status-badge badge-warning">부드러운 안내</div>
      </article>
      <article class="card grid-two">
        <div class="soft-box">
          <span class="section-label">오늘 훈련</span>
          <strong>칭찬 중심</strong>
        </div>
        <div class="soft-box">
          <span class="section-label">알림 분위기</span>
          <strong>다정함</strong>
        </div>
      </article>
    `
  }
];

function renderHtml(concept: Concept) {
  const isNight = concept.id === "S04-night-monitor";
  const bg = isNight ? "#071120" : "#f8fbff";
  const panel = isNight ? "#0f1b31" : "#ffffff";
  const panelAlt = isNight ? "#12213a" : concept.accentSoft;
  const text = isNight ? "#e6eef8" : "#0f172a";
  const muted = isNight ? "#93a4bc" : "#64748b";
  const border = isNight ? "#1f3150" : "#e2e8f0";
  const hero = isNight
    ? "linear-gradient(180deg, #0f1b31 0%, #162949 100%)"
    : `linear-gradient(180deg, ${concept.accentSoft} 0%, #ffffff 100%)`;

  return `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${concept.id}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Pretendard:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <style>
      :root {
        --accent: ${concept.accent};
        --accent-soft: ${concept.accentSoft};
        --bg: ${bg};
        --panel: ${panel};
        --panel-alt: ${panelAlt};
        --text: ${text};
        --muted: ${muted};
        --border: ${border};
        --hero: ${hero};
        --radius-sm: 12px;
        --radius-md: 18px;
        --radius-lg: 26px;
        --shadow-card: 0 1px 3px rgba(15, 23, 42, 0.04), 0 4px 18px rgba(15, 23, 42, 0.05);
        --shadow-hover: 0 8px 24px rgba(15, 23, 42, 0.08);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        background: radial-gradient(circle at top, rgba(255,255,255,0.55), transparent 28%), var(--bg);
        color: var(--text);
        font-family: "Pretendard", "Plus Jakarta Sans", -apple-system, sans-serif;
      }
      .canvas {
        width: 430px;
        margin: 0 auto;
        padding: 18px 14px 20px;
      }
      .phone {
        border-radius: 38px;
        overflow: hidden;
        border: 1px solid ${isNight ? "rgba(96,165,250,0.14)" : "rgba(255,255,255,0.8)"};
        background: ${isNight ? "#0b1324" : "rgba(255,255,255,0.72)"};
        box-shadow: 0 30px 80px rgba(15, 23, 42, 0.1);
      }
      .screen {
        min-height: 920px;
        padding: 18px 16px 24px;
        display: flex;
        flex-direction: column;
        background: var(--bg);
      }
      .statusbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: var(--muted);
        font-size: 12px;
        padding: 2px 4px 16px;
        font-weight: 600;
      }
      .hero {
        background: var(--hero);
        border-radius: var(--radius-lg);
        padding: 22px;
        border: 1px solid ${isNight ? "rgba(96,165,250,0.14)" : "var(--border)"};
        position: relative;
        overflow: hidden;
      }
      .hero::after {
        content: "";
        position: absolute;
        right: -22px;
        top: -12px;
        width: 140px;
        height: 140px;
        border-radius: 999px;
        background: ${isNight ? "rgba(96,165,250,0.12)" : "rgba(59,130,246,0.08)"};
      }
      .hero-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        position: relative;
        z-index: 1;
      }
      .eyebrow {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--muted);
      }
      .dog-avatar {
        width: 52px;
        height: 52px;
        border-radius: 16px;
        background: ${isNight ? "rgba(96,165,250,0.16)" : "rgba(255,255,255,0.85)"};
        color: var(--accent);
        display: grid;
        place-items: center;
        font-family: "Plus Jakarta Sans", sans-serif;
        font-weight: 800;
        font-size: 22px;
        border: 1px solid ${isNight ? "rgba(96,165,250,0.18)" : "rgba(255,255,255,0.9)"};
      }
      h1, h2 {
        margin: 0;
        font-family: "Plus Jakarta Sans", sans-serif;
        letter-spacing: -0.04em;
      }
      h1 {
        margin-top: 16px;
        font-size: 44px;
        line-height: 0.96;
        white-space: pre-line;
        max-width: 290px;
        position: relative;
        z-index: 1;
      }
      h2 {
        font-size: 31px;
        line-height: 1.04;
      }
      p {
        margin: 12px 0 0;
        font-size: 14px;
        line-height: 1.56;
        color: var(--muted);
      }
      .hero-copy {
        position: relative;
        z-index: 1;
      }
      .stack {
        display: grid;
        gap: 14px;
        margin-top: 14px;
      }
      .card {
        background: var(--panel);
        border: 1px solid var(--border);
        border-radius: var(--radius-md);
        padding: 18px;
        box-shadow: ${isNight ? "none" : "var(--shadow-card)"};
      }
      .section-label {
        display: inline-flex;
        align-items: center;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--muted);
      }
      .metrics-row, .action-row, .grid-two, .metric-band {
        display: grid;
        gap: 10px;
      }
      .metrics-row, .metric-band {
        grid-template-columns: repeat(3, 1fr);
      }
      .grid-two {
        grid-template-columns: repeat(2, 1fr);
      }
      .mini-stat {
        background: ${isNight ? "var(--panel-alt)" : "var(--accent-soft)"};
        border: 1px solid ${isNight ? "rgba(96,165,250,0.08)" : "transparent"};
        border-radius: 16px;
        padding: 14px;
      }
      .mini-stat strong, .soft-box strong {
        display: block;
        margin-top: 8px;
        font-size: 28px;
        line-height: 1;
        font-family: "Plus Jakarta Sans", sans-serif;
        letter-spacing: -0.04em;
      }
      .soft-box {
        background: ${isNight ? "var(--panel-alt)" : "var(--accent-soft)"};
        border-radius: 16px;
        padding: 14px;
      }
      .status-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 14px;
        padding: 9px 12px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        border: 1px solid transparent;
      }
      .status-badge::before {
        content: "";
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: currentColor;
      }
      .badge-info { background: #eff6ff; color: #2563eb; border-color: #dbeafe; }
      .badge-success { background: #ecfdf5; color: #059669; border-color: #d1fae5; }
      .badge-warning { background: #fff7ed; color: #d97706; border-color: #fed7aa; }
      .badge-dark { background: rgba(96,165,250,0.12); color: #93c5fd; border-color: rgba(147,197,253,0.16); }
      .dog-pill {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      .avatar {
        width: 44px;
        height: 44px;
        border-radius: 14px;
        display: grid;
        place-items: center;
        background: var(--accent-soft);
        color: var(--accent);
        font-weight: 800;
      }
      .timeline-list {
        list-style: none;
        margin: 14px 0 0;
        padding: 0;
        display: grid;
        gap: 10px;
      }
      .timeline-list li {
        display: grid;
        grid-template-columns: 62px 1fr;
        align-items: center;
        gap: 12px;
        font-size: 14px;
      }
      .timeline-list strong {
        font-family: "Plus Jakarta Sans", sans-serif;
        color: var(--text);
      }
      .timeline-list span { color: var(--muted); }
      .primary-button, .secondary-button, .mint-button {
        border: 0;
        border-radius: 14px;
        padding: 12px 14px;
        font-family: "Plus Jakarta Sans", sans-serif;
        font-size: 14px;
        font-weight: 700;
        min-width: 78px;
      }
      .primary-button { background: var(--accent); color: white; }
      .secondary-button { background: var(--accent-soft); color: var(--accent); }
      .mint-button { background: #6ee7b7; color: #082f25; }
      .action-row {
        grid-template-columns: 1fr auto;
        align-items: center;
      }
      .statement-card h2,
      .detail-card h2 { max-width: 294px; }
      .tabbar {
        margin-top: auto;
        display: flex;
        justify-content: space-between;
        gap: 8px;
        padding: 12px;
        border-radius: 20px;
        background: ${isNight ? "#0d172b" : "rgba(255,255,255,0.92)"};
        border: 1px solid var(--border);
      }
      .tabbar span {
        width: 100%;
        display: grid;
        justify-items: center;
        gap: 6px;
        color: var(--muted);
        font-size: 10px;
        font-weight: 700;
      }
      .tabbar span::before {
        content: "";
        width: 22px;
        height: 22px;
        border-radius: 999px;
        background: ${isNight ? "rgba(96,165,250,0.08)" : "#e2e8f0"};
      }
      .tabbar .active { color: ${isNight ? "#dbeafe" : "#0f172a"}; }
      .tabbar .active::before { background: var(--accent); }
    </style>
  </head>
  <body>
    <main class="canvas">
      <section class="phone">
        <div class="screen">
          <div class="statusbar">
            <span>9:41</span>
            <span>${concept.subtitle}</span>
          </div>
          <section class="hero ${concept.heroClass}">
            <div class="hero-top">
              <span class="eyebrow">${concept.label}</span>
              <span class="dog-avatar">L</span>
            </div>
            <div class="hero-copy">
              <h1>${concept.title}</h1>
              <p>${concept.description}</p>
            </div>
          </section>
          <section class="stack">
            ${concept.cards}
          </section>
          <nav class="tabbar" aria-label="Bottom tabs">
            <span class="active">Dashboard</span>
            <span>Monitor</span>
            <span>Training</span>
            <span>Profile</span>
          </nav>
        </div>
      </section>
    </main>
  </body>
</html>`;
}

function screenshot(htmlPath: string, pngPath: string) {
  execFileSync(CHROME_BIN, [
    "--headless",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=2",
    "--window-size=430,1080",
    `--screenshot=${pngPath}`,
    `file://${htmlPath}`
  ]);
}

function main() {
  mkdirSync(HTML_DIR, { recursive: true });
  mkdirSync(PNG_DIR, { recursive: true });

  const manifest = concepts.map((concept) => {
    const htmlPath = join(HTML_DIR, `${concept.id}.html`);
    const pngPath = join(PNG_DIR, `${concept.id}.png`);
    writeFileSync(htmlPath, renderHtml(concept), "utf8");
    screenshot(htmlPath, pngPath);
    return { id: concept.id, htmlFile: `${concept.id}.html`, pngFile: `${concept.id}.png` };
  });

  writeFileSync(join(PNG_DIR, "manifest.json"), JSON.stringify({ concepts: manifest }, null, 2), "utf8");
}

main();
