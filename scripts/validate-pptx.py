#!/usr/bin/env python3
"""
Forte Advice Design System — PowerPoint Validation

Validates a .pptx against tokens.json. Two modes:

  python3 scripts/validate-pptx.py                 # the templates in tokens.powerpoint.templates
  python3 scripts/validate-pptx.py my-deck.pptx    # any deck you have built
  python3 scripts/validate-pptx.py --read my-deck.pptx
                                                   # a deck sent to be read, not presented:
                                                   # skips the word count in check 9

Checks, in both modes:
  1. The file exists and is a valid zip archive
  2. The slide master's colour scheme matches tokens.powerpoint.theme
  3. The theme fonts match tokens.powerpoint.fonts (Aptos / Aptos Display)
  4. No slide hardcodes a Latin font other than the theme fonts (rule 4)
  5. No slide hardcodes a colour outside the brand palette (rule 5)

Deck mode additionally checks:
  7. No slide still carries the template's filler text
  8. Layout distribution: warns when one layout or the FOCUS family dominates
  9. Slide copy: warns on a missing or repeated title, a title longer than
     powerpoint.writing.maxTitleLines, and a slide over maxWordsPerSlide

Template mode additionally checks:
  6. Slide position == slideN.xml filename, so the example-slide index in
     powerpoint.md can be used directly as filenames when building a deck

Checks 4 and 5 are what make this useful on a deck rather than only on the
templates: the theme can be perfect while a pasted-in slide carries Calibri
and an off-brand hex. They read the slide XML directly, because a hardcoded
run property is exactly what python-pptx's object model hides behind
inheritance.

Exits non-zero on any mismatch, so it can run in CI alongside validate.js.
"""
import json
import os
import re
import sys
import xml.etree.ElementTree as ET
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
MC = "{http://schemas.openxmlformats.org/markup-compatibility/2006}"
P = "{http://schemas.openxmlformats.org/presentationml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"

# Subtrees that never render. `mc:AlternateContent` holds fallbacks for other
# renderers and `a:extLst` holds application extensions such as a14:hiddenLine —
# the templates carry 3886 off-palette greys in there, none of them visible.
# Linting them would be 3886 false positives.
SKIP_SUBTREES = {f"{MC}AlternateContent", f"{A}extLst"}

SLIDE_RE = re.compile(r"^ppt/slides/slide(\d+)\.xml$")

errors = 0
warnings = 0


def error(msg):
    global errors
    print(f"  ✗ ERROR: {msg}")
    errors += 1


def warn(msg):
    global warnings
    print(f"  ⚠ WARN:  {msg}")
    warnings += 1


def ok(msg):
    print(f"  ✓ {msg}")


def master_theme_xml(z):
    """Resolve the theme part referenced by slideMaster1 (not notes/handout themes)."""
    rels = z.read("ppt/slideMasters/_rels/slideMaster1.xml.rels").decode("utf-8")
    m = re.search(r'Target="\.\./theme/(theme\d+\.xml)"', rels)
    if not m:
        raise ValueError("slideMaster1 has no theme relationship")
    return z.read(f"ppt/theme/{m.group(1)}").decode("utf-8")


def visible_elements(root):
    """Walk the tree, skipping subtrees that never render."""
    if root.tag in SKIP_SUBTREES:
        return
    yield root
    for child in root:
        yield from visible_elements(child)


# ---------------------------------------------------------------------------
# 2 + 3. Theme colour scheme and fonts
# ---------------------------------------------------------------------------


def check_theme(z, expected_theme, expected_fonts):
    xml = master_theme_xml(z)

    scheme = re.search(r"<a:clrScheme.*?</a:clrScheme>", xml, re.S).group(0)
    slots = re.findall(r"<a:(\w+)><a:srgbClr val=\"([0-9A-Fa-f]{6})\"/></a:\1>", scheme)
    actual = {slot: f"#{val.upper()}" for slot, val in slots}

    mismatches = []
    for slot, expected in expected_theme.items():
        got = actual.get(slot)
        if got is None:
            mismatches.append(f"{slot}: missing (expected {expected})")
        elif got.upper() != expected.upper():
            mismatches.append(f"{slot}: {got} (tokens.json says {expected})")
    for slot in actual:
        if slot not in expected_theme:
            mismatches.append(f"{slot}: {actual[slot]} not declared in tokens.powerpoint.theme")

    if mismatches:
        for m in mismatches:
            error(f"color scheme — {m}")
    else:
        ok(f"color scheme matches tokens.powerpoint.theme ({len(expected_theme)} slots)")

    major = re.search(r"<a:majorFont><a:latin typeface=\"([^\"]+)\"", xml)
    minor = re.search(r"<a:minorFont><a:latin typeface=\"([^\"]+)\"", xml)
    for label, match, expected in [("major", major, expected_fonts["major"]),
                                   ("minor", minor, expected_fonts["minor"])]:
        got = match.group(1) if match else None
        if got != expected:
            error(f"{label} font is \"{got}\", expected \"{expected}\"")
        else:
            ok(f"{label} font: {got}")


