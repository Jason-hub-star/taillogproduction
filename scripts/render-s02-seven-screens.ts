/**
 * @file scripts/render-s02-seven-screens.ts
 * @description S02 민트 스타일 기준 한글 7화면 세트 렌더링
 * @access server-only
 */

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const HTML_DIR = join(import.meta.dirname, "../docs/design/s02-seven-screens-html");
const PNG_DIR = join(import.meta.dirname, "../docs/design/s02-seven-screens-png");

type Screen = {
  id: string;
  route: string;
  title: string;
  subtitle: string;
  bodyClass?: string;
  content: string;
};

const screens: Screen[] = [
  {
    id: "01-landing",
    route: "/",
    title: "가족이 함께 보는\n반려견 상태 기록",
    subtitle: "랜딩",
    content: `
      <section class="hero large-hero">
        <span class="eyebrow">Taillog</span>
        <h1>영상을 분석하고,\n가족이 함께 돌보는\n반려 루틴 앱</h1>
        <p>AI가 상태를 요약하고 다음 행동을 제안하며, 여러 보호자가 같은 강아지를 함께 관리할 수 있습니다.</p>
        <div class="cta-row">
          <button class="primary-button fill">로그인 시작</button>
          <button class="secondary-button">데모 보기</button>
        </div>
      </section>
      <article class="card preview-card">
        <span class="section-label">한눈에 보이는 가치</span>
        <div class="feature-list">
          <div class="feature-item"><strong>AI 요약</strong><span>오늘 상태를 짧게 이해</span></div>
          <div class="feature-item"><strong>가족 관리</strong><span>여러 보호자가 함께 기록</span></div>
          <div class="feature-item"><strong>훈련 연결</strong><span>분석 후 바로 행동 제안</span></div>
        </div>
      </article>
      <article class="card muted-card">
        <span class="section-label">개인정보 원칙</span>
        <p>원본 영상은 최소 기간만 보관하고, 요약 결과와 운영 로그를 우선으로 다룹니다.</p>
      </article>
    `
  },
  {
    id: "02-login",
    route: "/login",
    title: "가장 빠르게\nTaillog 시작하기",
    subtitle: "로그인",
    content: `
      <section class="hero">
        <span class="eyebrow">환영합니다</span>
        <h1>로그인하고\n루나의 오늘을\n확인해보세요</h1>
        <p>가족 공동관리와 영상 기반 분석을 바로 시작할 수 있습니다.</p>
      </section>
      <article class="card auth-card">
        <button class="auth-button google">Google로 계속하기</button>
        <button class="auth-button kakao">Kakao로 계속하기</button>
        <button class="auth-button demo">데모로 둘러보기</button>
      </article>
      <article class="card muted-card">
        <span class="section-label">안내</span>
        <p>로그인 후 기본 설문이 비어 있으면 온보딩으로, 완료되어 있으면 바로 대시보드로 이동합니다.</p>
      </article>
    `
  },
  {
    id: "03-dashboard",
    route: "/dashboard",
    title: "오늘 루나는\n차분하게 잘 적응했어요",
    subtitle: "대시보드",
    content: `
      <section class="hero">
        <div class="hero-head">
          <span class="eyebrow">루나 · 공동 보호자 3명</span>
          <span class="dog-chip">L</span>
        </div>
        <h1>오늘 루나는\n차분하게 잘 적응했어요</h1>
        <p>아침 산책 이후 긴장도가 낮아졌고, 가족 교대 시간에도 큰 흔들림이 없었습니다.</p>
      </section>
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
      <article class="card action-row">
        <div>
          <span class="section-label">분석 시작</span>
          <p>새 영상을 업로드하고 오늘 상태를 다시 확인해보세요.</p>
        </div>
        <button class="primary-button">분석</button>
      </article>
    `
  },
  {
    id: "04-monitor",
    route: "/monitor",
    title: "영상만 올리면\n바로 분석을 시작해요",
    subtitle: "모니터",
    content: `
      <section class="hero">
        <div class="hero-head">
          <span class="eyebrow">루나 · 실내 카메라 기준</span>
          <span class="dog-chip">L</span>
        </div>
        <h1>영상만 올리면\n바로 분석을 시작해요</h1>
        <p>짧은 촬영 가이드를 확인한 뒤 업로드하거나 바로 촬영할 수 있습니다.</p>
      </section>
      <article class="card grid-two">
        <button class="mode-card selected">
          <span class="section-label">촬영</span>
          <strong>지금 촬영</strong>
        </button>
        <button class="mode-card">
          <span class="section-label">업로드</span>
          <strong>파일 선택</strong>
        </button>
      </article>
      <article class="card video-card">
        <span class="section-label">영상 미리보기</span>
        <div class="video-frame">
          <div class="play-pill">00:28</div>
          <div class="pose-dot"></div>
        </div>
        <p>강아지 전신이 보이도록, 20~30초 정도 촬영하면 가장 안정적으로 분석됩니다.</p>
      </article>
      <article class="card action-row">
        <div>
          <span class="section-label">진행 상태</span>
          <p>업로드 완료 후 포즈 추출과 행동 분석이 순차적으로 진행됩니다.</p>
        </div>
        <button class="primary-button">분석 시작</button>
      </article>
    `
  },
  {
    id: "05-analysis-detail",
    route: "/analysis/[analysisId]",
    title: "낮 동안은 안정적이고,\n저녁 자극에만 민감해요",
    subtitle: "분석 상세",
    content: `
      <section class="hero">
        <span class="eyebrow">2026.04.07 분석 결과</span>
        <h1>낮 동안은 안정적이고,\n저녁 자극에만 민감해요</h1>
        <p>전반적 안정감은 높지만, 방문 벨과 외부 소음 구간에서 짧은 반응이 반복됩니다.</p>
      </section>
      <article class="card grid-three">
        <div class="soft-box"><span class="section-label">안정 지수</span><strong>81</strong></div>
        <div class="soft-box"><span class="section-label">민감 구간</span><strong>18:10</strong></div>
        <div class="soft-box"><span class="section-label">회복 속도</span><strong>빠름</strong></div>
      </article>
      <article class="card pose-card">
        <span class="section-label">대표 프레임</span>
        <div class="pose-frame">
          <div class="pose-skeleton"></div>
        </div>
      </article>
      <article class="card detail-card">
        <span class="section-label">행동 해석</span>
        <h2>짖음은 짧고 회복이 빨라 위험 징후보다는 환경 자극 반응에 가깝습니다.</h2>
        <div class="status-badge badge-warning">저녁 주의</div>
      </article>
      <article class="card cta-pair">
        <button class="secondary-button wide">훈련으로 이어가기</button>
        <button class="primary-button wide">리포트 보기</button>
      </article>
    `
  },
  {
    id: "06-training",
    route: "/training",
    title: "결과를 바탕으로\n바로 훈련을 이어가요",
    subtitle: "훈련",
    content: `
      <section class="hero">
        <span class="eyebrow">오늘의 훈련</span>
        <h1>저녁 자극 전에\n짧은 정리 루틴</h1>
        <p>분석 결과를 바탕으로, 짧고 반복 가능한 훈련만 먼저 제안합니다.</p>
      </section>
      <article class="card training-lead">
        <span class="section-label">추천 이유</span>
        <h2>외부 소음 직전 흥분도를 낮추는 데 가장 효과적인 루틴입니다.</h2>
        <div class="progress-row">
          <span>진행률 40%</span>
          <div class="progress-bar"><i></i></div>
        </div>
      </article>
      <article class="card curriculum-list">
        <span class="section-label">추천 커리큘럼</span>
        <div class="curriculum-item"><strong>1단계</strong><span>칭찬 신호 맞추기</span></div>
        <div class="curriculum-item"><strong>2단계</strong><span>짧은 대기 연습</span></div>
        <div class="curriculum-item"><strong>3단계</strong><span>소리 전환 루틴</span></div>
      </article>
      <article class="card action-row">
        <div>
          <span class="section-label">운동 추천</span>
          <p>강한 운동보다 짧은 냄새 찾기 놀이가 더 잘 맞습니다.</p>
        </div>
        <button class="primary-button">시작</button>
      </article>
    `
  },
  {
    id: "07-profile-family",
    route: "/profile/family",
    title: "프로필과 가족 관리를\n한 곳에서 확인해요",
    subtitle: "프로필 / 가족",
    content: `
      <section class="hero">
        <div class="hero-head">
          <span class="eyebrow">루나 프로필</span>
          <span class="dog-chip">L</span>
        </div>
        <h1>프로필과 가족 관리를\n한 곳에서 확인해요</h1>
        <p>기본 정보, 생활 환경, 자동화 설정, 가족 공동관리까지 같은 흐름 안에서 다룹니다.</p>
      </section>
      <article class="card profile-summary">
        <span class="section-label">기본 정보</span>
        <div class="profile-grid">
          <div><strong>견종</strong><span>말티푸</span></div>
          <div><strong>나이</strong><span>3살</span></div>
          <div><strong>성향</strong><span>민감함</span></div>
          <div><strong>생활 환경</strong><span>실내 위주</span></div>
        </div>
      </article>
      <article class="card family-card">
        <span class="section-label">가족 공동관리</span>
        <div class="member-row"><span class="member-dot primary"></span><strong>엄마</strong><em>Primary</em></div>
        <div class="member-row"><span class="member-dot"></span><strong>아빠</strong><em>Guardian</em></div>
        <div class="member-row"><span class="member-dot"></span><strong>형제</strong><em>Viewer</em></div>
        <button class="secondary-button full">가족 초대</button>
      </article>
      <article class="card action-row">
        <div>
          <span class="section-label">자동화 설정</span>
          <p>외부 발송 승인과 알림 강도는 Primary Guardian이 관리합니다.</p>
        </div>
        <button class="primary-button">설정</button>
      </article>
    `
  }
];

