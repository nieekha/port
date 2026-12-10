export interface Certification {
  title: string;
  issuer: string;
  date: string;
  logo: { src: string; alt: string; fill?: boolean };
  /** Shown on the homepage; everything appears on /certifications */
  featured?: boolean;
  detail?: string;
  skills?: string[];
  credentialId?: string;
  credentialUrl?: string;
  linkLabel?: string;
}

const certifications: Certification[] = [
  {
    title: 'Microsoft Azure AI Essentials Professional Certificate',
    issuer: 'Microsoft & LinkedIn Learning',
    logo: { src: '/logos/microsoft.svg', alt: 'Microsoft logo' },
    date: 'Dec 2025',
    featured: true,
    skills: ['Machine Learning', 'Azure AI Studio', 'Generative AI'],
    credentialId: '929c020370dd4adf49300ef64be0a95702e9cc64bdaedef50616946de6c35d50',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/929c020370dd4adf49300ef64be0a95702e9cc64bdaedef50616946de6c35d50'
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    logo: { src: '/logos/ibm.svg', alt: 'IBM logo' },
    date: 'Dec 2025',
    featured: true,
    skills: ['Machine Learning', 'NLP', 'Computer Vision', 'AI Ethics'],
    credentialId: '52dec9ba-f27c-4bab-b096-c4453bfac439',
    credentialUrl: 'https://www.credly.com/badges/52dec9ba-f27c-4bab-b096-c4453bfac439'
  },
  {
    title: 'AWS Blockchain Node Runners for BNB Chain',
    issuer: 'Binance Academy & AWS',
    logo: { src: '/logos/binance.svg', alt: 'Binance logo' },
    date: 'Nov 2025',
    featured: true,
    skills: ['Blockchain Nodes', 'AWS', 'BNB Chain'],
    credentialId: '79a521cf258f63ff1953f8307049af56a00a183a6f3fddc26e624c08cd1d5177',
    credentialUrl: 'https://www.binance.com/en/academy/courses/certificate/79a521cf258f63ff1953f8307049af56a00a183a6f3fddc26e624c08cd1d5177'
  },
  {
    title: 'Mobile App Development using Flutter',
    issuer: 'Himalaya College of Engineering',
    logo: { src: '/logos/hce.png', alt: 'Himalaya College of Engineering logo' },
    date: 'Jul 2023',
    detail: '45-hour training program',
    skills: ['Flutter', 'REST API Integration', 'State Management'],
    credentialUrl: '/certificates/hce-flutter.jpg',
    linkLabel: 'View certificate'
  },
  {
    title: 'Web Designing and Development Using HTML, CSS and PHP',
    issuer: 'Himalaya College of Engineering',
    logo: { src: '/logos/hce.png', alt: 'Himalaya College of Engineering logo' },
    date: 'Jan 2023',
    detail: '30-hour training program',
    skills: ['HTML5', 'CSS', 'PHP'],
    credentialUrl: '/certificates/hce-web-design.jpg',
    linkLabel: 'View certificate'
  },
  {
    title: 'Hardware Fellowship',
    issuer: 'LOCUS',
    logo: { src: '/logos/locus.png', alt: 'LOCUS logo', fill: true },
    date: 'Jul 2022',
    skills: ['Circuit Design', 'Hardware Debugging']
  }
];

export default certifications;
