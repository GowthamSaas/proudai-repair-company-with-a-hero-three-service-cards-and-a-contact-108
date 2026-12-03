import plugin from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
export default defineConfig({ base: "./", plugins: [plugin()], logLevel: "warn",
  build: { outDir: "dist", emptyOutDir: true, sourcemap: false } });
