import { defineConfig } from 'vite';

// GitHub Pages can be slow / flaky on some networks, so the tiny HTML document is
// served by GitHub Pages while the JS, CSS and fonts are fetched from jsDelivr's
// GitHub CDN (same gh-pages branch, CORS enabled, immutable hashed files).
// Change this to './' if you prefer a fully self-contained build on your own host.
export default defineConfig({
  base: process.env.NEON_SELFHOSTED === '1'
    ? './'
    : 'https://cdn.jsdelivr.net/gh/jh8tk4r8y6-dotcom/neon-harbor@gh-pages/',
  build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 1200 },
});
