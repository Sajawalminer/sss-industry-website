# SSS Industry Website

A React + Vite website for SSS Industry (garment manufacturing & export, Sialkot, Pakistan).

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to the `dist/` folder.

## Deploy — GitHub Pages (free, no third party)

1. Push this project to a GitHub repo.
2. Confirm `vite.config.js` has `base: "/YOUR-REPO-NAME/"` matching your repo's exact name.
3. Run:
   ```bash
   npm run deploy
   ```
4. In GitHub, go to your repo → **Settings → Pages** → set source to the `gh-pages` branch.
5. Your site goes live at `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`.

## Deploy — Vercel or Netlify (free, third party)

1. Push this project to a GitHub repo.
2. In `vite.config.js`, change `base: "/sss-industry-website/"` to `base: "/"`.
3. Sign up at vercel.com or netlify.com with "Continue with GitHub".
4. Import this repo as a new project — build command `npm run build`, output folder `dist` (usually auto-detected).
5. Deploy. You'll get a live URL immediately, and it auto-redeploys on every `git push`.
