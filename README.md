# niteshpanthi.com.np

Source for my personal portfolio, live at **[niteshpanthi.com.np](https://niteshpanthi.com.np)**.

Built with **React**, **TypeScript**, **Vite** and **Tailwind CSS**. The site has a hero, about section, project showcase and contact form, plus a small Pong game at [`/pong`](pong/index.html).

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Project structure

```
src/
  components/       # Header, Hero, About, Projects, Contact, Footer
  data/projectsData.ts   # Project cards shown on the site
pong/               # Standalone Pong game
CNAME               # Custom domain: niteshpanthi.com.np
```

## Deployment

Hosted on GitHub Pages from the `gh-pages` branch, with the custom domain set in `CNAME`.
