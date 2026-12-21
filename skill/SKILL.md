---
name: forte-advice-brand
description: Forte Advice' visual identity for everything Claude makes or redraws for Forte Advice — PowerPoint decks, Word documents and HTML/React artifacts. Use it whenever someone at Forte Advice asks for a presentation, slides, a deck, a Word document, memo, minutes, agenda, letter, report, one-pager, artifact or web page, or asks to redraw, restyle, clean up or move an existing PowerPoint or Word file into "our template", "our brand", "the CVI" or Forte Advice' identity — also in Danish ("præsentation", "slides", "referat", "dagsorden", "rentegn", "sæt det op i vores skabelon", "brandguide") and even when the brand is not mentioned. Also use it to check whether a file follows the Forte Advice brand. Do not apply it to work that must carry a client's own identity.
---

# Forte Advice brand

This skill makes PowerPoint, Word and artifacts look like Forte Advice made them.
It holds the brand guide (CVI, 16.12.2026) as rules Claude can follow, the
official PowerPoint templates, the logos, the "5th element" graphics and the
design tokens.

Everything here comes from two sources: the CVI and `tokens.json`. When they
seem to disagree, or when something is not covered, say so to the user instead
of inventing a value. An invented colour or font is exactly the drift this
skill exists to prevent.

Reply to the user in their language (usually Danish). Write the content of the
file in the language of the source material or the language the user asks for.

## First: whose identity?

Forte Advice also produces material for clients. If the user is making
something that a client will present as their own (the client's deck, the
client's report), the client's identity applies, not this one. If it is
unclear, ask. Proposals, pitches, workshop material and reports *from* Forte
Advice *to* a client are Forte Advice material.

## Pick the format, then read its guide

| The user wants | Read | Start from |
|---|---|---|
| A presentation, slides, a deck (.pptx) | `references/powerpoint.md` | `assets/powerpoint/forte-advice-template-01.pptx` |
| A Word document: memo, minutes, agenda, letter, report (.docx) | `references/word.md` | the specification in word.md |
| An artifact, HTML page, React component, one-pager on screen, Claude Design | `references/artifacts.md` | `assets/css/tokens.css` |
| An app or UI with buttons, inputs, cards | `references/artifacts.md`, then `references/web-ui.md` | `assets/css/tokens.css` |

Read `references/brand.md` as well, for every format. It has the rules that
apply everywhere: which colours go on which background, how the logo may be
used, the 5th element, tags and highlights, icons, grid and tone of voice.

For the .pptx and .docx mechanics (unpacking, duplicating slides, writing
.docx), use the general `pptx` and `docx` skills alongside this one. This skill
decides how it should look; those skills know how to build the file.

## The rules that matter most

1. **Only the brand colours, and only unaltered.** Dark Plum, Plum, Harbour
   Mist, Ash Grey, Cookie Dough, Cream, Dark Burgundy, Burgundy and Highlight
   (hex values in brand.md). The CVI forbids tints, shades and gradients, so
   never lighten a brand colour to make a "light variant".
2. **Pair colours as the CVI does.** Every background has a set of allowed
   foreground colours (brand.md, "Colour combinations"). Dark Plum and Dark
   Burgundy carry body text on light backgrounds.
3. **Highlight (#FF6A3D) is the accent.** It brings energy because there is
   little of it: a word, a number, a tag, one cover. It is too weak for body
   text on light backgrounds (2.5:1 on Cream).
4. **Fonts.** Office files use Aptos through the template's theme fonts —
   never name another font. Web and artifacts use the font in `tokens.css`.
   Volksans, the brand typeface, is for material Design produces; it is not
   installed on everyone's machine, so do not put it in Office files.
5. **The logo is two wordmarks, `forte` and `advice`, always in one colour.**
   Use the files in `assets/logo/`, never retype the logo in a font. Plum or
   Burgundy first; never Dark Plum or Dark Burgundy. Keep clear space the width
   of the letter "e".
6. **Less, but bigger impact.** The design drivers are Nordic pragmatism,
   connection and contrast, and human and people-centric. In practice: generous
   space, one idea per slide or section, big numbers, real photos of people and
   work, few icons.

## Redrawing an existing file

Most requests are "put this in our template". The job is to move the content
into the identity without losing or changing it.

1. **Read all of the source first.** Every slide or page, including speaker
   notes, tables, chart data, footnotes and images. List what is there before
   you design anything.
2. **Classify each piece of content by what it does**, not by how it looks now:
   title, agenda, argument, list, evidence or numbers, quote, image, team,
   chapter break, conclusion. That classification picks the layout or style.
   A slide with five bullets is not automatically a five-item layout.
3. **Keep the meaning and the wording.** Do not drop, invent or rewrite content
   unless the user asked for it. If text does not fit a layout, split it across
   two slides or pick another layout rather than cutting it. Correct an obvious
   typo only if you also mention it.
4. **Keep the user's images and charts**, placed in the template's image and
   chart layouts. Restyle charts in brand colours (brand.md, "Charts"). Photos
   in the templates are placeholders: replace them with the source's images, or
   leave the placeholder and say which ones need a photo.
5. **Build, then check** with the format's checklist (powerpoint.md has a
   validator; word.md and artifacts.md have checklists). Look at the result if
   you can render it.
6. **Report what you did:** the file, which layouts or styles you used, what
   you split or moved, what still needs a human (photos, unclear content,
   anything you were unsure about).

## When the brand guide is silent

Some parts of the CVI are not written yet: chart colours, image style for
Forte Advice' own material, the email signature. brand.md marks these as
provisional. Use the provisional rule, and tell the user once, briefly, that
the CVI does not settle it yet. Do not present a provisional rule as the brand.
