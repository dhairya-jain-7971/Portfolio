# Project history

How this portfolio got from a static page to what it is now. Newest first.

## 19 Dec 2026: React rebuild, five redesigns, a 3D character (later removed)

**Matte black + coder type (current).**
Backgrounds switched from dark green to neutral matte black (`#0A0A0A` / `#111111`). Project cards are set in JetBrains Mono with `~/` before each title, `//` before the category and `>` bullets. Skills went from five divided columns, to a `skills.js` code block, to category cards in a 4 + 3 grid (Languages, Frontend, Backend, Databases & infra / AI / ML, Tools, Fundamentals) showing logo tiles with name tooltips; Fundamentals stays as text chips since those have no logos. The resume link was removed from the contact section (the hero keeps it). Contact became two columns: a pulsing "Open to SWE & ML internships" status, "Let's talk." and the subline on the left; an email card with a Copy button and four social cards (logo, handle) on the right. A living backdrop now sits behind every section: slowly drifting teal and deep-blue aurora glows, plus a dot grid lit by a spotlight that follows the cursor (both off under reduced motion). The work heading reads "Featured Projects". Recognition became two small side-by-side cards (trophy icon, mono title, `//` detail) instead of oversized rows.

**Designed project cards and hero texture.**
The bare text version felt empty, so design came back without screenshots or 3D: an interactive teal dot field behind the hero (moves away from the cursor), film grain over the page, and one wide card per project with a designed flow visual on the left and the description on the right. Asha Awaaz: the app's tagline "बोलो, लिख जाएगा", a live waveform and the README's example sentence split into extracted fields. Pay-pipeline: agent → policy → Razorpay diode with the app's default limits, and the hash-chained audit trail as linked blocks. Tech stacks are shown as logos (Simple Icons; drawn glyphs for LlamaIndex and IndexedDB) with name tooltips.

**Clean, all-dark, no 3D, no screenshots.**
On request, every screenshot, the 3D model (GLB, depth portrait, Three.js) and the typing-sound toggle that went with it were removed, and `three` was uninstalled. Backgrounds are now two dark greens (`#08110F` and `#0D1A18`) alternating by section, with ivory text and muted teal accents; Contact is dark too. The hero is purely typographic: a very large stacked name, a lede, CTAs, email and a facts strip. Projects are clean two-column case studies (title, category, links | problem, what I built, stack).

**Premium editorial redesign (superseded the same day).**
Ink (`#101010`) and ivory (`#F3F0E9`) sections alternate on purpose, with muted teal (`#65B8A6`) as the one accent; Instrument Serif with Instrument Sans. Hero: stacked name, lede, CTAs, a facts strip, and the 3D character on a walnut desk with cast shadows, pointer-follow and a faded edge into the page. Work became two different case-study compositions built from real screens: Asha Awaaz phones from its README on a teal field (plus the live demo, asha-awaaz-seven.vercel.app), and Pay-pipeline screens captured from the app running locally in simulator mode (guardrails and the audit ledger). About is a large pull quote with a fact ledger, Skills a five-column index, Recognition large typographic rows, Contact a teal closing block. The brief's art.jpg / lavender-hair character was not used: art.jpg is no longer in the project and the jersey character was the latest explicit choice. Blinking and finger typing need a rigged model; see the GLB notes below.

**3D model refined.**
The mesh was smoothed (Taubin) and reduced to 90k faces (2.3 MB, down from 6.9 MB). The portrait is now painted onto the front per pixel in the shader, instead of per vertex, so the face and jersey are as sharp as the art; a per-vertex visibility weight keeps it off hidden and side surfaces. Model colours on the sides and back were colour-corrected and the teal rim light replaced with a neutral one. Still open: the back of the head is the model's guess, the mug is merged with the hand, no moving fingers.

**`5cd7468` Real 3D character model (GLB).**
Ran an image-to-3D model (TripoSR) on the portrait, on CPU. The mesh was reoriented and its faces flipped, then the portrait was projected onto the front so the face and jersey keep their colours. Result: `public/models/character.glb` (6.9 MB, ~173k vertices). Viewer: `CharacterModel.jsx` (360° orbit, zoom, reset, breathing, mug steam, typing clicks). Known limits: grainy clay-like face, hallucinated back of the head, mug merged with the right hand, no moving fingers.

**`68f0906` Toy typing scene removed.**
The hand-built character (boxes, spheres, capsules) was judged ugly and deleted. The portrait character became the only 3D scene.

**`dfe41b8` Portrait as a 3D surface; GitHub icon links.**
Estimated a depth map (Depth Anything V2 Small) and displaced a dense plane with it. This is kept as the fallback if the GLB fails to load. The "View source on GitHub" text links became a GitHub icon row in each project's spec sheet.

**`6d3c56d` Rebuilt to the "Obsidian Editorial" design.**
Followed the Stitch export: one continuous near-black surface (`#09090B`), hairline rules, a single teal accent (`#2DD4BF`), Instrument Serif / Inter / Source Code Pro. Sections: hero, selected work, about, skills, recognition, contact. No header or footer. Project panels show a spec sheet, and a Screenshot tab appears only when a real `image` is set in `src/data/content.js` (nothing invented).

**`82c49c0` Editorial burgundy and cream redesign (superseded).**
Alternating dark and light sections, coral accent, architecture diagrams for Asha Awaaz and Pay-pipeline. Replaced a few hours later by the Stitch design.

**`242f7f7` Rebuilt as a React + Vite app.**
The old static HTML/CSS/JS page became a React 18 + Vite + Three.js app with a GitHub Pages workflow (`.github/workflows/deploy.yml`). The first 3D character was voxel art, replaced by a smooth procedural model. Along the way:
- Resume PDF added (`public/Dhairya-Jain-Resume.pdf`), with buttons in the hero and contact sections.
- Optional typing-sound toggle (off by default). The sound was rewritten from a noise burst into a layered mechanical-keyboard model (`src/typingSound.js`).
- Timeline section, header and footer removed on request.
- Content corrected to "third-year" and the skills section shrunk.
- Impeccable design skill used: `PRODUCT.md` written, a polish pass applied.

### Design directions tried, in order
1. Black, white and a little red, with a pixel/voxel character.
2. Minimal black and white with a smooth 3D character.
3. Burgundy / cream / charcoal / lavender / coral editorial (UI generator brief).
4. Obsidian Editorial from Stitch.
5. Premium editorial: ink / ivory / muted teal, with real screenshots and the 3D character.
6. Clean all-dark green, typographic, no 3D and no screenshots (current).

### Decisions worth remembering
- Never fabricate achievements, projects, screenshots or metrics.
- Push to GitHub after every change; never force-push.
- Reference images, the Stitch export and the zip are git-ignored.
- The repo may still serve the old page until Pages is set to the "GitHub Actions" source.

## Oct 2025 to Oct 2026: static portfolio
Plain HTML, CSS and `script.js`, with a handful of commits tweaking layout and styling (`bf21618` through `c20a9fe`; "Improvised", "Update portfolio", "Delete image.png").

## Sep 2025: first portfolio page
`index.html`, `styling.css` and `script.js` created (`bac2920`, `51314ae`, `5d17423`).

## Jun 2025: repository created
First README commit (`1e11a53`).
