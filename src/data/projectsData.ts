export interface ProjectData {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  note?: string;
}

const projectsData: ProjectData[] = [
  {
    id: 1,
    title: "Key Foods International Website",
    description: "Designed, built and deployed the company website from scratch: 9 food brands and a catalog of nearly 60 products. I maintain and update it.",
    image: "/projects/keyfoods.jpg",
    technologies: ["Next.js", "React", "Responsive design"],
    liveUrl: "https://keyfoods.com.np"
  },
  {
    id: 2,
    title: "Mr Bio Online Store",
    description: "The company's e-commerce store. The agency Moonlight Creatives Nepal started it; when it was handed over to Key Foods, I took it on, made the changes needed to get it running, hosted it and loaded the products. Customers browse 45 products, order from a cart, see their order history and pay with Fonepay or cash on delivery. Staff run it from an admin panel.",
    image: "/projects/mrbio-store.jpg",
    technologies: ["React", "Material UI", "Node.js & Express", "Fonepay"],
    liveUrl: "https://mrbionp.com"
  },
  {
    id: 3,
    title: "Focus Multi Agro Website",
    description: "Bilingual English and Nepali website for an agriculture company in Butwal. Six service pages (moringa, floriculture, watermelon, soil testing, farmer training, agro inputs), a farming guides blog, a filterable photo gallery with lightbox, a before-and-after harvest slider and a spam-protected contact form. Built with Next.js as a fast static site.",
    image: "/projects/focus-agro-gallery.jpg",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    note: "Client website, not launched yet"
  },
  {
    id: 4,
    title: "Patients Rights Concern Nepal Website",
    description: "Built from scratch for an NGO that defends patients' rights in Nepal, and published it on Cloudflare Pages from the organisation's GitHub account. Pages for the mission, patients' legal rights, focus areas, membership, volunteering and donations, and contact, plus a downloadable patient-rights guide and a light and dark theme. First version, live as a demo.",
    image: "/projects/pcrn.jpg",
    technologies: ["Next.js", "React", "TypeScript", "Cloudflare Pages"],
    liveUrl: "https://website-demo-1st-iteration.pages.dev"
  },
  {
    id: 5,
    title: "Football Highlights Generator",
    description: "Finds goals in football match video with two YOLO models (ball and goalposts) and cuts the moments before and after each goal into a highlight reel. Team project.",
    image: "/projects/football-highlights.jpg",
    technologies: ["Python", "YOLO", "OpenCV", "Express", "React"],
    githubUrl: "https://github.com/nieekha/football-highlights-generator"
  },
  {
    id: 6,
    title: "Ojara Collection Online Store",
    description: "Storefront for a clothing brand: product catalog, shop filters with search and sort, product pages and a slide-over cart. Deployed on Cloudflare Workers.",
    image: "/projects/ojara.jpg",
    technologies: ["React", "Vite", "Tailwind CSS", "Cloudflare"],
    liveUrl: "https://ojara-collection.nittrashzn.workers.dev/",
    githubUrl: "https://github.com/nieekha/ojara-collection"
  },
  {
    id: 7,
    title: "Live Music Restaurant Recommender",
    description: "Django web app that recommends live music restaurants in Kathmandu using user-based collaborative filtering on ratings. Team project.",
    image: "/projects/lmrr.svg",
    technologies: ["Django", "Python", "pandas", "scikit-learn"],
    githubUrl: "https://github.com/Tricch/LMRR"
  },
  {
    id: 8,
    title: "Chores Quest",
    description: "A web app that turns household chores into a game for a family. Parents create quests with point values and approve them when they're done. Kids earn spendable points and permanent XP, level up every 200 XP, trade points for rewards in a shop and compete on a leaderboard. Separate parent and kid logins, each with their own dashboard.",
    image: "/projects/chores-quest.jpg",
    technologies: ["Python", "Flask", "SQLite", "Jinja2", "CSS Grid"],
    note: "Private client project"
  }
];

export default projectsData;
