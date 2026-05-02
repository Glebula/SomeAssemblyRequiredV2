# Some Assembly Required

React + Vite + Tailwind prototype for a client-side robotics engineering game.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Build:
   ```bash
   npm run build
   ```

## Notes
- Fully client-side React state; refresh resets run.
- Includes mission draw, timed build, curveball, question, simulation, results flow.


## Deploy to GitHub Pages
1. Push this repo to GitHub.
2. In GitHub, open **Settings → Pages**.
3. Set **Source** to **GitHub Actions** (not Deploy from branch).
4. Push to `main` (or `work`) to trigger deployment using `.github/workflows/deploy-pages.yml`.
5. After the workflow succeeds, your link appears in **Settings → Pages** and in the Actions run summary.

### Why branch deployment showed no link
When Pages is set to **Deploy from branch**, GitHub only publishes static files that already exist in the selected branch/folder (usually `/docs` or root). Since Vite output (`dist/`) was never committed to such a folder, there was nothing for Pages to publish.
