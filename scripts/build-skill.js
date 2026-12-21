#!/usr/bin/env node
/**
 * Forte Advice Design System — Claude skill build
 *
 * Assembles the `forte-advice-brand` skill from this repo, so the skill never
 * carries its own copy of a colour, a template or a rule:
 *
 *   skill/                     hand-written SKILL.md and references/
 *   powerpoint.md, design.md   copied into references/ (links rewritten)
 *   tokens.json, dist/css      copied as they are
 *   assets/powerpoint          the templates
 *   assets/logo, 5th-element   one SVG per approved colour, recoloured here
 *   scripts/validate-pptx.py   the deck validator
 *
 * Output: build/skill/forte-advice-brand/ and build/forte-advice-brand.skill
 * (a zip that Claude accepts as a skill upload).
 *
 * PNG versions of the combined logo (Word needs a bitmap) are rendered with
 * headless Chrome when one is found; set CHROME_PATH to point at it. Without
 * Chrome the build still succeeds and says that the PNGs are missing.
 *
 * Usage: npm run build:skill
 */

import {
  readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, existsSync, statSync,
} from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const NAME = "forte-advice-brand";
const OUT_ROOT = join(ROOT, "build");
const OUT = join(OUT_ROOT, "skill", NAME);
const tokens = JSON.parse(readFileSync(join(ROOT, "tokens.json"), "utf-8"));
const P = tokens.colors.primitives;

// Colours by the CVI's names, spelled as the CVI spells them in file names.
const COLOURS = {
  "dark-plum": P.darkPlum,
  plum: P.plum,
  "harbour-mist": P.harbourMist,
  "ash-grey": P.ashGrey,
  "cookie-dough": P.cookieDough,
  cream: P.cream,
  "dark-burgundy": P.darkBurgendy,
  burgundy: P.burgendy,
  highlight: P.highlight,
};
// CVI 2.4: Plum and Burgundy are primary; Dark Plum and Dark Burgundy are not
// permitted for the logo, because they read as black.
const LOGO_COLOURS = ["plum", "burgundy", "cookie-dough", "cream", "harbour-mist", "ash-grey", "highlight"];
const LOGOS = { forte: "forte.svg", advice: "advice.svg", "forte-advice": "fa-logo.svg" };
const PNG_LOGOS = ["plum", "burgundy", "cream"];

const problems = [];

function write(rel, content) {
  const abs = join(OUT, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, content);
}

function copy(fromRel, toRel) {
  const from = join(ROOT, fromRel);
  if (!existsSync(from)) throw new Error(`Missing ${fromRel}. Run npm run build first?`);
  mkdirSync(dirname(join(OUT, toRel)), { recursive: true });
  cpSync(from, join(OUT, toRel), { recursive: true });
}

function recolour(svg, hex) {
  return svg.replace(/fill="#[0-9A-Fa-f]{6}"/g, `fill="${hex}"`);
}

/** A repo document, rewritten to read correctly from the skill's references/. */
function referenceDoc(fromRel, toRel, intro) {
  let md = readFileSync(join(ROOT, fromRel), "utf-8");
  md = md
    .replaceAll("npm run validate:pptx -- ", "python3 scripts/validate-pptx.py ")
    .replaceAll("](assets/", "](../assets/")
    .replaceAll("](tokens.json)", "](../tokens.json)")
    .replaceAll("](design.md)", "](web-ui.md)");
  const [first, ...rest] = md.split("\n");
  write(toRel, [first, "", intro, ...rest].join("\n"));
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  return candidates.find((p) => existsSync(p));
}

function renderPng(chrome, svg, outRel) {
  const viewBox = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const width = 1200;
  const height = Math.round((width * viewBox[3]) / viewBox[2]);
  const dir = join(tmpdir(), `fa-skill-${process.pid}`);
  mkdirSync(dir, { recursive: true });
  const html = join(dir, "logo.html");
  const sized = svg.replace("<svg ", `<svg width="${width}" height="${height}" `);
  writeFileSync(html, `<!doctype html><html><body style="margin:0;background:transparent">${sized}</body></html>`);
  const png = join(OUT, outRel);
  mkdirSync(dirname(png), { recursive: true });
  execFileSync(chrome, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
    "--default-background-color=00000000", `--window-size=${width},${height}`,
    `--screenshot=${png}`, pathToFileURL(html).href,
  ], { stdio: "ignore", timeout: 60000 });
  rmSync(dir, { recursive: true, force: true });
}

