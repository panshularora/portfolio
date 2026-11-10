# Creative direction — cinematic systems experience

**Status:** research + direction only. No code. No components.
**Constraint:** someone opens it and thinks “what the fuck is this,” then “this person builds hard systems.”
**Anti-goal:** anything ChatGPT would emit from “modern React + Tailwind developer portfolio.”

The previous live site was a typeset index. That is the opposite of this brief. This document replaces that direction. It does not decorate it.

---

## Phase 1 — What the award circuit is actually doing

Immersive 3D is no longer a garnish. In Q1 2026, Awwwards SOTD was majority WebGL. The winning pattern is almost always the same machine:

**Scroll (or a single verb) drives a camera through a world. Content is a place, not a section.**

The sites that fail — and there are thousands — add a torus to a Tailwind page. The sites that work make the 3D *be* the information architecture.

### How to read the examples

For each: what you see → what you do → why it is special → likely implementation → stack → practical for *your* portfolio → what to steal.

### 1. Bruno Simon — Folio 2025
**URL:** bruno-simon.com · MIT: `brunosimon/folio-2025`
**See:** A living island. Weather, seasons, grass, water, physics, 3D UI, other people’s whispers.
**Do:** Drive. Crash. Discover work as objects in the world. Unlock skins.
**Special:** The portfolio *is* a product. Input is play, not scroll-reveal.
**Built:** Vite, Three.js `WebGPURenderer`, TSL nodes, Rapier, Howler, Draco/KTX2, instancing, mobile quality presets, 15-phase game loop.
**Practical for you:** **No as a clone.** A year of work. Signals “creative-dev / Three.js teacher,” which you are not. Steal the *discipline*: quality presets, pause off-screen, compressed textures, TSL if you touch WebGPU.
**Steal:** performance as a creative constraint. Not the car.

### 2. Lusion v3
**See:** Studio identity as transmissive materials, cloth, Houdini-baked vertex animation.
**Do:** Scroll and hover. The graphics *are* the brand.
**Special:** 3D is not a scene on top of a site. It is the site’s skin.
**Built:** Custom Three.js engine, baked animation, aggressive mobile opts.
**Practical:** You are not a 3D studio. Steal material quality, not a Lusion-shaped blob.

### 3. Igloo Inc (Abeto) — Awwwards SOTY 2024
**See:** A 3D world you *scroll* through. Not WASD.
**Do:** Ordinary scroll. Camera does the rest.
**Special:** Immersion without a new input language. Jury called this rare.
**Built:** Scroll-mapped camera spline + real-time scene.
**Practical:** **Yes as a principle.** If we build a world, scroll is the camera. Never make a recruiter learn controls.

### 4. Messenger (Abeto) — Dev SOTY 2025
**See:** A tiny round planet. You deliver mail.
**Do:** Play a complete game.
**Special:** Whole world loads at **5.7 MB**. Spectacle with a budget.
**Practical:** Steal the budget, not the game. If an effect is not this cheap, it does not ship on a hiring site.

### 5. Basement Studio 2025
**See:** A 3D room you can inspect, *and* normal 2D pages for work.
**Do:** Click objects; also click “Work.”
**Special:** Dual surface. The 3D is a studio. The CMS pages still work if WebGL dies.
**Built:** Next 15, R3F, Rapier, Zustand, Motion, Sanity. Open-sourced.
**Practical:** **Mandatory pattern.** Documentary mode must exist.

### 6. Shader.se (Filip Kantedal) — Codrops 2026
**See:** 80s business-tech identity. Entire pages as WebGPU scenes. Snap between Hero and Work.
**Do:** Scroll. Scenes crossfade. Only the in-view page renders.
**Special:** Selective scene rendering. One pipeline, many scenes, no 60fps tax for off-screen worlds.
**Built:** Next/React, R3F, **TSL**, Lenis with custom snap, WebGPU with WebGL fallback.
**Practical:** This is the correct *architecture* for a multi-scene portfolio. Steal the “only render what’s on stage” rule.

