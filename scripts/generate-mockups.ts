/**
 * @file scripts/generate-mockups.ts
 * @description Taillog 핵심 화면 Stitch 시안 생성
 * @access server-only
 *
 * Usage:
 *   cd /Users/family/jason/taillogproduction/scripts
 *   export STITCH_API_KEY="..."
 *   npm install
 *   npm run generate-mockups
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { stitch } from "@google/stitch-sdk";

type DeviceType = "DESKTOP" | "MOBILE" | "TABLET" | "AGNOSTIC";

type PageSpec = {
  name: string;
  deviceType: DeviceType;
  prompt: string;
};

const OUTPUT_DIR = join(import.meta.dirname, "../docs/design/stitch-outputs");

const PAGES: PageSpec[] = [
  {
    name: "T001-landing",
    deviceType: "DESKTOP",
    prompt: `Premium pet wellness landing page for "Taillog".
    - Hero headline in Korean: "영상으로 읽는 반려견 상태, 가족과 함께 관리하는 Taillog"
    - Subheadline emphasizes video analysis, AI coaching, family management
    - Primary CTA: "데모로 시작하기"
    - Secondary CTA: "로그인"
    - Show one strong hero card with dog analysis summary preview
    - Three feature blocks: 행동 분석, 가족 공동관리, AI 코칭
    - Warm editorial feel, not generic SaaS
    - Cream / deep forest / warm orange accent
    - Clean modern Korean typography
    - Desktop web hero section, polished startup presentation quality`
  },
  {
    name: "T002-dashboard",
    deviceType: "DESKTOP",
    prompt: `Desktop dashboard for a dog monitoring web app called Taillog.
    - Korean UI
    - Top area: active dog summary, recent analysis score, stress badge, quick switcher
    - Main grid sections in this order:
      1. AI 상태 요약
      2. 최근 분석 결과 카드
      3. AI 에이전트 알림
      4. 분석 시작 CTA
      5. 훈련 추천
    - Show one featured card with highlighted dog image and summary
    - Family context subtly visible, but not settings-heavy
    - Feels premium, trustworthy, health-oriented
    - Avoid purple, use warm neutral + green + rust accents`
  },
  {
    name: "T003-monitor",
    deviceType: "DESKTOP",
    prompt: `Desktop monitor/upload page for Taillog.
    - Korean UI
    - Show current dog context at top
    - Main upload zone for dog video with drag and drop
    - Short filming guide with 3 simple bullet tips
    - Video preview card
    - Strong analysis start button
    - Progress state area and result preview stub below
    - This is upload-first, not live camera streaming
    - Friendly, clear, practical, visually premium`
  },
  {
    name: "T004-analysis-detail",
    deviceType: "DESKTOP",
    prompt: `Desktop analysis detail page for Taillog.
    - Korean UI
    - Top: one-line summary and core score cards
    - Large representative frame with pose overlay
    - Behavior interpretation section
    - Risk flags section
    - AI alert draft summary card
    - Coaching recommendation block
    - Training CTA and report CTA near bottom
    - Looks like a polished health/behavior insight product, not a raw data dashboard`
  },
  {
    name: "T005-profile-family",
    deviceType: "DESKTOP",
    prompt: `Desktop profile and family management page for Taillog.
    - Korean UI
    - Top: dog profile header and multi-dog switcher
    - Sections: basic info, health summary, environment summary, notification settings
    - Family management block with member list, role badges, invite CTA, pending invites, approvals
    - Show primary guardian vs guardian distinction clearly
    - Feels trustworthy and family-friendly, not enterprise admin-heavy`
  }
];

type ManifestEntry = {
  name: string;
  projectId: string;
  screenId: string;
  deviceType: DeviceType;
  htmlUrl: string;
  imageUrl: string;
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

  const buffer = await response.arrayBuffer();
  return new Uint8Array(buffer);
}

async function generateScreenWithRetry(
  project: Awaited<ReturnType<typeof stitch.createProject>>,
  page: PageSpec,
  retries = 3
) {
  let lastError: unknown;

  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      return await project.generate(page.prompt, page.deviceType);
    } catch (error) {
      lastError = error;
      console.error(`  generate failed on ${page.name} (attempt ${attempt}/${retries})`);
      console.error(error);
      if (attempt < retries) {
        await sleep(3000);
      }
    }
  }

  throw lastError;
}

async function main() {
  if (!process.env.STITCH_API_KEY) {
    throw new Error("STITCH_API_KEY is not set.");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log("Generating Taillog Stitch mockups...\n");
  const project = await stitch.createProject("Taillog Mockups");
  console.log(`Project created: ${project.projectId}\n`);

  const manifest: ManifestEntry[] = [];
  const failures: Array<{ name: string; error: string }> = [];

  for (const page of PAGES) {
    console.log(`Generating ${page.name}...`);
    try {
      const screen = await generateScreenWithRetry(project, page);
      const htmlUrl = await screen.getHtml();
      const imageUrl = await screen.getImage();

      const html = await downloadText(htmlUrl);
      const image = await downloadBinary(imageUrl);

      writeFileSync(join(OUTPUT_DIR, `${page.name}.html`), html, "utf8");
      writeFileSync(join(OUTPUT_DIR, `${page.name}.png`), image);

      manifest.push({
        name: page.name,
        projectId: project.projectId,
        screenId: screen.screenId,
        deviceType: page.deviceType,
        htmlUrl,
        imageUrl
      });

      console.log(`  saved: ${page.name}.html`);
      console.log(`  saved: ${page.name}.png\n`);
    } catch (error) {
      failures.push({
        name: page.name,
        error: error instanceof Error ? error.message : String(error)
      });
      console.error(`  failed permanently: ${page.name}\n`);
    }
  }

  writeFileSync(
    join(OUTPUT_DIR, "manifest.json"),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        projectId: project.projectId,
        screens: manifest,
        failures
      },
      null,
      2
    ),
    "utf8"
  );

  console.log("Done.");
  console.log(`Output directory: ${OUTPUT_DIR}`);
  console.log(`Project URL: https://stitch.withgoogle.com`);
  console.log(`Success: ${manifest.length}, Failures: ${failures.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
