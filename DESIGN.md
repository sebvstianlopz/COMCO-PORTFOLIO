---
name: COMCO Portfolio
description: COMCO's portfolio as a warm editorial deck of cream pages, red slides and photo prints.
colors:
  cream: "#f3ede4"
  cream-2: "#ebe3d7"
  paper: "#fbf8f3"
  ink: "#1d1c1b"
  ink-2: "#5e5751"
  comco-red: "#b3201f"
  comco-red-hover: "#9c1b1a"
  comco-red-2: "#a11c1b"
  burgundy: "#6e1716"
  burgundy-2: "#5f1312"
  on-red: "#f8f1e8"
  error: "#a3161b"
  error-on-slide: "#ffd9cf"
  line: "rgb(29 28 27 / 0.14)"
  line-strong: "rgb(29 28 27 / 0.32)"
  veil: "rgb(29 28 27 / 0.06)"
typography:
  poster:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "min(31vw, 40svh)"
    fontWeight: 400
    lineHeight: 0.875
    letterSpacing: "-0.005em"
  display:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, 1.6rem + 7vw, 7.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.002em"
  headline:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, 1.7rem + 5.2vw, 6.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.002em"
  headline-2:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 1.5rem + 3.4vw, 4.6rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.002em"
  title:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 1.2rem + 0.9vw, 1.9rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.05rem + 0.45vw, 1.4rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
  micro:
    fontFamily: "Schibsted Grotesk Variable, Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
  script:
    fontFamily: "Great Vibes, cursive"
    fontSize: "0.62em"
    fontWeight: 400
    lineHeight: 0.6
    letterSpacing: "0em"
rounded:
  tile: "3px"
  field: "0.75rem"
  panel: "1.25rem"
  bubble: "2.2rem"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 0.6rem + 3vw, 3.5rem)"
  section: "clamp(5.5rem, 3rem + 9vw, 10rem)"
  max: "1440px"
  measure: "64ch"
components:
  button-primary:
    backgroundColor: "{colors.comco-red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.35rem 0.35rem 1.4rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.comco-red-hover}"
    textColor: "{colors.on-red}"
  button-primary-on-slide:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.comco-red}"
    rounded: "{rounded.pill}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.35rem 0.35rem 1.4rem"
    height: "3.25rem"
  button-light:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
  pill-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "2.75rem"
  chip-selected:
    backgroundColor: "{colors.comco-red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.pill}"
  input-text:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
  print:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.tile}"
    padding: "clamp(5px, 0.6vw, 9px) clamp(5px, 0.6vw, 9px) clamp(16px, 1.8vw, 26px)"
  panel-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  closing-bubble:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.bubble}"
---

# Design System: COMCO Portfolio

## Overview

**Creative North Star: "The Warm Editorial Deck"**

The site reads as COMCO's own presentation deck brought to the web. Pages are cream stock with a faint paper grain. Whole sections turn into COMCO red or burgundy slides that invert everything inside them. Display type is Anton set uppercase at poster scale, and the work is laid on the page as photo prints with a paper border, a slight tilt and a warm table shadow. Every route ends in a conversation, carried by the wordmark's speech bubble and its three "typing" dots.

Density is generous and slide-like: one idea per section, large type, few elements, a lot of cream. Colour carries the structure (cream page, red slide, cream card inside the slide), so ornament stays light. The system rejects the category default of a dark agency hero with a showreel, an eyebrow label over a giant slogan, and rows of equal hover-zoom cards.

All imagery is the client's own work. Every raster in `src/assets/media/` is currently a low-resolution stand-in cropped from slide thumbnails of the client's Canva deck "PORTFOLIO COMCO EN" (`source/canva-slides/`), listed as `temporary` in `src/data/media-status.ts` and shown with the stand-in treatment described under Components. The media is the client's intellectual property, as the site notice states. No generated or stock imagery is used anywhere, and none should be added.

