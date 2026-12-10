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
  /** One paragraph, or several */
  description: string | string[];
  links?: { label: string; href: string }[];
  /** Labelled skill lines, e.g. { label: 'Frontend Engineering', text: '...' } */
  stack?: { label: string; text: string }[];
  /** Client projects, numbered under the description */
  clients?: {
    name: string;
    /** The site, or for a site not yet live, where to preview it. Paths starting with / stay on this site */
    link?: { label: string; href: string };
    /** Shown instead of or beside the link, e.g. "Launching soon" */
    status?: string;
    /** One line on who the client is */
    about: string;
    /** What the work covered */
    focus: string;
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
    title: 'Freelance Full-Stack Web Developer',
    org: 'Independent Contractor',
    date: 'Ongoing',
    location: 'Remote',
    kind: 'work',
    current: true,
    description: [
      'I architect, engineer and deploy modern web experiences for businesses, organisations and emerging brands. My work spans the entire development lifecycle, from UI/UX design and frontend engineering to domain provisioning, infrastructure configuration and production deployment.',
      'I handle end-to-end web development, transforming business requirements into responsive, performant and scalable digital platforms.'
    ],
    stack: [
      { label: 'Frontend Engineering', text: 'Responsive UI development, modern web interfaces, component-driven architecture.' },
      { label: 'Web Development', text: 'Full-stack development, e-commerce solutions, dynamic websites, content management.' },
      {
        label: 'Domain & DNS Management',
        text: "Client domain registration and configuration through Nepal's official .np registry (register.com.np)."
      },
      {
        label: 'Cloud Infrastructure',
        text: 'Cloudflare-powered hosting, DNS configuration, SSL/TLS, deployment and performance optimisation.'
      },
      { label: 'UI/UX Engineering', text: 'User-centred design, interface architecture, responsive layouts and usability.' }
    ],
    clients: [
      {
        name: 'Key Foods International Pvt. Ltd.',
        link: { label: 'keyfoods.com.np', href: 'https://keyfoods.com.np' },
        about: 'FMCG import and export business based in Anamnagar, Kathmandu, representing 6+ brands and 50+ products.',
        focus: 'Corporate web presence, product cataloguing and digital infrastructure.'
      },
      {
        name: 'Focus Multi Agro Concern and Research Pvt. Ltd.',
        status: 'Launching soon',
        link: { label: 'Preview', href: '/projects/' },
        about:
          'Agricultural enterprise based in Butwal, operating across moringa and watermelon cultivation, floriculture, soil testing, farmer training and agricultural inputs.',
        focus: 'Corporate website and digital brand presence.'
      },
      {
        name: 'Mega Imperial Consultancy Services',
        link: { label: 'megaics.org.np', href: 'https://megaics.org.np/' },
        about:
          'International education consultancy based in Butwal, facilitating student placements across Australia, Canada, the UK, USA, Finland, New Zealand and Dubai.',
        focus: 'Corporate website and international education service presentation.'
      },
      {
        name: 'Patients Rights Concern Nepal',
        status: 'First version',
        link: { label: 'View site', href: 'https://website-demo-1st-iteration.pages.dev' },
        about: "NGO dedicated to advocating and protecting patients' rights in Nepal.",
        focus: 'Non-profit digital presence and information architecture.'
      },
      {
        name: 'Ojara Collection',
        link: { label: 'Visit store', href: 'https://ojara-collection.nittrashzn.workers.dev/' },
        about: 'Fashion and clothing brand with an online shopping experience.',
        focus: 'E-commerce development, product cataloguing, filtering systems and shopping cart functionality.'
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