### 7. Martin Laxenaire — gpu-curtains game-portfolio (Codrops 2025)
**See:** A site that became a game because WebGPU made multiple canvases from one device cheap.
**Do:** Unlock content. Play. Earn.
**Built:** Nuxt, GSAP, Lenis, **gpu-curtains** (his WebGPU engine), Sanity.
**Special:** One GPU device, several scenes. Gamification as *unlock*, not as costume.
**Practical:** Unlock is interesting for OSS/easter eggs. A full game is the wrong professional signal for you.

### 8. Tomasz Szmajda — “3D portfolio without a 3D model” (FWA, GSAP SOTD)
**See:** Walkable rooms / infinite corridor. Flat planes with textures. Paint-reveal shaders.
**Do:** Walk / scroll through rooms. Work lives in space.
**Special:** Depth without Blender. Honest constraint turned into a look.
**Built:** React 19, R3F 9, Three 0.182, GSAP, custom GLSL on MeshBasicMaterial, WebP.
**Practical:** **High.** You do not need to become a 3D artist. Planes + camera + shaders can win awards. Four months, not a year.

### 9. The Monolith Project (Ethan Chiu)
**See:** A 13-scene scroll film. Sketch → lit 3D. Moebius / 2001 mood.
**Do:** Scroll. You are in a directed short, not a website.
**Special:** One story, one camera, thirteen beats.
**Built:** Three.js, R3F, GSAP, custom shader framework, GPU particles.
**Practical:** Only if we have *one* story. Thirteen personal-myth scenes is too much. Steal “scroll = directed camera,” cap scenes hard.

### 10. Sébastien Lempens — 3D Paris
**See:** Scroll-tour of Paris. Scooter, skydive, first-person cuts.
**Do:** Scroll. Camera changes *register* (follow / fly / walk).
**Special:** Cinematic coverage, not one locked shot.
**Practical:** The register changes are the lesson. A Paris clone is nothing to do with you.

### 11. Minh Pham (dev: Hon Tran) — Awwwards SOTD
**See:** A designer’s work, intact. Images never get crushed.
**Do:** Move between projects. The picture *becomes* the next picture.
**Special:** WebGL displacement *around* the image, GSAP driving `uProgress` on the same timeline as DOM.
**Built:** GSAP system + Three.js shader plane + fluid type.
**Practical:** **Yes for project-to-project.** This is how a case study should arrive. Not a liquid blob in the hero.

### 12. Midwam (Immersive Garden)
**See:** Scroll-navigated WebGL world. Click-and-hold as a verb. Authored loader.
**Do:** Hold, release, scroll. The site teaches its own grammar.
**Special:** A second verb besides scroll.
**Practical:** One extra verb max. Hold-to-commit could map to “run this pipeline.”

### 13. INK Games (ToyFight) — one canvas
**See:** Complex 3D across many sections that *look* like separate canvases.
**Do:** Scroll a normal-looking page. 3D is local to modules.
**Special:** Single WebGL context. Drei `View` + scissor. Frame loop off when nothing 3D is visible.
**Built:** R3F, GSAP, Lenis, Styled Components.
**Practical:** **Yes if we mix 3D chambers with HTML dossiers.** One context or you will melt laptops.

### 14. DeepSee Commerce
**See:** An iceberg. Scroll *descends*. Fog and scattering as depth.
**Do:** Scroll down = go deeper.
**Special:** Metaphor = navigation. Depth is information.
**Practical:** Descent as a model of a stack (ingest at the surface, eval in the dark) is directly usable.

### 15. Active Theory / Resn / Cuberto (control group)
**See:** Studio-grade engines, magnetic cursors, particle identity.
**Do:** Hover theater.
**Special:** Craft at agency scale.
**Practical:** Do not clone Cuberto’s cursor as personality. A custom cursor is allowed *if it is a tool in the world* (a probe, a gripper), not a blob that follows the mouse.

### What the Instagram reel industrial complex is actually showing

The reels are usually 8 seconds of: liquid image slider, kinetic type, WebGL carousel, magnetic button, page wipe. Those clips are **elements**, not sites. If we stack all of them, we get the same sludge as “AI portfolio” — just more expensive.

