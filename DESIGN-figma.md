---
version: 1.0
name: ARAEST-design-system
description: "A confident black-and-white editorial frame interrupted by oversized, hand-cut pastel color blocks. The marketing canvas is rigorously monochrome — Inter variable type, pure white surfaces, pure black ink, pill-shaped CTAs — while each story section drops the page into a saturated lime, lavender, cream, mint, or gold panel. The result is a design system that feels both technical and joyful — a tool for serious educational work, made by people who believe in the power of colour."
colors:
  primary: "#000000"
  on-primary: "#ffffff"
  ink: "#000000"
  canvas: "#ffffff"
  inverse-canvas: "#000000"
  inverse-ink: "#ffffff"
  surface-soft: "#f7f7f5"
  hairline: "#e6e6e6"
  hairline-soft: "#f1f1f1"
  block-lime: "#dceeb1"
  block-lilac: "#c5b0f4"
  block-cream: "#f4ecd6"
  block-pink: "#efd4d4"
  block-mint: "#c8e6cd"
  block-coral: "#f3c9b6"
  block-navy: "#1f1d3d"
  block-gold: "#f0d78e"
  accent-magenta: "#ff3d8b"
  semantic-success: "#1ea64a"
---

## ARAEST W.L.L. — Design System Reference

A design system inspired by Figma's marketing language, adapted for an education & IT brand based in Manama, Bahrain. Built for `index.html` (single-page application with 5 routes).

---

### Brand Overview

**Business:** ARAEST W.L.L.  
**Tagline:** Your Partner in Education & Technology  
**Location:** Manama, Kingdom of Bahrain  
**Audience:** Secondary / higher-secondary / university students (IGCSE, IB, CBSE, A-Levels) + private & corporate IT clients  
**SEO keywords:** Education, tutor, IT, AI, web developer, Bahrain

---

### Design Philosophy

- **Monochrome core** — black (`#000000`) and white (`#ffffff`) carry every CTA, body line, and footer link. Colour is reserved for story sections.
- **Pastel colour blocks** — lime, lilac, cream, mint, coral, navy, and gold panels break the white rhythm. They function like giant sticky notes on a clean desk.
- **Pill buttons only** — no square CTAs. The pill (`border-radius: 50px`) is the sole button shape.
- **Editorial typography** — Inter at fine weight increments (320–700) with aggressive negative letter-spacing at display sizes.
- **Weight hierarchy** — body hierarchy comes from font-weight (not opacity or colour). No mid-grey text exists in the system.

---

### Colour Palette

| Token | Hex | Usage |
|---|---|---|
| `--color-primary` | `#000000` | Primary CTAs, headlines, nav text |
| `--color-on-primary` | `#ffffff` | Inverse text on black surfaces |
| `--color-canvas` | `#ffffff` | Page background, card bodies |
| `--color-ink` | `#000000` | All body & headline type on light surfaces |
| `--color-inverse-canvas` | `#000000` | Marquee strip, footer bottom |
| `--color-inverse-ink` | `#ffffff` | Type on dark surfaces |
| `--color-surface-soft` | `#f7f7f5` | Off-white tile / testimonial card bg |
| `--color-hairline` | `#e6e6e6` | 1px borders on inputs, cards, dividers |
| `--color-block-lime` | `#dceeb1` | "Why Choose Us" stats section |
| `--color-block-lilac` | `#c5b0f4` | Mission & Values section |
| `--color-block-mint` | `#c8e6cd` | Services CTA section |
| `--color-block-gold` | `#f0d78e` | FAQ CTA section |
| `--color-block-navy` | `#1f1d3d` | Home final CTA (inverse) |
| `--color-accent-magenta` | `#ff3d8b` | Reserved promo (single-use per page) |
| `--color-semantic-success` | `#1ea64a` | Form success messages |

---

### Typography

**Primary font:** Inter (variable, fallback: system-ui)  
**Mono font:** JetBrains Mono (fallback: SF Mono, Menlo)

| Role | Size | Weight | Line Ht | Letter Spacing | Notes |
|---|---|---|---|---|---|
| `.display-xl` | clamp(40px, 6vw, 86px) | 340 | 1.00 | -0.03em | Hero headline |
| `.display-lg` | clamp(36px, 5vw, 64px) | 340 | 1.10 | -0.02em | Section openers |
| `.headline` | clamp(24px, 2.5vw, 26px) | 540 | 1.35 | -0.015em | Story block titles |
| `.subhead` | clamp(20px, 2vw, 26px) | 340 | 1.35 | -0.015em | Intro paragraphs |
| `.card-title` | 24px | 700 | 1.45 | 0 | Service / value card titles |
| `.body-lg` | 20px | 330 | 1.40 | -0.01em | Lead body, form labels |
| `body` default | 18px | 320 | 1.45 | -0.26px | Default paragraph |
| `.body-sm` | 16px | 330 | 1.45 | -0.01em | Card body, footer |
| `.eyebrow` | 14px (mono) | 400 | 1.30 | 0.04em | Section labels (uppercase) |
| `.caption` | 12px (mono) | 400 | 1.00 | 0.05em | Footer column heads |

