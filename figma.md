# Forte Advice — Figma Rules

Rules for designers and AI agents working on Forte Advice designs in Figma.
Figma is a **consumer** of this repository, just like the CSS and the
PowerPoint templates: **`tokens.json` is the source of truth.** If Figma and
`tokens.json` disagree, Figma is wrong — fix Figma, or change `tokens.json`
first and let Figma follow.

The visual rules themselves (colour usage, typography roles, buttons, icons)
are in [design.md](design.md). This file covers how those rules are expressed
*in Figma*: variables, modes, styles, components and layout.

## Rules

1. **Never use a raw value.** Every fill, stroke, text colour, radius, gap and
   padding is bound to a variable (or a text style). A hex code or an unbound
   number on a layer is a bug.
2. **Bind to semantic variables, not primitives.** Use `surface/primary`, not
   `color/cream`. Primitives exist only to be aliased by the `Theme`
   collection; they are hidden from publishing.
3. **Five modes, set on the frame.** The `Theme` collection has one mode per
   colour mode in `tokens.json`. Switch mode on a frame or section (Appearance
   → variable mode), never by swapping colours by hand. Default to
   `Cream / Plum`; check every component in `Plum / Cream` as well.
4. **Font: Geist and Geist Mono.** Never Inter, never Aptos (Aptos is for
   PowerPoint only). Use the text styles; don't set font size/weight by hand.
5. **Icons: Phosphor only**, weight regular by default, at 16 / 20 / 24 / 28 px.
   Colour icons with the `text/*` variables.
6. **Highlight (`#FF6A3D`) is accent only.** Never a surface. Never pick a
   focus colour by hand: focus rings use `focus`, which resolves per mode.
