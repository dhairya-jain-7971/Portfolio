# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring engineers screening software-engineering and machine-learning internship candidates. They arrive from a resume, LinkedIn or a referral, skim quickly, and decide whether to open the resume, the GitHub repos, or send an email.

Secondary (unconfirmed, not to be designed for first): hackathon peers and collaborators.

## Product Purpose

Personal portfolio of Dhairya Jain, a second-year BTech Computer Science student (Walchand Institute of Technology, Solapur; 9.24 CGPA). It exists to get him SWE and ML internship interviews by showing shipped projects, skills and achievements, and by routing visitors to the resume, GitHub, LinkedIn, LeetCode and email.

Success: a recruiter leaves knowing what he has built, believes it, and contacts him or downloads the resume.

## Positioning

Full-stack and ML breadth in one student: ships end to end across web, backend and ML systems, backed by a strong academic record and hackathon results.

## Capabilities and Constraints

- Single-page site, React + Vite, with a three.js interactive 3D pixel (voxel) character of Dhairya coding (draggable, zoomable, animated typing and steam, optional synthesised mechanical-keyboard sound, off by default).
- Sections today: hero, about, skills, selected work, achievements, hobbies, contact.
- Resume PDF is served from `public/Dhairya-Jain-Resume.pdf` and linked from the hero and contact.
- Content lives in `src/data/content.js`.
- Terminology: the user says "SIH" for Smart India Hackathon and "Scaler x Wispr Flow" for a hackathon he was a finalist in.
- Open: exact SIH and Wispr Flow outcomes beyond "institute level, 2 editions" and "finalist"; live demo URLs.

## Brand Commitments

- Name: Dhairya Jain. Handles are in `src/data/content.js` (GitHub dhairya-jain-7971, LinkedIn, LeetCode dhairya_jain_7971, Instagram dhairya_jn_07).
- User-stated: the 3D pixel character is the centrepiece and wears a white football jersey reading RONALDO 7 on the back; the site is black, white and a little red gradient; typing sound is an optional, user-toggled extra.
- Voice: confident, a little playful (for example the laptop screen reads "What you trynna stalk"), never corporate.

## Evidence on Hand

- Resume: `Resume Dhairya.pdf` (summary, two projects, education, skills, certification: Machine Learning, Apna College; community management on Discord and YouTube).
- Projects with GitHub repos: Asha Awaaz (github.com/dhairya-jain-7971/asha-awaaz) and Pay-pipeline (github.com/dhairya-jain-7971/pay-pipeline), with their resume bullets.
- Achievements: 2x Smart India Hackathon institute level; Scaler x Wispr Flow finalist.
- Absent, so never fabricate: live demo links, screenshots of the projects, testimonials, user counts, benchmarks, LeetCode statistics, prize placements, internships or employment history.

## Product Principles

1. Proof over adjectives: every claim traces to the resume or a repo.
2. The recruiter's first ten seconds decide: who he is, what he built, how to reach him.
3. Personality is allowed, but it must never hide the content or slow the page.
4. Honest about stage: he is a second-year student and the site says so plainly.
5. Everything important works without sound, without a mouse drag, and on a phone.

## Accessibility & Inclusion

No product-specific standard was stated. Defaults apply: keyboard operable, reduced-motion respected (already handled for the 3D scene and reveals), sound off by default, readable contrast on the black background.


## Update: Obsidian Editorial (current direction)
- Visual direction now follows the Stitch export the user supplied: one continuous near-black surface (#09090B), hairline rules (#27272A), off-white text, a single teal accent (#2DD4BF), Instrument Serif + Inter + Source Code Pro. This supersedes the earlier burgundy/cream and black/white/red palettes.
- Dhairya is a third-year student. The hero shows the rendered portrait (public/portrait.jpg); the procedural Three.js character is an optional "Live 3D" view.
- Project panels never show invented screenshots: a Screenshot tab appears only when `image` is set in src/data/content.js.

## Update: premium editorial (current direction, supersedes Obsidian Editorial)
- Palette: ink #101010, ivory #F3F0E9, muted teal #65B8A6, grey #92918D (on ink) / #5E5C57 (on ivory). Dark and light sections alternate deliberately.
- Type: Instrument Serif (display) + Instrument Sans (text). No mono costume.
- Project imagery must be genuine: README screens or captures of the real app. Captions say where each came from.

## Update: clean all-dark (current, supersedes everything above)
- No 3D character, no screenshots, no typing sound. The user asked for these to be removed.
- Backgrounds stay dark: #08110F / #0D1A18 (black-green), ivory text #ECEAE3, muted teal #65B8A6 accent, grey #93A19C.
- Instrument Serif + Instrument Sans; typographic hero with a very large name.