# ---------------------------------------------------------------------------
# 4 + 5. Per-slide font and colour lint
# ---------------------------------------------------------------------------


def check_slides(z, allowed_fonts, allowed_colors):
    slides = sorted(
        (n for n in z.namelist() if SLIDE_RE.match(n)),
        key=lambda n: int(SLIDE_RE.match(n).group(1)),
    )
    if not slides:
        error("no slides found in ppt/slides/")
        return

    bad_fonts = {}   # slide number -> {font: count}
    bad_colors = {}  # slide number -> {hex: count}

    for name in slides:
        num = int(SLIDE_RE.match(name).group(1))
        root = ET.fromstring(z.read(name))

        for el in visible_elements(root):
            # Only a:latin is checked. a:ea and a:cs are the East Asian and
            # complex-script fallbacks, which PowerPoint fills in on its own
            # and which do not set the font a reader sees.
            if el.tag == f"{A}latin":
                face = el.get("typeface", "")
                # "+mn-lt" / "+mj-lt" are references to the theme fonts, which
                # is exactly what we want slides to use.
                if face and not face.startswith("+") and face not in allowed_fonts:
                    bad_fonts.setdefault(num, {}).setdefault(face, 0)
                    bad_fonts[num][face] += 1
            elif el.tag == f"{A}srgbClr":
                val = (el.get("val") or "").upper()
                if val and val not in allowed_colors:
                    bad_colors.setdefault(num, {}).setdefault(val, 0)
                    bad_colors[num][val] += 1

    if bad_fonts:
        for num in sorted(bad_fonts):
            faces = ", ".join(f"{f} ({n} runs)" for f, n in sorted(bad_fonts[num].items()))
            error(f"slide {num} hardcodes a non-theme font: {faces}")
    else:
        ok(f"{len(slides)} slides use the theme fonts only")

    if bad_colors:
        for num in sorted(bad_colors):
            vals = ", ".join(f"#{c} ({n}x)" for c, n in sorted(bad_colors[num].items()))
            error(f"slide {num} hardcodes an off-palette colour: {vals}")
    else:
        ok(f"{len(slides)} slides use palette colours only")


# ---------------------------------------------------------------------------
# 7. Leftover template filler (decks only)
#
# The templates' example slides carry 158 distinct filler strings, and a lot of
# that text sits outside placeholders: 21 of the 33 non-placeholder text boxes
# are inside group shapes (the case cards on IMAGE: Four images and
# FOCUS x 4: Images), where OOXML does not allow placeholders at all, and 7 more
# are on BLANK: Burgundy, whose layout has no content placeholders to use. So an
# agent that dutifully fills slide.placeholders[idx] and stops will ship
# "Name Namesen" and "Caborepe porum exerume" in the finished deck. This is the
# check that catches that.
#
# It matches filler vocabulary rather than the template's exact strings, on
# purpose. The templates also contain real client names — Metro, Flokk,
# Hus Forbi, Hærvejen — and a deck about Metro should not fail for saying Metro.
# ---------------------------------------------------------------------------

FILLER_WORDS = re.compile(
    r"""(?ix)(
    lorem|ipsum|dolor|consectetur|adipiscing|donec|mauris|pharetra|dapibus|turpis|
    ullamcorper|rhoncus|nibh|facilisis|caborepe|porum|exerume|nobitio|nsequos|
    dellat|duntese|aspit|modignit|vollore|venditatur|sequasped|volorep|erspero|
    vidundic|quodignim|cuptasp|icabore|hendis|dipsam|cullania|eicae|moloriam|
    voluptio|voluptatume|fugiae|volorestis|evenditati|restect|incitae|molla|
    expliqu|aepella|boribus|consed|consequi|namesen|quisquis|dolupta|quatem|
    doluptati|iuntibus|nihita|incidunct|risus\s*enim|sit\s*amet
    )"""
)

