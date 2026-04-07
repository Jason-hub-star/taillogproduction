/**
 * @file scripts/generate-single-mockup.ts
 * @description Stitch 단일 화면 생성
 * @access server-only
 *
 * Usage:
 *   export STITCH_API_KEY="..."
 *   export PAGE_NAME="T003-monitor"
 *   export PAGE_PROMPT="Desktop upload page..."
 *   export DEVICE_TYPE="MOBILE"
 *   export WINDOW_SIZE="900,1800"
 *   npm run generate-single-mockup
 */

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { stitch } from "@google/stitch-sdk";

const CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
type DeviceType = "DESKTOP" | "MOBILE" | "TABLET" | "AGNOSTIC";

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

async function main() {
  const apiKey = process.env.STITCH_API_KEY;
  const pageName = process.env.PAGE_NAME;
  const pagePrompt = process.env.PAGE_PROMPT;
  const deviceType = (process.env.DEVICE_TYPE as DeviceType | undefined) ?? "DESKTOP";
  const windowSize = process.env.WINDOW_SIZE ?? "1600,2000";
  const outputDir = process.env.OUTPUT_DIR ?? join(import.meta.dirname, "../docs/design/stitch-outputs");
  const rerenderDir = process.env.RERENDER_DIR;

  if (!apiKey) throw new Error("STITCH_API_KEY is not set.");
  if (!pageName) throw new Error("PAGE_NAME is not set.");
  if (!pagePrompt) throw new Error("PAGE_PROMPT is not set.");

  mkdirSync(outputDir, { recursive: true });
  if (rerenderDir) {
    mkdirSync(rerenderDir, { recursive: true });
  }

  let lastError: unknown;
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    try {
      const project = await stitch.createProject(`Taillog ${pageName}`);
      const screen = await project.generate(pagePrompt, deviceType);
      const htmlUrl = await screen.getHtml();
      const imageUrl = await screen.getImage();

      const htmlPath = join(outputDir, `${pageName}.html`);
      const pngPath = join(outputDir, `${pageName}.png`);
      writeFileSync(htmlPath, await downloadText(htmlUrl), "utf8");
      writeFileSync(pngPath, await downloadBinary(imageUrl));

      if (rerenderDir) {
        execFileSync(CHROME_BIN, [
          "--headless",
          "--disable-gpu",
          "--hide-scrollbars",
          `--window-size=${windowSize}`,
          `--screenshot=${join(rerenderDir, `${pageName}.png`)}`,
          `file://${htmlPath}`
        ]);
      }

      console.log(`saved: ${pageName}.html`);
      console.log(`saved: ${pageName}.png`);
      console.log(`project: ${project.projectId}`);
      return;
    } catch (error) {
      lastError = error;
      console.error(`failed ${pageName} (${attempt}/5)`);
      console.error(error);
      await sleep(2500);
    }
  }

  throw lastError;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
