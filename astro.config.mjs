import { defineConfig } from 'astro/config';

// Bahasa Melayu is the default locale and serves from the root: the migrated blog
// is 94% BM (109 of 116 posts), so English is the secondary language, not the peer.
// Deployed as a GitHub Pages project site for client preview only — this `site`/`base`
// pair points at the temporary preview URL, not the eventual production domain
// (www.amacc.com.my). Swap both back before any real launch.
export default defineConfig({
  site: 'https://nadz87.github.io',
  base: '/amacc-site-preview',
  i18n: {
    defaultLocale: 'ms',
    locales: ['ms', 'en'],
    routing: {
      prefixDefaultLocale: false, // ms at /, en at /en/
    },
  },
  server: { port: 4321 },
  // Keeps review screenshots clean; re-enable if you want the in-page dev tools.
  devToolbar: { enabled: false },
});
