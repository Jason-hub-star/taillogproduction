/**
 * @file scripts/generate-mobile-concepts.ts
 * @description Taillog 모바일 홈 화면 컨셉 5종 생성
 * @access server-only
 *
 * Usage:
 *   cd /Users/family/jason/taillogproduction/scripts
 *   export STITCH_API_KEY="..."
 *   npm run generate-mobile-concepts
 */

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { stitch } from "@google/stitch-sdk";

type DeviceType = "DESKTOP" | "MOBILE" | "TABLET" | "AGNOSTIC";

type ConceptSpec = {
  name: string;
  paletteName: string;
  paletteHex: string[];
  prompt: string;
  deviceType: DeviceType;
};

const OUTPUT_DIR = join(import.meta.dirname, "../docs/design/stitch-mobile-concepts");
const RERENDER_DIR = join(import.meta.dirname, "../docs/design/stitch-mobile-rerendered");
const CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const BASE_LAYOUT = `
Common screen structure for all concepts:
- Mobile dashboard home screen for Taillog
- Korean UI
- Show one dog summary hero at top
- Show AI status summary
- Show recent analysis card
- Show agent alert card
- Show training recommendation card
- Bottom tab bar with Dashboard, Monitor, Training, Profile
- This is an intimate consumer mobile app, not a desktop admin dashboard
- Use one dominant hero section and quieter secondary modules
- Avoid repetitive stacked identical cards
- Avoid purple gradients, glassmorphism, generic startup SaaS style, default Inter look, tiny widgets, gray-on-color text
`;

const CONCEPTS: ConceptSpec[] = [
  {
    name: "M01-warm-spring",
    paletteName: "Warm Spring",
    paletteHex: ["#F6E7C8", "#A7C957", "#E88C5B", "#35524A", "#FFF9F0"],
    deviceType: "MOBILE",
    prompt: `
${BASE_LAYOUT}
Art direction:
- Seasonal palette: Warm Spring
- Use warm cream, fresh leaf green, apricot coral, and deep botanical green
- Mood: lively, affectionate, optimistic, friendly
- This should feel like a bright but tasteful pet companion app
- Rounded, welcoming components, soft sunlight feeling
- Use elegant serif headlines sparingly and a warm humanist sans for UI
- Make it feel premium and alive, not childish
`
  },
  {
    name: "M02-soft-summer",
    paletteName: "Soft Summer",
    paletteHex: ["#EAECEF", "#AAB7C4", "#7D98A1", "#D7B5B0", "#30475E"],
    deviceType: "MOBILE",
    prompt: `
${BASE_LAYOUT}
Art direction:
- Seasonal palette: Soft Summer
- Use mist blue, dusty slate, muted rose, and cool cloud neutrals
- Mood: calm, therapeutic, reflective, emotionally safe
- Should feel like a gentle health companion for families
- Light, breathable spacing and very quiet contrast transitions
- Editorial and soft, not cute
`
  },
  {
    name: "M03-soft-autumn",
    paletteName: "Soft Autumn",
    paletteHex: ["#EFE3D0", "#8F9779", "#C97B63", "#6A584C", "#F7F2EB"],
    deviceType: "MOBILE",
    prompt: `
${BASE_LAYOUT}
Art direction:
- Seasonal palette: Soft Autumn
- Use oat, muted moss, terracotta clay, bark brown, and warm paper tones
- Mood: domestic, grounded, trustworthy, quietly luxurious
- This should feel the most "household care record" oriented
- Slight editorial magazine character with subtle asymmetry
- Warm and earthy, but still clean enough for a modern app
`
  },
  {
    name: "M04-deep-winter",
    paletteName: "Deep Winter",
    paletteHex: ["#0F172A", "#1E293B", "#DDE7F0", "#6EE7B7", "#F3F7FA"],
    deviceType: "MOBILE",
    prompt: `
${BASE_LAYOUT}
Art direction:
- Seasonal palette: Deep Winter
- Use inky navy, charcoal blue, icy light backgrounds, and one crisp mint accent
- Mood: precise, intelligent, premium, focused
- This should feel like an advanced behavioral insight product in mobile form
- High clarity, fewer decorative gestures, more confidence and structure
- Still avoid enterprise admin feel
`
  },
  {
    name: "M05-neutral-editorial",
    paletteName: "Neutral Editorial",
    paletteHex: ["#F5F1EA", "#D9CDBD", "#7E8A73", "#9E6B55", "#2B2B2B"],
    deviceType: "MOBILE",
    prompt: `
${BASE_LAYOUT}
Art direction:
- Palette: bone, parchment, olive gray, cocoa copper, soft ink
- Mood: editorial, boutique, premium, emotionally warm
- This should feel like the most brand-forward concept
- Use more whitespace, stronger type hierarchy, fewer but larger sections
- Should not resemble a conventional app store template
- Sophisticated and memorable, but still easy to use
`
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
  concept: ConceptSpec,
  retries = 5
) {
  let lastError: unknown;
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      return await project.generate(concept.prompt, concept.deviceType);
    } catch (error) {
      lastError = error;
      console.error(`failed ${concept.name} (${attempt}/${retries})`);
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
    "--window-size=900,1800",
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

  const project = await stitch.createProject("Taillog Mobile Concepts");
  const screens: Array<Record<string, unknown>> = [];
  const failures: Array<{ name: string; error: string }> = [];

  console.log(`Project created: ${project.projectId}`);

  for (const concept of CONCEPTS) {
    console.log(`Generating ${concept.name}...`);
    try {
      const screen = await generateWithRetry(project, concept);
      const htmlUrl = await screen.getHtml();
      const imageUrl = await screen.getImage();

      const htmlPath = join(OUTPUT_DIR, `${concept.name}.html`);
      const pngPath = join(OUTPUT_DIR, `${concept.name}.png`);
      const rerenderedPath = join(RERENDER_DIR, `${concept.name}.png`);

      writeFileSync(htmlPath, await downloadText(htmlUrl), "utf8");
      writeFileSync(pngPath, await downloadBinary(imageUrl));
      rerenderHighRes(htmlPath, rerenderedPath);

      screens.push({
        name: concept.name,
        paletteName: concept.paletteName,
        paletteHex: concept.paletteHex,
        htmlFile: `${concept.name}.html`,
        sourcePngFile: `${concept.name}.png`,
        rerenderedPngFile: `${concept.name}.png`,
        projectId: project.projectId,
        screenId: screen.screenId
      });

      console.log(`saved: ${concept.name}.html`);
      console.log(`saved: ${concept.name}.png`);
      console.log(`saved: ${concept.name}.png (rerendered)\n`);
    } catch (error) {
      failures.push({
        name: concept.name,
        error: error instanceof Error ? error.message : String(error)
      });
      console.error(`failed permanently: ${concept.name}\n`);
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
