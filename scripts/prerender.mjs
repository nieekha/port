// Build step: save each page as finished HTML, so search engines, link previews and
// visitors who are still waiting for JavaScript see the real content. The app then
// takes over that HTML in the browser (src/main.tsx). Also writes 404.html and the sitemap.
//
// GitHub Pages only serves real files, so each page goes in its own folder:
// /projects/ is dist/projects/index.html.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

process.env.NODE_ENV = 'production';
const { render, PAGES, SITE_URL, homeStructuredData } = await import('../dist-ssr/entry-server.js');

const template = readFileSync('dist/index.html', 'utf8');
const ROOT = '<div id="root"></div>';
const TITLE = /<title>[\s\S]*?<\/title>/;
if (!template.includes(ROOT) || !TITLE.test(template)) {
  throw new Error('dist/index.html has no empty #root or no <title>');
}

const attr = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const headFor = (page) => {
  const url = SITE_URL + page.urlPath;
  const tags = [
    `<title>${attr(page.title)}</title>`,
    `<meta name="description" content="${attr(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Nitesh Panthi" />`,
    `<meta property="og:title" content="${attr(page.title)}" />`,
    `<meta property="og:description" content="${attr(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Nitesh Panthi, full-stack web developer in Kathmandu, Nepal" />`,
    `<meta name="twitter:card" content="summary_large_image" />`
  ];
  if (page.route === '/') {
    // Escape "<" so the JSON can never close the script tag early
    const json = JSON.stringify(homeStructuredData()).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join('\n    ');
};

for (const page of PAGES) {
  const html = template
    .replace(TITLE, headFor(page))
    .replace(ROOT, `<div id="root">${render(page.route)}</div>`);
  mkdirSync(`dist${page.urlPath}`, { recursive: true });
  writeFileSync(`dist${page.urlPath}index.html`, html);
}

// Any other path: GitHub Pages serves this with a 404 status, and the app sends the visitor home
writeFileSync(
  'dist/404.html',
  template.replace(TITLE, '<title>Page not found | Nitesh Panthi</title>\n    <meta name="robots" content="noindex" />')
);

const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.map(
  (page) => `  <url>\n    <loc>${SITE_URL}${page.urlPath}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
).join('\n');
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

rmSync('dist-ssr', { recursive: true, force: true });
console.log(`Prerendered ${PAGES.map((page) => page.urlPath).join(', ')}; wrote 404.html and sitemap.xml`);