FILLER_STUBS = re.compile(
    r"""(?ix)^(
    title(\s*\d+)?|titel|subtitle|client\s*name\s*/\s*project\s*name|category\s*tag|
    (first|second|third|fourth|fifth|sixth|seventh|eighth)\s+agenda|
    insert\s+short\s+one\s+liner.*|
    .*direct\s+quotation\s+or\s+data\s+value.*
    )$"""
)

# Footer, date and slide-number placeholders are template furniture, not content
# anyone is expected to rewrite.
FURNITURE = {"sldNum", "dt", "ftr"}


def check_leftover_filler(z):
    slides = sorted(
        (n for n in z.namelist() if SLIDE_RE.match(n)),
        key=lambda n: int(SLIDE_RE.match(n).group(1)),
    )

    found = {}  # slide number -> [text, ...]
    for name in slides:
        num = int(SLIDE_RE.match(name).group(1))
        root = ET.fromstring(z.read(name))

        # Every paragraph on the slide, not just the ones directly inside a
        # p:sp — the agenda is an a:tbl inside a p:graphicFrame, and the case
        # cards are p:sp nested in p:grpSp. Both hold text that must be replaced.
        furniture_paras = set()
        for sp in root.iter(f"{P}sp"):
            ph = sp.find(f"{P}nvSpPr/{P}nvPr/{P}ph")
            if ph is not None and ph.get("type") in FURNITURE:
                furniture_paras.update(id(para) for para in sp.iter(f"{A}p"))

        for para in root.iter(f"{A}p"):
            if id(para) in furniture_paras:
                continue
            text = "".join(t.text or "" for t in para.iter(f"{A}t")).strip()
            if not text:
                continue
            if FILLER_WORDS.search(text) or FILLER_STUBS.match(text):
                found.setdefault(num, []).append(text)

    if not found:
        ok(f"{len(slides)} slides carry no leftover template text")
        return

    for num in sorted(found):
        texts = found[num]
        shown = "; ".join(f'"{t[:48]}"' for t in texts[:3])
        more = f" (+{len(texts) - 3} more)" if len(texts) > 3 else ""
        error(f"slide {num} still has template filler text: {shown}{more}")


# ---------------------------------------------------------------------------
# 8. Layout distribution (decks only)
#
# The guide tells an agent which layouts exist and how to build with them, but
# nothing about composing a deck. So an agent handed five bullet points reaches
# for FOCUS x 5: Numbers every time, and the result is on-brand, technically
# correct and unlike anything a person would build. This reports what the deck
# actually drew on, and warns when one layout or the FOCUS family carries too
# much of it.
#
# Warnings, never errors: how a deck is composed is a judgement call, and the
# thresholds in powerpoint.composition are editorial defaults, not measurements.
# ---------------------------------------------------------------------------


def layout_category(name):
    """`FOCUS x 5: Numbers` and `1_FOCUS x 3: Harbour Mist` are both FOCUS."""
    head = name.split(":", 1)[0].strip()
    head = re.sub(r"^\d+_", "", head)
    head = re.sub(r"\s*x\s*\d+$", "", head)
    return head.upper() or "(unnamed)"


def deck_slides(z):
    """[(slide position, slide part, layout part, layout name)] in presentation order.

    Position is what a person sees in PowerPoint. In a deck that has been edited,
    it need not match the slideN.xml number, so report both where they differ.
    """
    rels = z.read("ppt/_rels/presentation.xml.rels").decode("utf-8")
    target_for = dict(re.findall(r'Id="(rId\d+)"[^>]*Target="(slides/slide\d+\.xml)"', rels))
    pres = ET.fromstring(z.read("ppt/presentation.xml"))
    sld_id_lst = pres.find(f"{P}sldIdLst")
    if sld_id_lst is None:
        return []

    out = []
    for position, sld_id in enumerate(sld_id_lst, start=1):
        part = target_for.get(sld_id.get(f"{R}id"))
        if not part:
            continue
        slide_rels = z.read(f"ppt/slides/_rels/{os.path.basename(part)}.rels").decode("utf-8")
        m = re.search(r'Target="\.\./slideLayouts/(slideLayout\d+\.xml)"', slide_rels)
        if not m:
            continue
        layout_part = f"ppt/slideLayouts/{m.group(1)}"
        layout = ET.fromstring(z.read(layout_part))
        cSld = layout.find(f"{P}cSld")
        name = (cSld.get("name") if cSld is not None else None) or "(unnamed)"
        out.append((position, f"ppt/{part}", layout_part, name))
    return out