**Rule:** one world, one verb, one shader language. Reels are a mood board, not a spec.

### Open-source that is actually worth reading (not YouTube Earth canvases)

| Repo | Why |
|---|---|
| `brunosimon/folio-2025` | Real game loop, TSL, compression, presets |
| `basementstudio/website-2k25` | Dual 2D/3D, inspectables, CMS |
| `darkroomengineering/satus` + Lenis + Tempus | Next + optional WebGL, one rAF |
| `zakky8/web-optimization` | 2026 WebGL/R3F/WebGPU performance notes |
| pmndrs: R3F, drei, rapier, postprocessing | The React 3D ecosystem |
| Codrops: Szmajda corridor, Shader.se pipeline, Weisdevice | Honest case studies with stack lists |

Do not fork “Next.js 3D portfolio Tailwind Framer Motion Earth.” That is the look you are fleeing.

---

## Phase 2 — Eight concepts (not a mashup)

I am not proposing “lab / OS / terminal / cyberpunk / museum.” Those are costumes. These are *systems metaphors* that happen to be cinematic.

### Concept 1 — THE PROCESS LINE
You do not scroll a page. You move **material through a machine**.
Ingest → chunk → retrieve → rerank → generate → eval → refuse.
Each station is a real project. Internships are the power and cooling. OSS patches are replacement parts on the floor.

### Concept 2 — LATENT WORKSPACE
A 3D workspace that *iterates* as you scroll — the BDH-CQ idea made spatial.
Projects are configurations of the same field. Effort (scroll) changes the solution. Failure modes (composition, gravity) are visible dead regions.

### Concept 3 — THE RETRIEVAL FIELD
A corpus you walk. Documents glow by relevance to a live query. If evidence is thin, geometry **collapses** and the site refuses — ContextMind as physics.
You cannot open a project you have not “retrieved.”

### Concept 4 — EXPLODED APPARATUS
One object. First seconds: it sits, slightly alive, parts magnetized to the cursor.
Scroll = exploded-view. Each subsystem is a project. Reverse-scroll reassembles. Timeline is the assembly log stamped on the parts.

### Concept 5 — DESCENT
DeepSee logic: the site is a stack. Surface is identity. You descend through internships (infrastructure), projects (chambers), evals (instruments), contact (the floor with a hatch).
Fog and light *mean* depth of technical detail.

### Concept 6 — THE AGENT ON A GRAPH
You do not navigate. You **dispatch**. An agent walks nodes (skills, repos, roles). You can seize the camera. When it fails, you see the trace. Easter egg: it loops, you debug it.

### Concept 7 — OPTICAL BENCH
A dark room of instruments: collimator, reranker prism, BKT clock, 144 Hz crystal, crown counter, 3GPP rack.
You look *through* devices at the work. Hover distorts the light path, not the copy.

### Concept 8 — THE SHORT FILM (13 beats max 7)
Directed camera. No free look. Seven chapters, one shader family, one typeface.
Beat 1 apparatus wakes. Beat 2 NeuroRead language mill. … Beat 7 handshake.
Closest to Monolith / Lempens. Highest craft, lowest agency.

---

## Phase 3 — Personality filter (what dies immediately)

You are not a creative developer. If the site could be Bruno’s island with different text, you lose.

Must survive this test: **a staff engineer who hates decoration still understands the system.**

Dies:
- Neon Matrix cyber
- Purple neural particles
- “AI brain” glass
- Skill logo planets
- Chatbot as the only IA
- Fake macOS
- Random torus / fluid sim with no coupling to content
- Custom cursor that is just a circle

Lives:
- Pipelines, refusal, evals, traces, constraints, failure modes
- Numbers with a method
- Open-source patches as physical objects
- Dual documentary surface (HTML dossiers still exist)

---

## Phase 4 — How 3D becomes IA (not a hero)

