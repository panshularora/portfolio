# Portfolio R&D Report

**Status:** research only. No design system, no components, no code.
**Subject:** experimental but technically serious portfolio for a CS / cybersecurity student working in AI/ML, LLMs, RAG, agents, MLOps, backend, full-stack, open source, hackathons, research, internships.
**Date:** 2026-09-20

The goal is not a “nice portfolio.” The goal is a site people remember *and* that still says: this person builds serious technical systems.

---

## 0. The finding that should govern every later decision

Award-winning websites and hiring-winning engineer portfolios are two different products that happen to share a URL.

- **Awwwards / FWA / CSSDA winners** are usually made by people whose *work is the website*. Bruno Simon, Lusion, Basement, OFF+BRAND, Active Theory. The site is the proof.
- **Engineer portfolios that get people hired** are usually made by people whose *work is elsewhere*. The site is a lens. If the lens is more impressive than the work, recruiters assume the person is a frontend decorator.

If this portfolio becomes a Three.js playground, a neon “cyber” dashboard, a Brittany Chiang clone, or a RAG chatbot in a glass card, it will fail the actual brief: *this person builds serious technical systems*.

The rare sites that do both — memorable *and* technically serious — share one property:

**The interaction model is a metaphor for how the person thinks.**
Not a costume. Not a theme. A working method made visible.

That is the only kind of “experimental” worth building here.

---

## 1. Research landscape

I searched across Awwwards, CSS Design Awards, FWA, Godly, Codrops, Behance/Dribbble, GitHub, Three.js forums, and live studio sites. I also looked specifically at AI-engineer portfolios, cybersecurity portfolios, terminal/OS portfolios, kinetic type, horizontal scroll, command palettes, and open-source Next.js / R3F / GSAP implementations.

### Two parallel industries

| World | What they optimize for | Typical stack | Failure mode |
|---|---|---|---|
| Creative-dev awards | Sensation in 8 seconds, craft, novelty | Custom WebGL, GSAP, Lenis, Rive | Unusable, slow, empty of substance |
| SWE / AI hiring | Scanability, proof, GitHub | Next.js + Tailwind template | Invisible, identical to 10,000 others |
| Student “cyber/AI” | Looking technical | Terminal clone, neon green, chatbot | Immediately reads as costume |

The target is a **third world** that almost nobody occupies well: *instrumented editorial*. Sites that feel like a precision tool and a magazine at the same time. Closest living relatives: Rauno Freiberg, Evervault, Linear/Vercel craft, Darkroom, Dennis Snellenberg’s information architecture (not his clones), Mat Voyce’s motion discipline, Kiarash Adl’s agent-readable portfolio, and Longda’s “the demos *are* the portfolio.”

### What the 2024–2026 awards actually rewarded

- **Awwwards Site of the Year 2024:** Igloo Inc (Abeto) — 3D world *plus* easy scroll. Jury explicitly praised the combination of immersion and navigability.
- **Awwwards Site of the Year 2025:** Lando Norris (OFF+BRAND) — two-color identity, WebGL + Rive, Webflow, motorsport as a system of interactions. Users’ Choice too.
- **Developer Site of the Year 2025:** Messenger (Abeto) — a *tiny* 3D game (5.7 MB load, 17.5 MB peak). The lesson is not “make a game.” The lesson is **budgeted spectacle**.
- **Site of the Year 2023:** Lusion v3 — studio-grade real-time graphics as identity.
- **FWA 2025 portfolios:** Stefan Vitasović (dual WebGL/desktop vs stripped mobile), contemplative 3D islands, gamefolios.
- **CSSDA 2025:** Bruno Simon nominated for WOTY; Kiarash Adl flagged for “portfolio engineered for humans *and* AI agents” (MCP, GPU motion, dual view modes). That last one is the most relevant novelty for this brief.

### Open-source reality check

GitHub is flooded with “Next.js + Three.js + Tailwind + Framer Motion 3D portfolio” repos. Almost all of them are **anti-references**: Earth canvases, skill logo walls, tilt cards, EmailJS forms, purple glow. Stars do not mean quality. Brittany Chiang v4 has 8k+ stars *because it is a template people copy*, which is exactly why it is now poison.

The repos worth studying are not “portfolio templates.” They are **production systems**:

- `brunosimon/folio-2025` — MIT, 930 commits, real game loop, real compression pipeline
- `basementstudio/website-2k25` — 858 commits, Next.js + R3F + Rapier + Zustand + CMS
- `darkroomengineering/satus` — the actual starter a serious creative studio uses
- `darkroomengineering/lenis` — 15.9k stars, smooth scroll that keeps native accessibility
- `HakkaOfDev/hakkaofdev.fr` — the best-engineered terminal portfolio, and still the wrong metaphor for *this* person
- `longda/ai-engineer` — the only AI-engineer repo I found that treats the site as a skills lab rather than a brochure with a chatbot stuck on it

---

## 2. Craziest UI/UX patterns — steal / don’t steal

Format for each: **Website → What they did → Why it works → Borrow → Do not copy**

### Navigation

**Rauno Freiberg (`rauno.me`) → OS-like surface, horizontal craft galleries, command-menu thinking, dock, sound, minimap experiments.**
Works because navigation *is* the personality: a design engineer who thinks in tools. Borrow: ⌘K as a first-class way to jump to any project, essay, or experiment; a minimap for long case studies; sound as optional feedback. Do not copy: a fake macOS desktop. On a student site it reads as “I followed a YouTube OS-portfolio tutorial.”

**Locomotive → overlay menus, scroll-driven slideshows, project as a continuous reel.**
Works because the studio’s whole identity is motion-in-scroll. Borrow: one overlay menu that is a designed object, not a hamburger afterthought. Do not copy: smooth-scroll-as-personality. Lenis is a tool, not a brand.

**DVEIN / canvas-drawn navigation.**
Works as a studio flex. Borrow: nothing for v1. Do not copy: drawing-based nav. Recruiters will bounce.

### Scrolling

**Igloo Inc → immersive 3D *driven by ordinary scroll*.**
Works because the user never has to learn a new input. Borrow: if 3D exists, scroll is the camera. Do not copy: a world you have to “figure out.”

**Rauno 2025 / Fleur Moreau / Locomotive → horizontal scroll for work.**
Works when the content is visual and sequential. Borrow: a single horizontal *work index*, not a whole horizontal site. Do not copy: site-wide horizontal scroll. It is hostile on trackpads, lethal on mobile, and now a cliché of 2022–2024 awards sites.

**GSAP pin + scrub (everywhere).**
Works when one sequence has a reason to be a sequence (a pipeline, a timeline, an architecture). Borrow: pin a RAG/agent pipeline and scrub through stages. Do not copy: pinning every section. That is the “animations everywhere” anti-pattern.

