# Forte Advice in Word

How to make or redraw a Word document (.docx) in Forte Advice' identity: memos,
minutes, agendas, letters and reports. Build the file with the `docx` skill;
this guide decides how it looks.

**Start from a template if there is one.** If `assets/word/` holds a template
(.dotx or .docx), open it and use its styles, header and footer; this guide then
only fills the gaps. Until then, build the document from the specification
below. It is taken from the CVI's paper line (3.0, "Summary & Agenda" and
"Invoice & Stationery").

## Page

- A4 portrait, white page.
- Margins: top 25 mm, left 25 mm, right 42 mm, bottom 25 mm. The wide right
  margin is the CVI's: the text column ends one grid column before the logo.
- Header distance 10 mm; footer distance 10 mm.

## Styles

Use real Word styles (not direct formatting), so the reader can restyle and
navigate the document. All text is Aptos in Dark Plum (`#221C38`).

| Style | Word style name | Font | Size / line spacing | Space after |
|---|---|---|---|---|
| Rubrik (document title) | Title | Aptos Bold | 16 pt / exactly 20 pt | 12 pt |
| Section heading | Heading 1 | Aptos Bold | 10 pt / exactly 14 pt | 0 pt (space before 14 pt) |
| Sub-heading | Heading 2 | Aptos SemiBold | 10 pt / exactly 14 pt | 0 pt |
| Lead (intro) | Lead (custom) | Aptos SemiBold | 10 pt / exactly 14 pt | 14 pt |
| Paragraph | Normal | Aptos Regular | 10 pt / exactly 14 pt | 14 pt |
| Metadata (date, meeting info, invoice info) | Meta (custom) | Aptos Regular, labels Aptos Bold | 9 pt / exactly 13 pt | 0 pt |
| Footer | Footer | Aptos Regular, company name Aptos Bold | 6 pt / exactly 10 pt | 0 pt |

- Numbered sections in minutes and agendas are written "1. Heading" in
  Heading 1, using Word numbering rather than typed numbers.
- Lists: Normal with Word bullets or numbering, 10/14 pt, no extra space
  between items.
- No colour on headings other than Dark Plum. Use Highlight (`#FF6A3D`) only
  for a single emphasised number or word, never for body text.
- Set the document's theme fonts to Aptos (headings and body), so text the
  reader adds later stays on brand.

## Header and footer

- **Header:** the combined logo `forte advice` in Plum, top right, about 60 mm
  wide. Position the image relative to the page, not the text column: its right
  edge 8.4 mm from the page edge (page width ÷ 25), its top 10 mm from the top.
  Use `assets/logo/forte-advice-plum.png` (Word needs a bitmap). If there is no
  PNG, use the SVG with the `docx` skill's SVG support, or leave the header
  empty and tell the user. Never type the logo as text.
- **Footer:** a 0.5 pt Dark Plum line across the text column, then the company
  block in two columns:

  ```
  Forte Advice              adviceagency.com
  Gammel Kongevej 3E        advice@adviceagency.com
  1610 København V
  ```

  "Forte Advice" in Aptos Bold, the rest Aptos Regular, 6/10 pt. Page numbers,
  if the document is longer than two pages, go at the right end of the footer
  in the same style.

## Document types

**Summary / minutes / memo** (CVI "Summary"):

1. Metadata at the top in Meta: `Dato: 21.03.2026` (Danish date format
   dd.mm.yyyy in Danish documents).
2. Title (Rubrik).
3. Paragraphs, with Heading 1 for sections.
4. Closing: "Best regards," / "Med venlig hilsen" and the name.

**Agenda** (CVI "Agenda"):

1. Metadata block at the top in Meta, each line a bold label and its value:
   `Mødetitel:`, `Mødeleder:`, `Mødested:`, `Tilstede:`, `Fraværende:`
   (English: Meeting, Chair, Location, Present, Absent).
2. Title (Rubrik).
3. Numbered points: "1. Point" in Heading 1, a short paragraph under each.

**Letter:** recipient block in Meta at the top left, date in Meta, then title,
paragraphs and closing.

Invoices are made in the finance system, not by Claude.

## Tables

- Header row Aptos Bold, body Aptos Regular, 9/13 pt.
- Horizontal 0.5 pt Dark Plum lines only (a line under the header and between
  rows); no vertical lines, no cell shading, no zebra stripes.
- Numbers right-aligned.

## Charts and images

- Charts follow brand.md "Charts (provisional)".
- Images full text-column width, or half width side by side; a caption under
  each in Meta.

## Redrawing an existing document

Follow "Redrawing an existing file" in SKILL.md. For Word in particular:

- Map the source's visual hierarchy to the styles above: its biggest heading is
  Title, its section headings Heading 1, and so on. Do not keep the source's
  fonts, colours or manual spacing.
- Keep tables as tables, lists as lists, footnotes as footnotes.
- Keep the source's language and date format.

## Checklist before you hand it over

- [ ] Only Aptos; every paragraph uses a style from the table.
- [ ] Text in Dark Plum; Highlight used at most for one emphasised item.
- [ ] Logo in the header as an image, in Plum, top right; footer company block present.
- [ ] Margins and line spacing as specified.
- [ ] No content from the source lost; anything you split or moved is listed in your reply.
