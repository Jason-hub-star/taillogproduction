/**
 * @file scripts/generate-mockups-v2.ts
 * @description Impeccable + DESIGN.md 원칙을 반영한 Taillog v2 Stitch 시안 생성
 * @access server-only
 *
 * Usage:
 *   cd /Users/family/jason/taillogproduction/scripts
 *   export STITCH_API_KEY="..."
 *   npm install
 *   npm run generate-mockups-v2
 */

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { stitch } from "@google/stitch-sdk";

type DeviceType = "DESKTOP" | "MOBILE" | "TABLET" | "AGNOSTIC";

type PageSpec = {
  name: string;
  deviceType: DeviceType;
  prompt: string;
};

const OUTPUT_DIR = join(import.meta.dirname, "../docs/design/stitch-outputs-v2");
const RERENDER_DIR = join(import.meta.dirname, "../docs/design/stitch-rerendered-v2");
const CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const DESIGN_SYSTEM = `
Design direction for all screens:
- Build a premium pet wellness product, not a generic SaaS template.
- Mood: calm, intimate, trustworthy, editorial, warm, slightly luxurious.
- Use a refined editorial serif for large headlines and a clean humanist sans for UI labels.
- Avoid the default AI look: no Inter-like startup feel, no purple gradients, no neon accents, no glassmorphism, no corporate enterprise dashboard styling.
- Avoid cards nested inside cards, equal-size feature boxes, repetitive icon triplets, gray text on colored surfaces, and overused centered hero layouts.
- Use tinted neutrals instead of pure black or pure gray.
- Palette: warm bone, deep forest ink, muted moss, soft bark brown, restrained terracotta accent.
- Use asymmetry, one dominant anchor section, quiet whitespace, thin dividers, restrained elevation, and real information hierarchy.
- Components should feel tactile and composed: pill badges, larger panels, soft corners, minimal shadows.
- Korean UI copy, polished startup presentation quality, desktop-first.
`;

const PAGES: PageSpec[] = [
  {
    name: "V2-T001-landing",
    deviceType: "DESKTOP",
    prompt: `${DESIGN_SYSTEM}

Screen:
- Landing page for "Taillog"
- Hero headline in Korean: "영상으로 읽는 반려견 상태, 가족과 함께 관리하는 Taillog"
- Subheadline should feel confident and human, not buzzword-heavy
- Primary CTA: "데모로 시작하기"
- Secondary CTA: "로그인"
- Build one dominant hero composition with a large dog analysis preview panel, not three equal marketing cards
- Supporting modules may include 행동 분석, 가족 공동관리, AI 코칭, but keep them secondary
- Make it feel like a premium editorial wellness product for pet care founders and judges
- No navbar clutter, no testimonial carousel, no overused SaaS badges row`
  },
  {
    name: "V2-T002-dashboard",
    deviceType: "DESKTOP",
    prompt: `${DESIGN_SYSTEM}

Screen:
- Desktop dashboard for Taillog
- This should feel like an intelligent care desk, not an admin panel
- Top area: active dog profile, concise status summary, recent analysis confidence, family visibility
- Main layout should be uneven and composed, not a row of identical KPI cards
- Include modules for AI 상태 요약, 최근 분석, 에이전트 알림, 훈련 추천, analysis CTA
- Use one large anchor card and several supporting panels with different scale
- The composition should feel thoughtful, premium, and emotionally trustworthy`
  },
  {
    name: "V2-T003-monitor",
    deviceType: "DESKTOP",
    prompt: `${DESIGN_SYSTEM}

Screen:
- Desktop monitor/upload page for Taillog
- This page should feel like a calm capture ritual
- Large upload stage on the left
- Smaller guidance and dog context panel on the right
- Show filming tips, video preview, and one strong analyze CTA
- Make the page feel clear and purposeful, not empty and not over-decorated
- Avoid raw developer tool aesthetics and avoid generic file uploader templates`
  },
  {
    name: "V2-T004-analysis-detail",
    deviceType: "DESKTOP",
    prompt: `${DESIGN_SYSTEM}

Screen:
- Desktop analysis detail page for Taillog
- Feels like a behavioral insight report with editorial clarity
- Large representative frame with subtle pose overlay as the visual anchor
- One-line summary, score modules, behavior interpretation, risk flags, AI alert draft, coaching, training CTA
- Use hierarchy and pacing so the page reads like a premium report, not a metrics dump
- Avoid tiny widgets, noisy charts, and generic dashboard grids`
  },
  {
    name: "V2-T005-profile-family",
    deviceType: "DESKTOP",
    prompt: `${DESIGN_SYSTEM}

Screen:
- Desktop profile and family management page for Taillog
- This should feel like a household care record, not an enterprise admin console
- Dog profile header as the visual anchor
- Health summary and environment summary in calm, well-spaced supporting sections
- Family members with role badges, invite action, pending invites, approvals
- Clearly communicate primary guardian vs guardian without looking technical or cold
- Warm, trustworthy, domestic, well-composed`
  }
];

