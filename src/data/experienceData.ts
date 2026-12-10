// Roles shown on the /experience timeline: work, most recent first, then volunteering. Keep in step with the CV.

export interface Experience {
  title: string;
  org: string;
  /** As shown, e.g. "Jul 2025 – Present" */
  date: string;
  location?: string;
  kind: 'work' | 'volunteer';
  /** Still doing it: the bubble is highlighted */
  current?: boolean;
  description: string;
  links?: { label: string; href: string }[];
  /** Client websites, listed under the description; href only when the site is live */
  clients?: {
    name: string;
    href?: string;
    /** The site's address or status, shown after the name */
    note?: string;
    /** One line on who the client is */
    about: string;
  }[];
}

const experience: Experience[] = [
  {
    title: 'Lead Tech Engineer',
    org: 'Mr Bio (Key Foods International)',
    date: 'Jul 2025 – Present',
    location: 'Kathmandu, Nepal (Hybrid)',
    kind: 'work',
    current: true,
    description:
      "The company's only technologist. I designed and built keyfoods.com.np, took over the mrbionp.com online store and got it running, and look after admin logins, access control and brand visuals.",
    links: [
      { label: 'keyfoods.com.np', href: 'https://keyfoods.com.np' },
      { label: 'mrbionp.com', href: 'https://mrbionp.com' }
    ]
  },
  {
    title: 'Freelance Web Developer',
    org: 'Contract based',
    date: 'Ongoing',
    location: 'Remote',
    kind: 'work',
    current: true,
    description:
      "I design, build and publish websites for companies and organisations on contract, from UI/UX design to launch. I register clients' .com.np and .org.np domains through register.com.np, Nepal's official .np registry, and publish every site on Cloudflare.",
    clients: [
      {
        name: 'Key Foods International Pvt. Ltd.',
        href: 'https://keyfoods.com.np',
        note: 'keyfoods.com.np',
        about: 'An FMCG food import and export business in Anamnagar, Kathmandu, with over 6 brands and 50+ products.'
      },
      {
        name: 'Focus Multi Agro Concern and Research Pvt. Ltd.',
        note: 'launching soon',
        about: 'An agriculture company in Butwal: moringa and watermelon farming, floriculture, soil testing, farmer training and agro inputs.'
      },
      {
        name: 'Mega Imperial Consultancy Services',
        href: 'https://megaics.org.np/',
        note: 'megaics.org.np',
        about: 'A study-abroad consultancy in Butwal, placing students in universities in Australia, Canada, the UK, the USA, Finland, New Zealand and Dubai.'
      },
      {
        name: 'Patients Rights Concern Nepal',
        href: 'https://website-demo-1st-iteration.pages.dev',
        note: 'first version',
        about: "An NGO that defends patients' rights in Nepal."
      },
      {
        name: 'Ojara Collection',
        href: 'https://ojara-collection.nittrashzn.workers.dev/',
        about: 'A clothing brand: online store with a product catalog, filters and a cart.'
      }
    ]
  },
  {
    title: 'Assistant Engineer',
    org: 'Dept. of Hydrology and Meteorology, Government of Nepal',
    date: 'Contract',
    location: 'Kathmandu, Nepal',
    kind: 'work',
    description:
      'Helped develop and maintain a real-time system that collects and manages national weather and river data, supporting the lead engineer with testing, fixes and updates.'
  },
  {
    title: 'Marketing Lead (Core Committee)',
    org: 'CodeYatra Hackathon',
    date: 'Jan 2025 – Feb 2025',
    kind: 'volunteer',
    description:
      "Ran the hackathon's marketing: campaigns across social media, tech networks and partnerships, working with sponsors and the organising team."
  },
  {
    title: 'Events Manager',
    org: 'Himalaya Exhibition 2023',
    date: 'Jun 2023 – Jul 2023',
    kind: 'volunteer',
    description:
      'Supervised technical demo projects and organised software events including the Software Competition and Code Wars, coordinating the sub-committees.'
  }
];

export default experience;
