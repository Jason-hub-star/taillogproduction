/**
 * @file scripts/generate-recovery-mockups.ts
 * @description Stitch 응답 실패 화면을 단순 프롬프트로 재생성
 * @access server-only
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
    name: "T002-dashboard",
    deviceType: "DESKTOP",
    prompt:
      "Desktop dashboard for Taillog, Korean UI, one dog summary card, recent analysis card, AI alert card, training recommendation card, clean premium layout, warm neutral colors."
  },
  {
    name: "T003-monitor",
    deviceType: "DESKTOP",
    prompt:
      "Desktop upload page for Taillog, Korean UI, dog summary at top, large video upload area, short guide, preview card, big analyze button, simple premium layout."
  },
  {
    name: "T005-profile-family",
    deviceType: "DESKTOP",
    prompt:
      "Desktop profile and family page for Taillog, Korean UI, dog profile header, health summary, environment summary, family member list with role badges, invite button, clean trustworthy layout."
  }
];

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

async function main() {
  if (!process.env.STITCH_API_KEY) {
    throw new Error("STITCH_API_KEY is not set.");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const project = await stitch.createProject("Taillog Recovery Mockups");
  console.log(`Recovery project: ${project.projectId}`);

  for (const page of PAGES) {
    console.log(`Generating recovery screen: ${page.name}`);
    const screen = await generateWithRetry(project, page);
    const htmlUrl = await screen.getHtml();
    const imageUrl = await screen.getImage();

    writeFileSync(join(OUTPUT_DIR, `${page.name}.html`), await downloadText(htmlUrl), "utf8");
    writeFileSync(join(OUTPUT_DIR, `${page.name}.png`), await downloadBinary(imageUrl));
    console.log(`saved: ${page.name}.html`);
    console.log(`saved: ${page.name}.png`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
