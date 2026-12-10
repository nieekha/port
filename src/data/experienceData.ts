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
  /** Heading over the stack list; defaults to "Technical stack & infrastructure" */
  stackTitle?: string;
  /** Labelled lines, e.g. { label: 'Frontend Engineering', text: '...' }; link turns that part of the text into a link */
  stack?: { label: string; text: string; link?: { label: string; href: string } }[];
  /** Short skill tags shown at the end of the card */
  tags?: { title: string; items: string[] };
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
    org: 'Mr. Bio (Key Foods International Pvt. Ltd.)',
    date: 'Jul 2025 – Present',
    location: 'Full-time · Hybrid · Kathmandu, Nepal',
    kind: 'work',
    current: true,
    description:
      "Sole technical lead responsible for the company's digital infrastructure, web engineering, e-commerce operations and technology ecosystem. I oversee the development, deployment and maintenance of digital platforms while managing IT systems and supporting the company's online growth.",
    stackTitle: 'Key responsibilities & contributions',
    stack: [
      {
        label: 'Web Engineering & Development',
        text: "Architected and developed the company's corporate website, keyfoods.com.np, using modern web technologies, building its digital presence and product ecosystem.",
        link: { label: 'keyfoods.com.np', href: 'https://keyfoods.com.np' }
      },
      {
        label: 'E-commerce Management',
        text: 'Took ownership of mrbionp.com, restoring and managing its online store, product catalogues, website functionality and digital storefront operations.',
        link: { label: 'mrbionp.com', href: 'https://mrbionp.com' }
      },
      {
        label: 'Cloud Infrastructure & Deployment',
        text: 'Manage website hosting, Cloudflare infrastructure, DNS configurations, domain management, deployment workflows and website maintenance.'
      },
      {
        label: 'IT Administration & Security',
        text: 'Oversee Google Workspace administration, organisational accounts, administrative access, credential management and access control across digital platforms.'
      },
      {
        label: 'SEO & Search Visibility',
        text: 'Handle technical SEO, website optimisation, search engine indexing, metadata, structured content and organic search visibility.'
      },
      {
        label: 'Digital Marketing & Brand Management',
        text: 'Manage digital marketing operations across Meta platforms, support advertising campaigns, and develop brand assets, product graphics, packaging labels and promotional creatives.'
      },
      {
        label: 'E-commerce Marketplace Operations',
        text: 'Manage Daraz product listings, catalogue information, product descriptions, pricing and marketplace operations.'
      },
      {
        label: 'Digital Systems & Automation',
        text: 'Develop internal business tools and workflows, including Google Sheets-based inventory, stock tracking and transaction management systems.'
      }
    ],
    tags: {
      title: 'Core domains',
      items: [
        'Web Development', 'Next.js', 'React', 'JavaScript', 'Cloudflare', 'DNS & Domain Management', 'E-commerce',
        'Technical SEO', 'Google Workspace', 'Meta Business Suite', 'IT Administration', 'Business Automation'
      ]
    }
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
    org: 'Department of Hydrology and Meteorology (DHM), Government of Nepal',
    date: 'Contract',
    location: 'Kathmandu, Nepal',
    kind: 'work',
    description: [
      'Contributed to the development, field deployment, testing and maintenance of a real-time, IoT-based hydrological monitoring and flood early-warning system.',
      'The system integrated field-installed sensors to collect live river-level data, monitor predefined danger thresholds and automatically trigger SMS alerts when potentially hazardous water levels were detected.'
    ],
    stackTitle: 'Key responsibilities & contributions',
    stack: [
      {
        label: 'Field Instrumentation & Sensor Calibration',
        text: 'Participated in on-site sensor calibration and configuration to ensure accurate environmental data acquisition.'
      },
      {
        label: 'IoT & Data Acquisition',
        text: 'Supported the deployment and validation of sensor-based monitoring infrastructure for real-time river-level data collection.'
      },
      {
        label: 'Automated Early-Warning Systems',
        text: 'Supported a threshold-based alerting system that automatically generated SMS notifications when river levels exceeded predefined danger limits.'
      },
      {
        label: 'System Testing & Validation',
        text: 'Assisted in testing sensor readings, troubleshooting technical issues and validating system functionality.'
      },
      { label: 'Software Maintenance', text: 'Supported application updates, debugging and ongoing system maintenance.' },
      {
        label: 'Technical Collaboration',
        text: 'Worked alongside the lead engineer on field operations, system improvements and technical troubleshooting.'
      }
    ],
    tags: {
      title: 'Core domains',
      items: [
        'Internet of Things (IoT)', 'Sensor Calibration', 'Field Instrumentation', 'Real-Time Data Acquisition',
        'Environmental Monitoring', 'Automated SMS Alerting', 'Flood Early-Warning Systems'
      ]
    }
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
