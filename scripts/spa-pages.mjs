// GitHub Pages only serves real files. Copy the built index.html to each page's
// folder so /projects and /playground load directly (and on refresh) with a 200,
// and use it as 404.html so any other path still opens the site.
import { copyFileSync, mkdirSync } from 'node:fs';

const pages = ['projects', 'playground', 'certifications'];

for (const page of pages) {
  mkdirSync(`dist/${page}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${page}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`Page shells written: ${pages.map((p) => `/${p}/`).join(', ')}, 404.html`);
