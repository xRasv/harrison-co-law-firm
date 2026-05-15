---
version: alpha
name: Harrison & Co. Law Firm Template
description: A warm editorial website system for a premium local law firm, based on the generated reference images in the Lawfirm template folder.
colors:
  primary: "#112A25"
  on-primary: "#F7F1E8"
  secondary: "#A87934"
  on-secondary: "#171410"
  neutral: "#F7F1E8"
  surface: "#FFFDF8"
  surface-muted: "#EFE6D8"
  surface-strong: "#D8C7B1"
  on-surface: "#1E211D"
  on-surface-muted: "#5F5A51"
  outline: "#CBBBA5"
  inverse: "#0D1E1B"
  error: "#8B2E23"
typography:
  display:
    fontFamily: "Canela, Newsreader, Georgia, serif"
    fontSize: 80px
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: 0
  heading-lg:
    fontFamily: "Canela, Newsreader, Georgia, serif"
    fontSize: 58px
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: 0
  heading-md:
    fontFamily: "Canela, Newsreader, Georgia, serif"
    fontSize: 38px
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: 0
  heading-sm:
    fontFamily: "Canela, Newsreader, Georgia, serif"
    fontSize: 25px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0
  body-lg:
    fontFamily: "Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.58
    letterSpacing: 0
  body-md:
    fontFamily: "Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-sm:
    fontFamily: "Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  nav:
    fontFamily: "Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0
  eyebrow:
    fontFamily: "Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.18em
  button:
    fontFamily: "Inter, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 36px
  2xl: 56px
  3xl: 88px
  4xl: 120px
  page-margin-mobile: 20px
  page-margin-desktop: 60px
  section-y-mobile: 72px
  section-y-desktop: 108px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 56px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 56px
  service-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 28px
  testimonial-card:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.lg}"
    padding: 32px
  faq-row:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 22px
  contact-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 22px
    height: 82px
---

# Harrison & Co. Law Firm Template

## Overview
This design system describes the premium law-firm website shown in the generated reference images under `reference images`. The site should feel established, calm, local, and highly contactable. It is not a technology startup, SaaS product, or agency portfolio.

The visual direction is warm editorial professionalism: oversized serif headlines, precise sans-serif navigation, ivory paper texture, fine rule lines, deep green-black actions, muted brass details, and natural office photography. The brand should feel like a serious local firm that handles personal and business matters with discretion.

The core page structure is seven sections: hero, trust strip, services, about, reputation, FAQ, and contact CTA/footer. Each section should include one meaningful image or image-led treatment, matching the generated set.

## Colors
Use warm ivory as the main page field and deep green-black for confident action areas. Muted brass is an accent only: arrows, rule details, icons, small logo marks, and selected text emphasis.

- **Primary:** Deep green-black for CTAs, footer, contact icons, and major brand moments.
- **Secondary:** Muted brass for directional arrows, micro-labels, small rules, line icons, and refined emphasis.
- **Neutral and Surface:** Warm paper and clean cream surfaces. Keep them close enough to feel cohesive, but separate cards and panels with hairline outlines.
- **Outline:** Warm stone lines for borders and separators. Lines should feel drawn or engraved, never heavy.
- **Text:** Charcoal-black for headlines and body copy. Use muted gray-brown only for secondary copy.

Avoid pure white, cold gray, bright blue, purple, neon, gradients, colorful badges, and saturated gold. The palette should feel material and restrained.

## Typography
The generated images depend on strong type contrast. The serif headline is the identity: large, elegant, and measured. Use it for the hero headline, section titles, service titles, quote moments, and contact headline.

The sans-serif system should be quiet and precise. Use it for navigation, body copy, buttons, labels, contact rows, FAQ questions, and metadata. Eyebrows may use wide positive tracking, as seen in labels like `LEGAL • TAX • PROPERTY • CONSULTING`, `SERVICES`, and `LET'S TALK`.

