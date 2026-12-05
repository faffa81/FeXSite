import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// A GitHub Pages project site is served from /<repository>/, so the workflow
// sets VITE_BASE. Local development and custom domains use the root instead.
const base = process.env.VITE_BASE ?? "/";

export default defineConfig({
  base,
  plugins: [react()],
});