### Cursor / hover

**Cuberto → magnetic buttons, image distortion, cursor as a character.**
Works for a motion studio. Borrow: one magnetic primary CTA, maybe. Do not copy: custom cursors site-wide. They fight accessibility, lag on Windows, and scream “I watched a Cuberto clone tutorial.”

**Minh Pham / Hon Tran → WebGL displacement between project images, GSAP-driven `uProgress`.**
Works because the shader serves the *work imagery* instead of replacing it. Borrow: displacement only on project-to-project transitions, same ease as the DOM. Do not copy: liquid blobs in the hero.

### Typography

**Mat Voyce (`matvoyce.tv`) → kinetic type as the whole identity. Next.js + GSAP + Strapi. Awwwards SOTD, GSAP Site of the Year nominee.**
Works because Voyce *is* a type-in-motion artist; the site is honest. Borrow: one authored type moment (loader, or a section title), split-text on GPU (`transform`/`opacity` only). Do not copy: every headline exploding into characters. That is 2018 Codrops.

**Lando Norris → two colors, enormous type, lime `#D2FF00` on near-black `#111112`.**
Works because the constraint *is* the brand. Borrow: a two-color lockup with one industrial accent. Do not copy: lime, F1 energy, or “explosive” sports motion.

### Page transitions

**Award sites in general → shared-element image transitions, shader wipes, overlay curtains.**
Works when the image is the same object on both pages. Borrow: project thumbnail → case study hero as one continuous object. Do not copy: 800ms branded curtains on every route. They punish repeat visitors.

### WebGL / Three.js / shaders / particles / 3D

**Bruno Simon 2025 → a real-time world with seasons, weather, physics, 3D UI, multiplayer whispers, achievements. Vite, Three.js, TSL/WebGPU, Blender naming conventions, instancing, Draco, KTX2, mobile quality presets. MIT on GitHub.**
Works because it is *his* life’s work and a teaching artifact. Borrow: mobile quality presets, pause the renderer off-screen, cap DPR at 2, instancing, compressed textures. Do not copy: the car, the island, or “portfolio as game.” A year of work. Wrong professional signal for an AI/security engineer.

**Lusion v3 → Houdini-baked vertex animation, cloth, transmissive materials, studio engine.**
Works as a studio showreel. Borrow: the *standard* (3D only where it is the product). Do not copy: a Lusion clone with one floating torus.

**Basement Studio 2025 → 3D room you can inspect, basketball minigame, Next.js 15, R3F, Rapier, Zustand, Basehub/Sanity, open-sourced.**
Works because the 3D is a studio and the 2D pages still work as a normal website. Borrow: **dual surface** — immersive layer *and* conventional content pages. Do not copy: the room, the basketball, the pets.

**Messenger (Abeto) → a complete 3D game in ~6 MB.**
Works because of the budget. Borrow: a hard asset budget (e.g. hero WebGL < 1.5 MB). Do not copy: a game.

**Weisdevice → glitched 3D world, baked lighting (no realtime lights), 0.76 MB model, Howler.js, CSS `wobble` filter, GSAP, vanilla JS.**
Works because the glitch is autobiographical, not a “cyber” skin. Borrow: baked lighting, pause `requestAnimationFrame` when leaving the scene, 30fps raycasts. Do not copy: malfunction-as-UX. Cute in an art thesis. Fatal in a hiring site.

**The Monolith Project → 13-scene scroll film, R3F + GSAP.**
Works as narrative. Borrow: scroll = camera only if there is a story with a beginning and end. Do not copy: a 13-scene personal myth.

**“Where Worlds Take Shape” (Jerome Reynet, Awwwards SOTD 2026) → playable WebGL world, mini-games, projects as exploration.**
Works as a creative-dev manifesto. Do not copy. Usability score on Awwwards was the weak part. That is the tell.

### Storytelling / case studies

**Dennis Snellenberg → giant type, image-led work list, case studies as the product.**
Works because the IA is ruthless: work, then more work. Borrow: work-first index, no “Hi I’m.” Do not copy: the visual skin. It has been cloned to death (`dennis-snellenberg-portfolio` on GitHub, Olivier Larose YouTube rebuilds).

**Longda `ai-engineer` → the portfolio *is* a monorepo of live AI systems: spec, RAG, eval harness, agents, guardrails, observability, token economics, MCP.**
Works because a hiring manager can *operate the work*. Borrow: this philosophy completely. Do not copy: shipping live LLM calls on the public site without a cost/auth story (he already disabled them in production for that reason).

### Command palettes / terminals / OS

**cmdk (Vercel/Linear/Raycast) → fuzzy command menu as the power-user layer.**
Works because it is *additive*. The GUI still exists. Borrow: ⌘K for projects, writing, contact, theme, resume. Do not copy: making the palette the only UI.

**HakkaOfDev → Next.js 16 terminal with 21 commands, 22 locales, Spotify, guestbook, PDF CV, 360+ tests, CSP, WCAG theme audit.**
Works as a software artifact. The engineering is excellent. Borrow: command registry architecture, tests, security headers, dual “minimal view.” Do not copy: the terminal as the homepage. Among CS students this is now as generic as the three-column card grid. Recruiters who are not engineers bounce. Accessibility of a terminal-first site is poor.

**Sat Naing / KonradOS / Kali-terminal clones.**
Do not copy. The genre is exhausted.

**“I over-engineered my portfolio into an OS” (dineshd.dev and dozens like it).**
Works as a joke about over-engineering. Do not copy unless the joke is the point — it is not, here.

### Grids / brutalism / editorial / split / asymmetric

**Bloomberg Businessweek / MSCHF / Balenciaga (as references, not portfolios).**
Works when the brand is confrontation. Borrow: oversized type, one broken grid moment, system fonts used *on purpose*. Do not copy: full brutalism. It fights long-form case studies and reads as fashion, not systems.

**Editorial magazines (and the better designer portfolios: Taiki Sato, Victor Berbel).**
Works because reading is the interaction. Borrow: case studies that look like papers/essays with figures, not cards. Do not copy: Fraunces + cream + terracotta (current LLM default editorial).

### Image distortion / video / sound

**Lando Norris / OFF+BRAND → Rive + WebGL + sound as motorsport.**
Borrow: Rive for 2D motion that would be stupid to do in Three.js (gauges, glyphs, loaders). Do not copy: autoplaying cinematic audio. Always user-initiated.

**Weisdevice / Bruno → spatial sound, Howler, Web Audio.**
Borrow: one optional sound layer, remembered in `localStorage`, off by default. Do not copy: keypress clacks on a terminal.

### Loading / cursors / easter eggs / dataviz / interactive resumes

