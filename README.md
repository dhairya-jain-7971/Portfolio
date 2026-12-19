# Portfolio

React + Vite + three.js.

    npm install
    npm run dev      # dev server
    npm run build    # production build in dist/

Content (projects, skills, links) lives in `src/data/content.js`.
Project screenshots: put images in `public/projects/` and set `image` on the project in `content.js`.
Pushes to `main` deploy on Vercel.

Contact form: the browser posts to `/api/contact` (a Vercel serverless function in `api/contact.js`), which emails the message to you through Resend. The API key never reaches the browser. Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (no `VITE_` prefix) in Vercel → Settings → Environment Variables, and in a local `.env` for `npm run dev`. (Web3Forms was dropped: its free plan refuses server-side sends.)
