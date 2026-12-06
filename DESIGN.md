---
name: Vértice Advocacia & Consultoria
description: A low-lit study of dark stone and scale bronze; quiet, precise, discreet.
colors:
  scale-bronze: "#baa16d"
  scale-bronze-lit: "#d0b780"
  bronze-text: "#c8b488"
  bronze-pale: "#d6c69f"
  bronze-dim: "#a39169"
  dark-stone: "#111310"
  stone-raised: "#1a1d16"
  stone-card-top: "#1d2019"
  stone-card-bottom: "#151711"
  stone-frame: "#20221b"
  warm-ivory: "#eeeae0"
  ivory-soft: "#d2d0c2"
  ivory-dim: "#c1c0b4"
  sage-muted: "#9c9e93"
  sage-dim: "#8d9182"
  ink-on-bronze: "#161912"
  hairline: "#ffffff15"
  field-line: "#6b6e62"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(54px, 5.1vw, 76px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.024em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-1px"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "27px"
    fontWeight: 400
  quote:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "23px"
    fontWeight: 400
    lineHeight: 1.4
  lead:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.75
  body-compact:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.7
  ui:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
  note:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.2em"
  caption:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.18em"
  action:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    letterSpacing: "0.01em"
rounded:
  none: "0px"
  halo: "50%"
spacing:
  hairline-gap: "8px"
  inline: "24px"
  block: "28px"
  gutter: "40px"
  column-gap: "100px"
  section: "105px"
components:
  button-primary:
    backgroundColor: "{colors.scale-bronze}"
    textColor: "{colors.ink-on-bronze}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "18px 23px"
  button-primary-hover:
    backgroundColor: "{colors.scale-bronze-lit}"
    textColor: "{colors.ink-on-bronze}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.bronze-text}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "18px 23px"
  practice-card:
    backgroundColor: "{colors.stone-card-top}"
    textColor: "{colors.warm-ivory}"
    rounded: "{rounded.none}"
    padding: "35px 28px 24px"
  input-field:
    backgroundColor: "{colors.dark-stone}"
    textColor: "{colors.warm-ivory}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "13px 15px"
  contact-panel:
    backgroundColor: "{colors.stone-raised}"
    textColor: "{colors.warm-ivory}"
    padding: "105px 40px"
---

# Design System: Vértice Advocacia & Consultoria

## Overview

**Creative North Star: "O Gabinete Noturno"**

A study room in low light: dark stone walls, a brass lamp, a closed door. The system is built so the visitor feels they are in a private, attentive conversation rather than a showroom. Everything sits close to black and recedes. One warm metal, Scale Bronze, picks out what matters: the next step, the emphasized half of a headline, the index number of a principle.

Density is low and the pace is slow. Large classical serif headlines pair with a small, tightly-set sans for everything else. Sections are divided by hairlines and generous vertical space, not by boxes or color blocks. Ornament is limited to typographic glyphs (◇ ✦ ↗ ↓), a single sculptural illustration, and faint radial glows, as if lamplight were falling on a surface. Motion is a slow fade-in with a soft blur, never a bounce.

Precision carries the sense of luxury. Square corners, one-pixel lines, and type that is restrained in weight and generous in tracking. Nothing shouts, because the visitor arrives anxious and the room should lower their pulse.

**Key Characteristics:**
- Near-black, green-tinted stone ground with one warm bronze accent.
- Classical serif for statements, small tracked sans for information.
- Hairline dividers and square corners everywhere; no rounded UI.
- Depth comes from tonal layering and lamplight glows, not drop shadows.
- Headlines split in two, the second line set in bronze italic-weight `em`.

## Colors

A single-accent palette: dark green-black stones layered by a few lightness steps, warm ivory for reading, sage grays for secondary text, and Scale Bronze as the only voice.

### Primary
- **Bronze de Balança / Scale Bronze**: primary buttons, `em` emphasis in headlines, focus outlines, index numbers, icons, the left rule of pull quotes, text selection. Its lit variant is the primary button hover only. **Bronze Text** is the softer bronze for outline buttons, card links and header contact, where full bronze would compete with the primary CTA.

### Neutral
- **Pedra Escura / Dark Stone**: the page ground and the text color on bronze surfaces (via Ink on Bronze).
- **Stone Raised**: the contact section, the one full-bleed panel that marks the destination of the page. A blurred dark-marble photo sits under a ~84% Stone Raised veil: visible as soft material, never as a picture.
- **Stone Card** (top to bottom gradient at 145°): practice cards, a barely perceptible slab.
- **Stone Frame**: the frame behind the office photograph (a door ajar) in "O escritório".
- **Warm Ivory**: headlines and primary text. Never pure white.
- **Ivory Soft**: form labels and the pull quote.
- **Ivory Dim**: navigation links and the labels of the contact details.
- **Sage Muted**: body paragraphs, descriptions, secondary copy.
- **Sage Dim**: placeholders, footer fine print, card index numbers (≥4.5:1 on cards).
- **Bronze Pale / Bronze Dim**: the header contact link and wordmark caption (pale), and other low-key captions (dim).

Every color above is a `:root` custom property in `styles.css`. Only glow, veil and wash effect values stay literal.
- **Hairline**: every divider and resting border (white at ~8% alpha).
- **Field Line** (`--field-line`, #6b6e62): the resting border of inputs, select and textarea. It holds 3:1 against the contact panel (WCAG 1.4.11), so the field edge never disappears on the texture.

### Named Rules
**The Single Lamp Rule.** Scale Bronze is the only chromatic color. It marks emphasis and action and covers well under 10% of any viewport. If a second accent seems necessary, use a bronze tint or a tonal stone step instead.

**The No Pure Extremes Rule.** There is no `#000` and no `#fff` as surface or text. The ground is green-black stone, the ink is warm ivory, and white appears only as a low-alpha hairline.

## Typography

**Display Font:** Cormorant Garamond (with Georgia, serif)
**Body Font:** DM Sans (with Arial, sans-serif)

**Character:** An engraved, classical serif at regular weight carries the statements. A neutral geometric sans, set small, carries the facts. The contrast reads as tradition in the voice and clarity in the detail.

### Hierarchy
- **Display** (400, clamp 54–76px, line-height 1.05, tracking −0.024em): the hero headline only, broken into short stacked lines.
- **Headline** (400, 48px, 1.12, −1px): section titles, always two lines with the second in bronze `em`. The contact headline goes up to 53px and the FAQ down to 42px. On mobile both sit around 39–43px.
- **Title** (400, 25–29px): practice card names and principle titles.
- **Quote** (400, 23px, 1.4): the pull quote beside a large bronze opening mark.
- **Lead** (400, 17px, 1.7, max ~29em): the hero description (16px on mobile).
- **Body** (400, 16px, 1.75, sage muted, max ~26–34em): section paragraphs. Form inputs also sit at 16px, which avoids iOS zoom.
- **Body Compact** (400, 15px, 1.7): card descriptions, principle text, FAQ answers, section-heading asides.
- **UI** (400, 14px): nav, labels, text links, assurance lines, footer tagline.
- **Note** (400, 13px, 1.6): form note, hero caption, card links, art caption, back-to-top.
- **Label** (500, 12px, tabular numerals): index numbers on the principles only (practice cards carry no ordinal: the areas are not a sequence).
- **Caption** (400, 11px, tracking 0.14–0.18em, uppercase): purely decorative captions (brand subline). Never essential information.
- **Action** (600, 14px, tracking 0.01em): button text, paired with an 18px arrow glyph at weight 400.

Headings use `text-wrap: balance` and paragraphs use `text-wrap: pretty`. Body paragraphs carry no hard `<br>` breaks. Measure comes from `max-width` in `em`. Both families are self-hosted from `public/fonts/` (Cormorant Garamond 400 roman + italic; DM Sans variable 400–600) with `font-display: swap`, size-adjusted local fallbacks, and preloads for the two Latin files.

### Named Rules
**The Two-Line Headline Rule.** Section headlines state a plain fact on line one and resolve it in bronze `em` on line two ("Mais que processos. / *Pessoas e histórias.*"). Keep the serif at weight 400. Emphasis comes from color, never from bold.

**The Floor Rule.** Running copy starts at 15px and functional text never goes below 13px. Nothing on the page is smaller than 11px, and 11px is reserved for decorative tracked captions. Light-on-dark text gets extra leading (1.7–1.75), not extra weight.

## Layout

Content sits in a 1240px container with 40px side padding, and sections are spaced by 105px of vertical padding (75px at ≤1000px, 65px at ≤700px). The header and hero widen to 1440px with 7% side padding. Most sections are a two-column 1:1 grid with a 100px gap (80px in the FAQ). Practice areas use a three-column grid with a 20px gap. The contact section breaks out to full bleed, keeping its content aligned to the container through `max(40px, (100vw − 1160px)/2)` inline padding.

Breakpoints:
- **≥1600px:** the hero gets taller.
- **≤1000px:** gaps shrink and h1 drops to 60px.
- **≤700px:**
  - every grid becomes one column;
  - the nav collapses into a bordered toggle that drops a full-width panel;
  - the header CTA hides;
  - the office photo becomes a 16:9 band without overlay text;
  - side padding becomes 24px.

Anchor scrolling is smooth, with a 100px scroll padding (25px on mobile).

## Elevation & Depth

The system is flat and tonally layered. Surfaces separate by a step in stone lightness (dark stone → card → raised → frame) and by hairline borders, never by drop shadows on UI. Atmosphere comes from large, low-alpha radial gradients of olive and bronze, placed off-center like lamplight on a wall. Real shadows exist only inside illustrations and photographs: the scales SVG's drop shadow and the light already in the photos.

### Named Rules
**The Lamplight Rule.** Depth is light, not lift. To make an area feel important, warm it with an off-center radial glow (≤20% alpha) or raise its stone one step. Don't add a box-shadow.

**The Motion-as-State Rule.** Elevation changes only on interaction: buttons rise 2px and cards rise 6px on hover, over 0.2–0.25s. Nothing floats at rest. The one authored exception is the hero's vértice mark (see Signature): an entrance where the two beams descend and meet, the vértice ignites and the halo opens (about 2s, once), then a slow lamplight sweep down the beams every 12s that pauses off screen, and on a fine pointer a lean of a few degrees toward the cursor. Under reduced motion the mark is simply there.

## Shapes

Every UI corner is square: buttons, cards, inputs, panels and the mobile menu all use 0px. The only curves are the hero's concentric halo rings and the meeting-point circles of the vértice mark illustration. Borders are one pixel: hairline at rest and bronze at roughly 47% alpha on hover or focus. A vertical 1px bronze rule anchors pull quotes.

## Components

Contained and precise: square forms, one-pixel lines, minimal travel.

### Buttons
- **Shape:** square corners (0px), 1px bronze border.
- **Primary:** Scale Bronze fill and Ink on Bronze text, 14px/600, padded 18×23px. The label sits left and its direction arrow (↓ in-page, ↗ for WhatsApp) sits right, split by `space-between` with a 34px gap. Full width inside the form.
- **Hover / Focus:** the fill lightens to Scale Bronze Lit and the button lifts 2px over 0.2s. Focus shows a 2px bronze outline offset 6px.
- **Outline:** transparent fill with the same bronze border and Bronze Text. Hover adds a ~8% bronze wash.
- **Text link:** bronze 14px text with a trailing 18px direction arrow and a 30px gap, no underline.

### Cards / Containers
- **Corner Style:** square.
- **Background:** Stone Card gradient (145°, top to bottom).
- **Shadow Strategy:** none (see Lamplight Rule).
- **Border:** hairline at rest, bronze at ~47% alpha on hover, with a 6px lift.
- **Internal Padding:** 35px top, 28px sides, 24px bottom.
- **Anatomy:** a full-bleed 3:2 still-life photograph on top, separated by a hairline. It zooms to 1.03 over 0.6s on hover, inside the card's clipped edge. Below it, a head row holds the bronze line icon on the left and the index number on the right in Sage Dim. The icon is 42px, authored inline SVG on a 32-unit grid, 1.15 stroke, round caps and joins, `currentColor`. Then come the serif title, the muted body, and a footer row split by a hairline holding "Saiba como podemos ajudar" and a ↗.

### Inputs / Fields
- **Style:** 1px white-12% border, Dark Stone at ~53% alpha behind, square corners, 13×15px padding, 16px text. Labels sit above in Ivory Soft. Optional hints are in Sage Muted.
- **Focus:** the border turns Scale Bronze and a 1px inset Scale Bronze ring doubles it, with no outer glow and no outline. Invalid fields switch to a dashed Bronze Lit border, and their error line starts with a bold "Atenção:".
- **Select:** uses `color-scheme: dark` so the native dropdown matches.
- **Status:** an `aria-live` line in bronze below the button. If the WhatsApp tab cannot open, a bronze text link to the same conversation appears beneath it.

### Navigation
- **Desktop:** a 110px header with a hairline base. The wordmark sits left: a serif "VÉRTICE" with 5px tracking, a bronze "V" crossed by a slanted rule, and a tiny tracked sans subline. Links are 14px in Ivory Dim and turn bronze on hover; the link of the section in view carries `aria-current` and stays bronze. Once the page scrolls, the header sticks, compacts to 76px (a matching bottom margin keeps the page still), hides while scrolling down and returns on scroll up. The CTA on the right is underlined with a bronze hairline.
- **Up to 960px:** the hamburger menu replaces the inline links (they no longer fit beside the wordmark). On phones the header is 86px. A square toggle with a bronze-tinted border opens a full-width stone panel with stacked links. It closes on Escape, on link click and on a tap outside it. On phones a fixed contact bar appears mid-page and steps away near the contact section and the footer.

### FAQ Accordion
Native `<details>` rows divided by hairlines, with the question at 16px. On desktop the heading column is sticky and ends with a quiet line and a link to the form. A bronze "+" rotates 45° into "×" when open. Answers are muted body text.

### Principles List
Rows divided by hairlines. A tiny bronze index ("01") sits left of a serif title and muted body.

### Signature: Vértice and Halo
The hero's mark (`.vertex-mark`) is drawn from the wordmark, not from legal clip art. Two tapered bronze beams descend and meet at a single point, the *vértice*: the visitor's question and the office's answer meet there. A thin bronze stroke runs parallel to the right beam, echoing the hairline across the logo's V. A small lit dot and a hairline ring mark the meeting point, and faint guide lines continue past it to a horizon hairline. Behind it sit concentric hairline halo rings and a soft bronze radial glow. There are no captions around it. It fades in over 1.2s with a 4px blur and stays fully visible under reduced motion. Do not bring back scales of justice, gavels or columns as the signature: they belong to every competitor.

## Do's and Don'ts

### Do:
- **Do** keep Scale Bronze as the only accent and reserve the filled bronze button for the single primary action in view.
- **Do** write section headlines as two lines, plain then bronze `em`, in Cormorant Garamond at weight 400.
- **Do** separate content with 1px hairlines and space. Separate surfaces with a stone lightness step.
- **Do** use square corners on every UI element.
- **Do** open each section directly with its headline; there are no eyebrows or kickers above headings.
- **Do** draw icons as inline SVG line art in the card-icon style; typographic glyphs are reserved for ornament.
- **Do** pair actions with arrow glyphs set larger and lighter than their labels, and let the glyph say where the action goes: ↓ further down the page, ↑ back to the top, ← back to the site, → to another page, ↗ only when leaving the site (WhatsApp).
- **Do** keep imagery and illustrations low-key: dark ground, a single warm light, bronze highlights. Photographs are still lifes and empty interiors on dark walnut and stone, with no people. Card photos share the same desk, light and angle. Sources live in `design/imagens-originais/`, and served WebP files live in `public/images/`.
- **Do** honor `prefers-reduced-motion`: content must be visible without animation.

### Don't:
- **Don't** use pure black or pure white, saturated colors, or a second accent hue.
- **Don't** round corners or add pill shapes; the halo rings are the only circles.
- **Don't** add drop shadows to cards, buttons, or panels; use the Lamplight Rule instead.
- **Don't** bold the serif. Emphasis is bronze color, not weight.
- **Don't** set running copy below 15px, functional text below 13px, or anything below 11px.
- **Don't** add celebratory, flashy, or bouncy motion; transitions stay at 0.2–0.25s, and entrances are slow fades. The vértice mark's sequence is the only choreographed motion on the page; don't add a second one.