7. **4-point grid.** Every size, padding, gap and line height is a multiple of 4
   (see [Spacing and the 4-point grid](#spacing-and-the-4-point-grid)).
8. **Buttons are pills.** `radius/pill`, 44 px high. See design.md for anatomy.
9. **Name things like the code does.** Variable, style and component property
   names map 1:1 to the CSS variables and React props (tables below), so
   Dev Mode and agents can go from design to code without guessing.

## Variables

### Collections

| Collection | Modes | Contents | Published |
|---|---|---|---|
| `Primitives` | one (`Value`) | `color/brand/*`, `color/state/*` and the tone scales `color/<tone>/<step>` | **Hidden** — alias only |
| `Theme` | `Cream / Plum`, `Plum / Cream`, `Cream / Burgendy`, `Burgendy / Cream`, `Grey` | semantic colours, aliasing `Primitives` where the value is a primitive | Yes |
| `Dimensions` | one (`Value`) | `radius/*`, `button/*`, `card/*`, `input/*`, `focus-ring/*`, `space/*` | Yes |

Mode names are the `label` of each entry in `colors.modes` in `tokens.json`,
spelled exactly as there (including *Burgendy*).

### Naming → code

Groups use `/`, names are lowercase kebab-case, and the path joined with `-`
is the CSS variable. Set **code syntax → Web** on every variable to the
`var(--…)` form, so Dev Mode shows the real token.

| Figma variable (`Theme`) | CSS variable | Scope |
|---|---|---|
| `surface/primary` | `--surface-primary` | Frame fill, shape fill |
| `surface/secondary` | `--surface-secondary` | Frame fill, shape fill |
| `surface/opaque` | `--surface-opaque` | Frame fill |
| `text/primary` | `--text-primary` | Text fill, icon fill |
| `text/secondary` | `--text-secondary` | Text fill, icon fill |
| `text/inverted` | `--text-inverted` | Text fill, icon fill |
| `text/disabled` | `--text-disabled` | Text fill, icon fill |
| `button/primary` | `--button-primary` | Shape fill, stroke |
| `button/primary-hover` | `--button-primary-hover` | Shape fill, stroke |
| `button/disabled` | `--button-disabled` | Shape fill, stroke |
| `stroke/harsh` | `--stroke-harsh` | Stroke |
| `stroke/subtle` | `--stroke-subtle` | Stroke |
| `focus` | `--focus` | Stroke, effect |
| `state/error`, `state/warning`, `state/success`, `state/error-foreground` | `--color-error`, … | All fills, stroke |

| Figma variable (`Primitives`) | CSS variable |
|---|---|
| `color/brand/plum`, `color/brand/dark-plum`, `color/brand/cream`, … | `--color-plum`, `--color-dark-plum`, `--color-cream`, … |
| `color/plum/50` … `color/plum/950` (also `cream`, `burgendy`, `harbour-mist`) | `--color-plum-50` … |
| `color/state/error`, `color/state/warning`, … | `--color-error`, … |

`Theme` values alias a primitive wherever the hex matches one (80 of 85);
only the translucent `surface/opaque` holds raw values.

| Figma variable (`Dimensions`) | CSS variable | Value |
|---|---|---|
| `radius/none`, `radius/input`, `radius/card`, `radius/pill` | `--radius-*` | 0, 8, 12, 9999 |
| `button/height`, `button/padding-x`, `button/icon-size`, `button/icon-circle-size` | `--button-*` | 44, 24, 14, 44 |
| `card/padding`, `input/padding-x`, `input/padding-y` | `--card-padding`, `--input-*` | 24, 16, 10 |
| `focus-ring/width`, `focus-ring/offset` | `--focus-ring-*` | 2, 2 |
| `space/0` … `space/96` (the steps in `spacing.steps`) | Tailwind spacing (`p-4` = `space/4`) | n × 4 px, 0–384 |

Rem values in `tokens.json` are converted at 16 px = 1 rem.

`radius.shadcnBase` is deliberately not a Figma variable: it is shadcn/ui's own
`--radius`, which sizes shadcn's components, not Forte's.

**The `space/*` scale** comes from `spacing` in `tokens.json`: every whole step
of Tailwind's scale from 0 to 96 (0–384 px), so `p-32` in code is `space/32` in
Figma. Tailwind's half-steps (`0.5`, `1.5`, `2.5`, `3.5` = 2, 6, 10, 14 px) are
left out on purpose, because they are off the 4-point grid. If a layout seems to
need one, raise it with the design-system owners rather than typing a raw number;
adding a step is a change to `tokens.json`, not to the Figma file.

**Scope every variable** to the properties in the table, so the picker only
offers what makes sense: a stroke colour must not appear in the text-fill
picker. Give every variable a **description** saying when to use it — agents
read descriptions.

## Generating the variables from tokens.json

Nobody types these variables in by hand. `npm run build` generates them from
`tokens.json` into `dist/figma/`:

| File | What it is |
|---|---|
| `dist/figma/variables.json` | The collections, modes, variables (with aliases, scopes, code syntax, descriptions) and text styles, as data |
| `dist/figma/plugin/` | A development plugin that applies them to the open file |
| `dist/figma/sync-mcp.js` | The same code for an AI agent to run through the Figma MCP (`use_figma`) |

The sync is **additive and idempotent**: it matches collections, modes,
variables and text styles by name, creates what is missing and updates the
rest. It never deletes anything; names in the file that `tokens.json` does not
know are listed in its report so someone can decide what to do with them.
`npm run test:figma` runs it against a mock of the Figma API (CI does too).

**Designers** — in the Figma desktop app: *Plugins → Development → Import
plugin from manifest…* → `dist/figma/plugin/manifest.json`, then run
*Forte Advice Tokens* in the library file. Geist and Geist Mono must be
installed, or the text styles are skipped with a warning.

**Agents** — run the contents of `dist/figma/sync-mcp.js` with `use_figma`
in the library file; it returns the report. The file is emitted as compact
JSON because `use_figma` accepts at most 50,000 characters of code;
`npm run test:figma` fails if it outgrows that.

After a sync, publish the library (see [Publishing](#publishing)).

## Text styles

One text style per role in `brand.typography.scale`, named like the role, with
size, line height and weight bound to number variables where possible:

| Style | Font | Size / line height | Weight | Code |
|---|---|---|---|---|
| `Heading/H1` | Geist | 36 / 40 | Bold | `text-4xl font-bold` |
| `Heading/H2` | Geist | 30 / 36 | Semibold | `text-3xl font-semibold` |
| `Heading/H3` | Geist | 24 / 32 | Semibold | `text-2xl font-semibold` |
| `Heading/H4` | Geist | 20 / 28 | Semibold | `text-xl font-semibold` |
| `Body/Base` | Geist | 16 / 24 | Regular | `text-base` |
| `Body/Small` | Geist | 14 / 20 | Regular | `text-sm` |
| `Caption` | Geist | 12 / 16 | Medium | `text-xs font-medium` |
| `Code` | Geist Mono | 14 / 20 | Regular | `text-sm font-mono` |

Don't add a style that has no role in `tokens.json`. If a design needs one
(a hero title, say), add the role to `tokens.json` first.

## Spacing and the 4-point grid

There is no separate Forte spacing scale: layout spacing follows Tailwind's
default scale, whose step is 4 px (`0.25rem`). In Figma that is the
**4-point grid**:

- Every width, height, padding, gap and margin is a multiple of 4. Prefer
  multiples of 8 for layout spacing (between sections and cards), and use the
  4-steps for tight spacing inside components.
- Line heights are multiples of 4 (all of the text styles above are). Font
  sizes need not be (14 and 30 px are fine); the line height keeps the rhythm.
- Measure spacing from bounding boxes, not text baselines: that is what the
  code does.
- Use auto layout with `space/*` variables for gap and padding, not
  hand-placed layers.
- Set *Preferences → Nudge amount* to 4 / 8 (small / big).
- Allowed exceptions: 1 px strokes, the 2 px focus ring and offset, 14 px
  button icons, the 10 px input vertical padding and the −12 px icon-circle
  overlap (all tokens), and optical centring of text inside a fixed-height
  control.

### Breakpoints and layout grids

> **Not canonical yet.** These values are copied from the existing Figma
> library and are not in `tokens.json`, so nothing checks them against the code.
> Use them for frames and layout grids, but do not build on them in code until
> they have been added to `tokens.json` and generated from there.

All values are on the 4-point grid. Use them as layout-grid styles on top-level
frames.

| Breakpoint | Frame width | Columns | Margin | Gutter |
|---|---|---|---|---|
| Mobile | 375 | 4 | 16 | 16 |
| Tablet | 768 | 6 | 24 | 24 |
| Desktop (default) | 1280 | 12 | 64 | 32 |
| Desktop XL | 1920 | 12 | 64 | 32 |

Design at least Desktop and Mobile.

## Components

- **Build from the library.** Before drawing anything, search the published
  library for an existing component; detach only as a last resort and never
  in the library itself.
- **Properties mirror React props.** Property names are lowercase camelCase
  and values are the prop's values: `variant=primary|secondary|text`,
  `size`, `state=default|hover|focus|pressed|disabled`, `icon=true|false`.
  Never leave the default `Property 1`.
- **Use variants for real states and sizes; use boolean, text and
  instance-swap properties for the rest.** An icon is an instance-swap slot
  bound to a Phosphor component, not one variant per icon.
- **Every component and component set has a description**: what it is for,
  when *not* to use it, and a link to its code or to design.md.
- **Every component works in all five modes**, because it only uses `Theme`
  variables. Check at least `Cream / Plum` and `Plum / Cream` before
  publishing.
- **Accessibility:** text contrast follows the mode's tokens (validated by
  `npm run validate`); every interactive component has a `focus` state using
  the `focus` variable; touch targets are at least 44 × 44.

## Publishing

- Only the design-system owners have edit access to the library file; everyone
  else duplicates or consumes it.
- After a change to `tokens.json` (and a `meta.version` bump), run the sync
  plugin in the library file, then publish the library with the same version
  number in the publish message, e.g. `v0.8.0 — add warning state`.
- Hidden: the `Primitives` collection and any internal helper component
  (name it with a leading `.` or `_`).

## For AI agents using the Figma MCP

1. Start from the Forte Advice library: run `search_design_system` for
   components, variables and styles before creating anything.
2. Bind fills, strokes, radius and spacing to the variables above with
   `setBoundVariable` — never write a hex value or an unbound number.
3. Apply text styles, don't set `fontName`/`fontSize` directly; load `Geist`
   before editing text.
4. Set a mode on the top-level frame rather than recolouring children.
5. Keep auto-layout gaps and paddings on the 4-point grid.
6. When reading a design into code, map variables to the CSS variables in the
   tables above and use the Tailwind classes from CLAUDE.md.

## Status of the existing Figma library

The library *FA Design System (Duplicate this)* has a good structure (pages
for styles, foundations, atoms, web and product components, breakpoints) but
its **values are not Forte Advice yet**. As of December 2026:

| Area | In the Figma file | Should be |
|---|---|---|
| Colours | Generic blue/red/grey, one `Default` mode | Forte palette, five `Theme` modes |
| Colour names | `Border/*`, `Icon/*`, `Surface/tertiary`, `Accessibility/focused-state`, `Button/Neutral`, `Button/Danger` | `stroke/*`, `text/*`, `focus`, `button/*` as above; danger → `state/error` |
| Code syntax | `--sds-…` (Figma's Simple Design System) | `--surface-primary` etc. |
| Font | Inter | Geist / Geist Mono |
| Type scale | Title/Heading/Subheading/Body/Caption, 3 sizes each | H1–H4, Body, Body small, Caption, Code |
| Component properties | Several `Property 1` / `Property 2` | Named after React props |
| Grids | 4 breakpoints, on the 4-point grid | Keep |

Bring the library in line with this document before using it for client work.
