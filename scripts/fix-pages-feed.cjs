// The feed plugin resolves root-relative permalinks against the origin,
// dropping a GitHub Pages repository subpath. Prefix only this site's URLs.
const { readFileSync, writeFileSync } = require('node:fs');
const { origin, pathname } = new URL(process.env.SITE_URL);
const base = pathname.replace(/\/$/, '');
if (base) {
  const path = 'public/feed/atom.xml';
  const xml = readFileSync(path, 'utf8');
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rootLink = new RegExp(`(<id>|href=")${escape(origin)}/(?!${escape(base.slice(1))}(?:/|"|<))`, 'g');
  writeFileSync(path, xml.replace(rootLink, `$1${origin}${base}/`));
}