| If 3D is… | Then IA is… | Recruiter risk |
|---|---|---|
| A background | A Tailwind page | High. You look like a tutorial. |
| A world you drive | A game | High. Wrong profession. |
| **Stations on a line** | Process | Low if labeled. |
| **An exploded machine** | Systems diagram | Low. Engineers already read exploded views. |
| **A descent** | Stack | Low. Scroll is familiar. |
| A latent field | Embedding space | Medium. Looks like AI slop if the field is generic particles. |
| An agent graph | Runtime | Medium. Needs a legend in 3 seconds. |

3D is justified only when **moving in space changes what you know.**

---

## Phase 5 — Stack, only if it earns its seat

| Tech | Why | Enables | Cost | Simpler alternative |
|---|---|---|---|---|
| **Next.js App Router** | Dossiers, SEO, `llms.txt`, recruiters with GPU blocked | HTML fallback, routes | Low | Vite SPA — worse SEO |
| **R3F + Three** | Declarative scenes, one React tree | Scroll-tied camera, shaders | Bundle + GPU | Raw Three — more control, worse app structure |
| **GSAP + ScrollTrigger** | Directed camera, not `useFrame` soup | One timeline = one story | Modest | Motion — weaker for long scrubbed cameras |
| **Lenis** | Scroll as a stable 0–1 for the camera | Cinematic scrub | Can fight a11y if misused | Native scroll + ScrollTrigger scrollerProxy |
| **Custom GLSL / TSL** | Displacement, fog-as-depth, paint-reveal | The “WTF” moments | Authoring time | drei shaders — look like everyone else’s |
| **Rapier** | Only if parts can be grabbed / fall | Exploded apparatus, magnetic cursor | WASM + tick | No physics; animate with GSAP |
| **WebGPU / TSL** | Future path, compute particles | Bruno-level | Safari still a tax; fallback required | WebGL first, WebGPU if free via TSL |
| **Howler / Web Audio** | Machine hum, station clacks | Presence | Autoplay laws | Off by default |
| **Rive** | 2D gauges, loaders | Cheap motion | Extra runtime | GSAP/Lottie |
| **Spline** | — | — | Looks like Spline | **Do not** |
| **Framer Motion** | Micro UI only | Buttons, overlays | Fine | CSS |
| **Tempus / single rAF** | GSAP + WebGL sharing a frame | No double ticks | Tiny | Mandatory if both exist |
| **cmdk** | Jump for power users | Recruiter skip | Tiny | Keep |
| **Tailwind as aesthetic** | — | Template look | — | **Do not** |

**Do not add:** cannon, theatre.js, multiple WebGL contexts, postprocessing stack of 8 passes, custom cursor libraries, particle packs.

---

## Phase 6 — Performance design (before a single mesh)

Hard rules, not aspirations:

1. **First paint is HTML.** Name, one sentence, three systems, resume link. 3D mounts after idle or after loader skip.
2. **One WebGL context.** Drei `View` / scissor if multiple chambers.
3. **Pause `requestAnimationFrame` when the canvas is off-screen or tab hidden.**
4. **DPR cap 1.5–2.** Mobile 1.
5. **Budget:** hero GLB + textures **< 2.5 MB** gzipped. Messenger is the shame number (5.7 MB for a *game*).
6. **KTX2 / Basis + Draco.** No 4k PNG.
7. **Instancing** for any repeated part. No 200 draw calls of the same bolt.
8. **Capability hook:** `detect-gpu` or a 1-second FPS probe → High / Low / Document.
9. **Low:** baked camera video *or* SVG exploded-view. Not a broken 8fps soup.
10. **`prefers-reduced-motion`:** camera does not move; stations are an HTML list.
11. **Lenis optional.** Native scroll must work without it.
12. **No sound until a gesture.**
13. **CI asset budget** (Satus pattern). Fail the build if GLB grows.

Mobile is not a shrunk desktop. Mobile is **the schematic of the same machine** plus dossiers.

---

## Phase 7 — Strongest three, then one

