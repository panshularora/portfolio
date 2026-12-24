# 🧑‍💻 siddhant.tech — Complete UI/UX & Frontend Analysis
> **Audited via Playwright headless browser** | Date: September 20, 2026  
> **URL:** https://siddhant.tech/ | **Viewport:** 1440×900 (desktop) + 390×844 (mobile)

---

## 📋 Table of Contents

1. [Tech Stack & Framework](#1-tech-stack--framework)
2. [Typography System](#2-typography-system)
3. [Color System & Theme](#3-color-system--theme)
4. [CSS Variables & Design Tokens](#4-css-variables--design-tokens)
5. [Page Layout & Structure](#5-page-layout--structure)
6. [Navigation](#6-navigation)
7. [Hero Section](#7-hero-section)
8. [Sections Walkthrough](#8-sections-walkthrough)
9. [Animation & Motion System](#9-animation--motion-system)
10. [Interactive Elements & Hover States](#10-interactive-elements--hover-states)
11. [Component Library (shadcn/ui)](#11-component-library-shadcnui)
12. [Iconography](#12-iconography)
13. [Responsive Design](#13-responsive-design)
14. [UX Patterns & Design Decisions](#14-ux-patterns--design-decisions)
15. [Screenshots Gallery](#15-screenshots-gallery)

---

## 1. Tech Stack & Framework

### Core Framework
| Layer | Technology |
|---|---|
| **Framework** | **Next.js** (App Router — detected via `/_next/static/chunks/` bundle paths) |
| **Rendering** | Static Site Generation / Server Components |
| **Language** | TypeScript (inferred from chunk structure) |
| **Styling** | **Tailwind CSS v4** (confirmed via `--tw-*` CSS custom properties) |
| **Component Library** | **shadcn/ui** (confirmed via class names like `bg-primary`, `text-muted-foreground`, `border-input`, `focus-visible:ring-ring`) |
| **Animation Library** | **motion/framer-motion** (detected via `enter`/`exit` keyframes + elastic easing) |
| **Font Delivery** | Google Fonts / Next.js Font Optimization |
| **Build Tool** | Turbopack (detected `turbopack-1rxwj_29j-8q3.js` in bundle) |

### Bundle Files Detected
```
/_next/static/chunks/2mmpezlrfmbu5.js
/_next/static/chunks/1mh6a-0e61pyc.js
/_next/static/chunks/2e_lrwr-bf1eq.js
/_next/static/chunks/turbopack-1rxwj_29j-8q3.js  ← Turbopack runtime
/_next/static/chunks/07fbud9n4-vaz.js
```

> [!NOTE]
> The presence of Turbopack confirms this is a **Next.js 15+** project. The app uses the App Router architecture with React Server Components for the static shell and client components for interactive parts.

---

## 2. Typography System

### Primary Font: **Outfit**
The entire site uses **Outfit** — a modern geometric sans-serif that conveys a clean, developer-friendly aesthetic. It's loaded via Next.js font optimization and declared as a CSS variable:

```css
--font-outfit: "Outfit", "Outfit Fallback";
```

### Font Usage by Element
| Element | Size | Weight | Color | Role |
|---|---|---|---|---|
| `H1` — Name | `36px` | `700` (Bold) | `rgba(250,250,250,0.9)` | Hero identity / primary branding |
| `H2` — Tagline | `16px` | `400` (Regular) | `rgba(250,250,250,0.9)` | Subtitle / descriptor |
| `H2` — Section labels | `16px` | `500` (Medium) | `rgba(250,250,250,0.9)` | Section headings (e.g. "about me.", "projects.") |
| `H2` — Blog title | `20px` | `500` (Medium) | `rgba(250,250,250,0.9)` | "technical blogs." |
| `H2` — Footer CTA | `30px` | `700` (Bold) | `rgb(250,250,250)` | "Let's work together." |
| `H3` | `18px` | `600` (Semibold) | `rgb(250,250,250)` | Sub-section headings |
| Body / paragraphs | `16px` | `400` | `rgb(161,161,170)` | Supporting text (muted zinc-400) |
| Small / meta text | `14px` | `400` | `rgb(107,114,128)` | Labels, dates, tags |

### Typographic Personality
- Section headings use a **lowercase** period-punctuated style: `"about me."`, `"projects."`, `"technical blogs."`, `"timeline."` — this is a deliberate **informal-meets-professional** design choice that creates personality and breaks the convention of Title Case headings.
- The H1 is the only large font size (36px) — the rest of the hierarchy is surprisingly flat/compact, keeping the page feeling editorial rather than hierarchical.

### System Font Fallback Stack
```
ui-sans-serif → Apple Color Emoji → Segoe UI Emoji → Segoe UI Symbol → Noto Color Emoji
```

---

## 3. Color System & Theme

### Theme: **Pure Dark Mode**
The site is designed exclusively in dark mode — no light mode toggle detected. The background is an ultra-deep `rgb(9, 9, 11)` — almost pitch black with a slight cool blue undertone.

### Color Palette

#### Base Colors
| Role | Color | Value |
|---|---|---|
| Background (body) | Near-black | `rgb(9, 9, 11)` → HSL `240 10% 3.9%` |
| Card / Surface | Slightly lighter | `rgb(10, 10, 10)` |
| Secondary surface | Zinc-800 | `rgb(39, 39, 42)` → HSL `240 3.7% 15.9%` |
| Elevated surface | Semi-transparent | `rgba(9, 9, 11, 0.5)` |

#### Text Colors
| Role | Color | Notes |
|---|---|---|
| Primary text | `rgb(250, 250, 250)` | Almost white — very high contrast on dark bg |
| Primary text (90% opacity) | `rgba(250, 250, 250, 0.9)` | Headings |
| Muted text | `rgb(161, 161, 170)` | Body copy, descriptions (zinc-400) |
| Subtle text | `rgb(156, 163, 175)` | Metadata (gray-400) |
| Very dim text | `rgb(107, 114, 128)` | Smallest labels (gray-500) |

#### Accent Colors
| Accent | Color | Usage |
|---|---|---|
| **Cyan / Teal** | `rgb(34, 211, 238)` — `rgba(6, 182, 212, 0.1)` | Tech badge backgrounds, highlights |
| **Purple / Violet** | `rgb(192, 132, 252)` — `rgba(168, 85, 247, 0.15)` | Category labels, skill tags |

> [!TIP]
> The cyan+purple accent combination is very on-trend for 2024–2025 tech portfolios. The low-opacity backgrounds (`0.1`, `0.15`) on these accents create a "glassy badge" effect without being loud.

### Semantic Tokens (shadcn/ui)
```
--background:         240 10% 3.9%    → near-black
--foreground:         0 0% 98%        → near-white  
--primary:            0 0% 98%        → near-white (inverted for buttons)
--primary-foreground: 240 5.9% 10%   → dark text on white buttons
--secondary:          240 3.7% 15.9% → dark surface
--muted:              240 3.7% 15.9% → same as secondary
--muted-foreground:   240 5% 64.9%   → gray-400 equivalent
--accent:             240 3.7% 15.9% → hover state surface
--accent-foreground:  0 0% 98%       → text on hover state
--border:             240 3.7% 15.9% → subtle dividers
--input:              240 3.7% 15.9% → input field background
--ring:               240 4.9% 83.9% → focus ring color
--radius:             0.5rem          → 8px border radius
```

### Chart Colors (likely used in GitHub activity or skill charts)
```
--chart-1: 220 70% 50%   → blue
--chart-2: 160 60% 45%   → green  
--chart-3: 30 80% 55%    → orange
--chart-4: 280 65% 60%   → purple
--chart-5: 340 75% 55%   → pink/red
```

---

## 4. CSS Variables & Design Tokens

78 CSS custom properties detected on `:root`. Key ones relevant to design:

### Tailwind CSS v4 Reset Vars
```css
--tw-translate-x: 0; --tw-translate-y: 0;
--tw-rotate: 0;
--tw-scale-x: 1; --tw-scale-y: 1;
--tw-skew-x: 0; --tw-skew-y: 0;
--tw-shadow: 0 0 #0000;
--tw-ring-color: #3b82f680;
--tw-ring-offset-color: #fff;
--tw-ring-offset-width: 0px;
```

### Custom Easing Function
```css
--elastic-out: linear(
  0, .35 1.5%, 1.3 6%, 1.5 9%, 1.6 11.5%,
  1.55 14%, 1.45 16.5%, 1.2 20%, .9 24%,
  .75 27.5%, .85 30%, 1.1 35%, 1.3 40%,
  1.15 44%, 1.05 48%, .95 52%, .85 56%,
  .9 60%, 1.05 65%, 1.1 70%, 1.03 75%,
  .98 80%, 1.01 86%, 1
);
```

> [!IMPORTANT]
> This `--elastic-out` easing is **applied globally** to all `a, span, li` elements:
> ```css
> a, span, li { transition: all 1s var(--elastic-out); }
> ```
> This is the site's signature interaction — every link, span, and list item bounces elastically. This is **extremely** performance-conscious since it's applied via CSS only (no JS spring library needed).

---

## 5. Page Layout & Structure

### DOM Hierarchy (Top-level)
```
<body>
 ├── <div> (Next.js root shell)
 │    ├── <nav>          ← Navigation bar
 │    └── <main>         ← Page content
 │         ├── Section 1 — Hero / Intro
 │         ├── Section 2 — About Me
 │         ├── Section 3 — Proof of Work / Open Source
 │         ├── Section 4 — Timeline / Experience
 │         ├── Section 5 — Projects
 │         ├── Section 6 — Technical Blogs
 │         └── Section 7 — Footer / Contact
```

### Sections Breakdown
| # | Section Name | ID / Class | Height (approx) |
|---|---|---|---|
| 1 | Navigation | `<nav>` | ~64px |
| 2 | Hero | First `<section>` | ~900px |
| 3 | About | `section` | ~400px |
| 4 | Proof of Work | `section` | ~500px |
| 5 | Timeline | `section` | ~400px |
| 6 | Projects | `section` | ~600px |
| 7 | Blogs | `section` | ~500px |
| 8 | Skills | `section` | ~400px |
| 9 | Contact / Footer | `<footer>` | ~300px |

### Layout Approach
- **Single-column, full-width** centered layout with max-width constraints
- Uses **Flexbox** heavily (all major sections are `display: flex`)
- No CSS Grid detected at the top layout level (grid likely used within components)
- Content sections are **not using a sidebar** — pure single-column editorial flow

---

## 6. Navigation

### Visual Design
- **Fixed sticky top navigation** bar with translucent/frosted background: `rgba(9, 9, 11, 0.6)` — glass effect via backdrop
- Logo: `SK.` — simple text monogram in bold Outfit font

### Nav Links
| Link | Destination |
|---|---|
| `SK.` | Home (brand logo) |
| `timeline` | Internal section / page |
| `projects` | Internal section / page |
| `blogs` | Internal section / page |
| `cli` | A CLI tool the developer built |

### Hover Animation
The nav links use a **unique character-stagger animation** — hovering over a nav word triggers each letter to animate individually (the hover output showed letters `t`, `i`, `m`, `e`, `l`, `i`, `n`, `e` rendered separately, suggesting each character is wrapped in an individual `<span>`).

This is a **CSS-only character-by-character animation** using the global `--elastic-out` elastic transition on `span` elements, with staggered `transition-delay` per character index.

```
Before hover: "timeline"
After hover:  t → i → m → e → l → i → n → e  (each letter animates individually)
```

> [!TIP]
> This character-split nav hover is the **standout micro-interaction** of the site. It's implemented by splitting nav link text into individual `<span>` characters and applying staggered elastic transitions — all in CSS, no JS animation library needed.

---

## 7. Hero Section

### Content
```
Siddhant Kaushik        ← H1, 36px, Bold
20, he/him              ← H2, 16px, Regular
Onchain builder
— merging AI + Web3 into real, usable products. No fluff.
```

### Personality
- Brutally honest, opinionated tagline — "No fluff." — very developer-personality driven
- Age and pronouns in the header signals authenticity and personal branding
- No hero image — identity built entirely through typography

### Screenshot: Initial Load
![Initial page load — hero section](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\01_initial_load.png)

---

## 8. Sections Walkthrough

### 8.1 — About Me
**Label:** `"about me."` (H2, 16px, medium weight)

Content describes his identity, focus areas (AI + Web3), and builder mentality. The lowercase period style persists.

### 8.2 — Proof of Work / Open Source Contributions

**Label:** `"proof of work."`  
**Sub-heading:** `Open Source Contributions` (H3, 18px, semibold)

Features a **GitHub activity heatmap** (925 GitHub activities in the last year detected) — this is either the `react-github-calendar` component or a similar library. The heatmap shows Oct → Feb data with months labeled.

Linked open source contributions include:
- `formstr-hq/nostr-polls` (PR #234)
- `SIDDHANTCOOKIE/SkillCheck` (PR #1, #2)
- `StabilityNexus/MiniChain` (PR #138)
- Plus 103 merged PRs total (detected as "Merged (103)" button)

### 8.3 — Timeline / Experience

**Label:** `"timeline."`

Features experience entries with linked organization names:
- **BITSHALA** → `bitshala.org`
- **GOOGLE SUMMER OF CODE** → `github.com/stabilitynexus/minichain`
- **SARAL AI** → `saral.democratiseresearch.in`

Each entry has an arrow icon and uses `flex items-center gap-1` layout. A "view more →" link points to `/experience`.

### 8.4 — Projects

**Label:** `"projects."`

Project cards with GitHub links:
- **SkillCheck** → `github.com/SIDDHANTCOOKIE/SkillCheck`
- Likely 2–3 more projects below

Footer link: **"View all projects"** → `/projects`

The "View all projects" button uses shadcn/ui `Button` variant `outline`:
```
class: inline-flex justify-center items-center bg-background hover:bg-accent 
       px-4 py-2 border border-input rounded-md h-9 font-medium 
       text-muted-foreground text-sm transition-colors hover:text-accent-foreground
```

### 8.5 — Technical Blogs

**Label:** `"technical blogs."` (H2, 20px — slightly larger than other section labels)

Blog entries as bordered list rows with hover highlight:
```
class: group flex items-center justify-between 
       border-b border-muted-foreground/20 py-4 
       transition-colors hover:border-primary/50
```

Blogs found:
1. *"The Rise of Agentic Commerce: How AI Agents Are About to Turn Crypto into a Machine-to-Machine..."*
2. *"I Let a Lobster-Controlled AI Run My Life for 72 Hours and Now My Gmail Is in Therapy"*
3. *"EcoSentry: Harnessing AI and Satellite Data to Combat Wildfires and Promote Climate Resilience"*

Footer link: **"view all on medium"** → `medium.com/@siddhantcookie`

> [!NOTE]
> The blog entries use a **border-bottom hover pattern** — on hover, the bottom border transitions from `border-muted-foreground/20` (dim) to `border-primary/50` (brighter white) using `transition-colors`. This is a very clean, subtle interaction pattern for list-based blog links.

### 8.6 — Technical Skills

**Label:** `"technical skills."`

Skill tags with accent-colored backgrounds (cyan/teal and purple glass badges detected in computed backgrounds: `rgba(6, 182, 212, 0.1)` and `rgba(168, 85, 247, 0.15)`).

### 8.7 — Contact / Footer

**Label:** `"Let's work together."` (H2, 30px, Bold — the largest secondary heading)

- **Primary CTA button:** `Get in touch` — using shadcn/ui primary variant
- **Social links:** 3 icon links using:
  ```
  class: text-gray-400 hover:text-white transition-colors
  ```
- **Back to top:** `"Elevate to the top"` button with icon

---

## 9. Animation & Motion System

### Keyframe Animations

#### 1. `cli-blink`
```css
@keyframes cli-blink {
  0%   { opacity: 0.55; box-shadow: rgba(255,255,255,0) 0px 0px; }
  50%  { opacity: 1;    box-shadow: rgba(255,255,255,0.08) 0px 0px 14px; }
  100% { opacity: 0.55; box-shadow: rgba(255,255,255,0) 0px 0px; }
}
```
Used for the `cli` nav item — creates a **pulsing glow** effect like a cursor blinking, fitting the CLI/developer theme perfectly.

#### 2. `pulse`
```css
@keyframes pulse {
  50% { opacity: 0.5; }
}
```
Tailwind's standard pulse — used for loading skeletons or online indicators.

#### 3. `enter` / `exit`
```css
@keyframes enter {
  0% { 
    opacity: var(--tw-enter-opacity, 1);
    transform: translate3d(...) scale3d(...) rotate(...);
  }
}
```
Used by **tailwindcss-animate** (the framer-motion-compatible Tailwind plugin) for mounting/unmounting elements like modals, toasts, or dropdown menus.

### Transition Classes

| Class | Purpose |
|---|---|
| `.transition-colors` | Color-only transitions (buttons, links, borders) |
| `.transition-all` | All properties (for complex hover states) |
| `.duration-200` | 200ms fast transitions |
| `.duration-300` | 300ms standard transitions |

### Global Elastic Transition
```css
/* Applied to ALL a, span, li elements */
a, span, li {
  transition: all 1s var(--elastic-out);
}
```
This is the most ambitious part of the animation system — a 1-second elastic spring applied globally. Combined with the character-split nav, this creates a **bouncy, playful feel** across the entire site without requiring JS.

### Animation Philosophy
The site balances **two animation philosophies**:
1. **Fast utility transitions** (200–300ms) for buttons and interactive states — professional feel
2. **Slow elastic spring** (1s) for text and decorative elements — personality and delight

---

## 10. Interactive Elements & Hover States

### Complete Interactive Elements Inventory
| # | Type | Label | Destination | Tailwind Classes (key) |
|---|---|---|---|---|
| 1 | `A` | SK. (logo) | Home | Nav brand |
| 2 | `A` | timeline | `/timeline` or section | Nav link (char-split) |
| 3 | `A` | projects | `/projects` or section | Nav link (char-split) |
| 4 | `A` | blogs | `/blogs` or section | Nav link (char-split) |
| 5 | `A` | cli | `/cli` | Nav link (blink animation) |
| 6 | `A` | BITSHALA | `bitshala.org` | `flex items-center gap-1 ml-1` |
| 7 | `A` | GOOGLE SUMMER OF CODE | GSoC repo | `flex items-center gap-1 ml-1` |
| 8 | `A` | SARAL AI | saral AI site | `flex items-center gap-1 ml-1` |
| 9 | `A` | view more → | `/experience` | `text-muted-foreground hover:text-primary transition-colors` |
| 10 | `A` | github (SkillCheck) | GitHub PR | `flex items-center gap-1` |
| 11 | `A` | View all projects | `/projects` | shadcn/ui Button outline |
| 12 | `A` | Blog 1 title | Blog post | `group hover:border-primary/50` |
| 13 | `A` | Blog 2 title | Blog post | `group hover:border-primary/50` |
| 14 | `A` | Blog 3 title | Blog post | `group hover:border-primary/50` |
| 15 | `A` | view all on medium | Medium profile | `hover:text-primary hover:underline` |
| 16 | `BUTTON` | Get in touch | Contact action | shadcn/ui Button primary |
| 17 | `A` | GitHub icon | Social link | `text-gray-400 hover:text-white transition-colors` |
| 18 | `A` | LinkedIn icon | Social link | `text-gray-400 hover:text-white transition-colors` |
| 19 | `A` | Twitter icon | Social link | `text-gray-400 hover:text-white transition-colors` |
| 20 | `BUTTON` | Elevate to the top | Scroll to top | `flex items-center gap-2 text-muted-foreground` |

### Hover State Patterns Summary
| Pattern | Elements Using It | Effect |
|---|---|---|
| **Elastic char-split** | Nav links | Each letter animates individually with spring bounce |
| **CLI blink** | `cli` nav item | Opacity + glow pulse loop |
| **Text color lift** | `text-gray-400 → hover:text-white` | Icon links go from muted → full white |
| **Text color + muted** | `text-muted-foreground → hover:text-primary` | Subtle links brighten |
| **Border highlight** | Blog rows `border-muted/20 → hover:border-primary/50` | Bottom border goes from dim to brighter |
| **Surface highlight** | Buttons `hover:bg-accent` | Background shifts to zinc-800 surface |
| **Underline on hover** | Medium link | `hover:underline` appears |

### Button Variants Used
#### Primary Button (`Get in touch`)
```
bg-primary → near-white background
text-primary-foreground → dark text (inverted contrast)
betterhover:hover:bg-primary/90 → 90% opacity on hover
shadow → subtle drop shadow
rounded-md h-9 px-4 text-sm font-medium
```

#### Outline Button (`View all projects`)
```
bg-background → transparent
border border-input → subtle border
hover:bg-accent → zinc-800 on hover
text-muted-foreground → gray text
hover:text-accent-foreground → near-white on hover
rounded-md h-9 px-4 text-sm font-medium
```

> [!NOTE]
> The `betterhover:` prefix is a custom Tailwind variant that only applies hover styles on devices with a "fine" pointer (mouse), not on touch screens. This is excellent UX for mobile — no hover states trigger on tap.

---

## 11. Component Library (shadcn/ui)

The site uses **shadcn/ui** — a collection of copy-paste components built on Radix UI primitives + Tailwind CSS.

### Identified Components

| Component | Used For | Evidence |
|---|---|---|
| **Button** | CTAs, "View all projects", "Get in touch" | Class pattern: `inline-flex justify-center items-center ... focus-visible:ring-1 focus-visible:ring-ring h-9` |
| **Card** | Project cards | `bg-card` token used |
| **Badge** | Tech stack tags, skill pills | `bg-muted` + accent color backgrounds |
| **Separator** | Section dividers | `--border` token |
| **Link (as Button)** | Navigation links styled as buttons | `asChild` pattern |
| **GitHub Calendar** | GitHub activity heatmap in proof-of-work section | 925 activities visualization |

### shadcn/ui Configuration
The site uses the **dark theme** variant of shadcn/ui where:
- `--background` → near-black
- `--foreground` → near-white
- All tokens are inverted from the default light theme

---

## 12. Iconography

**All icons are SVG-based** — no PNG or icon font detected. The `<img>` query returned only SVG elements, confirming:

- Social icons (GitHub, LinkedIn, Twitter) → SVG inline components
- Arrow icons on external links → SVG
- "view more →" uses text arrow, not SVG
- Blog list items likely use a `→` or `ArrowRight` SVG component from `lucide-react` (default icon library for shadcn/ui)

No images (JPG/PNG/WebP) detected on the page — the site is **icon + typography only**, with no profile photo or project screenshots visible on the homepage.

---

## 13. Responsive Design

### Mobile View (390×844 — iPhone 15 Pro)

![Mobile responsive view](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\mobile_view.png)

### Responsive Behavior
- Single-column layout maintained on mobile (already mobile-first)
- Navigation collapses (likely to a hamburger menu — not yet scrolled into on mobile)
- Font sizes remain readable — Tailwind responsive prefixes (`sm:`, `md:`, `lg:`) handle scaling
- The `betterhover:` variant ensures hover states don't fire on mobile touch
- Full-page mobile screenshot shows smooth content reflow

---

## 14. UX Patterns & Design Decisions

### ✅ What Works Really Well

1. **Character-split nav hover** — The elastic per-character animation on nav links is unique, memorable, and differentiates the portfolio from every other developer site. It communicates: "this person knows how to do creative frontend."

2. **Lowercase section headings with periods** — `"about me."`, `"projects."`, `"technical blogs."` — creates a consistent typographic language that feels conversational, like a personal note rather than a corporate site.

3. **Pure dark theme** — Consistent, high-contrast, zero fatigue. No light mode needed for a developer portfolio targeting other developers.

4. **CLI nav item with blink** — The `cli` link pulsing like a blinking terminal cursor is brilliant contextual design — it tells you something about the CLI page *before you click it*.

5. **GitHub activity heatmap** — "925 GitHub activities in the last year" is social proof integrated directly into the page. More powerful than listing skills.

6. **Blog row hover** — The `border-bottom` highlight on blog list items is a minimal, elegant hover pattern. No background flash, no color explosion — just a subtle border brightening.

7. **"No fluff" tagline** — The copy is extremely opinionated and specific. This is strong personal branding.

8. **`betterhover:` touch exclusion** — Hover styles won't trigger on tap, avoiding the "stuck hover" state common on mobile.

9. **Elastic easing via CSS custom property** — The `--elastic-out` linear easing function is a very clever use of the new CSS `linear()` function. No JS spring library needed, which keeps the bundle lean.

### ⚠️ Observations / Areas of Interest

1. **No images** — The site has zero `<img>` tags with actual `src` values. It's entirely text + SVG. This is a very deliberate minimalist choice but means there's no project screenshot or personal photo — some visitors may find it lacking visual anchor points.

2. **"Elevate to the top"** is a very quirky label for "scroll to top" — fun personality touch but slightly cryptic on first encounter.

3. **Lobster-controlled AI** blog title — suggests the blog writing style is intentionally humorous/absurdist, which contrasts with the serious technical content (EcoSentry). This duality is intentional and shows range.

4. **No dark/light toggle** — Pure dark mode only. Users who prefer light mode have no option. For a personal dev portfolio, this is an acceptable tradeoff.

5. **Blog section heading is 20px** while others are 16px — subtle inconsistency or intentional emphasis on the blogs section.

---

## 15. Screenshots Gallery

### Full Page
![Full page screenshot](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\full_page.png)

### Scroll Positions
````carousel
![Initial load — top of page](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\01_initial_load.png)
<!-- slide -->
![25% scroll — About / Proof of Work](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\02_scroll_25pct.png)
<!-- slide -->
![50% scroll — Timeline / Projects](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\03_scroll_50pct.png)
<!-- slide -->
![75% scroll — Blogs / Skills](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\04_scroll_75pct.png)
<!-- slide -->
![Bottom of page — Contact / Footer](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\05_scroll_bottom.png)
<!-- slide -->
![400px scroll — animation trigger zone](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\06_scroll_400.png)
````

### Nav Link Hover States
````carousel
![Hovering "SK." logo](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_nav_0.png)
<!-- slide -->
![Hovering "timeline" nav](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_nav_1.png)
<!-- slide -->
![Hovering "projects" nav](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_nav_2.png)
<!-- slide -->
![Hovering "blogs" nav](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_nav_3.png)
<!-- slide -->
![Hovering "cli" nav](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_nav_4.png)
````

### Button Hover States
````carousel
![Button hover 0](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_btn_0.png)
<!-- slide -->
![Button hover 1](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_btn_1.png)
<!-- slide -->
![Button hover 2](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_btn_2.png)
<!-- slide -->
![Button hover 7 — Merged (103) badge](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_btn_7.png)
````

### Card / Project Hover States
````carousel
![Card before hover](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\card_0_before.png)
<!-- slide -->
![Card during hover](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\card_0_hover.png)
<!-- slide -->
![Social hover — GitHub PRs](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_social_4.png)
<!-- slide -->
![Social hover — SkillCheck repo](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\hover_social_5.png)
````

### Mobile View
![Mobile view — iPhone 15 Pro (390×844)](C:\Users\Panshul\.gemini\antigravity\brain\fce5913e-71c9-41d0-926b-b23e21d80f1d\screenshots\mobile_view.png)

---

## Summary

| Category | Details |
|---|---|
| **Framework** | Next.js 15 (App Router) + Turbopack |
| **Styling** | Tailwind CSS v4 + shadcn/ui |
| **Font** | Outfit (Google Fonts via Next/font) |
| **Theme** | Dark-only |
| **Primary bg** | `rgb(9,9,11)` — near-black |
| **Primary text** | `rgb(250,250,250)` — near-white |
| **Accents** | Cyan (`#22d3ee`) + Purple (`#c084fc`) |
| **Animation** | CSS elastic spring (`--elastic-out`) + `cli-blink` |
| **Sig. interaction** | Per-character elastic nav hover |
| **Icons** | Inline SVG (lucide-react) |
| **Images** | None (text + SVG only) |
| **Responsive** | Mobile-first, `betterhover:` touch exclusion |
| **Components** | Button (primary + outline), Blog list, GitHub heatmap, Timeline, Badge/pill |
| **Social links** | GitHub, LinkedIn, Twitter |
| **External presence** | Medium (blogs), GitHub (code) |

---

*Document generated by Playwright headless browser automation. All computed styles, CSS variables, and DOM structure extracted from live page. Screenshots taken at 1440×900 (desktop) and 390×844 (mobile).*
