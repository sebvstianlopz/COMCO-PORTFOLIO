# COMCO Portfolio Website: Design + Build Plan

## Context
COMCO is a marketing and multimedia agency: social media management, content creation, brand
development and event coverage, mainly for Puerto Rico businesses and artists. The repo
`sebvstianlopz/comco-portfolio` is empty apart from README.md.

**What to build:** a portfolio website. Its single objective is to get visitors to **send a message
or book a call**. The website gets them there by showing COMCO's services and past work so well
that they keep exploring. The feel is dynamic, premium, aesthetic, engaging and **calm**. Every
design decision must serve that conversion goal.

The repo's memory note says to use **all design/UI/UX skills** (named per phase below).

## Source material: Canva "PORTFOLIO COMCO EN" (DAFyPAuDAdo, 23 slides)
Read through the user's share link. It is view-only from another account: export is denied, and
read-design via the share URL returns about 596×335 slide thumbnails only.
- **Positioning:** "Marketing, Multimedia Suppliers & Project Managers". 5+ years. "We take on the
  heavy lifting". They cover macros and micros, from ad campaigns to IG highlight covers, logistics
  and events. Tagline: "Where creators & entrepreneurs meet." Contact: ce@comco.digital
- **Brands:** Walmart, Pudge's Pizza, Mis Raíces, Fairmont, Pidekeai, Dermablend, Jameson,
  La Feria The Park, Mixto, Angelo's, Louisiana Kitchen, Dewar's, Bacardí, Garnier,
  PR Cocktail Week, "and many more".
- **Why an agency over a freelancer:** 6 points (breadth of expertise, continuity, long-term
  strategy, scalability, risk mitigation, cutting-edge tools).
- **Client IG feeds:** @cafemisraices, @pidekeai, @monarcafit, @trompo's.
- **Services:** Digital Marketing (SMM, community management, strategy, analytics & reporting,
  consultation, local SEO, PPC) · Content Creation (photo, video, graphic design, printing,
  3D rendering/mapping) · Brand Development (identity: vision, mission, values, personality,
  voice, audience, USP, positioning, strategy, logo/fonts/colours).