### Concept A — Exploded Apparatus
**Visual language:** One machined object. Aluminum, oil, copper contacts, paper diagrams projected as textures. Not sci-fi, not cyberpunk, not Lusion candy. Think analog computer that grew a GPU.
**Interaction:** Cursor magnetizes nearby parts. Scroll explodes. Click a part to dock a dossier (HTML overlay, shared-element from the part).
**3D strategy:** One hero GLB (or assembled primitives + a few hero meshes). Exploded positions are authored, not physics soup. Optional Rapier only for the “drop a spare part” easter egg.
**Story:** The machine *is* the CV. NeuroRead = language mill. ContextMind = retrieval chamber with a refusal gate that physically shuts. Flora = optical bench. FrameDoctor = timing crystal. Samsung = reliability rack. Mphasis = enterprise bus. OSS = labeled replacement parts.
**Stack:** Next + R3F + GSAP ScrollTrigger + Lenis + one custom shader family (metal/oil/paper). No WebGPU required.
**Risks:** Looks like a product configurator if the object is generic. Looks like a student CAD dump if materials are default MeshStandard.
**Performance:** One mesh set, one context. Very doable under 2.5 MB if we do not import KitBash3D.
**Memorable:** People remember *the object*. “The kid with the exploded machine.”

### Concept B — Process Line (descent + stations)
**Visual language:** A long industrial/scientific line in fog. You never see the whole thing. Camera trucks along it. Stations light as you arrive. Horizontal on desktop, vertical descent on mobile.
**Interaction:** Scroll = convey. Hold (Midwam verb) = run the station’s pipeline (NeuroRead simplify stages, ContextMind retrieve→refuse). Cursor is a probe, not a blob.
**3D strategy:** Modular station kits (repeated structure, unique guts). Shader fog as depth. Minh Pham displacement when a station’s “output” becomes the next station’s “input.”
**Story:** Material (your career) is processed. Internships are power. Hackathons are overload tests. OSS is QA stamps.
**Stack:** Next + R3F + GSAP + Lenis + Shader.se-style “only render nearby stations” + GLSL fog/displace.
**Risks:** Becomes a boring factory game. Too long. Recruiter never reaches contact.
**Performance:** Must frustum-cull aggressively. 4–6 stations max, not 20.
**Memorable:** “I rode his pipeline.” The hold-to-run beat is the clip that gets screenshotted.

### Concept C — Retrieval Field
**Visual language:** A dark corpus. Documents as plates or volumes. A query string is a light. Relevance = scale and brightness. Low evidence = collapse + silence.
**Interaction:** Type or pick a query (“dyslexia,” “3GPP,” “refusal”). The field reconfigures. Click a survivor to open the dossier. If you query nonsense, the site **refuses** — same policy as ContextMind.
**3D strategy:** Instanced plates, GPU-driven attributes (no 200 meshes). One compute or vertex shader for layout. No pretty particles.
**Story:** The portfolio *is* a RAG system. You are the user. His work is the corpus. Hallucination is aesthetically forbidden.
**Stack:** Next + R3F + instancing + a small JS search (or embeddings baked at build time). GSAP for camera settle.
**Risks:** Looks like every “AI embedding visualization” on Twitter. Typing on first load loses impatient humans. Must have a default query already running.
**Performance:** Instancing makes this the cheapest of the three if we stay honest.
**Memorable:** The refusal. Nobody else’s portfolio shuts up.

---

## Tradeoffs (read this before the pick)

| | A Apparatus | B Process Line | C Retrieval Field |
|---|---|---|---|
| WTF in 8 seconds | Highest (one beautiful object) | Medium (need two stations) | High if collapse is violent |
| “Builds hard systems” | High if parts are labeled with real names | **Highest** (process *is* the work) | Highest *conceptually*, easy to miss |
| Recruiter in 15s | Good: explode + 3 labels | Risk: they bounce before station 2 | Risk: they don’t type |
| Instagram clip | Explode / reassemble | Hold-to-run a station | Field collapse |
| Build time | 4–8 weeks if we avoid Blender-as-career | 6–10 weeks (many scenes) | 3–6 weeks |
| Looks like AI slop if done badly | Product configurator | Factory tutorial | **Embedding demo #4000** |
| Mobile | Schematic of the same object | Vertical descent or list | 2D corpus list |
| Unique to *you* | Medium | High (your life is pipelines) | **Highest** (you already shipped refusal) |

