export type ProjectCategory = 'Development' | 'UX/UI' | 'Data';

export interface Project {
  slug: string;
  title: string;
  short: string;
  year: number;
  image?: string;
  categories: ProjectCategory[];
  tags: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'lunchcrew',
    title: 'Lunchcrew',
    short: 'Interne webapp voor de Nedbase Lunchcrew: rooster, recepten en inspiratie.',
    year: 2026,
    image: 'assets/lc-dashboard.jpg',
    categories: ['Development'],
    tags: ['Angular', 'Firebase', 'Vitest'],
  },
  {
    slug: 'cardcase',
    title: 'CardCase',
    short: 'Je trading card collectie bijhouden, kaarten scannen en binders ontwerpen.',
    year: 2026,
    image: 'assets/cc-dashboard.jpg',
    categories: ['Development', 'UX/UI'],
    tags: ['Angular', 'Firebase', 'PWA'],
  },
  {
    slug: 'filmmaatjes',
    title: 'FilmMaatjes',
    short: 'Een sociaal filmplatform: films ontdekken, beoordelen en samen kiezen.',
    year: 2026,
    image: 'assets/fm-dashboard.jpg',
    categories: ['Development', 'UX/UI'],
    tags: ['Angular', 'Tailwind', 'TMDB API'],
  },
  {
    slug: 'afstudeeropdracht',
    title: 'Afstudeeropdracht bij Nedbase',
    short: 'Een gedeelde component library die 45 tot 55% tijd bespaart bij het bouwen van interfaces.',
    year: 2026,
    image: 'assets/afstuderen-components.svg',
    categories: ['Development', 'UX/UI'],
    tags: ['Angular', 'Storybook', 'Design systems'],
  },
  {
    slug: 'ek-zeilen',
    title: 'Microsite EK Zeilen',
    short: 'Een micro website voor het Europees Kampioenschap zeilen.',
    year: 2025,
    image: 'assets/ekzeilen.png',
    categories: ['Development', 'UX/UI'],
    tags: ['Web', 'Design'],
  },
  {
    slug: 'ots-website',
    title: 'OTS-website voor Nedbase',
    short: 'Een vernieuwde website: van oud ontwerp naar een frisse nieuwe versie.',
    year: 2025,
    image: 'assets/otswebsite.png',
    categories: ['Development'],
    tags: ['Web', 'Redesign'],
  },
  {
    slug: 'minor-IUXD',
    title: 'Minor Interface & UX Design',
    short: 'Een maquette met interactieve interface voor WORM Rotterdam.',
    year: 2025,
    image: 'assets/worm.jpg',
    categories: ['UX/UI'],
    tags: ['Prototyping', 'Branding', 'Designsprint'],
  },
  {
    slug: 'rijkswaterstaat',
    title: 'Rijkswaterstaat, Krammersluizen',
    short: 'Storingen voorspellen aan de hand van energieverbruik.',
    year: 2024,
    image: 'assets/krammersluis.jpg',
    categories: ['Data'],
    tags: ['Data science', 'CRISP-DM', 'Random forest'],
  },
  {
    slug: 'anxiety-ally',
    title: 'AnxietyAlly',
    short: 'Een webapp die je bewust maakt van mogelijke anxiety-klachten.',
    year: 2024,
    image: 'assets/anxietyally.png',
    categories: ['Development', 'UX/UI'],
    tags: ['Webapp', 'Quiz'],
  },
  {
    slug: 'pontes',
    title: 'Scholengroep de Pontes',
    short: 'Een administratieplatform voor docenten en leerlingen informatica.',
    year: 2023,
    image: 'assets/pontes-website.png',
    categories: ['Development'],
    tags: ['PHP', 'SQL', 'Microsoft SSO'],
  },
  {
    slug: 'kees-closed',
    title: 'Kees Closed',
    short: 'Een computerspel, met eigen personages en levels.',
    year: 2023,
    image: 'assets/keesclosed.jpg',
    categories: ['Development'],
    tags: ['Game', 'Pixel art'],
  },
];
