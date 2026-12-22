// vite.config.js
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

const routes = [
  "under-construction",
  "grid-glitches-me",
  "data-trash",
  "banners",
  "card-glitches-me",
  "naotos-cards",
  "naotohieda",
  "nail-salon",
  "workshops",
  "naotos-festival",
  "khm-thesis",
  "spektrum"
];

function generateRoutePages() {
  return {
    name: "generate-route-pages",

    writeBundle() {
      const outputDir = path.resolve("docs");
      const source = path.join(outputDir, "index.html");

      if (!fs.existsSync(source)) {
        throw new Error(`Could not find ${source}`);
      }

      for (const route of routes) {
        const routeDir = path.join(outputDir, route);

        fs.mkdirSync(routeDir, { recursive: true });
        fs.copyFileSync(
          source,
          path.join(routeDir, "index.html")
        );
      }
    }
  };
}

// https://vitejs.dev/config/
export default defineConfig(async ({ command, mode }) => {
  return {
    plugins: [generateRoutePages()],
    root: '.',
    build: {
      cssCodeSplit: false,
      outDir: "docs",
      rollupOptions: {
        input: "./index.html"
      }
    },
    optimizeDeps: {
      esbuildOptions: {
        define: {
          // fix for hydra-synth
          global: "window"
        },
      }
    },
    server: {
      host:"0.0.0.0",
      port:3000,
      strictPort: true,
    },
    preview: {
      host:"0.0.0.0",
      port:3000,
      strictPort: true,
    },
  };
});