def slide_layouts(z):
    """[(slide position, layout name)] in presentation order."""
    return [(position, name) for position, _, _, name in deck_slides(z)]


def check_layout_distribution(z, composition):
    used = slide_layouts(z)
    total = len(used)
    if not total:
        return

    by_layout = {}
    by_category = {}
    for _, name in used:
        by_layout[name] = by_layout.get(name, 0) + 1
        cat = layout_category(name)
        by_category[cat] = by_category.get(cat, 0) + 1

    spread = ", ".join(
        f"{cat} {n}" for cat, n in sorted(by_category.items(), key=lambda kv: (-kv[1], kv[0]))
    )
    print(f"\n8. Layout distribution ({total} slides, {len(by_layout)} distinct layouts)")
    print(f"   {spread}")

    if total < composition["minSlidesToCheck"]:
        ok(f"deck is under {composition['minSlidesToCheck']} slides — spread not assessed")
        return

    top_name, top_count = max(by_layout.items(), key=lambda kv: (kv[1], kv[0]))
    top_share = top_count / total
    limit = composition["maxShareOfOneLayout"]
    if top_share > limit:
        warn(
            f"`{top_name}` is {top_count} of {total} slides ({top_share:.0%}), "
            f"above the {limit:.0%} guide for a single layout — vary the layouts"
        )

    focus = by_category.get("FOCUS", 0)
    focus_share = focus / total
    focus_limit = composition["maxShareOfFocusLayouts"]
    if focus_share > focus_limit:
        warn(
            f"FOCUS layouts are {focus} of {total} slides ({focus_share:.0%}), "
            f"above the {focus_limit:.0%} guide — a focus slide is one beat among "
            "the text- and image-led slides, not the default for any list"
        )

    if top_share <= limit and focus_share <= focus_limit:
        ok(f"no layout carries more than {limit:.0%} of the deck")


# ---------------------------------------------------------------------------
# 9. Slide copy (decks only)
#
# The rules in "Writing Slides" in powerpoint.md that a script can see: every
# slide has its own title, the title fits in two lines, and a presented slide
# does not carry a page of text. As with check 8 these are warnings, never
# errors, and the thresholds in powerpoint.writing are editorial defaults.
#
# Title length is estimated, not measured: the validator has no font metrics,
# so it wraps the title at an average character width of AVG_CHAR_EM of the
# font size, inside the title box the slide actually uses. It is right to
# within a word or so, which is enough to tell two lines from four.
# ---------------------------------------------------------------------------

TITLE_TYPES = {"title", "ctrTitle"}

# Average advance width of a character in a headline, spaces included, as a
# share of the font size. Measured from Aptos.ttf's advance widths over a set of
# Danish and English headlines: 0.40–0.46, mean 0.42. (The master's title style
# sets the theme's body font, Aptos; Aptos Display is a little narrower, so
# this errs towards one line too many, never too few.) At 48 pt in a TEXT:
# title box that is 21 characters a line, about 40 on two lines.
AVG_CHAR_EM = 0.42

EMU_PER_PT = 12700
DEFAULT_INSET_EMU = 91440  # OOXML's default left and right inset, 0.1 inch

# The two-line rule is for headlines. In these layout families the title
# placeholder holds something else, set in display type in a box drawn for
# several lines: a quotation (QUOTE), a statement (BREAKER, 88 pt) or the text
# of a chapter slide (CHAPTER, a 16 × 16 cm box). Their example slides run to
# four to seven lines, so the rule would only produce noise there.
NOT_A_HEADLINE = {"QUOTE", "BREAKER", "CHAPTER"}

# Below this size a title reads as a label, not a headline (the agenda's 14 pt
# chapter titles, the 16 pt titles of TEXT: Image with details and TEAM:
# Individual CV), and its line count says nothing about the headline rule.
HEADLINE_MIN_PT = 28

WORD_RE = re.compile(r"[^\W_]", re.UNICODE)


