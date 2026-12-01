import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const web = fileURLToPath(new URL("../web", import.meta.url));
const here = fileURLToPath(new URL("./", import.meta.url));

// One page renders either the React original or the Vue port with the same CSS, so screenshots compare 1:1.
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  esbuild: { jsx: "automatic" },
  resolve: {
    alias: [
      { find: "@web", replacement: web },
      // the Vue ports live in apps/web/registry-vue, which has no node_modules of its own
      { find: /^vue$/, replacement: here + "node_modules/vue/dist/vue.runtime.esm-bundler.js" },
      { find: /^reka-ui$/, replacement: here + "node_modules/reka-ui" },
      { find: /^react$/, replacement: web + "/node_modules/react" },
      { find: /^react\/(.*)$/, replacement: web + "/node_modules/react/$1" },
      { find: /^react-dom\/(.*)$/, replacement: web + "/node_modules/react-dom/$1" },
      { find: /^@base-ui\/react\/(.*)$/, replacement: web + "/node_modules/@base-ui/react/$1" },
    ],
    dedupe: ["vue", "react", "react-dom"],
  },
  server: { fs: { allow: [".."] } },
});
