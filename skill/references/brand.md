# Forte Advice brand rules

The rules from the brand guide (CVI, 16.12.2026) that apply to every format.
Section numbers in brackets point to the CVI, so a designer can look them up.

## Contents

- Colours
- Colour combinations
- Typography
- Logo
- 5th element
- Tags and highlights
- Icons
- Grid
- Images
- Charts (provisional)
- Tone of voice

## Colours [2.18–2.19]

The palette is built on contrast: cool blues and greys on one side, warm earth
tones on the other, with Highlight orange for energy.

| Name | Hex | Typical use |
|---|---|---|
| Dark Plum | `#221C38` | Body text on light backgrounds; dark surfaces |
| Plum | `#39344B` | Primary brand colour; surfaces, logo, headings |
| Harbour Mist | `#BBC6C5` | Cool light surface; text on dark surfaces |
| Ash Grey | `#D6DDDC` | Cool light surface |
| Cookie Dough | `#EDE6C3` | Warm light surface; text on dark surfaces |
| Cream | `#F2F0E7` | Default light surface; text on dark surfaces |
| Dark Burgundy | `#3D0E18` | Body text on light backgrounds; dark surfaces |
| Burgundy | `#511E29` | Primary brand colour; surfaces, logo, headings |
| Highlight | `#FF6A3D` | Accent: a word, a number, a tag, one cover |

White (`#FFFFFF`) is used as a page colour (documents, the white combination
below). The CVI spells Harbour Mist "Harbor Mist" and Burgundy "Burgundy"; the
tokens spell them `harbourMist` and `burgendy`. Same colours.

Use the colours unaltered. The CVI forbids tinting, shading and gradients, so
there is no "light Plum" or 20 % Burgundy. When you need a quieter colour, pick
another brand colour (Ash Grey, Cream) instead of fading one.

`tokens.json` also contains tone scales (e.g. `cream-200`) and a `wine` colour.
They exist for web UI states (borders, disabled, focus) and for the PowerPoint
theme. Do not use them as brand colours in documents or slides.

## Colour combinations [2.20]

Pick the background first, then a foreground from its row. These are the CVI's
combinations; anything else is off-brand.

| Background | Allowed foreground (text, logo, graphics) |
|---|---|
| Dark Plum | Cookie Dough, Cream, Harbour Mist, Ash Grey, Highlight |
| Plum | Cookie Dough, Cream, Harbour Mist, Ash Grey, Highlight |
| Dark Burgundy | Cookie Dough, Cream, Harbour Mist, Ash Grey, Highlight |
| Burgundy | Cookie Dough, Cream, Harbour Mist, Ash Grey, Highlight |
| Harbour Mist | Dark Plum, Plum, Dark Burgundy, Burgundy, Cream, Highlight |
| Ash Grey | Dark Plum, Plum, Dark Burgundy, Burgundy, Highlight |
| Cookie Dough | Dark Plum, Plum, Dark Burgundy, Burgundy, Highlight |
| Cream | Dark Plum, Plum, Dark Burgundy, Burgundy, Highlight |
| White | Dark Plum, Plum, Dark Burgundy, Burgundy, Harbour Mist, Highlight |
| Highlight | Dark Plum, Plum, Dark Burgundy, Burgundy, Cream, Cookie Dough |

Readability narrows this further. Highlight on Cream, Ash Grey or White is
fine for large type (headings, big numbers, tags) but too weak for body text.
Harbour Mist on White is for graphics, not text. Body text on a light
background is Dark Plum or Dark Burgundy.

## Typography [2.22–2.25]

| Where | Typeface | Why |
|---|---|---|
| Designed material: print, campaigns, signage, the website | Volksans: Light, Normal, Regular, SemiBold, Bold, Black | The brand typeface, for digital and print |
| PowerPoint and Word | Aptos | Ships with Microsoft 365, so every recipient sees it |
| Web, apps and artifacts | The font in `tokens.css` (`--font-sans`) | See artifacts.md |

Hierarchy in Office files [2.25]:

| Role | Aptos style |
|---|---|
| Headline / title | SemiBold or Bold |
| Subhead | Bold |
| Lead (intro paragraph) | SemiBold |
| Paragraph | Regular |
| Highlights and tags | Regular |

Hierarchy in Volksans [2.23]: title Normal, SemiBold or Bold; subhead
SemiBold; lead Normal or SemiBold; paragraph Normal; tags and highlights Light
or Normal.

The PowerPoint templates set headings in Aptos Display through the theme. Keep
the theme fonts in decks; the validator checks them.

## Logo [2.1–2.8]

The logo is built from a square and a circle. It exists as two wordmarks,
`forte` and `advice`, which appear:

- **Divided:** `forte` and `advice` in two corners, horizontally aligned (as on
  every CVI page and in the PowerPoint masters). May also be vertically
  centred.
- **Combined:** `forte advice` side by side (as on letter paper, top right).
  Only in one of the corners.
- **Single:** one wordmark on its own. A corner or vertically centred.

Files, all single-colour SVG (`assets/logo/`):

