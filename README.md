# Portfolio

React + Vite + three.js.

    npm install
    npm run dev      # dev server
    npm run build    # production build in dist/

Content (projects, skills, links) lives in `src/data/content.js`.
Project screenshots: put images in `public/projects/` and set `image` on the project in `content.js`.
Pushes to `main` deploy to GitHub Pages via `.github/workflows/deploy.yml` (set Pages source to "GitHub Actions" in the repo settings).
