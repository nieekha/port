// Titles, descriptions and structured data for each page. The app uses them when
// moving between pages; scripts/prerender.mjs writes them into each page's HTML.

export const SITE_URL = 'https://niteshpanthi.com.np';

export interface PageMeta {
  /** The path as the app's router sees it, without a trailing slash */
  route: string;
  /** The public path. GitHub Pages serves each page from a folder, so it ends in a slash */
  urlPath: string;
  title: string;
  description: string;
}

export const PAGES: PageMeta[] = [
  {
    route: '/',
    urlPath: '/',
    title: 'Nitesh Panthi | Full-Stack Web Developer in Kathmandu',
    description:
      'Computer engineer and full-stack web developer in Kathmandu, Nepal. I build and publish websites, online stores and web apps for companies and NGOs.'
  },
  {
    route: '/experience',
    urlPath: '/experience/',
    title: 'Experience | Nitesh Panthi, Full-Stack Web Developer',
    description:
      'My work as a web developer: lead tech engineer at Mr Bio, contract websites for Key Foods, Focus Multi Agro and Mega ICS, a government contract and volunteering.'
  },
  {
    route: '/projects',
    urlPath: '/projects/',
    title: 'Projects | Nitesh Panthi, Full-Stack Web Developer',
    description:
      "Websites, online stores and web apps I've built and shipped, including Key Foods International, the Mr Bio online store and Patients Rights Concern Nepal."
  },
  {
    route: '/playground',
    urlPath: '/playground/',
    title: 'Playground: Browser Games | Nitesh Panthi',
    description:
      'Browser games I built from tutorials to learn game loops, canvas animation and CSS 3D: Ronin Duel, Emberfield Trails, Gap Runner and Paper Skies.'
  },
  {
    route: '/certifications',
    urlPath: '/certifications/',
    title: 'Certifications in AI, Web and Flutter | Nitesh Panthi',
    description:
      'Certificates in Microsoft Azure AI, IBM AI Fundamentals, AWS blockchain nodes, Flutter, web development and hardware, with links to the credentials.'
  }
];

export const pageMeta = (route: string) => PAGES.find((page) => page.route === route) ?? PAGES[0];

/** JSON-LD for the homepage. Only facts the page and the linked CV state. */
export const homeStructuredData = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Nitesh Panthi',
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#person` }
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: PAGES[0].title,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${SITE_URL}/#person` }
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Nitesh Panthi',
      url: `${SITE_URL}/`,
      jobTitle: 'Full-Stack Web Developer',
      address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
      sameAs: [
        'https://github.com/nieekha',
        'https://www.linkedin.com/in/nitesh-p-6a4a57315/',
        'https://x.com/nt3shh'
      ]
    }
  ]
});
