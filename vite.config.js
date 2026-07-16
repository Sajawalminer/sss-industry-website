import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANT: change 'sss-industry-website' below to match your exact
// GitHub repository name if it's different. This is only needed for
// GitHub Pages deployment. If you deploy on Vercel/Netlify instead,
// you can leave base as '/' (see comment below).
export default defineConfig({
  plugins: [react()],
  base: "/sss-industry-website/",
  // If deploying to Vercel or Netlify instead of GitHub Pages, use:
  // base: "/",
});
