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
  /** Client websites, listed under the description; href only when the site is live */
  clients?: { name: string; href?: string; note?: string }[];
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
      'I design, build and publish websites for companies and organisations on contract, from UI/UX design and development to hosting and domain setup.',
    clients: [
      { name: 'Key Foods International Pvt. Ltd.', href: 'https://keyfoods.com.np' },
      { name: 'Focus Multi Agro Concern and Research Pvt. Ltd.', note: 'launching soon' },
      { name: 'Mega ICS', href: 'https://megaics.org.np/' },
      { name: 'Patients Rights Concern Nepal', href: 'https://website-demo-1st-iteration.pages.dev', note: 'first version' },
      { name: 'Ojara Collection', href: 'https://ojara-collection.nittrashzn.workers.dev/' }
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
