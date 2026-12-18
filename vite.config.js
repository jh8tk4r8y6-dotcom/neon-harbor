import { defineConfig } from 'vite';

// Relative base so the build runs from any static host / GitHub Pages sub-path.
export default defineConfig({
  base: './',
  build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 1200 },
});
