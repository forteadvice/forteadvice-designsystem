/**
 * Forte Advice Design System — Figma generator
 *
 * Turns tokens.json into:
 *   - figmaData(tokens):        a plain description of the Figma variables
 *                               (collections, modes, aliases, scopes, code
 *                               syntax, descriptions) and text styles
 *   - figmaSyncSource(data, …): Figma Plugin API code that creates or updates
 *                               exactly that in the open file
 *
 * The sync is additive and idempotent: it matches collections, modes,
 * variables and text styles by name, creates what is missing and overwrites
 * values on what exists. It never deletes anything; names in the file that
 * tokens.json does not know are reported back so a human can decide.
 *
 * The naming rules are documented in figma.md — keep the two in step.
 */

const REM = 16;

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

function px(value) {
  if (typeof value === "number") return value;
  const v = String(value).trim();
  if (v.endsWith("rem")) return parseFloat(v) * REM;
  if (v.endsWith("px")) return parseFloat(v);
  const n = Number(v);
  if (Number.isNaN(n)) throw new Error(`Cannot convert "${value}" to px`);
  return n;
}

// Figma variable scopes, per semantic group. See figma.md → "Naming → code".
const SCOPES = {
  surface: ["FRAME_FILL", "SHAPE_FILL"],
  text: ["TEXT_FILL", "SHAPE_FILL"],
  button: ["FRAME_FILL", "SHAPE_FILL", "STROKE_COLOR"],
  stroke: ["STROKE_COLOR"],
  focus: ["STROKE_COLOR", "EFFECT_COLOR"],
  state: ["ALL_FILLS", "STROKE_COLOR"],
};

const THEME_DESCRIPTIONS = {
  "surface/primary": "Page and section background.",
  "surface/secondary": "Card and muted background.",
  "surface/opaque": "Translucent surface for overlays and sticky bars.",
  "text/primary": "Headings, body text and default icons.",
  "text/secondary": "Muted and supporting text and icons.",
  "text/inverted": "Text and icons on button/primary.",
  "text/disabled": "Disabled text, placeholders.",
  "button/primary": "Primary button fill; secondary button border.",
  "button/primary-hover": "Primary button hover and pressed fill.",
  "button/disabled": "Disabled button fill or border.",
  "stroke/harsh": "Strong borders.",
  "stroke/subtle": "Subtle borders and dividers.",
  focus:
    "Focus ring. Resolves per mode and clears 3:1 against both surfaces (WCAG 1.4.11). Never pick a focus colour by hand.",
  "state/error": "Error and destructive actions.",
  "state/warning": "Warnings.",
  "state/success": "Success and confirmation.",
  "state/error-foreground": "Text and icons on state/error.",
};

const PRIMITIVE_DESCRIPTION =
  "Primitive. Do not bind to layers — use the Theme collection, which aliases this.";

const TEXT_STYLE_NAMES = {
  h1: "Heading/H1",
  h2: "Heading/H2",
  h3: "Heading/H3",
  h4: "Heading/H4",
  body: "Body/Base",
  bodySmall: "Body/Small",
  caption: "Caption",
  code: "Code",
};

