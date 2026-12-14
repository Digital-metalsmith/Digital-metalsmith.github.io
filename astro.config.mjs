import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow, so the same
// code works for username.github.io and for username.github.io/repo.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  base: process.env.BASE_PATH || '/',
  markdown: {
    shikiConfig: { theme: 'gruvbox-dark-medium', wrap: false },
  },
});
