# Forte Advice in artifacts and on the web

How to make an HTML or React artifact, a one-pager on screen, a small site or a
Claude Design file in Forte Advice' identity. For interactive UI (buttons,
inputs, cards, states), also read `web-ui.md`.

## Setup

An artifact is a single file and cannot load files from this skill, so put the
tokens in it:

1. Copy the whole of `assets/css/tokens.css` into a `<style>` element. It
   defines the brand colours (`--color-plum` …), the semantic roles
   (`--surface-primary`, `--text-primary`, `--stroke-subtle` …), the type scale,
   radii and spacing for five colour modes.
2. Choose the mode on `<html>` with `data-theme`:

   | `data-theme` | Surface / text (`--text-primary`) | Use for |
   |---|---|---|
   | `cream-plum` (default) | Cream / Dark Plum | Most pages |
   | `plum-cream` | Dark Plum / Cream | Dark pages, covers |
   | `cream-burgendy` | Cream / Dark Burgundy | A warmer light page |
   | `burgendy-cream` | Dark Burgundy / Highlight | Short, loud sections (a cover, a big number) |
   | `grey` | Ash Grey / Dark Burgundy | Cool, quiet pages |

   The mode names are older than the CVI and do not always say the text
   colour; the table is what `tokens.css` sets. For long text on Dark Burgundy,
   set `color: var(--color-cream)` on that section.

   `--text-secondary` is a tone colour outside the CVI palette, meant for small
   UI metadata. On client-facing pages use `--text-primary` at a smaller size
   instead.

   A section can switch mode with its own `data-theme`, e.g. a dark Plum band
   on a Cream page.
3. Style with the semantic variables, never with hex values:
   `background: var(--surface-primary); color: var(--text-primary);`. The modes
   only work if every colour goes through a variable.
4. Load the font from `--font-sans`. Today that is Geist:

   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap" rel="stylesheet">
   ```

   The CVI names Volksans as the brand typeface for digital use too; whether
   artifacts should switch to it is not decided yet. Follow `tokens.css`.

In React, use the same variables through a `<style>` block or Tailwind classes
that point at them (`bg-[var(--surface-primary)]`).

## Layout

The design drivers are "less, but bigger impact" and "structured, yet fluid".

- Generous space. Spacing in multiples of 4 px (`8, 16, 24, 32, 48, 64, 96`).
- A 12-column grid with a max content width around 1200 px; text columns no
  wider than about 70 characters.
- Big, confident headings and big numbers; one idea per section.
- Sections alternate surfaces (Cream, then a Plum band, then Cream) rather than
  being separated by boxes and borders.
- Square corners on large surfaces and images; round only for pills, tags,
  buttons and the 5th element. Radii come from `--radius-*`.
- No shadows, gradients or glass effects.

## Logo

Inline the SVG from `assets/logo/` (paste its markup), in one colour from the
surface's row in brand.md:

- On Cream, White, Ash Grey: `forte-advice-plum.svg` or `-burgundy.svg`.
- On Plum or Burgundy: `-cream.svg`, `-cookie-dough.svg`, `-harbour-mist.svg`.

Place it in a corner (typically top left in a page header), about 20–24 px tall
on screen, with clear space of at least one "e" around it. A divided logo
(`forte` left, `advice` right, on one line) suits a full-width header or a
cover.

## 5th element

Inline one of `assets/5th-element/*.svg`, recoloured by changing its `fill` to
a colour from the surface's row. Make it large and let it run off an edge of a
hero, cover or section opener. One colour per composition and one circle size
per composition; never behind text. To draw your own, follow brand.md: circles
of one size on a grid, neighbours 0.9 × diameter apart (10 % overlap).

## Tags and highlights

```css
.tag-row { display: inline-flex; align-items: center; color: var(--text-primary);
           font: 400 0.875rem/1 var(--font-sans); }
.tag-row.vertical { flex-direction: column; align-items: flex-start; }
.tag { border: 1px solid currentColor; padding: 0.45em 0.9em; white-space: nowrap; }
.tag.oval { border-radius: var(--radius-pill); }
.tag.rect { border-radius: 0; }
.tag.filled { background: var(--text-primary); color: var(--text-inverted);
              border-color: var(--text-primary); }
.tag-line { width: 0.6em; height: 1px; background: currentColor; }
.tag-row.vertical .tag-line { width: 1px; height: 0.6em; margin-left: 0.9em; }

.highlight { display: inline-block; border: 1px solid currentColor;
             border-radius: var(--radius-pill); padding: 0.05em 0.6em;
             font-size: 0.85em; line-height: 1.4; }
```

```html
<div class="tag-row">
  <span class="tag oval">1610</span><span class="tag-line"></span>
  <span class="tag oval">Copenhagen</span><span class="tag-line"></span>
  <span class="tag rect">DK</span>
</div>
<p>We are not perfect, we are <span class="highlight">awesome</span>.</p>
```

Rules (brand.md): at most three components; start with an oval and end with a
rectangle; one colour per row.

## Icons

Phosphor, regular weight. In HTML:
`<script src="https://unpkg.com/@phosphor-icons/web"></script>` and
`<i class="ph ph-arrow-right"></i>`. In React: `@phosphor-icons/react`. If the
environment blocks the script, inline the icon's SVG. Use icons sparingly.

## Charts

Follow brand.md "Charts (provisional)" and set the colours explicitly in the
chart library (Recharts, Chart.js …) from the CSS variables, e.g.
`getComputedStyle(document.documentElement).getPropertyValue('--color-plum')`.
Remove the library's default palette, shadows and gradients.

## Redrawing an existing page or document as an artifact

Follow "Redrawing an existing file" in SKILL.md: keep the content, classify it,
then pick sections and components. Replace the source's colours and fonts
entirely with the tokens.

## Checklist before you hand it over

- [ ] `tokens.css` inlined; `data-theme` set; no hex values outside it.
- [ ] Every foreground/background pair is in brand.md's combinations table.
- [ ] Font from `--font-sans`; no other typeface.
- [ ] Logo from the SVG files, one colour, in a corner, with clear space.
- [ ] Highlight used as an accent only.
- [ ] Spacing on the 4 px grid; no shadows or gradients.