- `forte-<colour>.svg`, `advice-<colour>.svg`, `forte-advice-<colour>.svg`
- Colours: `plum`, `burgundy` (primary); `cookie-dough`, `cream`,
  `harbour-mist`, `ash-grey`, `highlight` (secondary)
- `forte-advice-<colour>.png` (combined, for Word headers), where present

Rules:

- **One colour per logo**, chosen from the files above and from the
  background's row under "Colour combinations". Plum or Burgundy on light
  backgrounds; Cream, Cookie Dough, Harbour Mist, Ash Grey or Highlight on dark.
- **Never Dark Plum or Dark Burgundy** — they read as black.
- **No effects:** no transparency, gradient, shadow, outline or rotation.
- **Clear space:** at least the width of the letter "e" in the wordmark on all
  sides. Nothing else inside it.
- **Placement:** one of the four corners, or vertically centred (not the
  combined logo). Never in the middle of content.
- **Never retype the logo** in a font; always use the files.

## 5th element [2.9–2.11]

A graphic device built from the circle in the logo. It stands for connection,
collaboration and many specialists coming together, and it adds rhythm and
movement to calm layouts.

Construction:

- Circles of **one size per visual** — never mixed sizes.
- Circles sit on an invisible square grid and align to its lines. No diagonal
  or off-grid placement.
- Where circles touch, they **overlap by exactly 10 % of their diameter**, so
  neighbouring centres are 0.9 × diameter apart.
- Ovals (pills) are circles stretched with a square between them; their height
  is the circle diameter.
- Circles mostly appear combined; a single circle may appear next to combined
  ones. Avoid compositions that look like scattered dots.

Use it in one colour from the background's row, as a large graphic near an
edge or bleeding off it — on covers, chapter breaks, section openers. It frames
content; it never sits behind text. Ready-made compositions are in
`assets/5th-element/` (one colour each, like the logo files). The PowerPoint
templates already carry it in their `+ 5th element` and `IMAGE: 5th element`
layouts.

## Tags and highlights [2.12–2.16]

**Tags** make facts and data points stand out: place, date, category, year.

- A tag row has **at most three** components, joined by a short line.
- With more than one component, the row **starts with an oval (pill) and ends
  with a square or rectangle**; with three, the middle one is an oval.
- Rows run horizontally or vertically.
- Outline and text share one colour. A tag may be filled; then the text takes a
  contrasting colour from the combinations table.
- Geometry: padding is 130 % of the text's x-height; the connecting line is one
  x-height long. Text is short: one to three words.

Example: `(1610)—(Copenhagen)—[DK]` or `(Morning workshop)—(9th August)—[08:30]`.

**Highlights** emphasise a word or short phrase inside running text with an
oval outline, e.g. "We are not perfect, we are (awesome)." The oval is twice
the x-height tall with side padding of 75 % of the x-height; the highlighted
word is set slightly smaller than the text around it. One highlight per
paragraph at most; it is a voice, not decoration.

## Icons [2.17]

Phosphor (phosphoricons.com), regular weight. Icons explain and guide; they do
not carry the identity. Use them only where they help understanding, and do not
put an icon on every bullet.

## Grid [2.26–2.27]

- **Portrait** (A4 documents): margin = page width ÷ 25. 12 columns; the gutter
  is (width − 2 × margin) ÷ 39.
- **Landscape:** margin = width ÷ 35 (widescreen 16:9: width ÷ 55). 24 columns;
  gutter is (width − 2 × margin) ÷ 59 (widescreen ÷ 75).

The grid is a guideline. In web and artifacts, spacing follows the 4-point
grid in `tokens.css`.

## Images [2.28–2.29]

Use real photos: people at work, the office, finished client work. Photos and
films from Forte Advice' own client productions are encouraged, shown with
respect for the client's brand and context. Avoid generic stock imagery and
illustrations that pretend to be photos.

*Provisional:* the CVI's section on the image style for Forte Advice' own
material (2.28) is not written yet.

## Charts (provisional)

The CVI's section on graphs and reports (2.21) is not written yet. Until it is:

- **Light background** (Cream, White, Ash Grey): series in the order Plum,
  Highlight, Harbour Mist, Burgundy. Axes, gridlines and labels in Dark Plum.
- **Dark background** (Plum, Burgundy): Cream, Highlight, Harbour Mist, Cookie
  Dough. Axes and labels in Cream.
- **Emphasis:** when one series or bar is the point, make it Highlight and the
  rest one calm colour (Plum on light, Harbour Mist on dark).
- At most four series. Beyond that, group the rest as "Other" or split the
  chart.
- No gradients, 3D, shadows or decorative fills. Thin gridlines, or none.

Tell the user once that chart colours are provisional.

## Tone of voice [Brand foundation]

Forte Advice is 400+ specialists in Copenhagen, Oslo, Krakow and Berlin; its
purpose is to move people. The voice:

- **Simple and straightforward.** Say what matters, clearly and concisely.
- **Confident, yet playful.** Serious, never rigid. Assured with a light touch.
- **Authentic and engaging.** Relatable and human; speak like a human to
  humans.

When you write or tighten copy (headlines, tags, captions), write in that
voice: short sentences, concrete words, no buzzwords. When you redraw someone's
content, keep their words (see SKILL.md).
