# Forte Advice — PowerPoint Guide

Rules and layout reference for building Forte Advice presentations. Written for both humans and AI tools (e.g. the Claude `pptx` skill) so decks can be built deterministically on top of the official templates.

## Rules

1. **Always start from a template.** Never build a deck from a blank file. Use [forte-advice-template-01.pptx](assets/powerpoint/forte-advice-template-01.pptx) (default) or [forte-advice-template-02.pptx](assets/powerpoint/forte-advice-template-02.pptx) (alternative variant). Both share the same theme and the same 65 named layouts.
2. **Duplicate example slides — don't instantiate bare layouts.** The template's example slides carry finished constructions that the bare layouts do not: the agenda is a table with divider lines, slide numbers are instantiated per slide, image arrangements are pre-built. Find the example slide for your layout in the index below, duplicate it, and replace its placeholder text. Only fall back to adding a slide from a bare layout when no example exists.
3. **Pick layouts by name.** Every layout has a descriptive name (e.g. `QUOTE: Burgundy`, `FOCUS x 3: Numbers`). Choose the layout that matches the content — don't rebuild an existing layout with free-floating text boxes.
4. **Fonts: Aptos Display (headings) and Aptos (body).** This is the one sanctioned exception to the Geist rule, because Aptos ships with Microsoft 365 and needs no font installation. Never insert Geist or any other font in a deck.
5. **Colors come from the theme.** Use the theme color slots — never hardcode hex values outside the palette below. The theme is validated against `tokens.json` by `scripts/validate-pptx.py`.
6. **Highlight (#FF6A3D) is accent only** — same rule as on the web. Use it for emphasis and the dedicated `TITLE: Highlight` / `QUOTE: Highlight` layouts, never as an ad-hoc background fill.
7. **Example photos are stripped** from the templates (1×1 placeholders) — replace them with real visuals when building a deck. Brand graphics are intact: the `forte`/`advice` wordmarks and the "5th element" graphics live as SVGs in the masters/layouts and render automatically. `scripts/strip-pptx-media.py` never strips master/layout media.

## Composing a Deck

Picking the right layout for one slide is not the same as composing a deck. The
reference below is a catalogue of 65 layouts, and read on its own it invites the
obvious match: five bullet points, so `FOCUS x 5: Numbers`. Do that for every
list and the result is on brand, technically correct, and unlike anything a
person here would build.

- **Vary the layouts.** A deck should draw across the categories — title,
  agenda, text, image, quote, breaker, focus — the way a hand-built one does.
  Repeating a `TEXT:` layout for successive content slides is normal; repeating
  the same one for most of the deck is not.
- **A FOCUS slide is one beat, not a default.** It is the slide that holds the
  three or five things the audience should remember. Use it once, where that
  moment is. Having five points to show is not in itself a reason to reach for
  `FOCUS x 5: Numbers`: `TEXT: Bullets`, `TEXT: Two columns` or
  `TEXT: Image right` often carry a list better, and leave the focus layout free
  to mean something.
- **Let the content pick the layout, not the count.** Match the *kind* of
  content — argument, evidence, example, quote, image — before matching how many
  items it has.
- **Break up long text runs** with `BREAKER:`, `QUOTE:` or `IMAGE:` slides.

`npm run validate:pptx -- your-deck.pptx` reports the distribution and warns
when one layout or the FOCUS family carries too much of the deck. The thresholds
live in `powerpoint.composition` in `tokens.json` and are editorial defaults —
warnings, never errors, because composing a deck is a judgement call.

## Writing Slides

Composing picks the layouts; this is about the words that go on them. The rules
are not equally strong, so each one says what it rests on: **research**, an
**accessibility standard**, **practice** (convention among people who make
slides for a living), or a **house rule** (Forte Advice' own choice, which the
brand owner can change).

**First, ask whether the deck is presented or read.** A deck shown behind a
speaker and a deck sent to be read — a proposal, a status report — are different
documents. With no presenter to carry the explanation, a read deck has to carry
more text; Duarte calls these "slidedocs". Ask, or tell from the request, before
you write. Rules 4 and 11 are for presented decks; the rest hold for both.
Validate a read deck with `--read`. *(Practice.)*

| # | Rule | Rests on |
|---|---|---|
| 1 | **One message per slide.** If you need "and" to say what a slide is about, it is two slides. | Practice: Duarte's Glance Test (the audience gets the point in about three seconds), and consulting practice. The CVI's "less, but bigger impact" says the same, as does "a FOCUS slide is one beat" above. |
| 2 | **The title states the point, not the topic:** "Waiting times fell 30 %", not "Results". Read in order, the titles alone tell the story. | Research, but thin: sentence headlines improved comprehension and recall in Alley's studies (79 % vs 69 % correct answers in 2006; Garner & Alley 2013), nearly all from one group and not independently replicated. His critic Farkas still finds the case for sentence titles good. |
| 3 | **Keep the title to two lines:** about 40 characters in a `TEXT:` layout and 45 on a full-width `TITLE:` slide; the narrow title columns of `TITLE: … + image` and most `FOCUS:` layouts hold 20–25. The validator works it out per layout. Not for `QUOTE:`, `BREAKER:` and `CHAPTER:` slides, whose title box holds a quotation or statement in display type. | House rule. The templates are drawn for it — `TITLE: Plum`'s prompt reads "Enter two-line headline here" — and it is often attributed to Alley, but we could not find it in his own material. |
| 4 | **Show the evidence, say the explanation.** The chart, image or number goes on the slide; the sentences are spoken. Keywords on the slide are fine. | Research: Mayer's redundancy principle. In Yue, Bjork & Bjork (2013), on-screen text identical to the narration hurt learning and slightly condensed text helped — while the audience preferred the identical text, so "people like it" is no argument. Text does help where there are no graphics, where people read at their own pace, and for unfamiliar terms: hence read decks. |
| 5 | **Don't overcorrect.** Brief, well-phrased bullets are fine, and not every slide needs an image. | Research: Farkas' critique of Alley. |
| 6 | **A chart makes one point, and its title says it.** Pick out the series that matters in Highlight and keep the rest calm; label series directly instead of with a legend; use light gridlines or none. | Practice (e.g. PolicyViz). Highlight as the one accent follows the Highlight rule under [Rules](#rules). |
| 7 | **Every slide has its own descriptive title.** Screen readers list slides by title and navigate by them; two slides called "Agenda" become "Agenda (1/2)" and "Agenda (2/2)". | Accessibility standard (Microsoft's guidance for accessible PowerPoint). |
| 8 | **Give images and charts alt text** of a sentence or two, and check the reading order. | Accessibility standard (Microsoft). |
| 9 | **Colour is never the only carrier of meaning**, and contrast is at least 4.5:1 for body text, 3:1 for large text. | Accessibility standard (Microsoft, WCAG). The theme is validated against `tokens.json`; a pairing you choose on a slide is yours to check. |
| 10 | **Never shrink text to fit more in.** Cut it, or split the slide. | Practice. It is also how a slide stays readable: Microsoft recommends 18 pt or more. |
| 11 | **About 80 words at most on a presented slide.** | House rule. Word caps such as 6×6 are folklore; no number has research behind it, this one included. The templates' example slides have a median of 18 words. |

Two places where the templates themselves pull against these rules. Leave the
template alone in both — it is the brand's — and work around it:

- `TEXT: Two columns`, `TEXT: Image left` and `TEXT: Image right` inherit the
  master's 13 pt body text, below Microsoft's 18 pt. Keep their text short
  enough that it would read at that size from the back of the room.
- `IMAGE:`, `TEAM:` and `BLANK:` layouts, and a few `FOCUS:` and `TEXT:` ones,
  have no title placeholder, so rule 7 cannot be met on them with a placeholder.
  The validator lists them rather than warning.

`npm run validate:pptx -- your-deck.pptx` warns on rules 3, 7 and 11 (check 9
under [Validation](#validation)). The thresholds live in `powerpoint.writing` in
`tokens.json` and are house rules: warnings, never errors.

Sources: [Duarte, the Glance Test](https://www.duarte.com/resources/guides-tools/the-glance-test/) ·
[Duarte, Slidedocs](https://www.duarte.com/resources/guides-tools/slidedocs/) ·
[Alley's research summary](https://writing.engr.psu.edu/research.html) ·
[Farkas' assessment of Alley](https://faculty.washington.edu/farkas/dfpubs/Farkas-Assessment%20Of%20Alleys%20Slide%20Design.pdf) ·
[Yue, Bjork & Bjork 2013](https://sites.lifesci.ucla.edu/psych-bjorklab/wp-content/uploads/sites/13/2016/07/YueBjorkBjork2013_redundancy.pdf) ·
[Microsoft, accessible PowerPoint](https://support.microsoft.com/en-us/office/make-your-powerpoint-presentations-accessible-to-people-with-disabilities-6f7772b2-2f33-4bd2-8ca7-dae3b2b3ef25) ·
[PolicyViz, presenting data](https://policyviz.com/2016/07/21/strategies-presenting-data-graphs/)

## Building a Deck

**Only have the GitHub link?** Clone the repository first — it gives you the
templates, `tokens.json` and the validator in the layout the commands below
expect:

```bash
git clone --depth 1 https://github.com/forteadvice/forteadvice-designsystem
cd forteadvice-designsystem
```

Cloning needs only `github.com`, which claude.ai's default code-execution
network setting ("package managers only") allows; `raw.githubusercontent.com` is
not on that list, so a direct download of a template may fail where the clone
works. If the sandbox has no network at all — the default on Enterprise plans —
ask the user to upload `forte-advice-template-01.pptx`, and say why. Without npm,
validate with `python3 scripts/validate-pptx.py deck.pptx`: it needs Python 3 and
nothing else.

Rule 2 asks you to duplicate example slides, and **python-pptx cannot do that** —
its `Slides` collection exposes only `add_slide`, with no duplicate and no
delete. Don't hand-roll the XML surgery: the `pptx` skill ships scripts that do
every piece of package bookkeeping a copied slide needs. Paths below are
relative to that skill's directory.

```bash
cp assets/powerpoint/forte-advice-template-01.pptx deck.pptx
python3 -c "import sys,zipfile; zipfile.ZipFile(sys.argv[1]).extractall('unpacked')" deck.pptx

# Need a layout more than once? Duplicate its example slide first.
python3 scripts/add_slide.py unpacked/ slide58.xml --after slide58.xml

# Then edit <p:sldIdLst> in unpacked/ppt/presentation.xml down to the slides
# you want, in the order you want them.
python3 scripts/clean.py unpacked/     # drops the unused slides, media and rels

(cd unpacked && rm -f ../deck.pptx && zip -Xqr ../deck.pptx .)
npm run validate:pptx -- deck.pptx
```

**Slide position equals the `slideN.xml` filename** in both templates, so the
example-slide index below can be used directly as filenames — example slide 58
is `slide58.xml`. `scripts/validate-pptx.py` asserts this, because a round-trip
through PowerPoint can renumber the parts and would silently make the index
point at the wrong slides.

Other things worth knowing before you start:

- **Do all structural work — duplicate, delete, reorder — before editing any slide's content.** `add_slide.py` copies a slide verbatim, so duplicating after you have edited it clones the edited text; and `clean.py` deletes any slide missing from `<p:sldIdLst>`, including one you just wrote.
- `clean.py` needs `defusedxml` installed, and it is not optional housekeeping: on a 4-slide deck it drops the file from 2.8 MB to ~228 KB by removing the other 78 example slides' media and embeddings.
- A duplicated slide still *references* its source's chart and embedded-object parts rather than cloning them, so editing one copy's chart changes the other's.
- Zip from inside `unpacked/`, and `rm` the old archive first — otherwise deleted parts survive in the rebuilt file.

## Extending an Existing Deck

"Add three slides to our proposal" starts from the user's file, not from a fresh
copy of the template. Ask for the file if it is not attached.

1. **Check that it is built on a Forte Advice template.** Its layouts carry the
   names in the index below:

   ```bash
   unzip -p deck.pptx 'ppt/slideLayouts/*.xml' | grep -o '<p:cSld name="[^"]*"' | sort -u
   ```

   If they do not — a client's deck, an older Forte deck — this is a redraw, not
   an extension: build a new deck from the template as above and move the
   content over, keeping the wording, numbers, images, charts and speaker notes.
   Say what you could not place.
2. **Work in their file.** Unpack it, and do all structural work before editing
   text, as above.
3. **Find slides by position, not by filename.** Once a deck has been edited in
   PowerPoint, `slideN.xml` no longer means position N, and the example-slide
   index does not apply to it. Read the order from `<p:sldIdLst>` in
   `ppt/presentation.xml` and `ppt/_rels/presentation.xml.rels`, and each
   slide's layout from its own `.rels`.
4. **A layout the deck already uses:** duplicate one of its slides with
   `add_slide.py` and replace the text, including the text outside
   placeholders.
5. **A layout the deck does not use yet:** the layout is still in the file —
   `clean.py` keeps all 65 — but its example slide is not, and `add_slide.py`
   cannot copy a slide in from another file. Creating from the bare layout gives
   an empty slide without placeholders. So build those slides as a separate deck
   from the template, and ask the user to paste them into theirs in PowerPoint,
   where both files share the same master and the slides land unchanged. Say so
   plainly; don't copy slide parts between packages by hand.
6. **Leave the rest alone.** Don't restyle or rewrite slides you were not asked
   to touch. The validator reports on the whole deck, so mention warnings on
   slides you did not touch and leave the decision to the user.

## Theme Colors

The Office theme color slots map to design tokens as follows (source of truth: `powerpoint.theme` in [tokens.json](tokens.json)):

| Theme slot | Hex | Token |
|---|---|---|
| dk1 | `#000000` | — (text/black) |
| lt1 | `#FFFFFF` | white |
| dk2 | `#39344B` | plum |
| lt2 | `#D6DDDC` | ashGrey |
| accent1 | `#FF6A3D` | highlight |
| accent2 | `#EDE6C3` | cookieDough |
| accent3 | `#511E29` | burgendy |
| accent4 | `#F2F0E7` | cream |
| accent5 | `#751B2F` | wine |
| accent6 | `#BBC6C5` | harbourMist |

## Layout Reference

Both templates contain the same 65 layouts. Layout names are exact — use them when selecting a layout programmatically.

### Example-Slide Index

Use this index to find which example slide to duplicate for a given layout.

<!-- BEGIN GENERATED: example-slides -->

_Auto-generated by `scripts/gen-pptx-layouts.py` — do not edit by hand._

**forte-advice-template-01.pptx** (82 example slides):

| Layout | Example slide(s) |
|---|---|
| `1_FOCUS x 3: Harbour Mist` | 61 |
| `AGENDA: Chapters` | 21, 22 |
| `AGENDA: Overview` | 20 |
| `BLANK: Burgundy` | 73 |
| `BLANK: Plum` | 78, 79, 80, 81 |
| `BLANK: White` | 74, 75, 76, 77 |
| `BREAKER: Harbour Mist` | 45, 82 |
| `BREAKER: Image` | 46 |
| `CHAPTER: Burgundy` | 25 |
| `CHAPTER: Burgundy with intro` | 19 |
| `CHAPTER: Cream` | 26 |
| `CHAPTER: Harbour Mist` | 23 |
| `CHAPTER: Plum` | 24 |
| `CHAPTER: White with intro` | 18 |
| `FOCUS x 2: Image + text` | 57 |
| `FOCUS x 3: Cream` | 62 |
| `FOCUS x 3: Image + text` | 59 |
| `FOCUS x 3: Numbers` | 58 |
| `FOCUS x 3: With intro text` | 60 |
| `FOCUS x 4: Cream` | 66 |
| `FOCUS x 4: Harbour Mist` | 65 |
| `FOCUS x 4: Images` | 63 |
| `FOCUS x 4: Numbers` | 64 |
| `FOCUS x 5: Numbers` | 67 |
| `FOCUS x 6: With intro text` | 68 |
| `FOCUS x 8: Image + text` | 69 |
| `IMAGE: 5th element` | 56 |
| `IMAGE: Collage` | 55 |
| `IMAGE: Four images` | 54 |
| `IMAGE: Full` | 52 |
| `IMAGE: Two images` | 53 |
| `QUOTE: Burgundy` | 49 |
| `QUOTE: Harbour Mist` | 47 |
| `QUOTE: Highlight` | 50 |
| `QUOTE: Image` | 51 |
| `QUOTE: Plum` | 48 |
| `TEAM: 12 people` | 71 |
| `TEAM: 4 people` | 70 |
| `TEAM: Individual CV` | 72 |
| `TEXT: Bullets` | 27, 31, 32, 34 |
| `TEXT: Bullets Ash Grey` | 30, 33 |
| `TEXT: Bullets Burgundy` | 29 |
| `TEXT: Bullets Cream` | 28 |
| `TEXT: Graph` | 38, 39 |
| `TEXT: Image left` | 37 |
| `TEXT: Image right` | 36 |
| `TEXT: Image with details` | 44 |
| `TEXT: Small image left` | 40 |
| `TEXT: Small image right` | 41 |
| `TEXT: Small image top` | 42 |
| `TEXT: Two boxes + image` | 43 |
| `TEXT: Two columns` | 35 |
| `TITLE: Ash grey` | 13 |
| `TITLE: Ash grey + 5th element` | 17 |
| `TITLE: Burgundy` | 11 |
| `TITLE: Burgundy + 5th element` | 14 |
| `TITLE: Burgundy + image` | 6 |
| `TITLE: Cream` | 12 |
| `TITLE: Cream + 5th element` | 16 |
| `TITLE: Dark image` | 1, 3, 4, 5 |
| `TITLE: Harbour Mist + image` | 7, 8 |
| `TITLE: Highlight` | 9 |
| `TITLE: Light image` | 2 |
| `TITLE: Plum` | 10 |
| `TITLE: Plum + 5th element` | 15 |

**forte-advice-template-02.pptx** (74 example slides):

| Layout | Example slide(s) |
|---|---|
| `1_FOCUS x 3: Harbour Mist` | 61 |
| `AGENDA: Chapters` | 21, 22 |
| `AGENDA: Overview` | 20 |
| `BLANK: Burgundy` | 73 |
| `BREAKER: Harbour Mist` | 45, 74 |
| `BREAKER: Image` | 46 |
| `CHAPTER: Burgundy` | 25 |
| `CHAPTER: Burgundy with intro` | 15 |
| `CHAPTER: Cream` | 26 |
| `CHAPTER: Harbour Mist` | 23 |
| `CHAPTER: Plum` | 24 |
| `CHAPTER: White with intro` | 14 |
| `FOCUS x 2: Image + text` | 57 |
| `FOCUS x 3: Cream` | 62 |
| `FOCUS x 3: Image + text` | 59 |
| `FOCUS x 3: Numbers` | 58 |
| `FOCUS x 3: With intro text` | 60 |
| `FOCUS x 4: Cream` | 66 |
| `FOCUS x 4: Harbour Mist` | 65 |
| `FOCUS x 4: Images` | 63 |
| `FOCUS x 4: Numbers` | 64 |
| `FOCUS x 5: Numbers` | 67 |
| `FOCUS x 6: With intro text` | 68 |
| `FOCUS x 8: Image + text` | 69 |
| `IMAGE: 5th element` | 56 |
| `IMAGE: Collage` | 55 |
| `IMAGE: Four images` | 54 |
| `IMAGE: Full` | 52 |
| `IMAGE: Two images` | 53 |
| `QUOTE: Burgundy` | 49 |
| `QUOTE: Harbour Mist` | 47 |
| `QUOTE: Highlight` | 50 |
| `QUOTE: Image` | 51 |
| `QUOTE: Plum` | 48 |
| `TEAM: 12 people` | 71 |
| `TEAM: 4 people` | 70 |
| `TEAM: Individual CV` | 72 |
| `TEXT: Bullets` | 27, 31, 32, 34 |
| `TEXT: Bullets Ash Grey` | 30, 33 |
| `TEXT: Bullets Burgundy` | 29 |
| `TEXT: Bullets Cream` | 28 |
| `TEXT: Graph` | 38, 39 |
| `TEXT: Image left` | 37 |
| `TEXT: Image right` | 36 |
| `TEXT: Image with details` | 44 |
| `TEXT: Small image left` | 40 |
| `TEXT: Small image right` | 41 |
| `TEXT: Small image top` | 42 |
| `TEXT: Two boxes + image` | 43 |
| `TEXT: Two columns` | 35 |
| `TITLE: Ash grey` | 13 |
| `TITLE: Ash grey + 5th element` | 19 |
| `TITLE: Burgundy` | 11 |
| `TITLE: Burgundy + 5th element` | 16 |
| `TITLE: Burgundy + image` | 6 |
| `TITLE: Cream` | 12 |
| `TITLE: Cream + 5th element` | 18 |
| `TITLE: Dark image` | 3, 4 |
| `TITLE: Harbour Mist + image` | 7, 8 |
| `TITLE: Highlight` | 9 |
| `TITLE: Light image` | 1, 2, 5 |
| `TITLE: Plum` | 10 |
| `TITLE: Plum + 5th element` | 17 |

<!-- END GENERATED: example-slides -->

### Text Outside Placeholders

The appendix at the bottom lists each layout's placeholders, and filling those
is the main job. But some example slides carry text that is *not* in a
placeholder, and filling only `slide.placeholders[idx]` leaves it untouched —
so `Name Namesen` and `Caborepe porum exerume` reach the finished deck.

This is not a defect in the templates. Text sits outside a placeholder for
reasons that cannot be designed away:

- **OOXML does not allow placeholders inside a group shape.** The case cards on `IMAGE: Four images` and `FOCUS x 4: Images` are groups, so their name/category/year labels must be plain text boxes. 21 of template-01's 33 non-placeholder *text boxes* are of this kind.
- **A table cell is never a placeholder.** The agenda's 8×2 table is a `p:graphicFrame`.
- **`BLANK:` layouts have no content placeholders**, so anything on them is a free text box by definition.

`npm run validate:pptx -- your-deck.pptx` fails on leftover filler, but it
deliberately does not flag the real client names the templates use as examples
(Metro, Flokk, Hus Forbi, Hærvejen) — a deck about Metro should not fail for
saying Metro. Those you have to replace yourself, and this table is where to
find them.

<!-- BEGIN GENERATED: off-placeholder-text -->

_Auto-generated by `scripts/gen-pptx-layouts.py` — do not edit by hand._

**forte-advice-template-01.pptx** (14 example slides carry text outside their placeholders):

| Example slide | Layout | Text to replace |
|---|---|---|
| 20 | `AGENDA: Overview` | `01`; `Lorem ipsum sit amet`; `02`; `Donec non`; `03`; `Mauris pharetra lorem` _(+9 more)_ |
| 31 | `TEXT: Bullets` | `Uge 1`; `Uge 2`; `Uge 3`; `Uge 4`; `Uge 5`; `Lorem ipsum` _(+6 more)_ |
| 32 | `TEXT: Bullets` | `Jan`; `Feb`; `Mar`; `Apr`; `Maj`; `Jun` _(+13 more)_ |
| 33 | `TEXT: Bullets Ash Grey` | `Kreativt koncet`; `160.000`; `Materialebank`; `90.000`; `Website`; `100.000` _(+8 more)_ |
| 34 | `TEXT: Bullets` | `Kreativt koncet`; `Strategisk platform og kreativt koncept …`; `160.000`; `Materialebank`; `Udvikling, design af spørgsmål, tekster …`; `90.000` _(+17 more)_ |
| 39 | `TEXT: Graph` | `Kategori 19%` |
| 44 | `TEXT: Image with details` | `Metro`; `Digitale løsninger`; `2024` |
| 52 | `IMAGE: Full` | `Metro`; `Digitale løsninger`; `2024` |
| 54 | `IMAGE: Four images` | `Metro`; `Digitale løsninger`; `2024` |
| 60 | `FOCUS x 3: With intro text` | `Category Tag` |
| 63 | `FOCUS x 4: Images` | `Flokk`; `Technology`; `2022`; `Metro`; `Digitale løsninger`; `2024` _(+5 more)_ |
| 68 | `FOCUS x 6: With intro text` | `Category Tag` |
| 72 | `TEAM: Individual CV` | `name.namesen@adviceas.dk` |
| 73 | `BLANK: Burgundy` | `Lorem ipsum sit amet con incidunct`; `45%`; `Caborepe porum exerume nobitio nsequos d…`; `2 mio.`; `15000`; `Dolorsitamet` |

**forte-advice-template-02.pptx** (14 example slides carry text outside their placeholders):

| Example slide | Layout | Text to replace |
|---|---|---|
| 20 | `AGENDA: Overview` | `01`; `Lorem ipsum sit amet`; `02`; `Donec non`; `03`; `Mauris pharetra lorem` _(+9 more)_ |
| 31 | `TEXT: Bullets` | `Uge 1`; `Uge 2`; `Uge 3`; `Uge 4`; `Uge 5`; `Lorem ipsum` _(+6 more)_ |
| 32 | `TEXT: Bullets` | `Jan`; `Feb`; `Mar`; `Apr`; `Maj`; `Jun` _(+13 more)_ |
| 33 | `TEXT: Bullets Ash Grey` | `Kreativt koncet`; `160.000`; `Materialebank`; `90.000`; `Website`; `100.000` _(+8 more)_ |
| 34 | `TEXT: Bullets` | `Kreativt koncet`; `Strategisk platform og kreativt koncept …`; `160.000`; `Materialebank`; `Udvikling, design af spørgsmål, tekster …`; `90.000` _(+17 more)_ |
| 39 | `TEXT: Graph` | `Kategori 19%` |
| 44 | `TEXT: Image with details` | `Metro`; `Digitale løsninger`; `2024` |
| 52 | `IMAGE: Full` | `Metro`; `Digitale løsninger`; `2024` |
| 54 | `IMAGE: Four images` | `Metro`; `Digitale løsninger`; `2024` |
| 60 | `FOCUS x 3: With intro text` | `Category Tag` |
| 63 | `FOCUS x 4: Images` | `Flokk`; `Technology`; `2022`; `Metro`; `Digitale løsninger`; `2024` _(+5 more)_ |
| 68 | `FOCUS x 6: With intro text` | `Category Tag` |
| 72 | `TEAM: Individual CV` | `name.namesen@adviceas.dk` |
| 73 | `BLANK: Burgundy` | `Lorem ipsum sit amet con incidunct`; `45%`; `Caborepe porum exerume nobitio nsequos d…`; `2 mio.`; `15000`; `Dolorsitamet` |

<!-- END GENERATED: off-placeholder-text -->

### Title slides (13)

| Layout | Use for |
|---|---|
| `TITLE: Light image` | Cover with a light photo |
| `TITLE: Dark image` | Cover with a dark photo |
| `TITLE: Burgundy + image` | Cover, burgundy surface + photo |
| `TITLE: Harbour Mist + image` | Cover, grey-green surface + photo |
| `TITLE: Highlight` | Cover, highlight orange (use sparingly) |
| `TITLE: Plum` / `TITLE: Burgundy` / `TITLE: Cream` / `TITLE: Ash grey` | Solid-color covers |
| `TITLE: Burgundy + 5th element` / `TITLE: Plum + 5th element` / `TITLE: Cream + 5th element` / `TITLE: Ash grey + 5th element` | Covers with the "5th element" brand graphic |

### Agenda & chapters (8)

| Layout | Use for |
|---|---|
| `AGENDA: Overview` | Single-slide agenda |
| `AGENDA: Chapters` | Agenda broken into chapters |
| `CHAPTER: Harbour Mist` / `CHAPTER: Plum` / `CHAPTER: Burgundy` / `CHAPTER: Cream` | Chapter dividers, solid color |
| `CHAPTER: White with intro` / `CHAPTER: Burgundy with intro` | Chapter divider + intro paragraph |

### Text & content (13)

| Layout | Use for |
|---|---|
| `TEXT: Bullets` | Standard bullet slide (white) |
| `TEXT: Bullets Cream` / `TEXT: Bullets Burgundy` / `TEXT: Bullets Ash Grey` | Bullet slide on colored surface |
| `TEXT: Two columns` | Two text columns |
| `TEXT: Image right` / `TEXT: Image left` | Text + half-slide image |
| `TEXT: Small image left` / `TEXT: Small image right` / `TEXT: Small image top` | Text + small image |
| `TEXT: Two boxes + image` | Two content boxes + image |
| `TEXT: Image with details` | Image with caption/details |
| `TEXT: Graph` | Chart slide |

### Breakers & quotes (7)

| Layout | Use for |
|---|---|
| `BREAKER: Harbour Mist` / `BREAKER: Image` | Visual pause between sections |
| `QUOTE: Harbour Mist` / `QUOTE: Plum` / `QUOTE: Burgundy` / `QUOTE: Highlight` / `QUOTE: Image` | Pull quotes on various surfaces |

### Images (5)

| Layout | Use for |
|---|---|
| `IMAGE: Full` | Full-bleed image |
| `IMAGE: Two images` / `IMAGE: Four images` / `IMAGE: Collage` | Multi-image grids |
| `IMAGE: 5th element` | Image framed by the brand graphic |

### Focus points (13)

"FOCUS" layouts present N highlighted items (key points, offerings). Note: in the "Numbers" variants the layout itself draws circled 1–N markers above each item — the placeholders hold a short headline + supporting text per item, not large statistics:

| Layout | Items |
|---|---|
| `FOCUS x 2: Image + text` | 2 |
| `FOCUS x 3: Numbers` / `FOCUS x 3: Image + text` / `FOCUS x 3: With intro text` / `1_FOCUS x 3: Harbour Mist` / `FOCUS x 3: Cream` | 3 |
| `FOCUS x 4: Images` / `FOCUS x 4: Numbers` / `FOCUS x 4: Harbour Mist` / `FOCUS x 4: Cream` | 4 |
| `FOCUS x 5: Numbers` | 5 |
| `FOCUS x 6: With intro text` | 6 |
| `FOCUS x 8: Image + text` | 8 |

### Team & blank (6)

| Layout | Use for |
|---|---|
| `TEAM: 12 people` / `TEAM: 4 people` | Team overview grids |
| `TEAM: Individual CV` | Single-person CV slide |
| `BLANK: White` / `BLANK: Plum` / `BLANK: Burgundy` | Empty canvas on brand surface |

## Validation

```bash
npm run validate:pptx                   # the templates in tokens.powerpoint.templates
npm run validate:pptx -- my-deck.pptx   # any deck you have built
npm run validate:pptx -- --read my-deck.pptx   # a deck sent to be read: no word count
```

Both modes check, against `tokens.json`:

| # | Check | Enforces |
|---|---|---|
| 1 | File exists and is a valid zip | — |
| 2 | Slide master's colour scheme matches `powerpoint.theme` | — |
| 3 | Theme fonts are Aptos Display / Aptos | Rule 4 |
| 4 | No slide hardcodes a Latin font other than the theme fonts | Rule 4 |
| 5 | No slide hardcodes a colour outside the brand palette | Rule 5 |
| 6 | Slide position == `slideN.xml` *(templates only)* | the index above |
| 7 | No slide still carries the template's filler text *(decks only)* | — |
| 8 | Layout distribution, warning when one layout or FOCUS dominates *(decks only)* | Composing a Deck |
| 9 | Slide copy, warning on a missing or repeated title, a title over two lines and a slide over 80 words *(decks only)* | Writing Slides |

Checks 4 and 5 are what make this useful on a deck rather than only on the
templates: the theme can be perfect while a pasted-in slide carries Calibri and
an off-brand hex. They read the slide XML directly, because a hardcoded run
property is exactly what python-pptx's object model hides behind inheritance.

They deliberately ignore `mc:AlternateContent` and `a:extLst` subtrees, which
never render — the templates carry 3886 off-palette greys inside `a14:hiddenLine`
alone, and linting those would be 3886 false positives.

Check 7 matches filler *vocabulary* (lorem ipsum and the template's own
pseudo-Latin, plus stubs like `Name Namesen` and `Category Tag`) rather than the
template's exact strings, and it covers table cells and grouped shapes, not just
top-level text boxes. It deliberately leaves the real client names the templates
use as examples — Metro, Flokk, Hus Forbi, Hærvejen — and plain numbers alone: a
deck about Metro must not fail for saying Metro. Those are listed per slide under
[Text Outside Placeholders](#text-outside-placeholders) instead. The templates
themselves skip this check, since being filler is what makes them templates.

Only `a:latin` is checked for fonts. `a:ea` and `a:cs` are the East Asian and
complex-script fallbacks, which PowerPoint fills in by itself and which do not
set the font a reader sees.

Check 9 estimates a title's lines without font metrics: it wraps the title in
the box the slide actually uses, at the slide's font size and an average
character width measured from Aptos (0.42 em), which is right to within a word
or so. It skips titles under 28 pt, which read as labels, and the `QUOTE:`,
`BREAKER:` and `CHAPTER:` layouts, whose title box holds a statement rather than
a headline. Slides on layouts with no title placeholder are listed, not
warned about. The word count leaves out footer, date and slide number, and
`--read` turns it off. The limits are `maxTitleLines` and `maxWordsPerSlide` in
`powerpoint.writing`.

Runs in CI on every push that touches `tokens.json`, `scripts/` or `assets/powerpoint/`.

## Appendix: Placeholders per Layout

When adding a slide, **fill the layout's placeholders** rather than dropping free-floating text boxes on top of a layout. Where the *template itself* puts text outside a placeholder — inside a group, in a table, or on a `BLANK:` layout — edit that text in place; it is listed under [Text Outside Placeholders](#text-outside-placeholders). The tables below list every placeholder (python-pptx: `slide.placeholders[idx]`). Placeholder type `body` with no explicit type attribute appears as `body` here.

Regenerate after editing the templates:

```bash
python3 scripts/gen-pptx-layouts.py
```

<!-- BEGIN GENERATED: layout-placeholders -->

_Auto-generated from `forte-advice-template-01.pptx` by `scripts/gen-pptx-layouts.py` — do not edit by hand. Both templates contain identical layouts._

#### `TITLE: Light image`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 13 | body | Pladsholder til tekst 11 |
| 14 | pic | Picture Placeholder 4 |
| 15 | pic | Pladsholder til billede 6 |
| 16 | pic | Pladsholder til billede 6 |

#### `TITLE: Dark image`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 13 | body | Pladsholder til tekst 11 |
| 14 | pic | Picture Placeholder 4 |
| 15 | pic | Pladsholder til billede 6 |
| 16 | pic | Pladsholder til billede 6 |

#### `TITLE: Burgundy + image`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 13 | body | Pladsholder til tekst 11 |
| 14 | pic | Picture Placeholder 4 |
| 16 | pic | Pladsholder til billede 6 |

#### `TITLE: Harbour Mist + image`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 13 | body | Pladsholder til tekst 11 |
| 14 | pic | Picture Placeholder 4 |
| 15 | pic | Pladsholder til billede 6 |
| 16 | pic | Pladsholder til billede 6 |

#### `TITLE: Highlight`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `TITLE: Plum`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `TITLE: Burgundy`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `TITLE: Cream`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `TITLE: Ash grey`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `TITLE: Burgundy + 5th element`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `TITLE: Plum + 5th element`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `TITLE: Cream + 5th element`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `TITLE: Ash grey + 5th element`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `AGENDA: Overview`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 15 | body | Pladsholder til tekst 2 |

#### `AGENDA: Chapters`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 15 | body | Pladsholder til tekst 2 |
| 16 | body | Pladsholder til tekst 10 |

#### `CHAPTER: Harbour Mist`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |

#### `CHAPTER: Plum`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |

#### `CHAPTER: Burgundy`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |

#### `CHAPTER: Cream`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |

#### `CHAPTER: White with intro`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 8 |

#### `CHAPTER: Burgundy with intro`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 8 |

#### `TEXT: Bullets`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 14 | body | Pladsholder til tekst 2 |

#### `TEXT: Bullets Cream`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 14 | body | Pladsholder til tekst 2 |

#### `TEXT: Bullets Burgundy`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 14 | body | Pladsholder til tekst 2 |

#### `TEXT: Bullets Ash Grey`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 14 | body | Pladsholder til tekst 2 |

#### `TEXT: Two columns`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 14 | body | Pladsholder til tekst 2 |
| 15 | body | Pladsholder til tekst 2 |

#### `TEXT: Image right`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 1 | body | Pladsholder til tekst 2 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |

#### `TEXT: Image left`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 1 | body | Pladsholder til tekst 2 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |

#### `TEXT: Graph`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 1 | body | Pladsholder til tekst 2 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |

#### `TEXT: Small image left`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 1 | body | Pladsholder til tekst 2 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 17 | body | Pladsholder til tekst 2 |

#### `TEXT: Small image right`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 1 | body | Pladsholder til tekst 2 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 17 | body | Pladsholder til tekst 2 |

#### `TEXT: Small image top`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 1 | body | Pladsholder til tekst 2 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 17 | body | Pladsholder til tekst 2 |

#### `TEXT: Two boxes + image`

| idx | type | name |
|---|---|---|
| 1 | body | Pladsholder til tekst 2 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 17 | body | Pladsholder til tekst 2 |

#### `TEXT: Image with details`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 18 | pic | Pladsholder til billede 12 |
| 19 | pic | Pladsholder til billede 12 |
| 20 | pic | Pladsholder til billede 12 |
| 21 | body | Pladsholder til tekst 19 |
| 22 | pic | Pladsholder til billede 12 |

#### `BREAKER: Harbour Mist`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |

#### `BREAKER: Image`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 14 | pic | Picture Placeholder 4 |
| 15 | pic | Pladsholder til billede 6 |
| 16 | pic | Pladsholder til billede 8 |
| 17 | pic | Pladsholder til billede 6 |

#### `QUOTE: Harbour Mist`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `QUOTE: Plum`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `QUOTE: Burgundy`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `QUOTE: Highlight`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |

#### `QUOTE: Image`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |
| 14 | pic | Picture Placeholder 4 |
| 15 | pic | Pladsholder til billede 6 |
| 17 | pic | Pladsholder til billede 6 |

#### `IMAGE: Full`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |

#### `IMAGE: Two images`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 17 | pic | Pladsholder til billede 12 |

#### `IMAGE: Four images`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 17 | pic | Pladsholder til billede 12 |
| 18 | pic | Pladsholder til billede 12 |
| 19 | pic | Pladsholder til billede 12 |

#### `IMAGE: Collage`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 17 | pic | Pladsholder til billede 12 |
| 18 | pic | Pladsholder til billede 12 |
| 19 | pic | Pladsholder til billede 12 |
| 20 | pic | Pladsholder til billede 12 |
| 21 | pic | Pladsholder til billede 12 |
| 22 | pic | Pladsholder til billede 12 |

#### `IMAGE: 5th element`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 14 | pic | Picture Placeholder 4 |
| 15 | pic | Pladsholder til billede 6 |
| 17 | body | Pladsholder til tekst 17 |
| 18 | pic | Pladsholder til billede 21 |
| 19 | pic | Pladsholder til billede 6 |

#### `FOCUS x 2: Image + text`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 14 | body | Pladsholder til tekst 2 |
| 15 | body | Pladsholder til tekst 11 |
| 16 | body | Pladsholder til tekst 2 |
| 17 | body | Pladsholder til tekst 11 |
| 19 | pic | Pladsholder til billede 6 |
| 20 | pic | Pladsholder til billede 6 |

#### `FOCUS x 3: Numbers`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 1 | body | Pladsholder til tekst 2 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |
| 14 | body | Pladsholder til tekst 2 |
| 15 | body | Pladsholder til tekst 11 |
| 16 | body | Pladsholder til tekst 2 |
| 17 | body | Pladsholder til tekst 11 |

#### `FOCUS x 3: Image + text`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 1 | body | Pladsholder til tekst 2 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |
| 14 | body | Pladsholder til tekst 2 |
| 15 | body | Pladsholder til tekst 11 |
| 16 | body | Pladsholder til tekst 2 |
| 17 | body | Pladsholder til tekst 11 |
| 18 | pic | Pladsholder til billede 6 |
| 19 | pic | Pladsholder til billede 6 |
| 20 | pic | Pladsholder til billede 6 |

#### `FOCUS x 3: With intro text`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 17 | pic | Pladsholder til billede 12 |
| 18 | pic | Pladsholder til billede 12 |
| 19 | pic | Pladsholder til billede 12 |
| 23 | body | Pladsholder til tekst 19 |
| 24 | body | Pladsholder til tekst 19 |
| 25 | body | Pladsholder til tekst 19 |
| 26 | body | Pladsholder til tekst 19 |
| 38 | body | Pladsholder til tekst 19 |
| 43 | body | Pladsholder til tekst 19 |

#### `1_FOCUS x 3: Harbour Mist`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 19 | body | Pladsholder til tekst 2 |
| 20 | body | Pladsholder til tekst 11 |
| 21 | body | Pladsholder til tekst 2 |
| 22 | body | Pladsholder til tekst 11 |
| 23 | body | Pladsholder til tekst 2 |
| 24 | body | Pladsholder til tekst 11 |

#### `FOCUS x 3: Cream`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 19 | body | Pladsholder til tekst 2 |
| 20 | body | Pladsholder til tekst 11 |
| 21 | body | Pladsholder til tekst 2 |
| 22 | body | Pladsholder til tekst 11 |
| 23 | body | Pladsholder til tekst 2 |
| 24 | body | Pladsholder til tekst 11 |

#### `FOCUS x 4: Images`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 17 | pic | Pladsholder til billede 12 |
| 18 | pic | Pladsholder til billede 12 |
| 19 | pic | Pladsholder til billede 12 |

#### `FOCUS x 4: Numbers`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 14 | body | Pladsholder til tekst 2 |
| 15 | body | Pladsholder til tekst 11 |
| 16 | body | Pladsholder til tekst 2 |
| 17 | body | Pladsholder til tekst 11 |
| 18 | body | Pladsholder til tekst 2 |
| 19 | body | Pladsholder til tekst 11 |
| 20 | body | Pladsholder til tekst 2 |
| 21 | body | Pladsholder til tekst 11 |

#### `FOCUS x 4: Harbour Mist`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 19 | body | Pladsholder til tekst 2 |
| 20 | body | Pladsholder til tekst 11 |
| 21 | body | Pladsholder til tekst 2 |
| 22 | body | Pladsholder til tekst 11 |
| 23 | body | Pladsholder til tekst 2 |
| 24 | body | Pladsholder til tekst 11 |
| 25 | body | Pladsholder til tekst 2 |
| 26 | body | Pladsholder til tekst 11 |

#### `FOCUS x 4: Cream`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 19 | body | Pladsholder til tekst 2 |
| 20 | body | Pladsholder til tekst 11 |
| 21 | body | Pladsholder til tekst 2 |
| 22 | body | Pladsholder til tekst 11 |
| 23 | body | Pladsholder til tekst 2 |
| 24 | body | Pladsholder til tekst 11 |
| 25 | body | Pladsholder til tekst 2 |
| 26 | body | Pladsholder til tekst 11 |

#### `FOCUS x 5: Numbers`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 1 | body | Pladsholder til tekst 2 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 13 | body | Pladsholder til tekst 11 |
| 14 | body | Pladsholder til tekst 2 |
| 15 | body | Pladsholder til tekst 11 |
| 16 | body | Pladsholder til tekst 2 |
| 17 | body | Pladsholder til tekst 11 |
| 18 | body | Pladsholder til tekst 2 |
| 19 | body | Pladsholder til tekst 11 |
| 20 | body | Pladsholder til tekst 2 |
| 21 | body | Pladsholder til tekst 11 |

#### `FOCUS x 6: With intro text`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 17 | pic | Pladsholder til billede 12 |
| 23 | body | Pladsholder til tekst 19 |
| 24 | body | Pladsholder til tekst 19 |
| 31 | pic | Pladsholder til billede 12 |
| 32 | pic | Pladsholder til billede 12 |
| 33 | body | Pladsholder til tekst 19 |
| 34 | body | Pladsholder til tekst 19 |
| 35 | pic | Pladsholder til billede 12 |
| 37 | body | Pladsholder til tekst 19 |
| 38 | body | Pladsholder til tekst 19 |
| 39 | pic | Pladsholder til billede 12 |
| 40 | pic | Pladsholder til billede 12 |
| 41 | body | Pladsholder til tekst 19 |
| 42 | body | Pladsholder til tekst 19 |
| 43 | body | Pladsholder til tekst 19 |

#### `FOCUS x 8: Image + text`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 17 | pic | Pladsholder til billede 12 |
| 23 | body | Pladsholder til tekst 19 |
| 24 | body | Pladsholder til tekst 19 |
| 31 | pic | Pladsholder til billede 12 |
| 32 | pic | Pladsholder til billede 12 |
| 33 | body | Pladsholder til tekst 19 |
| 34 | body | Pladsholder til tekst 19 |
| 35 | pic | Pladsholder til billede 12 |
| 36 | pic | Pladsholder til billede 12 |
| 37 | body | Pladsholder til tekst 19 |
| 38 | body | Pladsholder til tekst 19 |
| 39 | pic | Pladsholder til billede 12 |
| 40 | pic | Pladsholder til billede 12 |
| 41 | body | Pladsholder til tekst 19 |
| 42 | body | Pladsholder til tekst 19 |

#### `TEAM: 12 people`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 22 | pic | Picture Placeholder 2 |
| 23 | body | Text Placeholder 16 |
| 29 | pic | Picture Placeholder 2 |
| 30 | body | Text Placeholder 16 |
| 41 | body | Text Placeholder 16 |
| 42 | body | Text Placeholder 16 |
| 43 | body | Text Placeholder 16 |
| 44 | pic | Picture Placeholder 2 |
| 47 | body | Text Placeholder 16 |
| 48 | pic | Picture Placeholder 2 |
| 49 | body | Text Placeholder 16 |
| 50 | pic | Picture Placeholder 2 |
| 51 | body | Text Placeholder 16 |
| 52 | pic | Picture Placeholder 2 |
| 53 | body | Text Placeholder 16 |
| 54 | pic | Picture Placeholder 2 |
| 55 | body | Text Placeholder 16 |
| 56 | pic | Picture Placeholder 2 |
| 57 | body | Text Placeholder 16 |
| 58 | pic | Picture Placeholder 2 |
| 59 | body | Text Placeholder 16 |
| 60 | pic | Picture Placeholder 2 |
| 61 | body | Text Placeholder 16 |
| 62 | pic | Picture Placeholder 2 |
| 63 | body | Text Placeholder 16 |
| 64 | pic | Picture Placeholder 2 |
| 65 | body | Text Placeholder 16 |

#### `TEAM: 4 people`

| idx | type | name |
|---|---|---|
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 16 | pic | Pladsholder til billede 12 |
| 23 | body | Pladsholder til tekst 19 |
| 27 | body | Pladsholder til tekst 19 |
| 28 | pic | Pladsholder til billede 12 |
| 29 | body | Pladsholder til tekst 19 |
| 30 | body | Pladsholder til tekst 19 |
| 31 | pic | Pladsholder til billede 12 |
| 32 | body | Pladsholder til tekst 19 |
| 33 | body | Pladsholder til tekst 19 |
| 34 | pic | Pladsholder til billede 12 |
| 35 | body | Pladsholder til tekst 19 |
| 36 | body | Pladsholder til tekst 19 |

#### `TEAM: Individual CV`

| idx | type | name |
|---|---|---|
| 0 | title | Titel 1 |
| 10 | ftr | Pladsholder til sidefod 2 |
| 11 | sldNum | Pladsholder til slidenummer 3 |
| 12 | dt | Pladsholder til dato 4 |
| 17 | pic | Pladsholder til billede 12 |
| 21 | body | Pladsholder til tekst 19 |
| 22 | body | Pladsholder til tekst 19 |
| 23 | body | Pladsholder til tekst 19 |

#### `BLANK: White`

| idx | type | name |
|---|---|---|
| 2 | dt | Date Placeholder 18 |
| 3 | ftr | Pladsholder til sidefod 16 |
| 4 | sldNum | Pladsholder til slidenummer 26 |

#### `BLANK: Plum`

| idx | type | name |
|---|---|---|
| 2 | dt | Date Placeholder 18 |
| 3 | ftr | Pladsholder til sidefod 16 |
| 4 | sldNum | Pladsholder til slidenummer 26 |

#### `BLANK: Burgundy`

| idx | type | name |
|---|---|---|
| 2 | dt | Date Placeholder 18 |
| 3 | ftr | Pladsholder til sidefod 16 |
| 4 | sldNum | Pladsholder til slidenummer 26 |

<!-- END GENERATED: layout-placeholders -->
