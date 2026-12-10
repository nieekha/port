// Roles shown on the /experience timeline, newest first. Keep in step with the CV.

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
}

const experience: Experience[] = [
  {
    title: 'Lead Web Developer',
    org: 'Focus Multi Agro Concern and Research Pvt. Ltd.',
    date: 'Jun 2026 – Present',
    location: 'Remote',
    kind: 'work',
    current: true,
    description:
      'Leading the design and development of a responsive website for an agricultural business and research company, with custom UI/UX that makes information easy to find.'
  },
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
  },
  {
    title: 'Freelance Web Developer',
    org: 'Self-employed',
    date: 'Freelance',
    location: 'Remote',
    kind: 'work',
    description:
      'Designed, built and published websites end to end, including megaics.org and the website for the NGO Patients Rights Concern Nepal, from design to hosting and domain setup.',
    links: [{ label: 'Patients Rights Concern Nepal', href: 'https://website-demo-1st-iteration.pages.dev' }]
  },
  {
    title: 'Assistant Engineer',
    org: 'Dept. of Hydrology and Meteorology, Government of Nepal',
    date: 'Contract',
    location: 'Kathmandu, Nepal',
    kind: 'work',
    description:
      'Helped develop and maintain a real-time system that collects and manages national weather and river data, supporting the lead engineer with testing, fixes and updates.'
  }
];

export default experience;