function renderHtml(screen: Screen) {
  return `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${screen.id}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
    <style>
      :root {
        --accent: #10b981;
        --accent-2: #0ea5a4;
        --accent-soft: #ecfdf5;
        --accent-soft-blue: #eff6ff;
        --bg: #f6f9fc;
        --panel: #ffffff;
        --line: #e2e8f0;
        --text: #0f172a;
        --muted: #64748b;
        --radius-sm: 12px;
        --radius-md: 18px;
        --radius-lg: 28px;
        --shadow-card: 0 1px 3px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.05);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        background: radial-gradient(circle at top, rgba(255,255,255,0.6), transparent 30%), var(--bg);
        color: var(--text);
        font-family: "Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif;
      }
      .canvas {
        width: 430px;
        margin: 0 auto;
        padding: 18px 14px 20px;
      }
      .phone {
        border-radius: 38px;
        overflow: hidden;
        background: rgba(255,255,255,0.82);
        border: 1px solid rgba(255,255,255,0.9);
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
        font-weight: 600;
        padding: 2px 4px 16px;
      }
      .hero {
        background: linear-gradient(180deg, var(--accent-soft) 0%, #ffffff 100%);
        border-radius: var(--radius-lg);
        padding: 22px;
        border: 1px solid var(--line);
        position: relative;
        overflow: hidden;
      }
      .hero::after {
        content: "";
        position: absolute;
        right: -24px;
        top: -18px;
        width: 136px;
        height: 136px;
        border-radius: 999px;
        background: rgba(59,130,246,0.08);
      }
      .large-hero h1 { max-width: 280px; }
      .hero-head {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: center;
        position: relative;
        z-index: 1;
      }
      .eyebrow, .section-label {
        display: inline-flex;
        align-items: center;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--muted);
      }
      h1, h2 {
        margin: 0;
        font-family: "Plus Jakarta Sans", "Pretendard", sans-serif;
        letter-spacing: -0.05em;
      }
      h1 {
        margin-top: 14px;
        font-size: 42px;
        line-height: 0.97;
        white-space: pre-line;
        max-width: 300px;
        position: relative;
        z-index: 1;
      }
      h2 {
        font-size: 29px;
        line-height: 1.03;
      }
      p {
        margin: 12px 0 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.56;
        position: relative;
        z-index: 1;
      }
      .dog-chip, .avatar {
        width: 46px;
        height: 46px;
        border-radius: 14px;
        display: grid;
        place-items: center;
        font-family: "Plus Jakarta Sans", sans-serif;
        font-weight: 800;
        color: var(--accent);
        background: rgba(255,255,255,0.85);
      }
      .stack-placeholder, .feature-list, .profile-grid {
        display: grid;
        gap: 10px;
      }
      .feature-item {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid var(--line);
      }
      .feature-item:last-child { border-bottom: 0; }
      .feature-item strong { font-size: 15px; }
      .feature-item span { color: var(--muted); font-size: 13px; }
      .card {
        margin-top: 14px;
        background: var(--panel);
        border: 1px solid var(--line);
        border-radius: var(--radius-md);
        padding: 18px;
        box-shadow: var(--shadow-card);
      }
      .muted-card { background: #fbfdff; }
      .cta-row, .action-row, .cta-pair {
        display: grid;
        gap: 10px;
      }
      .cta-row {
        grid-template-columns: 1fr 1fr;
        margin-top: 16px;
      }
      .action-row {
        grid-template-columns: 1fr auto;
        align-items: center;
      }
      .cta-pair {
        grid-template-columns: 1fr 1fr;
      }
      .primary-button, .secondary-button, .auth-button {
        border: 0;
        border-radius: 14px;
        min-height: 48px;
        padding: 12px 16px;
        font-family: "Plus Jakarta Sans", "Pretendard", sans-serif;
        font-size: 14px;
        font-weight: 700;
      }
      .primary-button, .auth-button.google {
        background: var(--accent);
        color: white;
      }
      .primary-button.fill { width: 100%; }
      .secondary-button, .auth-button.demo {
        background: var(--accent-soft);
        color: #047857;
      }
      .auth-button.kakao {
        background: #fee500;
        color: #191919;
      }
      .auth-card {
        display: grid;
        gap: 10px;
      }
      .summary-card .dog-pill {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      .grid-two, .grid-three {
        display: grid;
        gap: 10px;
      }
      .grid-two { grid-template-columns: repeat(2, 1fr); }
      .grid-three { grid-template-columns: repeat(3, 1fr); }
      .soft-box, .mode-card {
        background: var(--accent-soft);
        border: 1px solid transparent;
        border-radius: 16px;
        padding: 14px;
        text-align: left;
      }
      .soft-box strong, .mode-card strong {
        display: block;
        margin-top: 8px;
        font-size: 28px;
        line-height: 1;
        font-family: "Plus Jakarta Sans", sans-serif;
        letter-spacing: -0.04em;
      }
      .mode-card.selected {
        border-color: rgba(16,185,129,0.3);
        box-shadow: inset 0 0 0 1px rgba(16,185,129,0.12);
      }
      .detail-card h2, .training-lead h2, .statement-card h2 { max-width: 292px; }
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
      }
      .status-badge::before {
        content: "";
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: currentColor;
      }
      .badge-success {
        background: var(--accent-soft);
        color: #059669;
      }
      .badge-warning {
        background: #fff7ed;
        color: #d97706;
      }
      .video-frame, .pose-frame {
        margin-top: 12px;
        height: 180px;
        border-radius: 18px;
        background: linear-gradient(180deg, #dbeafe 0%, #ecfeff 100%);
        position: relative;
        overflow: hidden;
      }
      .play-pill {
        position: absolute;
        left: 14px;
        top: 14px;
        padding: 7px 10px;
        border-radius: 999px;
        background: rgba(255,255,255,0.92);
        font-size: 12px;
        font-weight: 700;
      }
      .pose-dot {
        position: absolute;
        right: 24px;
        bottom: 24px;
        width: 52px;
        height: 52px;
        border-radius: 999px;
        background: rgba(16,185,129,0.18);
        border: 2px solid rgba(16,185,129,0.45);
      }
      .pose-skeleton {
        position: absolute;
        inset: 28px 72px 28px 72px;
        border-radius: 20px;
        border: 2px dashed rgba(16,185,129,0.5);
      }
      .progress-row {
        margin-top: 16px;
        display: grid;
        gap: 8px;
      }
      .progress-row span {
        font-size: 13px;
        color: var(--muted);
        font-weight: 600;
      }
      .progress-bar {
        height: 10px;
        border-radius: 999px;
        background: #e2e8f0;
        overflow: hidden;
      }
      .progress-bar i {
        display: block;
        width: 40%;
        height: 100%;
        background: linear-gradient(90deg, var(--accent) 0%, var(--accent-2) 100%);
      }
      .curriculum-list {
        display: grid;
        gap: 10px;
      }
      .curriculum-item {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 0;
        border-bottom: 1px solid var(--line);
        font-size: 14px;
      }
      .curriculum-item:last-child { border-bottom: 0; }
      .curriculum-item strong {
        min-width: 44px;
        font-family: "Plus Jakarta Sans", sans-serif;
      }
      .profile-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .profile-grid div {
        display: grid;
        gap: 4px;
        padding: 10px 0;
      }
      .profile-grid strong {
        font-size: 13px;
        color: var(--muted);
      }
      .profile-grid span {
        font-size: 16px;
        font-weight: 700;
      }
      .member-row {
        display: grid;
        grid-template-columns: 12px 1fr auto;
        gap: 10px;
        align-items: center;
        padding: 10px 0;
        border-bottom: 1px solid var(--line);
      }
      .member-row:last-of-type { margin-bottom: 12px; }
      .member-row em {
        font-style: normal;
        color: var(--muted);
        font-size: 12px;
        font-weight: 700;
      }
      .member-dot {
        width: 10px;
        height: 10px;
        border-radius: 999px;
        background: #94a3b8;
      }
      .member-dot.primary { background: var(--accent); }
      .full, .wide { width: 100%; }
      .tabbar {
        margin-top: auto;
        padding: 12px;
        border-radius: 20px;
        background: rgba(255,255,255,0.94);
        border: 1px solid var(--line);
        display: flex;
        justify-content: space-between;
        gap: 8px;
      }
      .tabbar span {
        width: 100%;
        display: grid;
        justify-items: center;
        gap: 6px;
        color: #94a3b8;
        font-size: 10px;
        font-weight: 700;
      }
      .tabbar span::before {
        content: "";
        width: 22px;
        height: 22px;
        border-radius: 999px;
        background: #e2e8f0;
      }
      .tabbar .active { color: var(--text); }
      .tabbar .active::before { background: var(--accent); }
    </style>
  </head>
  <body>
    <main class="canvas">
      <section class="phone">
        <div class="screen">
          <div class="statusbar">
            <span>9:41</span>
            <span>${screen.subtitle}</span>
          </div>
          ${screen.content}
          <nav class="tabbar" aria-label="Bottom tabs">
            <span class="${screen.id.includes("dashboard") ? "active" : ""}">홈</span>
            <span class="${screen.id.includes("monitor") || screen.id.includes("analysis") ? "active" : ""}">분석</span>
            <span class="${screen.id.includes("training") ? "active" : ""}">훈련</span>
            <span class="${screen.id.includes("profile") ? "active" : ""}">프로필</span>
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

  const manifest = screens.map((screen) => {
    const htmlPath = join(HTML_DIR, `${screen.id}.html`);
    const pngPath = join(PNG_DIR, `${screen.id}.png`);
    writeFileSync(htmlPath, renderHtml(screen), "utf8");
    screenshot(htmlPath, pngPath);
    return { id: screen.id, route: screen.route, htmlFile: `${screen.id}.html`, pngFile: `${screen.id}.png` };
  });

  writeFileSync(join(PNG_DIR, "manifest.json"), JSON.stringify({ screens: manifest }, null, 2), "utf8");
}

main();
