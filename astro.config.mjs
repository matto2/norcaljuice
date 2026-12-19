// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // The live URL. Astro uses it to build full links (e.g. Open Graph og:url).
  site: 'https://norcaljuice.wiki',
  // 'static' is Astro's default: every page is built to a plain .html file.
  output: 'static',
  // Keep the CSS as its own .css file in dist/ instead of inlining it into each page.
  build: { inlineStylesheets: 'never' },
});
