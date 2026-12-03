---
name: TriOpSecurity
description: Dark, full-width offensive-security site with one electric green and a chrome logo.
colors:
  ink-950: "#05070a"
  ink-900: "#0a0d10"
  ink-800: "#0f1317"
  ink-700: "#161b20"
  line: "rgba(170, 200, 160, 0.12)"
  accent: "#63d019"
  accent-soft: "#9be23c"
  text-heading: "#f8fafc"
  text-body: "#cbd5e1"
  text-secondary: "#94a3b8"
  text-tertiary: "#64748b"
  chrome-dim: "#aab3bb"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.75rem, 5.6vw, 6rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline-lg:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.55
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
rounded:
  sm: "2px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "32px"
  gutter-lg: "3.5vw"
  column-gap: "4vw"
  card: "24px"
  card-lg: "28px"
  section: "80px"
  section-lg: "112px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink-950}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink-950}"
  button-primary-hero:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink-950}"
    rounded: "{rounded.lg}"
    padding: "16px 28px"
  button-secondary:
    backgroundColor: "rgba(15, 19, 23, 0.6)"
    textColor: "#f1f5f9"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "10px 20px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "#e2e8f0"
    typography: "{typography.label}"
  card:
    backgroundColor: "rgba(15, 19, 23, 0.5)"
    rounded: "{rounded.xl}"
    padding: "{spacing.card}"
  icon-tile:
    backgroundColor: "rgba(22, 27, 32, 0.7)"
    textColor: "{colors.accent-soft}"
    rounded: "{rounded.lg}"
    size: "44px"
  status-badge:
    backgroundColor: "rgba(100, 116, 139, 0.1)"
    textColor: "{colors.text-body}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  nav-bar:
    backgroundColor: "rgba(5, 7, 10, 0.85)"
    height: "72px"
  nav-link-active:
    textColor: "{colors.accent-soft}"
---

# Design System: TriOpSecurity

## Overview

**Creative North Star: "The Lit Console"**