function checkFrontmatter() {
  const md = readFileSync(join(OUT, "SKILL.md"), "utf-8");
  const fm = md.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) throw new Error("SKILL.md has no frontmatter");
  const name = fm[1].match(/^name:\s*(.+)$/m)?.[1].trim();
  const description = fm[1].match(/^description:\s*(.+)$/m)?.[1].trim();
  if (name !== NAME) throw new Error(`SKILL.md name is "${name}", expected "${NAME}"`);
  if (!description) throw new Error("SKILL.md has no description");
  if (description.length > 1024) throw new Error(`description is ${description.length} characters; the limit is 1024`);
}

function filesUnder(dir) {
  return readdirSync(dir, { recursive: true })
    .map((f) => join(dir, f))
    .filter((f) => statSync(f).isFile());
}

// ── Build ─────────────────────────────────────────────────────────────────

rmSync(OUT_ROOT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// The skill's test cases (skill/evals/) stay in the repo; they are not part of the skill.
cpSync(join(ROOT, "skill"), OUT, {
  recursive: true,
  filter: (src) => !relative(join(ROOT, "skill"), src).split("/")[0].startsWith("evals"),
});
copy("tokens.json", "tokens.json");
copy("dist/css/tokens.css", "assets/css/tokens.css");
for (const t of tokens.powerpoint.templates) copy(t, t);
copy("scripts/validate-pptx.py", "scripts/validate-pptx.py");

referenceDoc("powerpoint.md", "references/powerpoint.md",
  "> Part of the forte-advice-brand skill. Paths are relative to the skill's folder; " +
  "the `pptx` skill's scripts are relative to that skill's folder. Validate a deck with " +
  "`python3 scripts/validate-pptx.py deck.pptx`.\n");
referenceDoc("design.md", "references/web-ui.md",
  "> Part of the forte-advice-brand skill. Read artifacts.md first; this file adds the rules " +
  "for interactive UI: buttons, inputs, cards and states.\n");

for (const [name, file] of Object.entries(LOGOS)) {
  const svg = readFileSync(join(ROOT, "assets/logo", file), "utf-8");
  for (const c of LOGO_COLOURS) write(`assets/logo/${name}-${c}.svg`, recolour(svg, COLOURS[c]));
}

const elements = readdirSync(join(ROOT, "assets/5th-element")).filter((f) => f.endsWith(".svg"));
for (const file of elements) {
  const svg = readFileSync(join(ROOT, "assets/5th-element", file), "utf-8");
  for (const [c, hex] of Object.entries(COLOURS)) {
    write(`assets/5th-element/${file.replace(".svg", "")}-${c}.svg`, recolour(svg, hex));
  }
}

const chrome = findChrome();
if (chrome) {
  const svg = readFileSync(join(ROOT, "assets/logo", LOGOS["forte-advice"]), "utf-8");
  for (const c of PNG_LOGOS) {
    try {
      renderPng(chrome, recolour(svg, COLOURS[c]), `assets/logo/forte-advice-${c}.png`);
    } catch (e) {
      problems.push(`PNG logo ${c} not rendered: ${e.message.split("\n")[0]}`);
    }
  }
} else {
  problems.push("No Chrome found, so the PNG logos for Word are missing. Set CHROME_PATH.");
}

checkFrontmatter();

const skillFile = join(OUT_ROOT, `${NAME}.skill`);
execFileSync("zip", ["-qrX", skillFile, NAME, "-x", "*.DS_Store"], { cwd: join(OUT_ROOT, "skill") });

const files = filesUnder(OUT);
const kb = (statSync(skillFile).size / 1024).toFixed(0);
console.log(`✓ ${relative(ROOT, OUT)}: ${files.length} files`);
console.log(`✓ ${relative(ROOT, skillFile)}: ${kb} KB`);
for (const p of problems) console.log(`  ! ${p}`);