// Figma style names for Geist / Geist Mono as Google Fonts ships them.
const FONT_STYLE = { 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold" };

export function figmaData(tokens) {
  const { primitives, tones, state, modes } = tokens.colors;

  // --- Primitives --------------------------------------------------------
  const primitiveVars = [];
  const byHex = new Map(); // first primitive with a given hex wins the alias

  const addPrimitive = (name, hex, cssVar) => {
    primitiveVars.push({
      name,
      type: "COLOR",
      scopes: [],
      codeSyntax: { WEB: `var(${cssVar})` },
      description: PRIMITIVE_DESCRIPTION,
      values: { Value: hex },
    });
    const key = hex.toUpperCase();
    if (!byHex.has(key)) byHex.set(key, `Primitives/${name}`);
  };

  for (const [key, hex] of Object.entries(primitives)) {
    addPrimitive(`color/brand/${kebab(key)}`, hex, `--color-${kebab(key)}`);
  }
  for (const [key, hex] of Object.entries(state)) {
    addPrimitive(`color/state/${kebab(key)}`, hex, `--color-${kebab(key)}`);
  }
  for (const [tone, steps] of Object.entries(tones)) {
    for (const [step, hex] of Object.entries(steps)) {
      addPrimitive(`color/${kebab(tone)}/${step}`, hex, `--color-${kebab(tone)}-${step}`);
    }
  }

  const ref = (value) => {
    const alias = typeof value === "string" && byHex.get(value.toUpperCase());
    return alias ? { alias } : value;
  };

  // --- Theme -------------------------------------------------------------
  const modeEntries = Object.values(modes);
  const modeNames = modeEntries.map((m) => m.label);
  const themeVars = new Map();

  const addTheme = (name, cssVar, pick) => {
    const group = name.split("/")[0];
    themeVars.set(name, {
      name,
      type: "COLOR",
      scopes: SCOPES[group],
      codeSyntax: { WEB: `var(${cssVar})` },
      description: THEME_DESCRIPTIONS[name] ?? "",
      values: Object.fromEntries(modeEntries.map((m) => [m.label, ref(pick(m))])),
    });
  };

  for (const group of ["surface", "text", "button", "stroke"]) {
    for (const key of Object.keys(modeEntries[0][group])) {
      // button.primaryHover → button/primary-hover → --button-primary-hover
      const leaf = kebab(key);
      addTheme(`${group}/${leaf}`, `--${group}-${leaf}`, (m) => m[group][key]);
    }
  }
  addTheme("focus", "--focus", (m) => m.focus);
  for (const key of Object.keys(state)) {
    addTheme(`state/${kebab(key)}`, `--color-${kebab(key)}`, () => state[key]);
  }

  // --- Dimensions --------------------------------------------------------
  const dimensionVars = [];
  const human = (name) => name.replace("/", " ").replace(/-/g, " ");
  const addDim = (name, cssVar, value, scopes, description) =>
    dimensionVars.push({
      name,
      type: "FLOAT",
      scopes,
      codeSyntax: { WEB: cssVar },
      description: description ?? `${human(name)}: ${px(value)}px. Fixed Forte dimension — see design.md.`,
      values: { Value: px(value) },
    });

  for (const [key, value] of Object.entries(tokens.radius)) {
    // shadcnBase is shadcn/ui's own --radius: it sizes shadcn's components, not
    // Forte's, so it has no place in a Forte design (see notes.radius in tokens.json).
    if (key === "shadcnBase") continue;
    addDim(`radius/${kebab(key)}`, `var(--radius-${kebab(key)})`, value, ["CORNER_RADIUS"]);
  }

  const componentScopes = (key) =>
    /radius/i.test(key)
      ? ["CORNER_RADIUS"]
      : /padding|gap|overlap|offset/i.test(key)
        ? ["GAP"]
        : /width$/i.test(key)
          ? ["STROKE_FLOAT"]
          : ["WIDTH_HEIGHT"];

  for (const [component, dims] of Object.entries(tokens.components)) {
    for (const [key, value] of Object.entries(dims)) {
      const name = `${kebab(component)}/${kebab(key)}`;
      addDim(name, `var(--${name.replace("/", "-")})`, value, componentScopes(key));
    }
  }

  // The sanctioned steps of Tailwind's spacing scale (see notes.spacing):
  // space/n = n × unit, so Tailwind's p-n and Figma's space/n are the same size.
  const unit = px(tokens.spacing.unit);
  for (const step of tokens.spacing.steps) {
    const value = step * unit;
    addDim(
      `space/${step}`,
      `${value}px`,
      value,
      ["GAP", "WIDTH_HEIGHT"],
      `Spacing step ${step} = ${value}px. Tailwind: p-${step}, gap-${step}, m-${step}.`
    );
  }

  // --- Text styles -------------------------------------------------------
  const { fontFamily, scale } = tokens.brand.typography;
  const textStyles = Object.entries(scale).map(([role, s]) => ({
    name: TEXT_STYLE_NAMES[role] ?? role,
    fontFamily: role === "code" ? fontFamily.mono : fontFamily.sans,
    fontStyle: FONT_STYLE[s.fontWeight],
    fontSize: px(s.fontSize),
    lineHeight: px(s.lineHeight),
    description: `Tailwind: ${s.tailwind}`,
  }));

  return {
    version: tokens.meta.version,
    collections: [
      { name: "Primitives", modes: ["Value"], hiddenFromPublishing: true, variables: primitiveVars },
      { name: "Theme", modes: modeNames, hiddenFromPublishing: false, variables: [...themeVars.values()] },
      { name: "Dimensions", modes: ["Value"], hiddenFromPublishing: false, variables: dimensionVars },
    ],
    textStyles,
  };
}

/**
 * Plugin API source. `ending` is the statement that runs the sync:
 * a development plugin closes itself; an agent (Figma MCP use_figma) returns
 * the report. `compact` drops the JSON indentation — use_figma accepts at
 * most 50,000 characters of code.
 */
export function figmaSyncSource(data, ending, { compact = false } = {}) {
  return `// Forte Advice Design Tokens → Figma (auto-generated)
// DO NOT EDIT — regenerate with: npm run build
// Creates or updates the Primitives, Theme and Dimensions variable collections
// and the text styles from tokens.json v${data.version}. Additive: nothing is deleted.

const DATA = ${compact ? JSON.stringify(data) : JSON.stringify(data, null, 2)};

function hexToRgba(value) {
  const rgba = /^rgba?\\(([^)]+)\\)$/i.exec(value);
  if (rgba) {
    const [r, g, b, a = 1] = rgba[1].split(",").map((n) => parseFloat(n));
    return { r: r / 255, g: g / 255, b: b / 255, a };
  }
  let hex = value.replace("#", "");
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
  const n = parseInt(hex.slice(0, 6), 16);
  const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, a };
}

async function syncForteTokens() {
  const report = { version: DATA.version, created: [], updated: 0, unknownInFile: [], warnings: [] };

  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const existing = await figma.variables.getLocalVariablesAsync();
  const byPath = new Map(); // "Collection/name" → Variable

  // 1. Collections and modes, then the variables themselves (values come later,
  //    once every alias target exists).
  const plan = [];
  for (const spec of DATA.collections) {
    let collection = collections.find((c) => c.name === spec.name);
    if (!collection) {
      collection = figma.variables.createVariableCollection(spec.name);
      report.created.push("collection " + spec.name);
    }
    collection.hiddenFromPublishing = spec.hiddenFromPublishing;

    const modeIds = {};
    spec.modes.forEach((modeName, i) => {
      let mode = collection.modes.find((m) => m.name === modeName);
      if (!mode && i === 0 && collection.modes.length === 1 && !spec.modes.includes(collection.modes[0].name)) {
        collection.renameMode(collection.modes[0].modeId, modeName);
        mode = collection.modes[0];
      }
      if (!mode) {
        const modeId = collection.addMode(modeName);
        mode = { modeId, name: modeName };
        report.created.push("mode " + spec.name + " → " + modeName);
      }
      modeIds[modeName] = mode.modeId;
    });
    for (const m of collection.modes) {
      if (!spec.modes.includes(m.name)) report.unknownInFile.push("mode " + spec.name + " → " + m.name);
    }

    const inCollection = existing.filter((v) => v.variableCollectionId === collection.id);
    for (const v of inCollection) {
      byPath.set(spec.name + "/" + v.name, v);
      if (!spec.variables.some((s) => s.name === v.name)) {
        report.unknownInFile.push("variable " + spec.name + "/" + v.name);
      }
    }

    for (const varSpec of spec.variables) {
      const path = spec.name + "/" + varSpec.name;
      let variable = byPath.get(path);
      if (variable && variable.resolvedType !== varSpec.type) {
        report.warnings.push(path + " is " + variable.resolvedType + " in the file, expected " + varSpec.type + " — skipped");
        continue;
      }
      if (!variable) {
        variable = figma.variables.createVariable(varSpec.name, collection, varSpec.type);
        byPath.set(path, variable);
        report.created.push("variable " + path);
      } else {
        report.updated++;
      }
      plan.push({ variable, varSpec, modeIds });
    }
  }

  // 2. Metadata and values.
  for (const { variable, varSpec, modeIds } of plan) {
    variable.description = varSpec.description;
    variable.scopes = varSpec.scopes;
    for (const [platform, syntax] of Object.entries(varSpec.codeSyntax)) {
      variable.setVariableCodeSyntax(platform, syntax);
    }
    for (const [modeName, value] of Object.entries(varSpec.values)) {
      let resolved;
      if (value && typeof value === "object" && value.alias) {
        const target = byPath.get(value.alias);
        if (!target) throw new Error("Alias target missing: " + value.alias);
        resolved = figma.variables.createVariableAlias(target);
      } else if (varSpec.type === "COLOR") {
        resolved = hexToRgba(value);
      } else {
        resolved = value;
      }
      variable.setValueForMode(modeIds[modeName], resolved);
    }
  }

  // 3. Text styles.
  const styles = await figma.getLocalTextStylesAsync();
  for (const spec of DATA.textStyles) {
    const fontName = { family: spec.fontFamily, style: spec.fontStyle };
    try {
      await figma.loadFontAsync(fontName);
    } catch (e) {
      report.warnings.push("Font " + spec.fontFamily + " " + spec.fontStyle + " is not available — text style " + spec.name + " skipped");
      continue;
    }
    let style = styles.find((s) => s.name === spec.name);
    if (!style) {
      style = figma.createTextStyle();
      style.name = spec.name;
      report.created.push("text style " + spec.name);
    } else {
      report.updated++;
    }
    style.fontName = fontName;
    style.fontSize = spec.fontSize;
    style.lineHeight = { unit: "PIXELS", value: spec.lineHeight };
    style.letterSpacing = { unit: "PIXELS", value: 0 };
    style.description = spec.description;
  }

  return report;
}

${ending}
`;
}

export const PLUGIN_ENDING = `syncForteTokens().then(
  (r) => {
    console.log(r);
    const extra = r.unknownInFile.length ? ", " + r.unknownInFile.length + " not in tokens.json (see console)" : "";
    const warn = r.warnings.length ? ", " + r.warnings.length + " warnings (see console)" : "";
    figma.closePlugin("Forte tokens v" + r.version + ": " + r.created.length + " created, " + r.updated + " updated" + extra + warn);
  },
  (e) => figma.closePlugin("Forte token sync failed: " + e.message)
);`;

export const MCP_ENDING = `return await syncForteTokens();`;

export function pluginManifest(version) {
  return {
    name: "Forte Advice Tokens",
    id: "forte-advice-tokens-sync",
    api: "1.0.0",
    main: "code.js",
    editorType: ["figma"],
    documentAccess: "dynamic-page",
    networkAccess: { allowedDomains: ["none"], reasoning: `Offline sync of tokens.json v${version}` },
  };
}
