# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
delegated: Astro 5 static site (TypeScript, plain CSS with tokens, built-in i18n routing). Chosen for
multi-page static output with per-page SEO, image optimisation and view transitions, with no
runtime server. No host or domain is chosen; the output is a static `dist/` folder.

## Users
Business owners, brand and marketing managers, venue and hospitality operators, event producers
and music artists, mainly in Puerto Rico (Spanish- and English-speaking). They arrive wondering
whether COMCO can take their social media, content or event coverage off their hands. Their job:
judge the quality and range of COMCO's work quickly, then reach out.

## Product Purpose
The portfolio website for COMCO, a marketing and multimedia agency. It exists to turn visitors
into conversations. **Success = a visitor sends a message (form or WhatsApp) or asks for a call.**
Browsing the work is the means; contact is the end.

## Positioning
"Marketing, Multimedia Suppliers & Project Managers". They handle the macros *and* the micros,
from ad campaigns to Instagram highlight covers, logistics and event coordination. It's a team (agency), not a
freelancer: continuity, breadth of skills, scalability. "We take on the heavy lifting."
Tagline: "Where creators & entrepreneurs meet."

## Operating Context
Visitors mostly come from Instagram, WhatsApp shares and referrals, often on phones. Many local
businesses expect to start a conversation on WhatsApp. Enquiries go to ce@comco.digital.

## Capabilities and Constraints
- Bilingual: English and Spanish, full parity, with a toggle. Spanish copy needs a native review at COMCO.
- Contact: an enquiry form that opens a pre-filled email to ce@comco.digital (no third-party form
  service), plus a WhatsApp link. **WhatsApp number: undecided (placeholder in `src/config/site.ts`).**
- No pricing on the site ("ask for rates").
- Media is currently low-resolution stand-ins taken from the Canva deck. Originals will be swapped
  in later without layout changes.
- Trompo's Instagram handle: undecided (the deck shows "@trompo's", which is invalid as written).

## Brand Commitments
- Name **COMCO**. Wordmark is one line: C · O · envelope-like "M" · C, ending in a solid
  speech bubble with three dots (the final "O").
- Deck identity: charcoal, deep red accent (#B3201F), tall condensed uppercase display type,
  three red dots. Website world (user-chosen from mood references, 2026-12-07): cream pages with
  COMCO red and burgundy slides, poster-size condensed type, one handwritten script word per
  heading, photos as tilted prints.
- Required notices: "The examples shown are illustrative and tailored to each client's needs.
  Results may vary." "All media shown is the intellectual property of the respective clients."

## Evidence on Hand
Source: Canva "PORTFOLIO COMCO EN" (slides in `source/canva-slides/01–23.png`).
- Brands worked with: Walmart, Pudge's Pizza, Mis Raíces, Fairmont, Pidekeai, Dermablend, Jameson,
  La Feria The Park, Mixto, Angelo's Men's Apparel, Louisiana Kitchen, Dewar's, Bacardí, Garnier,
  PR Cocktail Week, "and many more".
- Client IG feeds managed: Café Mis Raíces, Pidekeai, Monarca Fitness, Trompo's.
- Work: commercial stills (food & beverage, fitness, nightlife, Bacardí/Dewar's activations),
  portraits, artists on stage, design (billboard, album covers, promo graphics), reels (Mis Raíces,
  Los 3 Cuernos, Trompo's, Brasas), event recaps (Nio García @ Coca-Cola Music Hall,
  Rauw Alejandro @ El Choli, Pudge's Pizza, Dermablend, Jameson, PR Cocktail Week @ La Destilería).
- 5+ years of experience (stated).
- **Absent, must not be fabricated:** metrics or results, testimonials, team bios or headcount, prices, awards.

## Product Principles
1. The work sells. Show it big, let it breathe, keep visitors moving to the next piece.
2. Contact is never more than one tap away, and every path ends at "let's talk".
3. Calm confidence over hype. A premium agency doesn't shout.
4. Local and bilingual by default. Spanish is a first-class language, not a translation afterthought.
5. Only true claims. Everything stated comes from COMCO's own material.

## Accessibility & Inclusion
WCAG 2.2 AA. Respect `prefers-reduced-motion`. Full keyboard support. Works well on mid-range phones over mobile data.