- **Work categories:** Commercial Stills · Portraits · Artists · Design · Reels (Mis Raíces,
  Los 3 Cuernos, Trompo's, Brasas) · Event Recaps (Nio García @ Coca-Cola Music Hall,
  Rauw Alejandro @ El Choli, Pudge's Pizza, Dermablend, Jameson, PR Cocktail Week @ La Destilería).
- **Required notices:** examples are illustrative; all media is the IP of the respective clients.
- **Brand look:** charcoal (~#222) background, deep red accent (~#B3201F), white type,
  tall condensed display face (Anton-like), COM/CO wordmark with a speech-bubble "O",
  ghosted logo watermark, thin red vertical rule, three red dots.

## Decisions (user)
- **Structure: A, several pages.** Each body of work gets its own page, chained by "Next project".
- **Media:** pulled from Canva. **Thumbnails for now**, clearly temporary, swapped later without redesign.
- **Language:** English + Spanish, every page in both, with a toggle.
- **Conversion:** an enquiry form plus a WhatsApp button. The WhatsApp number comes later
  (placeholder in one config file). The form opens a pre-filled email to ce@comco.digital
  (no outside form service).

### Approaches considered
- **A (chosen):** several pages with project chaining. Best for exploration, sharing and SEO.
- B: one long page with pop-up galleries. Less pull to explore; reels feel cramped in pop-ups.
- C: immersive sideways-scrolling gallery. Least calm; weak on phones.

## Goals / non-goals / anti-goals
- **Goals:** the work is the hero. Every page ends in "Next project" + "Let's talk". The contact
  route is always one tap away (header button + floating WhatsApp). EN/ES parity. Fast and accessible.
- **Non-goals:** CMS, blog, pricing (the deck says "ask for rates"), hosting/domain setup
  (per user preference, nothing is tied to a host or domain; output is a static `dist/`).
- **Anti-goals:** invented metrics or results (the deck has none, so write none). Flashy, busy
  motion that breaks the calm. Generic template look. A contact route hidden behind scrolling.

## Design direction (my calls, refined with the design skills during build)
- **Palette:** keep COMCO's identity, quieter. Base `#1C1C1C`/`#222` charcoal, raised surfaces
  `#2A2A2A`, warm off-white text `#F2EEE8`, muted text `#A8A29A`, accent red `#B3201F` used
  sparingly (CTAs, the red rule, the three dots). Contrast checked to WCAG AA.
- **Type:** Anton (display, uppercase, generous tracking on small labels) + a calm humanist sans for
  body (e.g. Hanken Grotesk or Manrope). Both self-hosted via @fontsource.
- **Motifs:** ghosted COM/CO watermark behind section heads, thin red vertical rule as a scroll
  progress line, three red dots as the menu glyph, speech bubble as the WhatsApp/"Let's talk" mark.
- **Motion (calm):** slow ease-out reveals (fade + 12–20px rise, 600–900ms, staggered), smooth
  scrolling with Lenis, cross-page View Transitions (project image morphs into its page hero),
  a slow logo marquee, gentle image parallax. All of it is off under `prefers-reduced-motion`.
- **Imagery:** large, unhurried grids with lots of space, designed at final size.
  **Stand-in treatment (user choice):** while media is `temporary` in the manifest, a `<Media>`
  component adds a charcoal overlay, film grain, a light blur scaled to the upscale factor, and a
  small "preview" tag. Flipping an entry to `final` (or dropping in a larger file) removes the
  treatment with no layout change.

## Information architecture (EN at `/`, ES at `/es/`)
- **Home:** hero ("Where creators & entrepreneurs meet." + one line on what COMCO does; buttons
  *Let's talk* / *See the work*) → slow brand-logo marquee → featured work (5–6 large cards) →
  services in 3 pillars → "Why an agency" (3 condensed points + link to About) → client feeds
  (4 phone mockups linking to the IG profiles) → closing CTA band → footer.
- **Work index:** all projects in a grid, filterable by discipline (Social Media, Photography,
  Video/Reels, Events, Design, Artists). Filter state lives in the URL.
- **Project page `/work/[slug]`:** hero image, client/discipline/services list, short factual
  description, gallery, IG link if any. Ends with *Next project →* and a *Let's talk* band.
  Projects are client-led where the deck supports it:
  Café Mis Raíces · Trompo's · Pidekeai · Monarca Fitness · Bacardí & Dewar's activations ·
  Live artists (Nio García, Rauw Alejandro…) · Jameson & PR Cocktail Week · Portraits ·
  Design work · Reels (Brasas, Los 3 Cuernos…). The final list is set from the extracted media.
- **Services:** the 3 pillars in full detail, "and much more", "ask for rates", CTA.
- **About:** introduction, macros-and-micros philosophy, the 6 "agency over freelancer" points.
- **Contact:** a short form (name, business, email/phone, what you need as checkboxes mapped to
  services, message). Submitting opens a pre-filled `mailto:` to ce@comco.digital. Beside it,
  a WhatsApp button (`wa.me` link with a pre-filled message) and the email address.
- **Global:** sticky header (logo, nav, EN/ES toggle, *Let's talk* button), floating WhatsApp
  bubble, footer with the client-IP notice and the illustrative-examples notice.

## Tech (my calls)
- **Astro 5** static site + TypeScript. Built-in i18n routing (`defaultLocale: 'en'`, `es` prefixed).
- Plain CSS with design tokens (`src/styles/tokens.css`) and component-scoped styles.
- Content collections: `src/content/projects/*.json` with EN/ES fields, plus UI strings in
  `src/i18n/en.json` and `es.json`. A typed `t()` helper. Site config (email, WhatsApp
  placeholder, IG handles) in `src/config/site.ts`.
- Motion: Lenis, Astro `<ClientRouter />` view transitions, IntersectionObserver reveals.
  No heavy animation library unless a skill review calls for it.
- Images: Astro `<Image>` from `src/assets/media/<project>/…`. A media manifest per project makes
  swapping in originals a file replacement only.

## Build plan
1. **Write the spec.** Save this design to `docs/superpowers/specs/2026-12-07-comco-portfolio-design.md`
   and commit it on `claude/sharp-feynman-db6lxf`.
2. **Media extraction.** Copy the 18 slide thumbnails already saved in this session's tool-results
   and fetch the missing slides (3, 5, 10, 11, 21) with `mcp__Canva__read-design` thumbnails.
   Crop individual photos, logos, feed screenshots and the wordmark into `src/assets/media/…`
   with a small `sharp` script (scripts/crop-media.mjs plus a crop map). Recreate the COM/CO
   wordmark as an SVG. Log every image as `temporary` in the manifest.
3. **Design direction pass:** load `impeccable:impeccable`, `frontend-design:frontend-design`,
   `anthropic-skills:taste-high-end-visual-design`, `anthropic-skills:ui-ux-pro-max`,
   `anthropic-skills:taste-brandkit`. Lock tokens, type scale, spacing and grid in `tokens.css`.
4. **Scaffold:** Astro project, i18n config, layouts (`BaseLayout`, `Header`, `Footer`,
   `WhatsAppBubble`, `LangToggle`), `t()` helper, site config.
5. **Pages and components:** Home sections, Work index + filter, project page template with
   next-project chaining, Services, About, Contact form (mailto builder + validation).
   ES copy for every string.
6. **Copy:** load `design:ux-copy` for headlines, CTAs and microcopy, in EN then ES. Facts come
   only from the deck.
7. **Motion:** load `anthropic-skills:emil-design-eng`, `emil-animate`,
   `emil-find-animation-opportunities`, `emil-animation-performance`. Add reveals, view
   transitions, Lenis and marquee. Verify reduced motion.
8. **Review:** load `design:design-critique`, `design:accessibility-review`, run the
   `impeccable:impeccable-finish-reviewer` agent, then fix the findings.
9. **Commit and push** to `claude/sharp-feynman-db6lxf` (no PR unless asked).

## Verification
- `npm run build` passes with no errors. `npx astro check` is clean.
- Run `npm run preview` and use Playwright (pre-installed Chromium) to screenshot every page in EN
  and ES at 1440px and 390px wide. Check: no horizontal overflow, header CTA and WhatsApp
  visible on every page, "Next project" chains through all projects and loops,
  the language toggle maps each page to its counterpart.
- Contact: submitting the form produces a correct `mailto:` (encoded subject/body). The WhatsApp
  link is `https://wa.me/<placeholder>?text=…`.
- Accessibility: axe-core via Playwright with zero serious/critical issues, keyboard-only pass
  (focus visible, skip link), `prefers-reduced-motion` emulation disables motion.
- Lighthouse (Chromium at /opt/pw-browsers): Performance ≥ 90, Accessibility ≥ 95 on Home and one project page.
- Share the screenshots with the user.

## Builder-check resolutions
- **Slide files:** all 23 slide thumbnails (596×335) are saved under
  `/root/.claude/projects/-home-user-COMCO-PORTFOLIO/ce894b75-d538-53e9-966d-91e3ba2b3ee8/tool-results/`.
  Slide → file suffix: 1 xezekn · 2 tw1oh5 · 3 okrr6l · 4 l8sr81 (logos) · 5 ymwsi6 · 6 32arsb ·
  7 sc1j25 (IG feeds) · 8 yjhzd9 · 9 u4qreo · 10 pwthwj · 11 y2aoz5 · 12 1y09ml ·
  13 mgn90r / 14 r2nacy / 15 4lgmye (commercial stills) · 16 x4uuvm (portraits) ·
  17 z5x5zh (artists) · 18 1lhc4o (design) · 19 bori1c (reels) · 20 v3fsxs / 21 d8ing1 /
  22 ieeg3b (event recaps) · 23 ksm8wz. Copy them into the repo at `source/canva-slides/NN.png`.
  Share link (works for read-design):
  https://www.canva.com/design/DAFyPAuDAdo/gpnGIiAKnOquUVBB_AwuwA/view
- **Thin projects (my call):** merge into fewer, fuller pages instead of placeholder text.
  About 7 pages: *Hospitality & food* (Mis Raíces, Trompo's, Pidekeai, Brasas, Los 3 Cuernos:
  feeds, stills, reels, design) · *Monarca Fitness* · *Brand activations* (Bacardí, Dewar's) ·
  *Artists & live shows* · *Event recaps* (Pudge's, Jameson, PR Cocktail Week, Dermablend,
  Nio García, Rauw Alejandro) · *Portraits* · *Design*. Copy describes only what is visible
  or stated in the deck.
- **IG handles:** live in `site.ts`. Use cafemisraices, pidekeai, monarcafit, and a placeholder
  for Trompo's (an apostrophe isn't valid in a handle). Flag it to the user.

## Open items (builder may settle; flagged to user)
- WhatsApp number (placeholder until supplied).
- Full-resolution media and original reel/recap videos (later swap; event-recap videos aren't
  extractable, so those pages use stills + an IG link until real files exist).
- ES copy will be written by me and should be reviewed by a native speaker at COMCO.
