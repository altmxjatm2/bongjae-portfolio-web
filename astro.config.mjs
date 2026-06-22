// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Static single-page portfolio. Output is fully static for Netlify.
export default defineConfig({
  site: "https://bongjae-portfolio.netlify.app",
  vite: {
    plugins: [tailwindcss()],
  },
});
