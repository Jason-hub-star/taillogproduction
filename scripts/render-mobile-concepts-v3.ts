/**
 * @file scripts/render-mobile-concepts-v3.ts
 * @description Taillog 모바일 시안 5종을 로컬 HTML/CSS로 렌더링
 * @access server-only
 */

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const HTML_DIR = join(import.meta.dirname, "../docs/design/mobile-concepts-v3");
const PNG_DIR = join(import.meta.dirname, "../docs/design/mobile-renders-v3");

type Concept = {
  id: string;
  title: string;
  subtitle: string;
  tone: string;
  palette: string[];
  fontDisplay: string;
  fontSans: string;
  bodyClass: string;
  cssVars: Record<string, string>;
  markup: string;
};

const concepts: Concept[] = [
  {
    id: "M01-warm-spring",
    title: "Warm Spring",
    subtitle: "밝고 살아있는 가족형 홈",
    tone: "botanical / affectionate / lively",
    palette: ["#F6E7C8", "#A7C957", "#E88C5B", "#35524A", "#FFF9F0"],
    fontDisplay: "'DM Serif Display', serif",
    fontSans: "'Manrope', sans-serif",
    bodyClass: "theme-bloom",
    cssVars: {
      "--bg": "#fff7ec",
      "--surface": "#fffdf8",
      "--surface-2": "#f5eddc",
      "--text": "#274037",
      "--muted": "#607368",
      "--line": "#e8dcc5",
      "--accent": "#9cc756",
      "--accent-2": "#ea8f60",
      "--hero": "linear-gradient(160deg, #f7dca4 0%, #f6e7c8 32%, #a7c957 100%)"
    },
    markup: `
      <section class="hero hero-bloom">
        <div class="hero-copy">
          <span class="eyebrow">Today with Luna</span>
          <h1>루나가 오늘은<br />꽤 안정적이에요</h1>
          <p>아침 산책과 휴식 패턴이 고르게 잡혀 있고, 가족 알림도 평온하게 유지되고 있어요.</p>
          <div class="hero-pills">
            <span>안정 지수 88</span>
            <span>공동 보호자 3명</span>
          </div>
        </div>
        <div class="dog-orb dog-orb-sun">
          <div class="dog-badge">L</div>
        </div>
      </section>
      <section class="stack stack-offset">
        <article class="card split-card">
          <div>
            <span class="label">AI 상태</span>
            <strong class="metric">편안함 우세</strong>
            <p>짖음과 서성임이 줄고 눕는 시간이 늘었습니다.</p>
          </div>
          <div class="mini-chart petals">
            <span>산책</span>
            <span>휴식</span>
            <span>놀이</span>
          </div>
        </article>
        <article class="card accent-card">
          <span class="label">최근 분석</span>
          <h2>분리불안 신호는 낮아졌고, 저녁 에너지 피크만 남아 있어요.</h2>
          <p>18:00 전후 12분 활동량 상승</p>
        </article>
        <article class="card double-card">
          <div>
            <span class="label">에이전트 알림</span>
            <p>오늘은 훈련 리마인드 대신 칭찬 루틴을 제안했어요.</p>
          </div>
          <button>루틴 보기</button>
        </article>
      </section>
    `
  },
  {
    id: "M02-soft-summer",
    title: "Soft Summer",
    subtitle: "조용한 케어 리포트형 홈",
    tone: "therapeutic / calm / reflective",
    palette: ["#EAECEF", "#AAB7C4", "#7D98A1", "#D7B5B0", "#30475E"],
    fontDisplay: "'Newsreader', serif",
    fontSans: "'Manrope', sans-serif",
    bodyClass: "theme-mist",
    cssVars: {
      "--bg": "#f4f6f8",
      "--surface": "#fcfdff",
      "--surface-2": "#e8edf1",
      "--text": "#2d4455",
      "--muted": "#708291",
      "--line": "#d7dfe5",
      "--accent": "#8ca8b4",
      "--accent-2": "#cfb1ad",
      "--hero": "linear-gradient(180deg, #eef2f5 0%, #dce5ec 100%)"
    },
    markup: `
      <section class="hero hero-mist">
        <div class="topline">
          <span class="eyebrow">Family wellness log</span>
          <span class="time-pill">Tue 07:40</span>
        </div>
        <h1>오늘 루나는<br />차분한 편이에요</h1>
        <p>긴장도는 낮고, 보호자 교대 시간에도 큰 흔들림 없이 적응하고 있습니다.</p>
        <div class="calm-ring">
          <div>
            <strong>81</strong>
            <span>Calm Score</span>
          </div>
        </div>
      </section>
      <section class="stack airy-stack">
        <article class="card soft-grid">
          <div>
            <span class="label">최근 관찰</span>
            <strong class="metric">낮잠 증가</strong>
          </div>
          <div>
            <span class="label">변화</span>
            <strong class="metric">짖음 -14%</strong>
          </div>
        </article>
        <article class="card quote-card">
          <span class="label">AI 메모</span>
          <h2>낮 동안은 안정적이지만<br />저녁 자극에는 여전히 민감합니다.</h2>
        </article>
        <article class="card training-card">
          <span class="label">오늘의 훈련</span>
          <p>저녁 놀이 전 3분 호흡 정리 루틴을 먼저 배치해보세요.</p>
          <div class="tiny-tags"><span>부드러운 톤</span><span>짧은 세션</span></div>
        </article>
      </section>
    `
  },
  {
    id: "M03-soft-autumn",
    title: "Soft Autumn",
    subtitle: "집안 기록장 같은 에디토리얼 홈",
    tone: "grounded / domestic / trustworthy",
    palette: ["#EFE3D0", "#8F9779", "#C97B63", "#6A584C", "#F7F2EB"],
    fontDisplay: "'Cormorant Garamond', serif",
    fontSans: "'Plus Jakarta Sans', sans-serif",
    bodyClass: "theme-hearth",
    cssVars: {
      "--bg": "#f8f1e7",
      "--surface": "#fdf8f1",
      "--surface-2": "#eadfce",
      "--text": "#4d3d33",
      "--muted": "#7d6b5d",
      "--line": "#ddcfbb",
      "--accent": "#8d9576",
      "--accent-2": "#c67b65",
      "--hero": "linear-gradient(150deg, #efe3d0 0%, #f7f2eb 50%, #d7c2a9 100%)"
    },
    markup: `
      <section class="hero hero-hearth">
        <div class="paper-frame">
          <span class="eyebrow">Household care journal</span>
          <h1>가족이 함께 보는<br />루나의 하루 기록</h1>
          <p>공동 보호자의 메모와 AI 해석이 한 화면에서 자연스럽게 이어지는 구조입니다.</p>
        </div>
      </section>
      <section class="editorial-grid">
        <article class="card memo-card">
          <span class="label">오늘 메모</span>
          <h2>낯선 소리에 잠깐 민감했지만 금방 진정됨</h2>
          <p>아버지 귀가 직후 2분 정도 반응 후 안정을 회복했습니다.</p>
        </article>
        <article class="card side-card">
          <span class="label">가족 로그</span>
          <ul class="log-list">
            <li>07:20 산책 완료</li>
            <li>13:10 낮잠 길어짐</li>
            <li>19:40 놀이 후 안정</li>
          </ul>
        </article>
        <article class="card warm-panel">
          <span class="label">추천 루틴</span>
          <p>저녁 자극 전 5분 간식 퍼즐로 흥분도를 낮춰보세요.</p>
        </article>
      </section>
    `
  },
  {
    id: "M04-deep-winter",
    title: "Deep Winter",
    subtitle: "정밀 분석형 인사이트 홈",
    tone: "focused / premium / analytical",
    palette: ["#0F172A", "#1E293B", "#DDE7F0", "#6EE7B7", "#F3F7FA"],
    fontDisplay: "'Sora', sans-serif",
    fontSans: "'IBM Plex Sans', sans-serif",
    bodyClass: "theme-signal",
    cssVars: {
      "--bg": "#09111f",
      "--surface": "#0f1729",
      "--surface-2": "#162236",
      "--text": "#f3f7fa",
      "--muted": "#9fb0c4",
      "--line": "#22324a",
      "--accent": "#71e6b8",
      "--accent-2": "#dbe8f2",
      "--hero": "linear-gradient(180deg, #0b1324 0%, #13203a 60%, #09111f 100%)"
    },
    markup: `
      <section class="hero hero-signal">
        <div class="topline">
          <span class="eyebrow">Behavior intelligence</span>
          <span class="time-pill dark">Live summary</span>
        </div>
        <h1>루나의 저녁 민감 구간을<br />정밀 추적 중입니다</h1>
        <p>패턴은 안정적이지만 18:00~18:20 구간에서 자극 반응이 반복됩니다.</p>
        <div class="metric-strip">
          <div><strong>74</strong><span>Calm</span></div>
          <div><strong>12m</strong><span>Peak</span></div>
          <div><strong>3</strong><span>Caregivers</span></div>
        </div>
      </section>
      <section class="stack dark-stack">
        <article class="card dark-card">
          <span class="label">핵심 인사이트</span>
          <h2>놀이 직후보다 방문 벨 소리 직후에 긴장 상승이 더 큽니다.</h2>
        </article>
        <article class="card grid-card">
          <div>
            <span class="label">트리거</span>
            <strong class="metric">초인종</strong>
          </div>
          <div>
            <span class="label">회복 시간</span>
            <strong class="metric">4분 20초</strong>
          </div>
        </article>
        <article class="card action-card">
          <span class="label">자동화 제안</span>
          <p>벨 감지 직후 가족 채팅에 짧은 안정 루틴을 전송합니다.</p>
          <button class="dark-button">승인 검토</button>
        </article>
      </section>
    `
  },
  {
    id: "M05-neutral-editorial",
    title: "Neutral Editorial",
    subtitle: "브랜드 중심의 미니멀 홈",
    tone: "editorial / memorable / premium",
    palette: ["#F5F1EA", "#D9CDBD", "#7E8A73", "#9E6B55", "#2B2B2B"],
    fontDisplay: "'Instrument Serif', serif",
    fontSans: "'Manrope', sans-serif",
    bodyClass: "theme-folio",
    cssVars: {
      "--bg": "#f3eee7",
      "--surface": "#fffaf3",
      "--surface-2": "#e4d7c7",
      "--text": "#2d2a27",
      "--muted": "#72675f",
      "--line": "#ddd0bf",
      "--accent": "#7b866f",
      "--accent-2": "#a06c57",
      "--hero": "linear-gradient(180deg, #f6f1ea 0%, #ece2d5 100%)"
    },
    markup: `
      <section class="hero hero-folio">
        <span class="eyebrow">Taillog Daily Edition</span>
        <h1>가족이 함께 읽는<br />루나의 오늘</h1>
        <p>앱이라기보다 한 장의 리포트처럼, 중요한 정보만 크게 보여주는 구성입니다.</p>
      </section>
      <section class="folio-stack">
        <article class="card folio-lead">
          <span class="label">메인 브리프</span>
          <h2>오늘은 안정이 우세하지만, 저녁 외부 소음 반응만 주의하면 됩니다.</h2>
        </article>
        <article class="card two-tone">
          <div>
            <span class="label">케어 포인트</span>
            <p>산책 이후 휴식 시간을 길게 확보하세요.</p>
          </div>
          <div>
            <span class="label">다음 액션</span>
            <p>19시 전 칭찬 루틴 1회</p>
          </div>
        </article>
        <article class="card footer-card">
          <span class="label">가족 접근</span>
          <p>엄마, 아빠, 형제가 같은 강아지를 함께 관리하는 멀티-guardian 구조</p>
        </article>
      </section>
    `
  }
];