**Bruno / island / game:** rejected. Wrong identity, wrong calendar.
**Optical bench / agent graph / 13-beat film:** strong supporting ideas. They can live *inside* A or B as a station, not as the whole site.
**Custom cursor:** only as a probe/gripper attached to A or B. System cursor on reduced-motion and mobile.
**Sound:** machine idle, off by default, one toggle, remembered.

---

## Recommendation — one direction

# THE EXPLODED APPARATUS, WITH A PROCESS LINE INSIDE IT

Not a mashup of all eight. A **single object** that, when exploded, *is* a process line.

**First 8 seconds**
Black. A loader that is the machine assembling itself (not a spinner). Sound off. Skip control visible at 1s. The object sits in a dark volume, materials reacting to a slow light, parts slightly magnetic to the cursor. No name in the center. The name is stamped on the chassis, small, like an instrument.

**Then**
Scroll explodes the apparatus along one axis (the process axis): ingest · retrieve · generate · eval · refuse.
Each floating subsystem is a project. Hovering a part highlights its **interfaces** (what it consumes, what it emits). Clicking docks an HTML dossier — architecture, constraints, failures, evals — with a Minh-Pham-style image/object transition. The 3D does not die; it goes to a dim surround.

**Internships / research / OSS**
Not an About page. They are **utilities on the chassis**: power (Samsung reliability), bus (Mphasis/BlackRock), QA stamps (Agenta, RAGAs, acf-sdk PRs). Click a stamp, the patch diff is the content.

**Who you are**
Never a bio paragraph as the hero. If they want a sentence, it is laser-etched on the nameplate:
*LLM pipelines that can refuse. RAG with citations. Agents you can inspect.*

**Transitions**
One shader family: metal, oil, paper, a single displacement for “this part becomes the next.” No page curtains. No route-wipe logos.

**Easter eggs**
- Pick up a dropped fastener (light Rapier). Under it: a hidden eval dashboard.
- Query box welded onto the retrieval chamber: type garbage, the gate slams (Concept C, contained).
- `ctrl-k` still exists. Power users skip the cinema.

**Stack (locked intent)**
Next.js App Router · R3F · Three.js (WebGL first) · GSAP ScrollTrigger · Lenis · one custom shader set · detect-gpu · optional Rapier for one interaction · Howler off-by-default · cmdk · MDX dossiers · **no Spline, no Tailwind-as-look, no Earth, no torus.**

**Why this one**
- WTF comes from *one unforgettable object*, not from 14 effects.
- Technical credibility comes from exploded-view literacy (engineers already think this way) plus real station names.
- It is cinematic (camera, depth, materials, magnetic parts) without being a game.
- It degrades: no WebGL → SVG/HTML exploded schematic of the **same** machine, same names, same dossiers.
- It cannot be produced by “make me a modern portfolio in Tailwind.” A unique object has to be designed.

**What I need you to approve**

1. **World:** one apparatus, exploded by scroll, not an open world, not a particle field.
2. **Verb:** scroll explodes / click docks. Optional hold-to-run on one station.
3. **Documentary layer:** HTML dossiers always exist.
4. **Palette direction:** machined dark + copper/oil, not purple, not matrix green, not glass.
5. **Scope cap:** 4–6 subsystems (NeuroRead, ContextMind, DataForge, Flora, plus utilities for internships/OSS). No 20-station factory.

If you want more WTF and less “industrial,” we swing the same architecture toward **Retrieval Field** as the object’s inner life (the machine is a corpus, explosion is a query). If you want more process and less object-fetish, we swing toward **Process Line** and the apparatus is only the first shot.

Say which of those three biases you want:

- **A-biased** (object you remember)
- **B-biased** (pipeline you ride)
- **C-biased** (field that refuses)

Default if you just say “go”: **A-biased exploded apparatus.**