**Bruno’s achievements, whispers, cookie counter.**
Works because the world is already a game. Borrow: one easter egg that *rewards inspection* (a hidden eval dashboard, a `/llms.txt`, an MCP endpoint). Do not copy: Konami code, matrix rain, “sudo rm -rf.”

**Kiarash Adl → MCP endpoint, Ed25519-signed discovery, dual view modes, GPU motion, “engineered for humans and AI.”**
Works because it is 2026-specific and on-brand for an AI engineer. Borrow: `llms.txt`, structured project JSON, MCP or a well-known agent feed, a human GUI that does not depend on the agent layer. Do not copy: letting agents “execute terminal commands” on your site. Cute, dangerous, and a security own-goal for someone in cybersecurity.

---

## 3. Open-source implementations worth actually reading

### Production-quality (study these)

#### `brunosimon/folio-2025`
- **URL:** https://github.com/brunosimon/folio-2025
- **Live:** https://bruno-simon.com
- **Stack:** Vite, vanilla JS, Three.js, TSL/WebGPU, custom physics, Howler/Web Audio, Blender pipeline
- **Architecture:** explicit game loop in 15 ordered phases (inputs → physics → view → weather → instancing → audio → render → monitoring). This is the opposite of “put a Canvas in a React component.”
- **Interesting:** Blender naming conventions drive runtime behavior (`refLandingPhysicalFixed` → physics body). Grass looping trick. Palette texture for merged geometry colors. Daily leaderboard. OpenAI moderation on whispers.
- **Performance:** instancing, frustum cull, ETC1S/UASTC textures, Draco, mobile quality preset (no water blur, no DoF, lower shadows), DPR discipline, WebGPU when available.
- **Mobile:** lower preset, still a 3D world. Touch/gamepad.
- **Production quality:** yes. Year of work.
- **Reuse:** compression scripts, quality presets, “pause when hidden,” not the world.

#### `basementstudio/website-2k25`
- **URL:** https://github.com/basementstudio/website-2k25
- **Live:** https://basement.studio
- **Stack:** Next.js 15, React 19, R3F, Drei, Rapier, Zustand, Motion, Tailwind, Sanity/Basehub, PostHog
- **Architecture:** 3D scene graph *and* conventional App Router pages. Navigation store maps routes to camera scenes. Inspectable objects. CMS-driven work.
- **Interesting:** basketball minigame as proof the physics stack is real; inspectable viewer pattern; loading via Zustand + workers.
- **Performance / mobile:** dual 2D/3D; content pages exist if WebGL is too heavy.
- **Production quality:** yes. Real studio site.
- **Reuse:** the *split* between immersive and documentary surfaces. Zustand scene graph. CMS for case studies.

#### `darkroomengineering/satus`
- **URL:** https://github.com/darkroomengineering/satus
- **Live (studio):** https://darkroom.engineering
- **Stack:** Next.js 16, React 19, Tailwind v4 + CSS Modules, Lenis, GSAP, Tempus (single rAF), optional R3F, Sanity, Storybook, Bun, oxlint, Playwright, asset budgets
- **Architecture:** `components/` = UI, `lib/` = everything else, WebGL behind a feature flag. Cascade contract so Tailwind and modules cannot fight.
- **Interesting:** `llms.txt` + agent-content routes (AEO). `setup:project` strips unused integrations. Anti-slop oxlint rules. Lighthouse in CI.
- **Performance:** asset weight budgets, instant navigations, Lenis that does not break sticky/a11y.
- **Production quality:** this is the closest thing to a *correct* foundation for a serious site.
- **Reuse:** start here if the stack is Next.js. Do not start from `create-next-app` and invent motion infrastructure.