function renderHtml(concept: Concept) {
  const varLines = Object.entries(concept.cssVars)
    .map(([key, value]) => `${key}: ${value};`)
    .join("\n        ");

  return `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${concept.id}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=DM+Serif+Display:ital@0;1&family=IBM+Plex+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700;800&family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <style>
      :root {
        ${varLines}
        --radius-xl: 32px;
        --radius-lg: 24px;
        --radius-md: 18px;
        --shadow: 0 24px 60px rgba(20, 20, 20, 0.08);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        background:
          radial-gradient(circle at 20% 0%, rgba(255,255,255,0.65), transparent 30%),
          radial-gradient(circle at 90% 10%, rgba(255,255,255,0.3), transparent 22%),
          var(--bg);
        color: var(--text);
        font-family: ${concept.fontSans};
      }
      .canvas {
        width: 430px;
        margin: 0 auto;
        padding: 18px 14px 20px;
        position: relative;
      }
      .phone-shell {
        border-radius: 42px;
        overflow: hidden;
        border: 1px solid rgba(255,255,255,0.6);
        background: linear-gradient(180deg, rgba(255,255,255,0.58), rgba(255,255,255,0.08));
        box-shadow: 0 40px 90px rgba(20, 20, 20, 0.12);
        backdrop-filter: blur(12px);
      }
      .screen {
        min-height: 920px;
        background: var(--bg);
        padding: 18px 16px 24px;
        display: flex;
        flex-direction: column;
      }
      .statusbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 4px 4px 18px;
        font-size: 12px;
        color: var(--muted);
        letter-spacing: 0.04em;
      }
      .hero {
        background: var(--hero);
        border-radius: 30px;
        padding: 22px;
        position: relative;
        overflow: hidden;
        box-shadow: var(--shadow);
      }
      .hero::after {
        content: "";
        position: absolute;
        inset: auto -40px -60px auto;
        width: 180px;
        height: 180px;
        border-radius: 50%;
        background: rgba(255,255,255,0.26);
        filter: blur(8px);
      }
      .eyebrow, .label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }
      .eyebrow { color: var(--muted); }
      .label { color: var(--muted); margin-bottom: 10px; }
      h1, h2 { margin: 0; font-family: ${concept.fontDisplay}; font-weight: 500; }
      h1 {
        margin-top: 10px;
        font-size: 42px;
        line-height: 0.95;
        letter-spacing: -0.04em;
        max-width: 290px;
      }
      h2 {
        font-size: 28px;
        line-height: 1.02;
        letter-spacing: -0.03em;
      }
      p {
        margin: 12px 0 0;
        line-height: 1.55;
        font-size: 14px;
        color: var(--muted);
      }
      .hero-pills, .tiny-tags, .topline, .metric-strip, .soft-grid, .two-tone {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      .hero-pills span, .tiny-tags span, .time-pill {
        padding: 9px 12px;
        border-radius: 999px;
        background: rgba(255,255,255,0.6);
        color: var(--text);
        font-size: 12px;
        font-weight: 700;
      }
      .time-pill.dark {
        background: rgba(255,255,255,0.09);
        color: var(--accent-2);
      }
      .dog-orb {
        position: absolute;
        right: 20px;
        bottom: 20px;
        width: 118px;
        height: 118px;
        border-radius: 32px;
        display: grid;
        place-items: center;
      }
      .dog-orb-sun {
        background: linear-gradient(160deg, rgba(255,255,255,0.52), rgba(53,82,74,0.22));
        transform: rotate(-8deg);
      }
      .dog-badge {
        width: 72px;
        height: 72px;
        border-radius: 24px;
        background: rgba(255,255,255,0.82);
        display: grid;
        place-items: center;
        font-size: 32px;
        font-weight: 800;
      }
      .stack, .folio-stack {
        display: grid;
        gap: 14px;
        margin-top: 16px;
      }
      .stack-offset { margin-top: -14px; position: relative; z-index: 3; }
      .card {
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: 26px;
        padding: 18px;
        box-shadow: var(--shadow);
      }
      .split-card, .double-card, .grid-card, .two-tone {
        justify-content: space-between;
        align-items: center;
      }
      .split-card, .double-card, .grid-card { display: flex; gap: 14px; }
      .metric {
        display: block;
        margin-top: 6px;
        font-size: 28px;
        line-height: 1;
        letter-spacing: -0.04em;
        color: var(--text);
      }
      .accent-card {
        background: linear-gradient(160deg, color-mix(in srgb, var(--accent-2) 18%, var(--surface)) 0%, var(--surface) 100%);
      }
      .accent-card h2 { font-size: 32px; max-width: 290px; }
      .double-card button,
      .dark-button {
        border: 0;
        border-radius: 999px;
        padding: 11px 16px;
        font-weight: 800;
        cursor: default;
        background: var(--text);
        color: var(--surface);
      }
      .mini-chart {
        min-width: 118px;
        padding: 14px;
        border-radius: 22px;
        background: color-mix(in srgb, var(--accent) 14%, white);
        display: grid;
        gap: 10px;
        font-size: 12px;
        font-weight: 700;
      }
      .petals span::before {
        content: "";
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin-right: 8px;
        background: var(--accent-2);
      }
      .hero-mist { padding-bottom: 110px; }
      .calm-ring {
        position: absolute;
        right: 20px;
        bottom: 18px;
        width: 112px;
        height: 112px;
        border-radius: 50%;
        padding: 12px;
        background:
          radial-gradient(circle at center, var(--surface) 56%, transparent 57%),
          conic-gradient(var(--accent) 0 81%, rgba(255,255,255,0.38) 81% 100%);
        display: grid;
        place-items: center;
      }
      .calm-ring div {
        width: 76px;
        height: 76px;
        border-radius: 50%;
        background: var(--surface);
        display: grid;
        place-items: center;
        text-align: center;
      }
      .calm-ring strong { font-size: 28px; line-height: 1; }
      .calm-ring span { font-size: 11px; color: var(--muted); }
      .airy-stack .card { padding: 20px; }
      .quote-card h2 { max-width: 290px; }
      .editorial-grid {
        display: grid;
        gap: 14px;
        margin-top: 16px;
      }
      .paper-frame {
        background: rgba(255,255,255,0.4);
        border: 1px solid rgba(255,255,255,0.36);
        border-radius: 18px;
        padding: 18px;
      }
      .memo-card { transform: rotate(-1.2deg); }
      .side-card { transform: rotate(1deg); }
      .log-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: grid;
        gap: 10px;
        color: var(--text);
        font-weight: 600;
      }
      .warm-panel {
        background: linear-gradient(160deg, color-mix(in srgb, var(--accent) 15%, var(--surface)) 0%, var(--surface) 100%);
      }
      .theme-signal .phone-shell { border-color: rgba(113, 230, 184, 0.18); }
      .theme-signal .card { box-shadow: none; }
      .theme-signal .hero::after { background: rgba(113,230,184,0.15); }
      .dark-stack .card { background: var(--surface); }
      .metric-strip {
        margin-top: 16px;
        justify-content: space-between;
      }
      .metric-strip div {
        min-width: 92px;
        padding: 12px 0;
        border-top: 1px solid rgba(255,255,255,0.12);
      }
      .metric-strip strong {
        display: block;
        font-size: 28px;
        color: var(--accent);
      }
      .metric-strip span { color: var(--muted); font-size: 12px; }
      .theme-signal .dark-card,
      .theme-signal .grid-card,
      .theme-signal .action-card {
        border-color: var(--line);
      }
      .theme-signal .dark-button {
        background: var(--accent);
        color: #08131e;
      }
      .theme-folio .hero {
        padding-bottom: 34px;
      }
      .folio-lead h2 { max-width: 300px; }
      .two-tone > div {
        flex: 1;
        min-width: 0;
      }
      .footer-card {
        background: linear-gradient(180deg, var(--surface) 0%, color-mix(in srgb, var(--accent-2) 12%, var(--surface)) 100%);
      }
      .tabbar {
        margin-top: auto;
        padding: 14px;
        border-radius: 22px;
        background: color-mix(in srgb, var(--surface) 80%, white);
        border: 1px solid var(--line);
        display: flex;
        justify-content: space-between;
        gap: 8px;
        box-shadow: 0 18px 40px rgba(20, 20, 20, 0.08);
      }
      .tabbar span {
        display: grid;
        gap: 6px;
        justify-items: center;
        font-size: 11px;
        color: var(--muted);
        width: 100%;
      }
      .tabbar span::before {
        content: "";
        width: 22px;
        height: 22px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--accent) 20%, var(--surface-2));
      }
      .tabbar .active { color: var(--text); font-weight: 800; }
      .tabbar .active::before { background: var(--accent-2); }
    </style>
  </head>
  <body class="${concept.bodyClass}">
    <main class="canvas">
      <section class="phone-shell">
        <div class="screen">
          <div class="statusbar">
            <span>9:41</span>
            <span>${concept.subtitle}</span>
          </div>
          ${concept.markup}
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

    return {
      id: concept.id,
      title: concept.title,
      subtitle: concept.subtitle,
      tone: concept.tone,
      palette: concept.palette,
      htmlFile: `${concept.id}.html`,
      pngFile: `${concept.id}.png`
    };
  });

  writeFileSync(join(PNG_DIR, "manifest.json"), JSON.stringify({ concepts: manifest }, null, 2), "utf8");
}

main();