Headlines should be short and allowed to breathe. Do not force long marketing copy into display sizes. Body copy should stay practical, direct, and warm.

## Layout
The layout is an editorial grid with generous whitespace and strong vertical rhythm. Desktop pages should use wide margins, large image crops, and clear left/right tension. Mobile layouts should preserve the same order and mood, but stack content with generous spacing.

Section direction:
- **Hero:** Left-aligned serif headline, short supporting copy, deep green CTA, phone action, architectural line sketch, and a large office consultation image on the right.
- **Trust strip:** Low-height credibility band with small brass icons, thin dividers, and short labels. It should feel local and established, not like a logo carousel.
- **Services:** Large left headline with a service grid on the right. Mix image-led cards with quiet line-icon cards. Include legal advisory, property guidance, tax/accounting, planning, consulting, and estate/family matters if the template remains broad.
- **About:** Editorial portrait or office image with a short firm story and measured proof points.
- **Reputation:** Quote-led layout with restrained cards, subtle rating or referral evidence, and one calm meeting-room or civic image.
- **FAQ:** Minimal accordion rows with one expanded answer and a still-life or office-detail image.
- **Contact CTA:** Large contact headline, office entry image, stacked contact rows for WhatsApp, phone, email, and visit, plus a map crop and dark footer.

Avoid repeating identical card rows. The page should alternate between image-dominant and text-dominant moments while keeping the same visual language.

## Elevation & Depth
Depth comes from photography, tonal surfaces, hairline borders, and material contrast. Use shadows sparingly and softly. A card can lift slightly from the paper field, but the design should never look like floating SaaS panels.

Preferred depth cues:
- Warm daylight across wood, stone, paper, and leather.
- Slightly darker photographic overlays for text-on-image service cards.
- Fine brass or stone outlines around panels.
- Subtle paper grain and architectural sketch details in empty space.

Avoid glow, glassmorphism, blur blobs, artificial depth stacks, heavy drop shadows, and synthetic 3D elements.

## Shapes
Shapes are mostly rectangular with small radii. Use 6px radius for buttons and 8px for image panels or service cards. Contact rows and FAQ rows may be square-edged with divider lines, matching the generated contact panel.

Use large rectangular image crops: office interiors, entry facades, documents, plans, law books, property keys, consultation tables, and local architecture. Crops should feel composed and expensive, not stocky or decorative.

## Components
Buttons use deep green-black backgrounds, ivory text, and a brass arrow when direction helps. Button labels should be practical: `Book a consultation`, `View all services`, `Get directions`.

Service cards combine serif titles, short sans-serif descriptions, brass line icons or editorial images, and a small arrow affordance. Keep the cards spacious and readable.

Contact rows are a major conversion component. WhatsApp, phone, email, and location should be obvious, with large simple icons, clear labels, and a right-facing arrow. The final contact section should make booking, calling, and directions feel equally easy.

The footer should be dark green-black with the monogram or firm name, simple navigation, and small copyright text. Keep it restrained and grounded.

Photography must look naturally lit and local: calm offices, stone entries, consultation tables, documents, pens, keys, law books, architectural drawings, and civic facades. Avoid posed handshakes, generic smiling teams, call-center imagery, fake dashboards, and abstract AI visuals.

## Do's and Don'ts
- Do preserve the warm editorial law-firm mood from the generated images.
- Do use oversized serif type, generous whitespace, and calm section pacing.
- Do make the primary consultation CTA visible in the hero and final contact section.
- Do include WhatsApp, phone, email, and location as clear contact methods.
- Do use muted brass only as a refined accent.
- Do use line sketches, thin rules, and architectural details as subtle supporting texture.
- Don't make the website feel like SaaS, fintech, AI, or a generic creative agency.
- Don't use gradient blobs, fake dashboard cards, glass effects, neon colors, or noisy badges.
- Don't overuse rounded pills or soft bubbly UI shapes.
- Don't bury practical contact details.
- Don't let copy become inflated, vague, or hype-driven.