def placeholder(sp):
    return sp.find(f"{P}nvSpPr/{P}nvPr/{P}ph")


def title_shape(root):
    for sp in root.iter(f"{P}sp"):
        ph = placeholder(sp)
        if ph is not None and ph.get("type") in TITLE_TYPES:
            return sp
    return None


def related_part(z, part, kind):
    """The part a slide, layout or master points at, e.g. its slideMaster."""
    folder, name = os.path.split(part)
    rels = z.read(f"{folder}/_rels/{name}.rels").decode("utf-8")
    m = re.search(rf'Target="\.\./{kind}s/({kind}\d+\.xml)"', rels)
    return f"ppt/{kind}s/{m.group(1)}" if m else None


def paragraph_lines(para):
    """A paragraph's text, split into lines at a:br."""
    lines, current = [], []
    for el in para:
        if el.tag == f"{A}br":
            lines.append("".join(current))
            current = []
        elif el.tag in (f"{A}r", f"{A}fld"):
            current.append("".join(t.text or "" for t in el.iter(f"{A}t")))
    lines.append("".join(current))
    return lines


def shape_text(sp):
    return " ".join(" ".join(paragraph_lines(p)) for p in sp.iter(f"{A}p")).strip()


def title_geometry(slide_sp, layout_sp, master_sp, master_style_size):
    """Font size and usable width of a title, in points, taken from the most
    specific part that sets them: the slide's shape, its layout's, the master's."""
    chain = [sp for sp in (slide_sp, layout_sp, master_sp) if sp is not None]

    size = None
    run_sizes = [int(r.get("sz")) for r in slide_sp.iter(f"{A}rPr") if r.get("sz")]
    if run_sizes:
        size = max(run_sizes) / 100
    for sp in chain:
        if size is not None:
            break
        d = sp.find(f"{P}txBody/{A}lstStyle/{A}lvl1pPr/{A}defRPr")
        if d is not None and d.get("sz"):
            size = int(d.get("sz")) / 100
    size = size or master_style_size

    # PowerPoint records shrink-on-overflow on the slide as a font scale.
    fit = slide_sp.find(f"{P}txBody/{A}bodyPr/{A}normAutofit")
    if size and fit is not None and fit.get("fontScale"):
        size *= int(fit.get("fontScale")) / 100000

    def first(path, attr):
        for sp in chain:
            el = sp.find(path)
            if el is not None and el.get(attr):
                return int(el.get(attr))
        return None

    width = first(f"{P}spPr/{A}xfrm/{A}ext", "cx")
    if width is None:
        return size, None
    l_ins = first(f"{P}txBody/{A}bodyPr", "lIns")
    r_ins = first(f"{P}txBody/{A}bodyPr", "rIns")
    width -= DEFAULT_INSET_EMU if l_ins is None else l_ins
    width -= DEFAULT_INSET_EMU if r_ins is None else r_ins
    return size, width / EMU_PER_PT


