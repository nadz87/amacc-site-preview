/**
 * Astro does not rewrite hardcoded root-absolute strings in templates against the
 * configured `base` — only `astro:assets`-processed images get that treatment. Every
 * literal "/img/..." or "/en/..." string in a component must be passed through this,
 * or it 404s the moment the site is deployed under a subpath (e.g. GitHub Pages
 * project sites at /reponame/).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL; // e.g. '/amacc-site-preview/' or '/'
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}
