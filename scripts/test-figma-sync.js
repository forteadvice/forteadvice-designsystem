#!/usr/bin/env node

/**
 * Runs dist/figma/sync-mcp.js against an in-memory mock of the Figma Plugin
 * API and checks that it:
 *   - creates the three collections, the five Theme modes and every variable
 *   - resolves every alias to a Primitives variable
 *   - gives every variable code syntax that names a real CSS variable
 *   - is idempotent: a second run creates nothing
 *   - leaves variables it does not know about alone, and reports them
 *
 * It cannot prove Figma accepts every call — run the plugin in a real file
 * for that — but it catches generator regressions in CI.
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(ROOT, "dist/figma/sync-mcp.js"), "utf-8");
const data = JSON.parse(readFileSync(join(ROOT, "dist/figma/variables.json"), "utf-8"));
const css = readFileSync(join(ROOT, "dist/css/tokens.css"), "utf-8");
const cssVars = new Set(css.match(/--[a-z0-9-]+(?=:)/g));
const tokens = JSON.parse(readFileSync(join(ROOT, "tokens.json"), "utf-8"));

let failures = 0;
const check = (ok, msg) => {
  if (!ok) {
    failures++;
    console.error(`  ✗ ${msg}`);
  }
};

// The Figma MCP's use_figma takes at most 50,000 characters of code.
check(source.length <= 50000, `sync-mcp.js is ${source.length} characters; use_figma accepts at most 50,000`);

// --- Mock Figma Plugin API -------------------------------------------------
function createMockFigma({ fonts }) {
  let nextId = 1;
  const collections = [];
  const variables = [];
  const textStyles = [];
  const VALID_SCOPES = new Set([
    "ALL_SCOPES", "TEXT_CONTENT", "CORNER_RADIUS", "WIDTH_HEIGHT", "GAP", "ALL_FILLS",
    "FRAME_FILL", "SHAPE_FILL", "TEXT_FILL", "STROKE_COLOR", "STROKE_FLOAT", "EFFECT_FLOAT",
    "EFFECT_COLOR", "OPACITY", "FONT_FAMILY", "FONT_STYLE", "FONT_WEIGHT", "FONT_SIZE",
    "LINE_HEIGHT", "LETTER_SPACING", "PARAGRAPH_SPACING", "PARAGRAPH_INDENT",
  ]);

  const figma = {
    variables: {
      async getLocalVariableCollectionsAsync() { return [...collections]; },
      async getLocalVariablesAsync() { return [...variables]; },
      createVariableCollection(name) {
        const c = {
          id: `VariableCollectionId:${nextId++}`,
          name,
          hiddenFromPublishing: false,
          modes: [{ modeId: `${nextId++}:0`, name: "Mode 1" }],
          renameMode(modeId, newName) { this.modes.find((m) => m.modeId === modeId).name = newName; },
          addMode(modeName) {
            const modeId = `${nextId++}:0`;
            this.modes.push({ modeId, name: modeName });
            return modeId;
          },
        };
        collections.push(c);
        return c;
      },
      createVariable(name, collection, type) {
        if (typeof collection !== "object") throw new Error("createVariable needs a collection object");
        if (variables.some((v) => v.variableCollectionId === collection.id && v.name === name)) {
          throw new Error(`Duplicate variable name ${name}`);
        }
        const v = {
          id: `VariableID:${nextId++}`,
          name,
          resolvedType: type,
          variableCollectionId: collection.id,
          description: "",
          valuesByMode: {},
          codeSyntax: {},
          _scopes: ["ALL_SCOPES"],
          get scopes() { return this._scopes; },
          set scopes(s) {
            for (const x of s) if (!VALID_SCOPES.has(x)) throw new Error(`Invalid scope ${x}`);
            this._scopes = s;
          },
          setVariableCodeSyntax(platform, value) {
            if (!["WEB", "ANDROID", "iOS"].includes(platform)) throw new Error(`Bad platform ${platform}`);
            this.codeSyntax[platform] = value;
          },
          setValueForMode(modeId, value) {
            const coll = collections.find((c) => c.id === this.variableCollectionId);
            if (!coll.modes.some((m) => m.modeId === modeId)) throw new Error(`Unknown mode ${modeId} on ${name}`);
            if (value?.type === "VARIABLE_ALIAS") {
              const target = variables.find((t) => t.id === value.id);
              if (target.resolvedType !== this.resolvedType) throw new Error(`Alias type mismatch on ${name}`);
            } else if (type === "COLOR") {
              for (const k of ["r", "g", "b", "a"]) {
                if (typeof value[k] !== "number" || value[k] < 0 || value[k] > 1) {
                  throw new Error(`Bad colour ${JSON.stringify(value)} on ${name}`);
                }
              }
            } else if (type === "FLOAT" && typeof value !== "number") {
              throw new Error(`Bad number ${value} on ${name}`);
            }
            this.valuesByMode[modeId] = value;
          },
        };
        variables.push(v);
        return v;
      },
      createVariableAlias(variable) { return { type: "VARIABLE_ALIAS", id: variable.id }; },
    },
    async getLocalTextStylesAsync() { return [...textStyles]; },
    createTextStyle() {
      const s = { id: `S:${nextId++}`, name: "", description: "" };
      textStyles.push(s);
      return s;
    },
    async loadFontAsync(font) {
      if (!fonts.includes(`${font.family} ${font.style}`)) throw new Error("font not found");
    },
  };
  return { figma, collections, variables, textStyles };
}

async function run(mock) {
  const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor;
  return new AsyncFunction("figma", source)(mock.figma);
}

// --- Tests -------------------------------------------------------------------
const allFonts = data.textStyles.map((s) => `${s.fontFamily} ${s.fontStyle}`);
const mock = createMockFigma({ fonts: allFonts });
const expectedVars = data.collections.reduce((n, c) => n + c.variables.length, 0);

console.log("Testing dist/figma/sync-mcp.js against a mock Figma API...\n");

const first = await run(mock);
check(mock.collections.length === 3, `expected 3 collections, got ${mock.collections.length}`);
check(mock.variables.length === expectedVars, `expected ${expectedVars} variables, got ${mock.variables.length}`);
check(first.warnings.length === 0, `first run warnings: ${first.warnings.join("; ")}`);

const theme = mock.collections.find((c) => c.name === "Theme");
const expectedModes = data.collections.find((c) => c.name === "Theme").modes;
check(
  JSON.stringify(theme.modes.map((m) => m.name)) === JSON.stringify(expectedModes),
  `Theme modes are ${theme.modes.map((m) => m.name).join(", ")}`
);
check(mock.collections.find((c) => c.name === "Primitives").hiddenFromPublishing, "Primitives should be hidden from publishing");

const primitives = mock.collections.find((c) => c.name === "Primitives");
for (const v of mock.variables) {
  const coll = mock.collections.find((c) => c.id === v.variableCollectionId);
  for (const m of coll.modes) {
    check(m.modeId in v.valuesByMode, `${coll.name}/${v.name} has no value in mode ${m.name}`);
    const value = v.valuesByMode[m.modeId];
    if (value?.type === "VARIABLE_ALIAS") {
      const target = mock.variables.find((t) => t.id === value.id);
      check(target.variableCollectionId === primitives.id, `${v.name} aliases outside Primitives`);
    }
  }
  const web = v.codeSyntax.WEB;
  const m = /^var\((--[a-z0-9-]+)\)$/.exec(web ?? "");
  if (m) check(cssVars.has(m[1]), `${coll.name}/${v.name} code syntax ${web} is not in tokens.css`);
  else check(/^\d+px$/.test(web ?? ""), `${coll.name}/${v.name} has unexpected code syntax ${web}`);
  check(v.description.length > 0, `${coll.name}/${v.name} has no description`);
  if (coll.name !== "Primitives") check(!v.scopes.includes("ALL_SCOPES"), `${v.name} is not scoped`);
}

check(mock.textStyles.length === data.textStyles.length, `expected ${data.textStyles.length} text styles`);

// space/* must be exactly the steps in tokens.json, nothing hardcoded beside it.
const unitPx = parseFloat(tokens.spacing.unit);
const spaceVars = mock.variables.filter((v) => v.name.startsWith("space/"));
check(
  JSON.stringify(spaceVars.map((v) => v.name)) === JSON.stringify(tokens.spacing.steps.map((n) => `space/${n}`)),
  "space/* variables do not match spacing.steps in tokens.json"
);
for (const v of spaceVars) {
  const step = Number(v.name.split("/")[1]);
  check(Object.values(v.valuesByMode)[0] === step * unitPx, `${v.name} is not ${step} × ${tokens.spacing.unit}`);
}

// Idempotency, plus something the sync must not touch.
mock.figma.variables.createVariable("legacy/blue", theme, "COLOR");
const second = await run(mock);
check(second.created.length === 0, `second run created ${second.created.join(", ")}`);
check(mock.variables.length === expectedVars + 1, "second run changed the variable count");
check(second.unknownInFile.includes("variable Theme/legacy/blue"), "unknown variable was not reported");

// A missing font is a warning, not a crash.
const noFonts = createMockFigma({ fonts: [] });
const third = await run(noFonts);
check(noFonts.textStyles.length === 0 && third.warnings.length === data.textStyles.length, "missing fonts should skip styles with a warning");

console.log(
  `  ${expectedVars} variables in ${mock.collections.length} collections, ` +
    `${theme.modes.length} Theme modes, ${mock.textStyles.length} text styles`
);
if (failures) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log("\nFigma sync test PASSED.");