#### Related Darkroom tools
- **Lenis** (https://github.com/darkroomengineering/lenis) — smooth scroll on top of native `scrollTo`. Use this, not Locomotive, not a CSS `scroll-behavior` hack.
- **Tempus** — one `requestAnimationFrame` for the whole app. Mandatory if GSAP + WebGL coexist.
- **Hamo** — performance-oriented React hooks (`useScrollTrigger`, `useTransform`).

#### `HakkaOfDev/hakkaofdev.fr`
- **URL:** https://github.com/HakkaOfDev/hakkaofdev.fr
- **Live:** https://hakkaofdev.fr
- **Stack:** Next.js 16, Tailwind v4, next-intl, Zustand, Supabase, React-PDF, Spotify, Vitest, Playwright
- **Architecture:** command descriptors → registries → renderers. This is how a command UI should be built.
- **Interesting:** `help | grep`, `man`, theme WCAG audit, locale-subsetted PDF fonts, CSP.
- **Mobile:** window chrome collapses; still a terminal.
- **Production quality:** yes, as software. No, as a *direction for this brief*.
- **Reuse:** command registry, security headers, PDF generation, i18n patterns. Not the metaphor.

#### `longda/ai-engineer`
- **URL:** https://github.com/longda/ai-engineer
- **Stack:** pnpm + Turborepo, Next.js, TypeScript, Upstash Vector, Redis, Braintrust, MCP
- **Architecture:** objectives 1–15 map the AI engineering lifecycle. Retrieval track is one continuous program (ingest → RAG → eval → context architecture → fine-tune).
- **Interesting:** eval harness in the UI; citations; cost dashboard; live AI disabled in production on purpose.
- **Production quality:** conceptually yes, early as a product.
- **Reuse:** *the idea that selected projects are runnable systems with visible evals.* This is the strongest AI-engineer reference I found.

### Useful but not canonical

| Repo | Why look | Why not fork |
|---|---|---|
| `bchiang7/v4` | Clean Gatsby IA, archive table | 8k stars of clones. Instantly dated. |
| `AliBagheri2079/dennis-snellenberg-portfolio` | How people implement Lenis+GSAP+FM page transitions | A clone of a clone |
| `satnaing/terminal-portfolio` | Terminal UX details (autocomplete, history, PWA) | Genre is dead as a homepage |
| `once-ui-system/magic-portfolio` | Tokenized Next.js portfolio kit | Looks like every Once UI site |
| `Txemalon/3d-portfolio` | 3D keyboard hero, Lenis, seasonal themes | 3D keyboard is a tutorial object |
| `wehwayne2/weisdevice-project` | Baked lighting, Howler, tiny assets | Art piece, not a hiring site |
| `Plattnericus/ThreeJS_Portfolio` | GitHub stars → living 3D world | Charming, not a system |

### Explicitly do not use

Anything described as “futuristic 3D immersive developer portfolio” with glassmorphism, neuromorphism, AI chatbot, galaxy of projects, and skill matrices. `senotron/modern-portfolio` is the Platonic form of this sludge.

JavaScript Three.js portfolio templates from YouTube (Earth + stars + tilt cards + EmailJS) teach the *wrong* 3D: decorative, slow, and unrelated to the work.

---

## 4. Design pattern library

### NAVIGATION
- **Example:** Linear/Vercel ⌘K; Rauno dock + horizontal craft; Dennis overlay work list
- **Interaction:** keyboard jumps, mouse browses, URL still works
- **Implementation idea:** cmdk overlay + a persistent, tiny index (not a 64px glass navbar). Sections are not `Home About Projects Contact`. They are `Index / Systems / Lab / Notes / Signal`.

### HERO
- **Example:** Lando’s two-color lockup; Voyce kinetic type; Bruno’s world (as a warning); Evervault’s product explaining itself
- **Interaction:** the first screen should *do work*, not introduce a person
- **Implementation idea:** no “Hi, I’m.” First viewport is either (a) the best system, mid-operation, or (b) a typographic index of systems with one live telemetry pulse. Name is present but not the headline.

### PROJECTS
- **Example:** Longda’s live demos; Dennis case studies; Basement inspectables; Minh Pham image transitions
- **Interaction:** list → inspect → deep case. Not grid → modal → GitHub.
- **Implementation idea:** 3–5 **systems** as long-form case studies (problem, constraints, architecture, failure modes, evals, what you’d redo). Everything else in an **archive table** (year, type, stack, links) like Chiang’s archive — that part of Chiang is still good.

### ABOUT
- **Example:** Rauno’s craft index as autobiography; Voyce’s motion as bio
- **Interaction:** about is a *residue* of the work, not a page of adjectives
- **Implementation idea:** a short operator file: education, internships, research, open source, security scope. Written like a README, not a LinkedIn summary.

### EXPERIENCE
- **Example:** not a vertical timeline with logos
- **Interaction:** internships and research as systems with dates, not as HR rows
- **Implementation idea:** a single scrollable **log** (time on one axis, systems on the other). Clicking a stint filters the work. No “5+ years passion.”

### CONTACT
- **Example:** Evervault’s calm seriousness; Bruno’s in-world contact (too far)
- **Interaction:** contact is a protocol
- **Implementation idea:** email, calendar, GitHub, a public key, maybe an MCP endpoint. A form is optional. “Let’s connect” is banned. A small, precise handshake.

### TRANSITIONS
- **Example:** Minh Pham displacement; shared-element image
- **Interaction:** the project image never dies
- **Implementation idea:** View Transitions API + one GSAP/WebGL exception for featured systems. Honor `prefers-reduced-motion` with `gsap.matchMedia`. Instant navigations (Satus/Next 16) over theatrical curtains.

### 3D
- **Example:** Messenger’s 6 MB budget; Weisdevice’s 0.76 MB model; Bruno’s presets; Satus opt-in WebGL
- **Interaction:** 3D explains a system (embedding space, attack surface, agent graph) or it does not exist
- **Implementation idea:** one optional WebGL *instrument* on the homepage or inside a case study. Feature-flagged. DPR ≤ 2. Renderer paused off-screen. No 3D on mobile unless it degrades to a static figure.

### MOBILE
- **Example:** Stefan Vitasović’s dual experience (FWA): full WebGL desktop, stripped mobile, custom capability hook. Basement’s 2D pages.
- **Interaction:** mobile is a reading/scanning tool, not a shrunk desktop
- **Implementation idea:** **two honest experiences**, not one broken one. Mobile: typographic index, case studies, archive, command input at the top. No horizontal scroll, no custom cursor, no physics.

### COMMAND / AGENT LAYER
- **Example:** cmdk; Kiarash MCP; Satus `llms.txt`
- **Interaction:** humans click, power users type, agents fetch structured data
- **Implementation idea:** three interfaces, one content model. JSON for projects. `llms.txt` + `/api/agent` or `.well-known` profile. MCP only if it is read-only and boringly secure.

### CASE STUDY FIGURES
- **Example:** Longda eval UI; Evervault encryption diagrams; research papers
- **Interaction:** diagrams that can be hovered into explanations
- **Implementation idea:** architecture drawings as first-class, not screenshots of Figma. Optional interactive: toggle a RAG stage, see retrieval set change.

---

## 5. Why a design works — the seven-way split

This is the part most “inspiration” blogs skip. They collect screenshots. Screenshots lie.

### VISUAL NOVELTY
What actually looks different in 2026: **constraint**. Two colors (Lando). Kinetic type that is the product (Voyce). Baked, imperfect textures (Weisdevice). Editorial scale with no cards (Dennis). Precision product surfaces (Rauno, Evervault, Linear).
What does *not* look different anymore: dark theme, Inter/Geist, glass, purple glow, grid of project cards, floating 3D objects, neon green terminals.

### INTERACTION NOVELTY
Different is not “more animation.” Different is a **new verb**. Drive (Bruno). Inspect (Basement). Command (Linear). Scrub a pipeline. Query an agent-readable dossier. Play a 6 MB game (Messenger).
Most student sites have no verb. They have scroll-reveal.

### INFORMATION ARCHITECTURE
The sites that communicate work well do one of three things:
1. **Work-first index** (Dennis, Chiang archive, Rauno craft)
2. **World that contains work** (Bruno, Basement) — high cost
3. **Work as runnable systems** (Longda) — right for this person

They do *not* do: Hero → About me → Skills logos → 6 cards → Contact form.

### TECHNICAL NOVELTY
Interesting in 2026: WebGPU/TSL, dual-experience capability hooks, MCP/AEO (`llms.txt`), eval harnesses in the UI, Tempus single rAF, Rive+WebGL hybrid, compression pipelines, signed agent discovery.
Not interesting: “I used Three.js.” Everyone has. “I used GSAP.” Everyone has. “I added a chatbot.” Everyone has.

### BRAND / PERSONALITY
A site feels like a person when **one decision is inexplicable unless you know them.** Weisdevice’s melancholy robot. Bruno’s car. Voyce’s type. Rauno’s obsessive micro-interactions. Lando’s lime. Evervault’s refusal to look like a hacker movie.
A site feels like a template when every decision is explicable as a trend.

### PERFORMANCE
What makes award sites slow: 4k textures, multiple WebGL contexts, continuous particle systems, autoplaying video, custom scroll fighting the browser, layout thrash from split-text, unused 3D on mobile, font-loading explosions.
What the good ones do: one context, compressed textures, DPR cap, pause off-screen, capability detection, native scroll (Lenis), `prefers-reduced-motion`, asset budgets in CI (Satus).

### USABILITY
Impressive but harmful, ranked by how often they appear:

1. **Unknown input** (WASD world, drag-to-explore with no affordance)
2. **Sound autoplay**
3. **Custom cursor** hiding the system pointer
4. **Horizontal-only**
5. **Loader > 4s** with no skip
6. **Smooth scroll** fighting keyboard/anchor/a11y
7. **Case studies trapped** behind WebGL that fails on Intel iGPU
8. **Terminal-only** for a non-engineer recruiter
9. **Chatbot as the only way to read the resume** (latency, hallucination, cost)

If a hiring manager cannot get to a project in two clicks, with JS disabled or WebGL unavailable, the site is a toy.

---

## 6. Anti-patterns — why they feel generic, and what replaces them

| Anti-pattern | Why it feels generic | Replacement |
|---|---|---|
| Giant “Hello, I’m X, a software engineer” | The default of every tutorial since 2018. Signals nothing. | Work on screen first. Name as metadata. |
| Floating blobs / spline 3D in hero | 2021–2023 Webflow/Spline epidemic | A figure that *is* a system (graph, embedding, pipeline) |
| Generic gradient mesh backgrounds | Midjourney + CSS mesh starter kits | Flat field, paper grain, or a *data* texture |
| Excessive glassmorphism | “AI” aesthetic from Apple WWDC + every GPT UI | Opaque surfaces, one translucent overlay max |
| Glowing purple AI UI | The LLM-slop palette. Frontend-design skill bans it for a reason. | One industrial accent. No glow. |
| Neon green Matrix cyber | The cybersecurity equivalent of purple AI. Every ThemeForest “hacker” template. | Security as *precision* (Evervault), not as *movie* |
| 3-column project cards | Bootstrap muscle memory | Index + 3 deep systems + archive table |
| Generic GitHub/LinkedIn icon row | Chrome, not content | Those links exist once, in the handshake, not as a social dock |
| Skill logo walls | You used React. So did everyone. | Skills appear *inside* systems (“reranker: this model, because…”) |
| “Passionate developer / always learning” | Empty. | A constraint you chose and why |
| Meaningless statistics (100+ commits, 10k lines) | Unverifiable vanity | Eval numbers, latency, cost, coverage, bounty scope — with method |
| Excessive scroll animations | Motion as wallpaper | One motion language, mostly still |
| AI-generated illustrations | Uncanny, same faces, same lighting | Real diagrams, real photos, or no images |
| Unnecessary 3D | 3D that does not explain the work | 3D only as an instrument |
| Animations everywhere | No hierarchy of motion | Signature in one place, quiet elsewhere |
| Brittany Chiang clone | The most forked portfolio in history | Steal her *archive table*, nothing else |
| Terminal homepage | CS-student default 2022–2026 | Terminal as a *mode*, not the product |
| RAG chatbot glued to a template | “I took an API course.” Hallucinates your resume. | Runnable evals; optional grounded assistant with citations and a documented refusal policy |
| Fake macOS / Windows XP skins | Costume | If OS, then Linear/Raycast — tools, not skins |
| Boot sequences | 2010s cyber | Instant first paint. Loader only for the optional WebGL instrument |
| Custom cursor + magnetic everything | Tutorial soup | System cursor. Maybe one magnetic primary |
| Marquee “open to work” | Cheap motion | A precise availability line |
| Numbered 01 / 02 / 03 decoration | LLM layout default | Numbers only on real sequences (pipeline stages) |

**Cybersecurity-specific warning.** Searching “cybersecurity portfolio” returns Matrix templates, HackFolio neon green, CRT scanlines, glitch titles, boot loaders. This look now signals *junior costume*, not competence. A serious security person looks more like Evervault, a well-typeset advisory PDF, or a research group page than like Mr. Robot.

**AI-engineer-specific warning.** Searching “AI engineer portfolio” returns chatbots, purple gradients, and “Ask my AI clone.” The adult version is Longda (systems with evals) and Kiarash (agent-readable, dual view). Build toward those, not toward ChatGPT wrappers.

---

## 7. Exceptional sites, classified by design direction

Not ranked. Grouped. ~28 sites. Each entry: what matters, not a tourist brochure.

### Direction A — Real-time worlds (high craft, high risk, usually wrong for this brief)

**1. Bruno Simon — Folio 2025**
- URL: https://bruno-simon.com
- Category: 3D game-world portfolio
- Exceptional because: a complete real-time product with seasons, physics, 3D UI, sound, multiplayer traces, achievements. Open-sourced.
- Interaction: drive, then discover work as objects
- Visual: stylized nature, palette-texture models
- Type: in-world 3D UI, not editorial
- Layout: spatial, not paginated
- Motion: physics + wind + weather, not scroll-reveal
- Tech: Vite, Three.js, TSL/WebGPU, Blender conventions, Draco/KTX2, Howler
- Learn: performance as a creative constraint; mobile presets; do not imitate the metaphor

**2. Basement Studio 2025**
- URL: https://basement.studio — https://github.com/basementstudio/website-2k25
- Category: studio as inspectable 3D space + real 2D site
- Exceptional because: 3D and CMS content coexist
- Interaction: inspect objects; play basketball; still click “Work”
- Visual: branded 3D set
- Tech: Next 15, R3F, Rapier, Zustand, Motion
- Learn: dual surface. Always have a documentary mode.

**3. Igloo Inc (Abeto) — SOTY 2024**
- URL: via Awwwards / igloo
- Category: 3D brand world with scroll
- Exceptional because: immersion without a new input language
- Learn: scroll-as-camera, not WASD-as-camera, if you ever do 3D

**4. Messenger (Abeto) — Dev SOTY 2025**
- URL: https://messenger.abeto.co
- Category: tiny browser game as site
- Exceptional because: 5.7 MB load for a whole world
- Learn: **budgeted spectacle.** If an experiment is not this cheap, it does not ship on a hiring site.

**5. Lusion v3 — SOTY 2023**
- URL: https://lusion.co
- Category: studio WebGL engine
- Exceptional because: graphics as identity, optimized for weak hardware
- Learn: 3D is the product of a 3D studio. You are not a 3D studio.

**6. Active Theory**
- URL: https://activetheory.net
- Category: custom WebGL engine, GLSL, bloom/dispersion
- Learn: engines, not libraries, at that level. Out of scope.

**7. Samsy Gen-02**
- URL: https://samsy.ninja
- Category: navigable rooms of a decade of work; Vue + GSAP + custom WebGPU; Awwwards SOTD
- Learn: rooms as IA can work for a veteran with 60 awards. Not for a student with 8 projects.

**8. Weisdevice**
- URL: https://www.weisdevice.xyz
- Category: autobiographical glitch world
- Exceptional because: baked light, tiny assets, sound, melancholy
- Learn: personality through material, not through chrome. Do not copy glitch-as-UX.

**9. Where Worlds Take Shape (Jerome Reynet)**
- URL: Awwwards SOTD May 2026
- Category: playable portfolio
- Weak usability score. Proof that “portfolio as game” still loses people.

### Direction B — Motion identity (type, scroll, image)

**10. Mat Voyce**
- URL: https://matvoyce.tv
- Category: kinetic typography portfolio
- Exceptional because: motion *is* the work. Next + GSAP + Strapi. SOTD + GSAP SOTY nominee.
- Type: the medium
- Learn: one authored motion language; CMS for the work; do not kinetic-type a resume

**11. Minh Pham (dev: Hon Tran)**
- URL: https://minhpham.design
- Category: designer portfolio as artifact
- Exceptional because: GSAP system + WebGL displacement *around* imagery, fluid type tokens, SOTD, dev score 7.77
- Learn: one ease, one timing scale, WebGL driven by the same timeline as DOM

**12. Lando Norris (OFF+BRAND) — SOTY 2025**
- URL: https://landonorris.com
- Category: personal brand as high-performance platform
- Visual: 2 colors only, lime + black
- Tech: Webflow + WebGL + Rive + GSAP
- Learn: identity through ruthless constraint; Rive for 2D motion; mobile not an afterthought. Do not steal lime or F1.

**13. Cuberto**
- URL: https://cuberto.com
- Category: magnetic cursor studio
- Learn: hover as craft. Do not clone the cursor.

**14. Locomotive**
- URL: https://locomotive.ca
- Category: scroll as studio signature
- Learn: overlay menus, reel of work. Smooth scroll is now table stakes via Lenis, not a differentiator.

**15. Dennis Snellenberg**
- URL: https://dennissnellenberg.com
- Category: image-led freelance index
- Exceptional IA: work first. Visual language over-copied.
- Learn: structure, not skin.

### Direction C — Product craft / interaction engineering

**16. Rauno Freiberg**
- URL: https://rauno.me
- Category: design-engineer OS of details
- Exceptional because: hundreds of small true interactions (⌘K, minimap, x-ray, blur reveal, sound). The site is a museum of care.
- Visual: dark, sparse, product-like
- Type: product sans, not display circus
- Layout: horizontal collections of craft
- Motion: micro, spatial, never decorative
- Tech: Next.js, React, a lot of custom
- Learn: **this is the interaction philosophy to steal.** Not the OS skin — the standard of care.

**17. Darkroom**
- URL: https://darkroom.engineering
- Category: studio that ships the infrastructure
- Exceptional because: the open-source *is* the portfolio (Lenis, Satus, Tempus)
- Learn: tools as proof of engineering taste

**18. Evervault**
- URL: https://evervault.com
- Category: security product that does not look like “cyber”
- Exceptional because: encryption explained with calm UI, not skulls and terminals
- Learn: **the visual language of serious security.** This is the anti-HackFolio.

**19. Linear**
- URL: https://linear.app
- Category: product, not portfolio
- Learn: high contrast, monochrome + one accent, command palette, motion as feedback. Also: this look is becoming default SaaS. Do not become “Linear but a resume.”

**20. Vercel / cmdk**
- URL: https://vercel.com — https://cmdk.paco.me
- Learn: command palette as a layer. High-contrast engineering brand. Geist is now overused; do not use Geist as personality.

### Direction D — Editorial / experimental 2D

**21. Stefan Vitasović — Portfolio 25 (FWA)**
- URL: FWA case; live varies
- Category: editorial + WebGL, dual experience
- Tech: R3F, Drei, Framer Motion, SCSS, Zustand, custom virtual scroll, R2 video
- Exceptional because: **capability hook** → rich desktop / stripped mobile. Procedural DOM art with a seed. Infinite about layout.
- Learn: dual experience is not a compromise; it is a feature.

**22. Taiki Sato**
- URL: https://taikisato.com
- Category: designer portfolio, CSSDA WOTD + Awwwards HM
- Learn: a portfolio can win awards without being a WebGL circus if the design is actually designed.

**23. Victor Berbel 2025**
- URL: CSSDA WOTD
- Category: grid, scroll, rebuilt case studies
- Learn: rewriting copy and case studies is part of craft, not just the framework.

**24. Roman Jean-Elie — Portfolio ’25**
- URL: Awwwards SOTD Nov 2025
- Category: creative developer, self-designed motion
- Learn: solo sites can still score on creativity if every transition is authored.

### Direction E — AI-native / agent-readable (sparse, important)

**25. Kiarash Adl**
- URL: https://25x.codes (also CSSDA entry; MCP at `/.well-known/mcp.llmfeed.json`)
- Category: portfolio as protocol
- Exceptional because: dual view, GPU motion, OKLCH, MCP, signed discovery
- Learn: **make the site queryable by agents without making the site a chatbot.** Keep writes/commands out of the public MCP.
- Risk: novelty can outrun the work. The protocol is not a substitute for case studies.

**26. Longda — ai-engineer**
- URL: https://github.com/longda/ai-engineer
- Category: portfolio as skills lab
- Exceptional because: the IA *is* the AI engineering lifecycle
- Learn: show evals, citations, cost, failure modes. Disable paid inference in public if you cannot afford it — document that choice; it is mature.

### Direction F — Control group (know them so you can refuse them)

**27. Brittany Chiang v4**
- URL: https://v4.brittanychiang.com — https://github.com/bchiang7/v4
- Category: the default engineer portfolio
- Why it worked in 2020: clear IA, good writing, real work, open source
- Why it fails in 2026: thousands of forks. Using it is like showing up to an interview in the same shirt as the previous ten candidates.
- Learn: archive table, quality of project writing. Nothing visual.

**28. Terminal / OS student portfolios (Sat Naing, Kali clones, Ghost OS, HackFolio)**
- Category: costume technical
- Why they feel clever at 1am and cheap at 9am
- Learn: command parser design, then put it behind ⌘K

---

## 8. Possible design directions (radically different)

These are not skins. Each is a full product concept. Difficulty is for a strong student over ~6–10 weeks, not a studio of 12.

### CONCEPT A — The Inspection Surface
A site that behaves like a precision instrument for looking at systems.
- **Visual:** flat, calibrated, one accent, mono for metrics, a non-default display face. Tick marks, not cards. Paper or graphite, not OLED rainbow.
- **Layout:** index of systems; each opens as a dossier with figures.
- **Nav:** tiny persistent index + ⌘K. No hamburger theater.
- **Hero:** a live figure from the best system (retrieval trace, agent graph, threat surface) already running.
- **Projects:** 3–5 dossiers. Architecture, constraints, evals, failures, links.
- **Interactions:** hover inspects; click pins a figure; keyboard jumps.
- **Motion:** one ease, short, mostly opacity/transform. Figures can scrub.
- **Type:** disciplined pairing. Not Inter, not Geist, not Fraunces.
- **Color:** 90% neutral, 10% signal color that is *not* purple, lime, or matrix green.
- **Stack:** Next.js (Satus-like), Lenis, GSAP, cmdk, optional R3F behind a flag.
- **Difficulty:** medium-high. **Perf risk:** low if 3D is optional.
- **Memorable because:** it feels like using a tool, not visiting a brochure.
- **Fit:** excellent.

### CONCEPT B — The Runnable Lab (Longda, pushed)
The site is a monorepo of live systems. The GUI is just the control panel.
- **Visual:** product console. Honest, slightly dense, documented.
- **Hero:** pick a system, hit run (or replay a recorded run if live inference is off).
- **Projects:** each route is a demo: RAG with citations, agent trace, eval table, cost.
- **Stack:** Next.js + whatever the systems actually use. Recorded traces for production.
- **Difficulty:** high (the work must be real). **Perf risk:** medium (API, not GPU).
- **Memorable because:** a hiring manager can *operate* you.
- **Risk:** looks like a dashboard template if the visual design is lazy. Needs Concept A’s eye.
- **Fit:** excellent as the *project layer*, not as the only aesthetic.

### CONCEPT C — The Agent-Readable Dossier (Kiarash, corrected)
Three consumers: recruiter, engineer, agent.
- **Visual:** two human views (editorial / compact) plus a documented machine view.
- **Nav:** view switcher. `llms.txt`, JSON, read-only MCP.
- **Hero:** “this site is a structured object.” Then prove it by showing the schema *and* the human essay.
- **Difficulty:** medium. **Perf risk:** low.
- **Memorable because:** almost nobody serious has done this well yet.
- **Risk:** gimmick if the human site is weak; security own-goal if MCP can execute.
- **Fit:** strong as a *layer*, not the whole identity.

### CONCEPT D — Editorial Systems Magazine
A magazine about one person’s systems.
- **Visual:** typographic, issue-like, huge titles, figures, footnotes.
- **Hero:** masthead + “Issue: Systems.”
- **Projects:** long-form reporting. Pull quotes are metrics.
- **Stack:** Next.js, MDX, GSAP for type only, almost no WebGL.
- **Difficulty:** medium (writing is the hard part). **Perf risk:** very low.
- **Memorable because:** nobody in AI/cyber does this; they all do dashboards.
- **Risk:** LLM-editorial defaults (cream, terracotta, Fraunces). Must avoid.
- **Fit:** strong if you will actually write.

### CONCEPT E — The 3D Instrument (not a world)
One WebGL object that *is* a model of your work: a navigable agent graph, an embedding space of projects, a threat-map, a training-run landscape.
- **Visual:** scientific visualization, not a game art direction.
- **Hero:** the instrument. Click a node, the dossier opens.
- **Stack:** R3F + GSAP + capability hook. Static SVG fallback.
- **Difficulty:** high. **Perf risk:** high.
- **Memorable because:** spatial memory of your work.
- **Risk:** becomes a particle blob. If the instrument is not literally your data, it is decoration.
- **Fit:** optional signature, not the site.

### CONCEPT F — Quiet Protocol (anti-spectacular)
Almost nothing. Fast. Typeset like a research group. One insane detail.
- **Visual:** HTML-first, system or one groteseque, brutal in the Rob Pike sense but with actual typography.
- **Hero:** name, one sentence of work, a list.
- **Signature:** maybe the best command palette in the industry, or a single perfect pipeline scrub.
- **Difficulty:** high taste, low tech. **Perf risk:** none.
- **Memorable because:** confidence. The work has to carry it.
- **Risk:** looks unfinished if the type is weak; looks arrogant if the work is thin.
- **Fit:** only if the case studies are exceptional.

### CONCEPT G — Security Briefing (Evervault, not HackFolio)
The site as a classified-but-published briefing.
- **Visual:** document, stamps as *typographic* jokes not clipart, redaction as a real interaction (reveal architecture layers).
- **Interaction:** redaction sliders = level of technical depth. Recruiter sees outcome; engineer lifts the black bars.
- **Risk:** novelty redaction gets old; easy to look theatrical.
- **Fit:** good *interaction* for case studies, bad as total identity (you are not only a security person).

### CONCEPT H — Motion Score (Voyce, translated)
The site is conducted. Type and figures move on a single score.
- **Visual:** type-led, dark or paper, no 3D.
- **Hero:** a 4-second authored type piece that states the thesis, then never plays again.
- **Stack:** GSAP + SplitText + Lenis.
- **Risk:** looks like every GSAP showcase if the typeface is default.
- **Fit:** good for loader + section titles, not the whole IA.

---

## 9. Hybrid direction — one product, not a mashup

Do not combine A–H. That produces a theme park.

**Ship this:**

# THE INSPECTION SURFACE

**One visual identity:** calibrated editorial instrument.
**One interaction philosophy:** inspect, don’t decorate.
**One information architecture:** systems, not sections.

### What it is

A website that feels like a well-made instrument panel laid over a magazine. You can read it. You can also open it up. Power users command it. Agents can fetch a structured copy. WebGL, if present, is one instrument, not a world.

It should feel closer to **Rauno × Evervault × Longda × Voyce (in small doses)** than to Bruno, Lando, HackFolio, or Chiang.

### Visual identity (locked intent, not tokens yet)

- Surfaces are opaque. No glass stack.
- Two neutrals + **one** accent that is not purple, lime, or phosphor green. (When design starts: pick an accent with a reason — e.g. a calibration color, a warning amber, an ink used on real lab printouts — not a trend color.)
- Type: one display face with actual character (not Inter/Geist/Fraunces/PP Neue Montreal unless you have a reason), one mono for data, one readable text face.
- Layout: asymmetric index, not a 12-column card grid. Figures aligned like a paper.
- Texture: optional paper grain or scope-grid at 2–4% opacity. No mesh gradients.
- Dark *or* light as a designed default, not a lazy dark-mode toggle copied from a template. If both exist, they are two calibrated themes (see Weisdevice’s honest rebake, not a CSS invert).

### Interaction philosophy

**Inspect, don’t decorate.**

- Default state is still.
- Motion happens when the user’s question changes: opening a system, scrubbing a pipeline, switching depth.
- Hover on a figure reveals structure (this box is the reranker; this edge is a tool call).
- Keyboard: `j/k` or arrows through systems, `enter` to open, `⌘K` for everything, `esc` out.
- Custom cursor: no.
- Sound: off by default, one optional tick layer.
- Reduced motion: the site remains complete.

### Information architecture

```
/                   Index of systems (not a bio hero)
/systems/[slug]     Dossier: problem → constraints → architecture →
                    failure modes → evals → links → what I’d redo
/archive            Table of everything else
/lab                Optional experiments (WebGL instrument, traces)
/notes              Writing, CTF/research notes, postmortems
/signal             Contact as protocol (email, key, GitHub, calendar)
/llms.txt           Machine-readable summary
/api/profile        JSON. Read-only.
```

About and experience are not top-level marketing pages. They are a column on the index and a block inside dossiers.

**Recruiter path (8–15 seconds):** index shows 3 systems with one-line outcomes + archive + PDF. No WebGL required.
**Engineer path:** dossiers with architecture and evals.
**Agent path:** `llms.txt` + JSON. No hallucinated chatbot required.
**Peer/awards path:** one signature instrument + motion language + command palette.

### Hero experience

Not a greeting. The first viewport is the **index already in motion at rest**: a typographic list of systems, one of them live (a recorded trace scrubbing itself slowly, paused on hover). Name, one sentence of positioning, availability — all secondary.

Banned first-viewport content: “Hi, I’m”, spinning torus, chatbot input, boot log, skill chips.

### Project presentation

Each featured system is a **dossier**, not a card:

1. One-line outcome (what it did in the world)
2. Context (hackathon / internship / research / OSS)
3. Constraints (time, data, eval, threat model)
4. Architecture figure (interactive optional)
5. What failed
6. How you measured
7. Links (repo, demo, paper, writeup)
8. What you would redo

Unfeatured work goes in the archive table. This is how you look prolific without looking like a card farm.

### Signature interactions (maximum three)

1. **⌘K inspection palette** — jump to any system, heading, note, or metric.
2. **Pipeline scrub** — at least one dossier where scroll or a slider moves through a real pipeline (ingest → chunk → retrieve → rerank → generate → eval).
3. **Depth / redaction control** — a single control that changes technical depth (recruiter / engineer / adversary-model). Optional.

If WebGL exists, it is a visualization of *your data* (projects as a graph, runs as a landscape), with an SVG/PNG fallback. It is not a hero background.

### Animation

- One GSAP ease, one duration scale (Minh Pham lesson).
- Shared-element transition from index figure to dossier hero.
- No scroll-reveal on every paragraph.
- Lenis if desired; native scroll must still work without it.
- Tempus or equivalent if WebGL + GSAP share a frame.

### Typography & color strategy

- Display type does the personality. Body type does the reading. Mono does the truth (metrics, hashes, model names, CVEs, latencies).
- Color is semantic: accent = inspectable, muted = meta, danger = actual failure/risk, not decoration.
- No glow. No gradient text. No 01–02–03 ornaments.

### Technical stack (recommended, not implemented)

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js App Router (Satus as reference, not necessarily as fork) | Documents, MDX dossiers, instant nav, SEO, `llms.txt` |
| Styling | CSS Modules or vanilla CSS with tokens. Tailwind only if it stays invisible | Tailwind as aesthetic is how you get the template look |
| Motion | GSAP + ScrollTrigger | Timeline control; Motion/FM for micro UI only |
| Scroll | Lenis optional | Accessibility-preserving |
| Palette | cmdk | Power user layer |
| 3D | R3F **opt-in**, one route | Dual experience |
| Content | MDX + typed JSON for systems | One content model, three interfaces |
| Sound | none in v1 | |
| Hosting | Vercel or similar | |

**Do not** start from a 3D portfolio YouTube template, Once UI Magic Portfolio, Brittany Chiang, or a terminal repo.

### Difficulty and performance

- **Difficulty:** high in taste and writing; medium in engineering if WebGL stays optional.
- **Performance budget (intent):** first meaningful paint < 1.5s on 4G; JS for the index small; WebGL async after idle; Lighthouse not a god but CI asset budgets yes; `prefers-reduced-motion`; no WebGL on low-memory mobile.
- **v1 without WebGL should already feel complete.** That is the Basement/Stefan lesson, applied to an engineer.

### Why this is memorable

Because it does not look like a creative-dev toy and does not look like a student template. It looks like **a person who builds systems built a system for showing systems.** The novelty is the verb — *inspect* — which matches AI, security, and backend work. The awards-circuit tricks (command palette, one authored motion language, optional instrument, agent-readable layer) are in service of that verb, not in place of it.

### What this is not

- Not a 3D world
- Not a terminal
- Not a fake OS
- Not a chatbot
- Not a cyberpunk skin
- Not a SaaS landing page
- Not a Brittany Chiang fork with better fonts
- Not “all of the concepts in one site”

---

## 10. Mapping this to your actual profile

You are not a creative developer. Using Bruno/Lusion as the *goal* would mis-hire you.

You are a CS/cyber student with AI systems, backend, OSS, hackathons, research, internships. The site should make a staff engineer think: *this person can be dropped into a messy RAG/agent/security problem and will instrument it.*

That means:

- **Featured work** = systems with architecture and evals, even if they started as hackathon projects. Rewrite them as systems, not as trophies.
- **Hackathons** = constraints and what you cut. Not logos of sponsors.
- **Cybersecurity** = threat models, writeups, scope, responsible disclosure. Not scanlines.
- **AI/ML** = data, retrieval, failure, eval, cost. Not “powered by GPT.”
- **Open source** = issues, design docs, who uses it. Not star counts as hero stats.
- **Internships/research** = what changed because you were there.

If a project cannot fill the dossier template in section 9, it goes in the archive table. That discipline will do more for the site than any shader.

---

## 11. Brutal recommendations (so design does not start on a lie)

1. **Do not design from Awwwards moodboards.** Design from the hybrid direction, then look at Rauno, Evervault, Voyce, Minh Pham, Satus, and Longda as *standards of execution*.
2. **Do not implement WebGL in week 1.** If the MDX dossiers and the index are not interesting in HTML, 3D will not save them.
3. **Write the three featured dossiers before any visual exploration.** If the writing is thin, the site will be thin.
4. **Plan the dual experience now.** Desktop can have the instrument. Mobile is a reading machine.
5. **Treat agents as a real audience.** `llms.txt` + JSON. Skip the public chatbot unless it is grounded, cited, cost-capped, and optional.
6. **If you add MCP, it is read-only.** You study security. Do not ship a novelty RCE.
7. **Motion budget:** one language. If everything moves, nothing is designed.
8. **The first thing to kill in any mock:** cards-in-cards, purple, glass, Inter, “Hi I’m”, skill logos, GitHub contribution maps as decoration.
9. **Timebox spectacle.** Messenger is 6 MB. Bruno took a year. You do not have a year to spend on grass shaders.
10. **The site should survive a recruiter with the GPU blocked, the sound off, and 20 seconds.** If it doesn’t, it is not a portfolio. It is a demo scene.

---

## 12. Suggested next step (still not design, still not code)

When you want to continue, the correct next artifact is **not** Figma decoration and **not** a Next.js scaffold.

It is:

1. A one-page **content inventory** of real projects, internships, research, OSS, hackathons — tagged as *dossier* vs *archive*.
2. A **motion/interaction one-pager** restating: verb = inspect; three signatures max; dual experience.
3. Then, and only then, visual design: type pair, two neutrals, one accent, layout of the index and one dossier.

Until the content inventory exists, any visual design is costume.
