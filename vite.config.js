import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: https://saran-r-007.github.io/mechnido/
// Override at build time with VITE_BASE (e.g. VITE_BASE=/ for a custom domain).
const GITHUB_PAGES_BASE = "/mechnido/";

// GitHub Pages has no server-side rewrites, so unknown paths such as
// /mechnido/products are answered with 404.html. Serving the app shell there
// lets React Router mount the deep link instead of showing a dead page.
function html404Fallback() {
  return {
    name: "mechnido-404-fallback",
    apply: "build",
    writeBundle(options) {
      const outDir = options.dir || resolve(process.cwd(), "dist");
      const shell = resolve(outDir, "index.html");
      if (!existsSync(shell)) return;
      writeFileSync(resolve(outDir, "404.html"), readFileSync(shell));
    },
  };
}

export default defineConfig(() => ({
  base: process.env.VITE_BASE || GITHUB_PAGES_BASE,
  plugins: [react(), html404Fallback()],
  server: {
    host: true,
  },
  preview: {
    host: true,
  },
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    target: "es2020",
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "three", test: /node_modules[\\/]three[\\/]/, maxSize: 450000 },
            { name: "gsap", test: /node_modules[\\/]gsap[\\/]/ },
            {
              name: "react-vendor",
              test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/,
            },
          ],
        },
      },
    },
  },
}));