**Key principle:** Body hierarchy is expressed through Inter's weight axis (320–700), never through opacity or mid-grey colours.

---

### Spacing (8px base)

| Token | Value |
|---|---|
| `--space-hair` | 1px |
| `--space-xxs` | 4px |
| `--space-xs` | 8px |
| `--space-sm` | 12px |
| `--space-md` | 16px |
| `--space-lg` | 24px |
| `--space-xl` | 32px |
| `--space-xxl` | 48px |
| `--space-section` | 96px |

---

### Border Radius

| Token | Value | Usage |
|---|---|---|
| `--radius-md` | 8px | Form inputs, image frames |
| `--radius-lg` | 24px | Pricing cards, colour blocks |
| `--radius-pill` | 50px | All text CTAs |
| `--radius-full` | 9999px | Icon buttons, avatars |

---

### Page Architecture (5-page SPA)

| Route | Page | Key Sections |
|---|---|---|
| `#home` | Home | Hero + marquee + featured services (3 cards) + lime stats block + features grid + testimonials + navy CTA |
| `#about` | About | Story (image + text) + lilac values block + differentiators grid |
| `#services` | Services | 2 category groups (Education / IT) × 3 cards each + mint CTA |
| `#contact` | Contact | Form (7 fields) + info cards (address, hours, social) + map placeholder |
| `#faq` | FAQ | Category tabs (All / Education / IT / General) + accordion (8 items) + gold CTA |

---

### Component Specs

**Buttons**
- `btn--primary`: Black bg, white text, pill, 10px 24px padding, 44px min-height
- `btn--secondary`: White bg, black text, 1.5px hairline border, pill
- `btn--promo`: Magenta bg, reserved for single promo per page
- `btn--large`: 14px 36px padding, 52px min-height

**Colour Blocks**
- Full-width panels with 24px border-radius, 48px padding, 96px vertical margin
- No box-shadows — colour is the depth device
- Below 768px: border-radius removed, block bleeds edge-to-edge

**Service Cards**
- Border + border-radius-lg, hover lifts 4px with soft shadow
- Image (200px) scales on hover, body has eyebrow + title + description + CTA

**FAQ Accordion**
- Single-open pattern, category filtering via tabs
- Smooth max-height transition on answer panel

**Contact Form**
- 2-column row (first/last name), full-width email, phone, subject select, textarea
- Inline validation with success/error messages

---

### Responsive Breakpoints

| Width | Changes |
|---|---|
| ≥ 960px | Desktop nav visible, 2+ column grids |
| ≤ 960px | Hamburger menu, about/contact stack to 1-col |
| ≤ 768px | Services 1-col, stats 2-col, hero actions stack, colour blocks full-bleed |
| ≤ 480px | Stats 1-col, footer 1-col, testimonials 1-col |

---

### Interaction Patterns

- **Navigation:** SPA hash-routing (`#home`, `#about`, etc.) with smooth page transitions (fade + translate)
- **Scroll reveals:** IntersectionObserver triggers `.reveal.visible` class (opacity 0→1, translateY 24px→0)
- **Mobile menu:** Full-height overlay slides in from right, body scroll locked
- **Form:** Client-side validation → simulated 1.5s send → success/error message
- **FAQ:** Single-accordion expand + category tab filtering
- **Marquee:** CSS `@keyframes` infinite scroll (30s linear)

---

### File Structure

```
ARAEST/
├── index.html          # Main SPA (all 5 pages)
├── css/
│   └── style.css       # Design system & all styles
├── js/
│   └── script.js       # Navigation, animations, forms, FAQ
└── DESIGN-figma.md     # This design system reference
```

---

### Notes

- Unsplash images are used as placeholders. Replace with owned photography before production deployment.
- The marquee track is duplicated in HTML for seamless infinite scroll.
- Open Graph and Schema.org structured data are included for SEO readiness.
- All form fields use `novalidate` with custom JS validation for consistent cross-browser behaviour.
- Hash-based routing means each page is bookmarkable (e.g., `index.html#services`).
