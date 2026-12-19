import { existsSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** `vite preview` serves dist/<route>/index.html like Vercel does, instead of always the home page. */
function prerenderedPreview(): Plugin {
  return {
    name: "prerendered-preview",
    configurePreviewServer(server) {
      const dist = join(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, _res, next) => {
        const path = (req.url ?? "/").split(/[?#]/)[0].replace(/\/+$/, "");
        if (path && !path.includes(".") && existsSync(join(dist, path, "index.html"))) {
          req.url = `${path}/index.html`;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), prerenderedPreview()],
  server: {
    port: 5180,
    strictPort: false,
    open: true,
  },
  preview: {
    port: 5180,
  },
});
