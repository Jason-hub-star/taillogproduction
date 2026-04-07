/**
 * @file scripts/download-stitch-html.ts
 * @description 기존 Taillog Stitch 프로젝트에서 HTML/PNG 다운로드
 * @access server-only
 *
 * Usage:
 *   cd /Users/family/jason/taillogproduction/scripts
 *   export STITCH_API_KEY="..."
 *   export STITCH_PROJECT_ID="optional-project-id"
 *   npm install
 *   npm run download-stitch-html
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { stitch } from "@google/stitch-sdk";

const OUTPUT_DIR = join(import.meta.dirname, "../docs/design/stitch-outputs");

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

async function main() {
  if (!process.env.STITCH_API_KEY) {
    throw new Error("STITCH_API_KEY is not set.");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });

  const projectId = process.env.STITCH_PROJECT_ID;
  const project = projectId ? stitch.project(projectId) : null;
  const targetProject =
    project ??
    (
      await stitch.projects()
    ).find((item) => `${(item as { title?: string }).title ?? ""}`.includes("Taillog"));

  if (!targetProject) {
    throw new Error("No Stitch project found. Set STITCH_PROJECT_ID explicitly.");
  }

  console.log(`Target project: ${targetProject.projectId}`);
  const screens = await targetProject.screens();
  console.log(`Screens found: ${screens.length}\n`);

  for (let index = 0; index < screens.length; index += 1) {
    const screen = screens[index];
    const htmlUrl = await screen.getHtml();
    const imageUrl = await screen.getImage();
    const prefix = `screen-${String(index + 1).padStart(2, "0")}-${screen.screenId.slice(0, 8)}`;

    const html = await downloadText(htmlUrl);
    const image = await downloadBinary(imageUrl);

    writeFileSync(join(OUTPUT_DIR, `${prefix}.html`), html, "utf8");
    writeFileSync(join(OUTPUT_DIR, `${prefix}.png`), image);

    console.log(`saved: ${prefix}.html`);
    console.log(`saved: ${prefix}.png`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