def estimated_lines(sp, size_pt, width_pt):
    """Lines the title wraps to: greedy word wrap at AVG_CHAR_EM per character."""
    per_line = max(1, int(width_pt // (AVG_CHAR_EM * size_pt)))
    total = 0
    for para in sp.iter(f"{A}p"):
        for text in paragraph_lines(para):
            used = 0
            for word in text.split():
                if used == 0:
                    total, used = total + 1, len(word)
                elif used + 1 + len(word) <= per_line:
                    used += 1 + len(word)
                else:
                    total, used = total + 1, len(word)
    return total


def word_count(root):
    """Words on a slide, leaving out footer, date and slide number."""
    skip = set()
    for sp in root.iter(f"{P}sp"):
        ph = placeholder(sp)
        if ph is not None and ph.get("type") in FURNITURE:
            skip.update(id(p) for p in sp.iter(f"{A}p"))
    return sum(
        1
        for para in root.iter(f"{A}p")
        if id(para) not in skip
        for token in " ".join(paragraph_lines(para)).split()
        if WORD_RE.search(token)
    )


def where(position, part):
    """`slide 3`, or `slide 3 (slide58.xml)` when the file number differs."""
    filename = os.path.basename(part)
    return f"slide {position}" if filename == f"slide{position}.xml" else f"slide {position} ({filename})"


def check_slide_copy(z, writing, read_deck):
    slides = deck_slides(z)
    if not slides:
        return
    print(f"\n9. Slide copy ({len(slides)} slides{', read deck' if read_deck else ''})")

    max_lines = writing["maxTitleLines"]
    max_words = writing["maxWordsPerSlide"]
    masters = {}           # master part -> (title shape, titleStyle size)
    untitled_layouts = {}  # layout name -> [where], for layouts with no title placeholder
    by_title = {}          # normalised title -> (title as written, [where])
    issues = 0

    for position, part, layout_part, layout_name in slides:
        root = ET.fromstring(z.read(part))
        here = where(position, part)
        layout_title = title_shape(ET.fromstring(z.read(layout_part)))

        if layout_title is None:
            # IMAGE:, TEAM: and BLANK: layouts have no title placeholder at all.
            # Listed, not warned: the layout settles it, not the deck.
            untitled_layouts.setdefault(layout_name, []).append(here)
        else:
            sp = title_shape(root)
            text = shape_text(sp) if sp is not None else ""
            if not text:
                warn(f"{here} (`{layout_name}`) has no title — every slide needs its own, "
                     "for the reader and for screen readers")
                issues += 1
            else:
                key = " ".join(text.lower().split())
                by_title.setdefault(key, (text, []))[1].append(here)

                if layout_category(layout_name) not in NOT_A_HEADLINE:
                    master_part = related_part(z, layout_part, "slideMaster")
                    if master_part not in masters:
                        m_root = ET.fromstring(z.read(master_part)) if master_part else None
                        style = m_root.find(f"{P}txStyles/{P}titleStyle/{A}lvl1pPr/{A}defRPr") \
                            if m_root is not None else None
                        masters[master_part] = (
                            title_shape(m_root) if m_root is not None else None,
                            int(style.get("sz")) / 100 if style is not None and style.get("sz") else None,
                        )
                    m_title, m_size = masters[master_part]
                    size, width = title_geometry(sp, layout_title, m_title, m_size)
                    if size and width and size >= HEADLINE_MIN_PT:
                        lines = estimated_lines(sp, size, width)
                        if lines > max_lines:
                            shown = text if len(text) <= 60 else text[:59] + "…"
                            warn(f'{here} title runs to about {lines} lines (guide: {max_lines}) — '
                                 f'say the point in fewer words: "{shown}"')
                            issues += 1

        if not read_deck:
            words = word_count(root)
            if words > max_words:
                warn(f"{here} carries {words} words (guide: {max_words} on a presented slide) — "
                     "cut, split the slide, or move the detail to the speaker notes")
                issues += 1

    for text, places in by_title.values():
        if len(places) > 1:
            shown = text if len(text) <= 60 else text[:59] + "…"
            warn(f'{", ".join(places)} share the title "{shown}" — give each slide its own, '
                 'e.g. "Agenda (2/3)"; readers and screen readers find their way by titles')
            issues += 1

    if untitled_layouts:
        shown = "; ".join(f"`{name}`: {', '.join(p)}" for name, p in untitled_layouts.items())
        print(f"   no title placeholder in the layout, so not assessed: {shown}")
    if not issues:
        tail = "" if read_deck else f", and no slide carries more than {max_words} words"
        ok(f"every titled slide has its own title within {max_lines} lines{tail}")


# ---------------------------------------------------------------------------
# 6. Slide position == filename (templates only)
# ---------------------------------------------------------------------------


def check_slide_order(z):
    """
    powerpoint.md's example-slide index is written in slide positions, but the
    deck-building workflow addresses slides by filename (ppt/slides/slideN.xml).
    Those agree today. If a round-trip through PowerPoint ever renumbers the
    parts, the index silently starts pointing at the wrong slides, so it is
    worth asserting rather than assuming.
    """
    rels = z.read("ppt/_rels/presentation.xml.rels").decode("utf-8")
    rid_to_file = dict(re.findall(r'Id="(rId\d+)"[^>]*Target="slides/(slide\d+\.xml)"', rels))

    pres = ET.fromstring(z.read("ppt/presentation.xml"))
    sld_id_lst = pres.find(f"{P}sldIdLst")
    if sld_id_lst is None:
        error("presentation.xml has no sldIdLst")
        return

    mismatches = []
    for position, sld_id in enumerate(sld_id_lst, start=1):
        rid = sld_id.get(f"{R}id")
        filename = rid_to_file.get(rid)
        if filename != f"slide{position}.xml":
            mismatches.append(f"position {position} -> {filename}")

    if mismatches:
        shown = ", ".join(mismatches[:5])
        more = f" (+{len(mismatches) - 5} more)" if len(mismatches) > 5 else ""
        error(
            f"slide position does not match filename: {shown}{more}. "
            "The example-slide index in powerpoint.md is written in positions, "
            "so regenerate it with scripts/gen-pptx-layouts.py."
        )
    else:
        ok(f"slide position matches filename for all {len(sld_id_lst)} slides")


# ---------------------------------------------------------------------------


def validate(path, tokens, is_template, read_deck=False):
    display = os.path.relpath(path, ROOT) if path.startswith(ROOT) else path
    print(f"\n{'Template' if is_template else 'Deck'}: {display}")

    if not os.path.exists(path):
        error(f"{display} not found")
        return

    ppt = tokens["powerpoint"]
    allowed_fonts = set(ppt["fonts"].values())
    # Rule 5 is "theme colour slots only"; the primitives are allowed too, since
    # they are the same brand palette the theme slots are drawn from.
    allowed_colors = {v.upper().lstrip("#") for v in ppt["theme"].values()}
    allowed_colors |= {v.upper().lstrip("#") for v in tokens["colors"]["primitives"].values()}

    composition = ppt.get("composition")
    if not is_template:
        if not composition:
            error("tokens.powerpoint.composition is missing")
            return
        for key, lo, hi in [("minSlidesToCheck", 1, 1000),
                            ("maxShareOfOneLayout", 0, 1),
                            ("maxShareOfFocusLayouts", 0, 1)]:
            v = composition.get(key)
            if not isinstance(v, (int, float)) or not (lo <= v <= hi):
                error(f"powerpoint.composition.{key} must be a number between {lo} and {hi}, got {v!r}")
                return

    writing = ppt.get("writing")
    if not is_template:
        if not writing:
            error("tokens.powerpoint.writing is missing")
            return
        for key, lo, hi in [("maxTitleLines", 1, 10),
                            ("maxWordsPerSlide", 1, 1000)]:
            v = writing.get(key)
            if not isinstance(v, int) or isinstance(v, bool) or not (lo <= v <= hi):
                error(f"powerpoint.writing.{key} must be a whole number between {lo} and {hi}, got {v!r}")
                return

    try:
        with zipfile.ZipFile(path) as z:
            if z.testzip() is not None:
                error(f"{display} is corrupt")
                return
            check_theme(z, ppt["theme"], ppt["fonts"])
            check_slides(z, allowed_fonts, allowed_colors)
            if is_template:
                # The templates are filler by design — that is what makes them
                # templates — so only a derived deck is checked for it.
                check_slide_order(z)
            else:
                check_leftover_filler(z)
                check_layout_distribution(z, composition)
                check_slide_copy(z, writing, read_deck)
    except zipfile.BadZipFile:
        error(f"{display} is not a valid .pptx (bad zip)")


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("-")]
    flags = {a for a in sys.argv[1:] if a.startswith("-")}
    if flags & {"-h", "--help"}:
        print(__doc__.strip())
        return
    unknown = flags - {"--read"}
    if unknown:
        print(f"  ✗ ERROR: unknown option {', '.join(sorted(unknown))} (see --help)")
        sys.exit(1)
    read_deck = "--read" in flags
    if read_deck and not args:
        print("  ✗ ERROR: --read applies to a deck; name the .pptx to check")
        sys.exit(1)

    with open(os.path.join(ROOT, "tokens.json")) as f:
        tokens = json.load(f)

    if not tokens.get("powerpoint"):
        print("  ✗ ERROR: tokens.json has no \"powerpoint\" section")
        sys.exit(1)

    if args:
        print("Validating deck(s) against tokens.json...")
        targets = [(os.path.abspath(a), False) for a in args]
    else:
        print("Validating PowerPoint templates against tokens.json...")
        targets = [(os.path.join(ROOT, p), True) for p in tokens["powerpoint"]["templates"]]

    for path, is_template in targets:
        validate(path, tokens, is_template, read_deck)

    print(f"\n{'─' * 50}")
    print(f"Results: {errors} error(s), {warnings} warning(s)")
    if errors:
        print("\nPowerPoint validation FAILED.")
        sys.exit(1)
    print("\nPowerPoint validation PASSED.")


if __name__ == "__main__":
    main()