type ManifestEntry = {
  name: string;
  projectId: string;
  screenId: string;
  deviceType: DeviceType;
  htmlFile: string;
  sourcePngFile: string;
  rerenderedPngFile: string;
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function downloadText(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download text: ${response.status} ${response.statusText}`);
  }
  return await response.text();
}

async function downloadBinary(url: string): Promise<Uint8Array> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download binary: ${response.status} ${response.statusText}`);
  }
  return new Uint8Array(await response.arrayBuffer());
}

async function generateWithRetry(
  project: Awaited<ReturnType<typeof stitch.createProject>>,
  page: PageSpec,
  retries = 5
) {
  let lastError: unknown;
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      return await project.generate(page.prompt, page.deviceType);
    } catch (error) {
      lastError = error;
      console.error(`failed ${page.name} (${attempt}/${retries})`);
      console.error(error);
      if (attempt < retries) {
        await sleep(2500);
      }
    }
  }
  throw lastError;
}

function rerenderHighRes(htmlPath: string, outputPngPath: string) {
  execFileSync(CHROME_BIN, [
    "--headless",
    "--disable-gpu",
    "--hide-scrollbars",
    "--window-size=1600,2000",
    `--screenshot=${outputPngPath}`,
    `file://${htmlPath}`
  ]);
}

async function main() {
  if (!process.env.STITCH_API_KEY) {
    throw new Error("STITCH_API_KEY is not set.");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  mkdirSync(RERENDER_DIR, { recursive: true });

  const project = await stitch.createProject("Taillog Mockups V2");
  console.log(`Project created: ${project.projectId}`);

  const screens: ManifestEntry[] = [];
  const failures: Array<{ name: string; error: string }> = [];

  for (const page of PAGES) {
    console.log(`Generating ${page.name}...`);
    try {
      const screen = await generateWithRetry(project, page);
      const htmlUrl = await screen.getHtml();
      const imageUrl = await screen.getImage();

      const html = await downloadText(htmlUrl);
      const png = await downloadBinary(imageUrl);

      const htmlFile = `${page.name}.html`;
      const sourcePngFile = `${page.name}.png`;
      const rerenderedPngFile = `${page.name}.png`;
      const htmlPath = join(OUTPUT_DIR, htmlFile);
      const sourcePngPath = join(OUTPUT_DIR, sourcePngFile);
      const rerenderedPngPath = join(RERENDER_DIR, rerenderedPngFile);

      writeFileSync(htmlPath, html, "utf8");
      writeFileSync(sourcePngPath, png);
      rerenderHighRes(htmlPath, rerenderedPngPath);

      screens.push({
        name: page.name,
        projectId: project.projectId,
        screenId: screen.screenId,
        deviceType: page.deviceType,
        htmlFile,
        sourcePngFile,
        rerenderedPngFile
      });

      console.log(`saved: ${htmlFile}`);
      console.log(`saved: ${sourcePngFile}`);
      console.log(`saved: ${rerenderedPngFile} (rerendered)\n`);
    } catch (error) {
      failures.push({
        name: page.name,
        error: error instanceof Error ? error.message : String(error)
      });
      console.error(`failed permanently: ${page.name}\n`);
    }
  }

  writeFileSync(
    join(OUTPUT_DIR, "manifest.json"),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        projectId: project.projectId,
        screens,
        failures
      },
      null,
      2
    ),
    "utf8"
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