**Key Characteristics:**
- Cream pages, COMCO red and burgundy slides, ink type; colour roles are semantic and flip per slide.
- Anton uppercase at poster scale; Schibsted Grotesk for everything read; one Great Vibes script word per heading.
- Photos as tilted paper prints that drop into place and lift on hover.
- The three-dot speech bubble as the recurring mark: wordmark, buttons, menu glyph, poster "O", closing bubble.
- Calm motion that switches off entirely under reduced motion.

## Colors

A warm, near-monochrome paper palette with one loud brand red used in whole slabs rather than small accents.

### Primary
- **COMCO Red** (#b3201f): the brand. Fills whole slides (`.slide--red`), the primary button and selected chips on cream, the poster word, the scroll rule and the text caret. 5.9:1 against cream.
- **Pressed Red** (#9c1b1a): hover state of the primary action on cream.
- **Slide Red Shade** (#a11c1b): secondary surface (`--c-bg-2`) inside a red slide.

### Secondary
- **Burgundy** (#6e1716): the deeper slide (`.slide--burgundy`), used where a second slide colour is needed so two red sections do not run together. Its shade (#5f1312) is the secondary surface inside it.

### Neutral
- **Cream** (#f3ede4): the page ground and the primary action colour inside slides.
- **Cream Shade** (#ebe3d7): secondary surface on cream, media placeholders, sent-confirmation boxes.
- **Paper** (#fbf8f3): print borders, form panels and paper cards; one step lighter than the page so it reads as stock laid on it.
- **Ink** (#1d1c1b): all text and the ghost/light button on cream.
- **Muted Ink** (#5e5751): secondary text, inactive nav. 6.6:1 on cream.
- **On-Red** (#f8f1e8): text on red and burgundy slides.
- **Lines**: ink at 14% (`line`) and 32% (`line-strong`) for hairlines, dividers, ghost borders; ink at 6% (`veil`) for hover fills. On slides the same roles use on-red at 22%, 45% and black at 8%.
- **Error** (#a3161b on cream, 6.4:1; #ffd9cf on slides).

### Named Rules
**The Slide Flip Rule.** Components never name a palette colour directly; they read semantic roles (`--c-bg`, `--c-bg-2`, `--c-paper`, `--c-fg`, `--c-muted`, `--c-line`, `--c-line-strong`, `--c-accent`, `--c-action`, `--c-action-hover`, `--c-on-action`, `--c-error`, `--c-veil`). A section becomes a slide by adding `.slide--red` or `.slide--burgundy`, which redefines those roles, and returns to ink inside it with `.slide--cream` or `.panel--paper`. On a slide the primary action becomes cream with red text.

**The Whole-Slab Red Rule.** Red appears as entire slides, the primary action and a few small marks (script word on cream, scroll rule, caret, selection). It is not used for decorative borders, tinted cards or gradients.

## Typography

**Display Font:** Anton (with Arial Narrow, sans-serif)
**Body Font:** Schibsted Grotesk Variable (with system-ui, sans-serif)
**Script Font:** Great Vibes (cursive), one word per heading only

**Character:** a tall condensed poster face shouting in uppercase, a sturdy contemporary grotesk doing the talking, and one handwritten word that makes each heading sound like a person wrote it.

### Hierarchy
- **Poster** (Anton 400, `min(31vw, 40svh)`, line-height 0.875): the Home opening only; "COMC" plus the bubble "O" in COMCO red.
- **Display** (Anton 400 uppercase, `clamp(3.4rem, 1.6rem + 7vw, 7.5rem)`, 0.9): section heads on Home; the closing "Let's talk." runs larger at `clamp(5rem, 2rem + 13vw, 13rem)`, 0.82.
- **Headline / H1** (Anton 400 uppercase, `clamp(3rem, 1.7rem + 5.2vw, 6.5rem)`, 0.9): page titles.
- **Headline / H2** (Anton 400 uppercase, `clamp(2.4rem, 1.5rem + 3.4vw, 4.6rem)`, 0.9): section titles. Card, event, brand-list and next-project titles also use Anton uppercase at their own clamps.
- **Title / H3** (Schibsted 600, `clamp(1.4rem, 1.2rem + 0.9vw, 1.9rem)`, 1.15, -0.015em): sub-heads inside sections.
- **Lead** (Schibsted 400, `clamp(1.15rem, 1.05rem + 0.45vw, 1.4rem)`, 1.5, max 46ch): the line under each section head.
- **Body** (Schibsted 400, 1.0625rem, 1.6, measure 64ch).
- **Label** (Schibsted 600, 0.9375rem): buttons, language switch, form labels. Buttons sit at 1rem.
- **Micro** (Schibsted 500, 0.8125rem): card tags, the "preview" tag on stand-in media.
- **Script** (Great Vibes 400, 0.62em of its heading, line-height 0.6, rotated -4deg, `--c-accent`).

### Named Rules
**The One Script Word Rule.** Great Vibes appears only as a single word set inside a heading, through the `ScriptHead` component (`s` = script word, `m` = main line) or the poster's "Portfolio". Both parts live in the same heading element so it reads as one phrase. Never in body text, labels, buttons or navigation. This was pinned by the user from the mood references.

**The Uppercase Is Anton Rule.** Uppercase is reserved for Anton display text. Schibsted is always sentence case; there are no letter-spaced uppercase labels.

## Layout

Content sits in `.wrap`: full width up to 1440px, centred, with a fluid gutter `clamp(1.25rem, 0.6rem + 3vw, 3.5rem)`. Sections and slides breathe with `clamp(5.5rem, 3rem + 9vw, 10rem)` of vertical padding, so each reads as one deck slide.

Section heads use a two-column split from 960px (`1.2fr 1fr`, bottom-aligned): the Anton/script head on the left, the lead on the right. Featured projects alternate text and print collage (`1fr 1.15fr`, flipped every other row) from 900px. Lists are ruled with `line-strong` hairlines rather than boxed. A thin 2px scroll rule at the left edge fills in `--c-action` with reading progress; it hides below 860px. The header is transparent at the top of the page and forms a cream pill once the page scrolls.

## Elevation & Depth

Depth is physical and warm: things on the page are paper on a table. The page itself is flat, with a fixed SVG noise grain at 7% opacity (multiply) so cream reads as stock. Shadows are tinted brown, never grey, and belong to prints, paper panels, the floating WhatsApp button and the closing bubble. The header pill uses a frosted cream backdrop (`blur(16px) saturate(1.2)`) instead of a shadow.

### Shadow Vocabulary
- **Print** (`box-shadow: 0 1px 1px rgb(60 30 20 / 0.08), 0 14px 28px -14px rgb(60 30 20 / 0.38)`): prints and paper form panels at rest.
- **Lift** (`box-shadow: 0 2px 2px rgb(60 30 20 / 0.08), 0 26px 44px -20px rgb(60 30 20 / 0.45)`): a print on hover, the floating WhatsApp button and its label.
- **Bubble** (`box-shadow: 0 24px 50px -30px rgb(40 0 0 / 0.55)`): the closing speech bubble on a red slide.

### Named Rules
**The Table Shadow Rule.** Only objects that are physically "laid down" (prints, paper panels, the bubble, the floating button) cast shadows, and every shadow is warm brown and soft. Text, slides, buttons and cards on slides stay flat.

## Shapes

Mostly round-ended and soft: pills for every action, circles for icon wells and the menu glyph, a 1.25rem radius for panels and featured cards, 0.75rem for form fields, and a near-square 3px for photographs so prints keep a crisp photographic edge. The speech bubble (solid circle with a lower-left tail and three dots) is the system's signature silhouette; the WhatsApp button echoes it with `border-radius: 50% 50% 50% 14%`.

## Components

### Buttons
Tactile pills with a button-in-button icon well.
- **Shape:** full pill (999px), min-height 3.25rem (3.75rem large), padding 0.35rem with 1.4rem on the label side.
- **Primary:** `--c-action` fill (COMCO red on cream, cream on slides) with `--c-on-action` text. The trailing circle (2.6rem, 3rem large) carries the three dots, which breathe slowly at rest and "type" (staggered 3px hop) on hover and focus.
- **Ghost:** transparent, 1px `line-strong` border, arrow icon in a `veil` circle; border firms to ink on hover.
- **Light:** ink fill, cream text.
- **States:** icon well nudges right and scales 1.05 on hover; press scales to 0.98 with `--ease-press`; focus is a 2px currentColor outline, 3px offset.

### Pills, Chips and Filters
- **Pill links / filters / chips:** 2.75rem tall, 1px `line-strong` border, muted text; on hover the border and text go to ink. Selected filters and chips (`aria-pressed`, `:checked`) fill with `--c-action`.
- **Card tags:** micro text, 1px border, pill radius, muted.

### Prints (signature)
The `Print` component lays a photo on the page. A `.print-wrap` carries `--tilt` (degrees) and `--i` (stagger index); the inner `.print` has a paper border (thicker at the bottom, like a polaroid), the Print shadow, and `rotate(var(--tilt))`. On hover of its link it straightens to 40% of its tilt, lifts 6px and takes the Lift shadow. It reveals with the `drop` entrance. While a source is `temporary`, the print is capped at about 4x the source width so a stand-in is never stretched far.

### Media (stand-in treatment)
`Media` renders through Astro's image pipeline (webp). While `statusOf(key)` is `temporary`, it adds a light blur scaled to how far the image is stretched (up to 3px), a fine overlay grain, and optionally a small "preview" pill tag. Swapping a file for the original and marking it `final` removes the treatment with no layout change.

### Paper Panels and Featured Cards
- **Corner:** 1.25rem. **Background:** `--c-paper` (form panel) or `.slide--cream` (featured cards on the red slide). **Shadow:** Print on the form panel; featured cards are flat. **Padding:** `clamp(1.25rem, 3.5vw, 2.75rem)` to `clamp(1.5rem, 3.5vw, 3.5rem)`.

### Inputs / Fields
- **Style:** 1px `line-strong` border, 0.75rem radius, on the paper panel.
- **Hover:** border to muted ink. **Focus:** border to ink plus a 3px red halo (`0 0 0 3px rgb(179 32 31 / 0.16)`).
- **Error:** `aria-invalid` border in `--c-error`, with an error summary box outlined in the same colour. Caret is COMCO red.

### Navigation
Fixed header with the wordmark (118px) and Schibsted 500 links in muted ink; hover fills `veil`, the current page is ink with an underline. Transparent at the top, a frosted cream pill on scroll; on pages that open on a red slide it starts inverted. Below the breakpoint, a circular button holding the three dots opens a full-screen red-slide menu with large Anton links. A bordered pill toggles EN/ES.

### Wordmark and the Three-Dot Bubble (signature)
The SVG wordmark, redrawn from COMCO's logo (`source/owner/logo-marble.jpg`): thin round C and O, a square M with a shallow notch, C, then a solid oval speech bubble with three dots. It recurs throughout: header mark, ghosted at 6% behind the closing slide, the poster "O" on Home with breathing dots, the primary button icon, and the menu glyph. In the closing red slide (`CtaBand`) a paper bubble types the visitor's first line when it scrolls into view, with a red caret; it links to the contact form with that line pre-filled.

### Brand Marquee
A slow (70s) horizontal band of brand names in Anton uppercase separated by small dots, with a circular pause/play button (`aria-pressed`). It runs only while the band is on screen (`.band.is-live`, set by an IntersectionObserver), and starts paused under reduced motion.

### Work Reel (React island)
The Work page is the reel and nothing else: the page title, then `CursorReel` (`src/components/ui/cursor-reel.tsx`, a shadcn-style React component, adapted: it sets `--enter` on each frame so the image settles from scale 1.08 as the frame takes the screen, and draws a column of seven progress dots on the right edge from 768px up), then the closing band. Seven full-screen frames in this order: Social media, Monarca Fitness, Photography, Brand activations, Video & reels, Events, Design. Five are discipline frames and two are client frames, each client placed after the kind of work it shows. The page title is pinned and the first frame slides over it. Each frame slides up over the last, which drifts back and dims; the caption rides the pointer (Anton, with a soft text shadow) and touch screens park it at the left gutter. A discipline frame's caption is the discipline name and a one-line description, and its right-edge tag names the project it opens (Social media to Hospitality & food, Photography to Portraits, Video & reels to Event recaps, Events to Artists & live shows, Design to Design). A client frame's caption is the project name and a one-line description, its tag lists the project's disciplines (from `src/data/projects.ts`), and it opens that project (Monarca Fitness, Brand activations). Every project is reachable from the reel. Frames are colour slides (red, burgundy, ink; no two neighbours share one) with three tilted prints, built by `npm run reel` because the stand-ins are too small to fill a screen; a frame can become one real photo once originals arrive. Tailwind (utilities only, no preflight, scanning `src/components/ui` only) is loaded by the Work page alone; overrides live in `WorkIndex.astro`.

### WhatsApp Links
Every WhatsApp entry point (floating bubble, closing pills, contact panel, footer) renders only when `waReady` in `src/config/site.ts` is true, which is false while the number is a placeholder. Email (`mailto`) is always present.

### Motion
One idea carries all of it: **the deck turns its slides.** Pages and the red and burgundy sections behave like slides laid on a table, photos are dealt like prints, and headings are written and set. Only `transform` (and the individual `translate`, `rotate` and `scale` properties), `opacity`, `clip-path` and `mask-position` animate. Easing comes from four tokens: `--ease-out` cubic-bezier(0.16, 1, 0.3, 1) for arrivals, `--ease-in-out` (0.65, 0, 0.35, 1) for departures, `--ease-press` (0.32, 0.72, 0, 1) for presses, and `--ease-pop` (0.34, 1.56, 0.64, 1), kept for the hero's "O" bubble and the 404 digits.

- **Page change:** the old page sinks back (scale 0.97, opacity 0.6, 300ms `--ease-in-out`) while the new one wipes up over it from the bottom edge (`clip-path: inset(100% 0 0 0 round 2rem)` to none, 650ms `--ease-out`). The header has its own `view-transition-name` and stays put. A Home card's cover print morphs into the project hero (`cover-<slug>`, one element per page).
- **Slides arrive:** sections marked `data-slide` open from a rounded card to full bleed (`inset(5% 3% 0 3% round 2.5rem)` to none) over the first 45% of their entry, scrubbed with scroll. Once fully open they get `is-open` and drop the clip.
- **Headings are written and set:** `ScriptHead`'s script word is written in by a mask sweep (900ms), then the Anton words rise from a clipped baseline (700ms, 60ms per word). `Words.astro` gives project titles and the closing band's giant word the same rise. Words stay one heading for screen readers.
- **Reveal variants** (`data-reveal`, triggered once by the observer in `src/scripts/motion.ts`): default rise (18px, 900ms, no blur); `clip`; `drop` (prints dealt from a counter-tilt); `head`; `wipe` (the clip sits on the child, so the observer still sees the element, and ends at `clip-path: none` so stretched links stay clickable); `tilt` (phones lift from `rotateX(10deg)`); `pop` (scale 0.9 to 1); `draw` (the footer wordmark).
- **Home hero:** once per visit (sessionStorage `comco:hero`), C-O-M-C rise letter by letter, the "O" bubble pops and starts typing, the script line writes in, the three prints are dealt, then the title and buttons. Later visits get a 300ms fade (`.hero--seen`). On screens at least 860 by 640 the hero is pinned and the red band slides over it while the poster word recedes (scale 0.94, opacity 0.45), driven by the progress of Selected work's entry.
- **Footer wordmark:** the strokes draw in (`pathLength=1`, dash `1 2`), the bubble scales in, the dots type twice and stop.
- **Section moments:** featured cards scale in (0.96 to 1) and their prints drift at three depths; on fine pointers the prints fan out on hover. Home service rows wipe in and draw a red underline on hover. The "Why" rules draw across. Phone feeds scroll themselves slowly while on screen and pause on hover. The closing bubble springs from its tail and the ghost wordmark drifts. Project galleries drift by column, and the next cover slides in and settles. On Services the pill bar sticks under the header (following it when it tucks away) and marks the pillar being read with `aria-current`, and each pillar print straightens mid-screen. On About the two prints spread apart, the macro print grows while the micro one shrinks, and the brand names light up in turn.
- **Feedback:** contact chips press to 0.97 and fill from the centre; Send swaps its label to "Opening your email…" with a check, then reverts after 4s; the error summary shakes once (±4px, 300ms); contact pills pop in. The phone menu grows as a circle out of the dots button (500ms open, 300ms close). The brand marquee speeds up to 3x with scroll velocity and glides back.
- **404:** the digits drop in with `--ease-pop` and the small wordmark keeps typing.
- **Scroll-linked effects** are driven by a small script, `src/scripts/scrub.ts`, not CSS scroll timelines. Each entry names its elements, a range (`cover` or `entry` percentages, as in the CSS named ranges, or `top` for the Work title) and optionally the element whose position drives it. The script writes `--p` (0 to 1) and `--pm` (0 at both ends, 1 mid-range) on the element; the CSS turns them into movement with `calc()` and a `var(--p, <rest>)` default, so the page reads correctly before the script runs. Only elements near the screen are updated (IntersectionObserver, 25% margin), once per frame, reading every position before writing. This works in every browser and creates no Animation objects, so pages come to rest.
- **Loops settle:** ambient loops are finite. The primary button's dots breathe twice, the hover dots type three times, the hero "O" and the footer and 404 wordmarks type a few rounds, the Contact hop runs three times, and the closing bubble's caret blinks while it types, then three times more. The brand marquee and the phone feeds are the only endless loops, and they run only while on screen (the marquee keeps its pause button; the feeds pause on hover).
- **Deep links:** a URL with `#id` lands on that section (honouring its `scroll-margin`) instead of being reset to the top.
- **Reduced motion:** every new effect sits inside `prefers-reduced-motion: no-preference`. Under `reduce`, content shows at rest, nothing moves, scrubs or loops (the scrub script does not start), the page change is a short crossfade and the menu fades. What carries meaning stays: the chip fill, the Send status, the active pill and the error colour.

## Do's and Don'ts

### Do:
- **Do** build sections as slides: cream by default, `.slide--red` or `.slide--burgundy` for emphasis, and let the semantic roles flip the content.
- **Do** set section heads with `ScriptHead`: one Great Vibes word plus an Anton uppercase line in the same heading.
- **Do** show photos through `Print` with a small tilt (roughly -4deg to 4deg) and a stagger index, and keep stand-ins capped at about 4x their source width.
- **Do** end each page in a conversation: the red closing slide with the typing bubble, a primary button, and email (plus WhatsApp once `waReady`).
- **Do** use the client's own work only, recorded in `src/data/media-status.ts` with its status.
- **Do** keep every animation behind `prefers-reduced-motion: no-preference`, make ambient loops finite, and give any endless loop a pause control and run it only while on screen.

### Don't:
- **Don't** use a dark agency hero with a showreel, an eyebrow label over a giant slogan, or rows of equal hover-zoom cards.
- **Don't** use Great Vibes for more than one word per heading, or anywhere outside a heading.
- **Don't** put letter-spaced uppercase labels or kickers above headings; uppercase belongs to Anton.
- **Don't** use cool grey or black shadows, or shadows on text, buttons or slides.
- **Don't** add generated, AI or stock imagery, and don't upscale stand-ins past their cap.
- **Don't** hard-code palette colours inside components; read the semantic roles so slides can flip them.
- **Don't** show a WhatsApp link while `waReady` is false.