A near-black room with one green light on. The ground is ink (#05070a) washed by two fixed radial glows, one faint green from the top right and one deep green-charcoal from the top left, so the page never reads as flat black. Against it sit a chrome-silver logo, heavy Inter headings in near-white, and a single electric green that marks what to do next and what has been confirmed. Everything else is grey text and hairline lines.

The layout fills the screen. Content runs edge to edge on a laptop with fluid side gutters, capped only at 2200px on very wide monitors; there is no centred 1200px column. Sections alternate between open ink and slightly lifted ink-900 bands separated by hairlines, and lean on asymmetric two-column splits (7/5, 5/7, 4/8) with a 4vw gap rather than card grids.

Motion is reserved and one-directional: a one-time logo intro per browser session that hands off onto the navbar logo, then content that rises into place once as it enters the viewport. Nothing loops except the slow float of the hero emblem. Every animation is skipped entirely under reduced motion.

**Key Characteristics:**
- Near-black ink ground with fixed, low-opacity green radial glows.
- One accent (#63d019) for primary actions, active nav and validated states; a brighter lime (#9be23c) for green text and icons.
- Chrome-silver raster logo, never redrawn in type.
- Inter at heavy weights with tight negative tracking; JetBrains Mono only for technical strings.
- Full-width frame with fluid gutters and 4vw column gaps.
- Hairline borders (12% green-grey) carry structure; dashed borders mean "in development".

## Colors

A monochrome ink scale lit by a single electric green.

### Primary
- **Signal Green** (accent): fill of every primary button, the active-nav underline, the focus ring, the caret, the second line of the hero headline, and all glows (at 8 to 40% alpha). It is an action and confirmation color, not decoration.
- **Lime Readout** (accent-soft): green used as text or icon on dark: active nav label, icon-tile glyphs, "Validated manually", inline links, primary-button hover fill. Chosen over Signal Green wherever the green must read as small text.

### Neutral
- **Void Ink** (ink-950): page ground, intro backdrop, primary-button text, sample-finding report surface.
- **Night Ink** (ink-900): lifted section bands (at 40 to 60% alpha) and the footer.
- **Panel Ink** (ink-800): card and secondary-button fill, at 50 to 60% alpha with backdrop blur.
- **Raised Ink** (ink-700): icon tiles and hover fills on the mobile menu.
- **Hairline** (line): every border and divider. A green-tinted grey at 12% alpha, so lines feel part of the ground rather than drawn on it.
- **Heading White** (text-heading): h1 to h4.
- **Body Grey** (text-body): default body text set on `body`.
- **Secondary Grey** (text-secondary): ledes, descriptions, card copy.
- **Tertiary Grey** (text-tertiary): fine print, footnotes, mono metadata.
- **Chrome Dim** (chrome-dim): the intro tagline under the wordmark, matching the logo's metal.

### Status colors
Product status comes from one table (`STATUS_META` in `src/data/products.ts`): Available is emerald, In Testing is amber, In Development and Planned are slate. Each renders as a pill with a 10% tint fill, a 30% border, and a 6px dot. Severity in report examples uses a red 15% tint pill (High). These are semantic, never brand color.

### Named Rules
**The One Light Rule.** Green is the only hue in the brand. It marks the primary action, the current place, and the confirmed state. Do not introduce a second accent; status and severity colors exist only inside their badges.

**The Small Green Is Lime Rule.** When green is text or an icon under 20px, use Lime Readout (#9be23c); Signal Green is for fills, rules, rings and large display type.

## Typography

**Display Font:** Inter (with system-ui, -apple-system, Segoe UI, Roboto fallback), weights 400 to 800 loaded.
**Body Font:** Inter.
**Label/Mono Font:** JetBrains Mono (400, 500), for finding IDs, endpoints and step numbers only.

**Character:** One sans family doing all the work through weight and tracking: heavy, tightly tracked headings over relaxed grey body copy. Inter is the brand's existing face and was kept by explicit user choice; the overused-font detector finding for it is suppressed in `.impeccable/config.json`.

### Hierarchy
- **Display** (800, fluid 2.75rem to 6rem, line-height 1.02, -0.04em): the hero headline only, set as two masked lines.
- **Headline Large** (700, 2.25rem / 3rem / 3.75rem across breakpoints, -0.035em): inner-page h1 and the closing call-to-action heading.
- **Headline** (700, 1.875rem / 2.25rem / 3rem, -0.03em): section h2.
- **Title** (600, 1.25rem to 1.5rem, -0.02em): service rows and report finding titles.
- **Title Small** (600, 1.125rem, -0.01em): card and principle titles.
- **Body Large** (400, 1.125rem to 1.25rem, line-height 1.625): hero and page ledes, max 54 to 62ch.
- **Body** (400, 1rem / 15px in dense lists, line-height 1.625): descriptions, max 52 to 68ch.
- **Label** (500, 0.875rem): buttons, nav links, footer headings and links, fine print.
- **Mono** (400, 0.75rem to 0.875rem, tabular numerals): technical strings inside the report example.

All headings use `text-wrap: balance`.

### Named Rules
**The Heading Carries Itself Rule.** Section and page headings stand alone: no eyebrow, kicker or overline label above them. The `eyebrow` prop on SectionHeading and PageHeader is deprecated and renders nothing.

**The Tighter As Larger Rule.** Tracking tightens as size grows: -0.01em at card titles, -0.02em at titles, -0.03em at section heads, -0.035em at page heads, -0.04em at the hero.

## Layout

The page frame (`.container-page`) is full width with fluid gutters: 20px on phones, 32px from 640px, 3.5vw from 1024px, capped at 2200px. Tailwind's default `container` is not used.

Sections stack vertically at 80px padding, 112px from 1024px. Content inside a section splits asymmetrically on large screens (7/5 for intro statements and the closing CTA, 5/7 for the report example, 4/8 for principles, 4/6/auto for service rows) with a 4vw gap; below 1024px everything collapses to one column. Card grids, where used, run 1 / 2 / 3 columns with a 20px gap.

The hero fills the first viewport (100svh minus the 72px nav), splitting 1.1fr / 0.9fr between copy and a ringed emblem orb that sits above the copy on mobile.

Section separation is by hairline borders and alternating ink-900 bands, not by spacing alone. The navbar is fixed, transparent at the top and turning to 85% ink with backdrop blur and a hairline once scrolled past 8px.

## Elevation & Depth

Depth comes from tonal layering and light, not stacked shadows. Surfaces are translucent ink over the glowing ground, lifted slightly with backdrop blur; green glows sit behind focal points (hero emblem, page headers, closing CTA). Shadows are dark and low, used to seat a surface rather than float it.

### Shadow Vocabulary
- **Card seat** (`box-shadow: 0 1px 0 0 rgba(170,200,160,0.06) inset, 0 20px 40px -24px rgba(0,0,0,0.75)`): every card and the `.surface` utility. A top inner highlight plus a dark falloff below.
- **Accent glow** (`box-shadow: 0 0 0 1px rgba(99,208,25,0.28), 0 0 40px -8px rgba(99,208,25,0.4)`): hover state on interactive capability cards only.
- **Primary button seat** (`box-shadow: 0 10px 24px -14px rgba(0,0,0,0.9)`): under primary buttons.
- **Report sheet** (`box-shadow: 0 24px 48px -28px rgba(0,0,0,0.9)`): the sample-finding report panel.
- **Emblem glow** (`filter: drop-shadow(0 18px 40px rgba(99,208,25,0.38))`): the hero emblem.

### Named Rules
**The Glow Means Brand Rule.** A green glow appears only behind the logo emblem, behind headers and CTAs as a soft radial wash, or as a hover response. Never use it as a resting outline on content.

## Shapes

Gently rounded, never pill-shaped except for status. Cards and panels use 12px corners, buttons, icon tiles and inset boxes 8px, severity pills 6px, status badges and nav underlines are full pills, and the focus ring is 2px. Borders are 1px hairlines.

The hero uses two decorative geometries: a 64px measuring grid faded toward the edges by a radial mask, and concentric rings around the emblem built from a 1px green border plus two spread shadows. Page headers use a 40px faint grid (and an animated topography canvas on desktop).

### Named Rules
**The Dashed Means Unfinished Rule.** A dashed border marks something not yet released: the In Development status badge and in-development product cards. Solid borders are for everything shipped. Do not use dashed borders decoratively.

## Components

### Buttons
Confident, flat and green-or-ink.
- **Shape:** 8px corners, 500 weight (600 on primary), icon gap 8px.
- **Primary:** Signal Green fill, Void Ink text, dark seat shadow. Sizes: small (14px, 8px 14px), medium (14px, 10px 20px), large (16px, 12px 24px); the hero and closing CTA enlarge it to 18px text with 16px 28px padding and a leading mail icon.
- **Hover / Focus:** primary fill brightens to Lime Readout over 200ms; focus shows a 2px Signal Green ring offset 2px from the ink.
- **Secondary:** Panel Ink at 60% with a hairline border and near-white text; hover turns the border 50% green and text white. Paired beside the primary, usually with a trailing arrow.
- **Ghost:** text only, hover to Lime Readout.

### Chips (Status Badge)
- **Style:** full pill, 12px 500 text, 4px 10px padding, 6px leading dot, colors from `STATUS_META`.
- **State:** In Development uses a dashed slate border; other states are solid.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** Panel Ink at 50 to 60%, backdrop blur on `.surface`.
- **Shadow Strategy:** Card seat at rest; interactive cards lift 2px and turn the border 40% green on hover (capability cards also gain the Accent glow).
- **Border:** Hairline; dashed slate when the product is in development.
- **Internal Padding:** 24px, 28px from 1024px.
- **Icon tile:** 44px square, 8px corners, Raised Ink at 70% with a hairline border, Lime Readout icon at 20px.

### Navigation
Fixed 72px bar spanning the full frame: chrome wordmark logo left (36px, 44px from 640px), links centred with a 28px gap, small primary "Scope a test" button right. Links are 14px 500 Body Grey, hover white; the active link is Lime Readout with a 2px Signal Green underline that grows from the left. Below 1024px a menu button opens a full-width list of 16px rows with 8px corners, the active row tinted 10% green, and a full-width large primary button.

### Service Rows
The home services list is a ruled table, not cards: each row is a three-column grid (name, summary plus detail, arrow link) between hairlines with 28 to 32px vertical padding. Hover tints the row 2% white and turns the name and arrow Lime Readout.

### Sample Finding Report
A Void Ink panel with a slate border and the Report sheet shadow, mimicking a delivered finding: header with severity pill, mono finding ID and a Lime "Validated manually" check; then title, mono endpoint, numbered mono-indexed reproduction steps, and an inset Night Ink "Fix" box. It is labelled on the page as a made-up example.

### Logo Intro (signature)
Plays once per browser session (sessionStorage), never under reduced motion, skippable by click or `?nointro`. Over Void Ink with a centred green radial wash: a white spark (0 to 0.8s), the emblem outline drawn in Signal Green strokes (0.3 to 1.3s), the chrome emblem resolving with a light sweep (1.2 to 2.25s), the chrome wordmark wiped in left to right with a blur clearing (1.6 to 2.25s), then the Chrome Dim tagline. At 2.55s the wordmark flies 700ms (`cubic-bezier(0.7, 0, 0.2, 1)`) onto the navbar logo, which stays hidden until it lands, while the backdrop fades. The hero entrance waits for the hand-off.

### Motion
Entrances use GSAP: the hero headline lines rise from their masks (`expo.out`, 1.1s, 90ms stagger) with ledes fading up 18px; scroll reveals rise 24px over 0.7s (`power3.out`) when an element reaches 85% of the viewport; page headers fade up 18px with a decrypt effect on the title. State changes are 200 to 300ms color and transform transitions. Under `prefers-reduced-motion` no animation is registered and content stays at its natural visible state.

## Do's and Don'ts

### Do:
- **Do** keep Signal Green (#63d019) as the only brand hue: primary buttons, active nav, focus rings, confirmed states and glows.
- **Do** use Lime Readout (#9be23c) for green text and small icons on dark.
- **Do** run content in `.container-page`: full width with 20px / 32px / 3.5vw gutters, capped at 2200px.
- **Do** split sections asymmetrically (7/5, 5/7, 4/8) with a 4vw gap on large screens.
- **Do** separate sections with hairline borders (rgba(170,200,160,0.12)) and alternating ink-900 bands.
- **Do** mark unreleased products with a dashed border and the In Development badge.
- **Do** tighten heading tracking as size grows, down to -0.04em at the hero.
- **Do** gate every animation behind `prefers-reduced-motion: no-preference` and play each entrance only once.

### Don't:
- **Don't** put an eyebrow, kicker or uppercase overline label above headings.
- **Don't** wrap the page in a centred 1200px column.
- **Don't** add a second accent color or use status/severity colors outside their badges.
- **Don't** use dashed borders for anything that is not in development.
- **Don't** redraw the logo in type; use the supplied chrome wordmark and emblem artwork.
- **Don't** replay the logo intro within a session or start hero motion before it hands off.
