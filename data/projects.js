export const clientSystems = [
  {
    slug: 'sidi-group',
    kind: 'Client',
    title: 'Sidi Group',
    subtitle: 'Corporate landing page',
    tagline: 'A corporate site for a group that spans food, retail, hospitality and entertainment.',
    description:
      'Official corporate landing page for Sidi Group ("The House Behind Great Brands"), an integrated operating group spanning food and beverage, luxury retail, hospitality, and entertainment across the Arab region.',
    stack: ['Next.js App Router', 'TypeScript', 'Tailwind CSS', 'React 19'],
    metrics: { performance: 98, accessibility: 98, seo: 100 },
    link: 'https://sidigroup.site/',
    image: '/sidi.png',
    imageAlt: 'Sidi Group corporate site',
    facts: [
      ['Type', 'Corporate landing page'],
      ['Stack', 'Next.js · TypeScript · Tailwind'],
      ['Media', 'HD video, lazy loaded'],
      ['Live', 'sidigroup.site'],
    ],
    sections: [
      {
        heading: 'The brief',
        body: 'Sidi Group needed one page that could hold several businesses at once: food and beverage, luxury retail, hospitality and entertainment, presented as one operating group rather than a list of unrelated companies. The page had to read as premium to partners and stay fast on a phone.',
      },
      {
        heading: 'What I built',
        body: 'A Next.js App Router build with server components and a custom Tailwind design system for the luxury typography and grid. High-definition video streams with lazy loading so the hero stays quick to first paint, and the layout is a fluid responsive grid with editorial type rather than a card wall.',
      },
      {
        heading: 'The result',
        body: 'Lighthouse on the live site scores 98 performance, 98 accessibility and 100 SEO. Structured metadata and semantic markup carry the SEO score, and the accessibility score comes from contrast, focus states and heading order rather than a later patch.',
      },
    ],
  },
  {
    slug: 'momo-club',
    kind: 'Client',
    title: 'Momo Club',
    subtitle: 'Digital menu and staff dashboards',
    tagline: 'An Arabic menu guests read on their phone, with cashier and manager dashboards behind it.',
    description:
      'Arabic digital menu for Momo Club. Guests browse the full menu on their phone, and the cashier and manager each get their own dashboard.',
    stack: ['Next.js', 'PostgreSQL', 'RTL interface', 'Vercel'],
    metrics: null,
    link: 'https://momoclubmenu.vercel.app/',
    image: '/momo-thumb.png',
    imageAlt: 'Momo Club digital menu',
    facts: [
      ['Type', 'Digital menu + dashboards'],
      ['Stack', 'Next.js · PostgreSQL'],
      ['Languages', 'Arabic (RTL)'],
      ['Hosting', 'Vercel'],
    ],
    sections: [
      {
        heading: 'The brief',
        body: 'Momo Club needed to stop reprinting menus. Guests should open one link on their phone and read the whole menu in Arabic, and the staff needed to keep that menu current without calling a developer every time a price changed.',
      },
      {
        heading: 'What I built',
        body: 'A right-to-left Arabic menu covering six categories, from grills and pizza to crepes, sandwiches and drinks. Behind it sit two separate dashboards: one for the cashier, one for the manager, each with the access it needs and nothing more.',
      },
      {
        heading: 'The result',
        body: 'The menu is live on Vercel and the staff maintain their own content. The same pattern is what I now reuse for restaurant work: one public menu, two internal roles, no rebuild per client.',
      },
    ],
  },
  {
    slug: 'leqaa-cafe',
    kind: 'Client',
    title: 'Leqaa Café',
    subtitle: 'Digital menu on the edge',
    tagline: 'A second restaurant system, tuned for a fast first paint on mobile.',
    description:
      'Arabic digital menu for Leqaa Restaurant & Café, built for quick browsing on mobile, with separate cashier and manager dashboards.',
    stack: ['Next.js', 'Cloudflare Workers', 'RTL interface', 'Mobile-first'],
    metrics: null,
    link: null,
    image: '/leqaa-thumb.png',
    imageAlt: 'Leqaa Café digital menu',
    facts: [
      ['Type', 'Digital menu + dashboards'],
      ['Stack', 'Next.js · Cloudflare Workers'],
      ['Languages', 'Arabic (RTL)'],
      ['Hosting', 'Cloudflare edge'],
    ],
    sections: [
      {
        heading: 'The brief',
        body: 'The second restaurant build had a different constraint from the first: it had to open instantly on a phone on mobile data, and it had to run somewhere cheap to keep alive month after month.',
      },
      {
        heading: 'What I built',
        body: 'The same public-menu-plus-two-dashboards pattern, rebuilt mobile-first and deployed to Cloudflare Workers so the page is served from the edge rather than from a single region. Six categories, Arabic throughout, cashier and manager roles separated.',
      },
      {
        heading: 'What it taught me',
        body: 'Running the same system twice on two different hosts is what made me separate the content from the platform. The menu data now lives independently of where the site is served from, which is what makes it portable.',
      },
    ],
  },
];

export const builds = [
  {
    slug: 'ai-penetration-system',
    title: 'AI Penetration System',
    description:
      'AI-assisted security testing platform for analyzing targets, organizing findings, and generating clear penetration testing reports.',
    stack: ['Python', 'Django / FastAPI', 'AI-assisted analysis', 'RBAC'],
    metrics: { performance: 94, accessibility: 96, seo: 97 },
    detail:
      'A workflow tool rather than a scanner: it organises targets, keeps findings in one place and produces the report at the end, with role-based access so findings stay with the people cleared to read them.',
  },
  {
    slug: 'mypractice-python',
    title: 'MyPractice for Python beginners',
    description:
      'Beginner-friendly Python practice app with guided exercises, quizzes, and progress tracking for new programmers.',
    stack: ['Python', 'Exercises & quizzes', 'Progress tracking', 'Responsive UI'],
    metrics: { performance: 96, accessibility: 98, seo: 99 },
    detail:
      'Built around a learner who has just finished a first tutorial: short exercises, immediate feedback and visible progress, rather than a reference document.',
  },
  {
    slug: 'iti-coffee',
    title: 'ITI Coffee',
    description:
      'Full-stack coffee ordering system using Django REST API and React frontend.',
    stack: ['Django REST Framework', 'PostgreSQL', 'React', 'JWT'],
    metrics: { performance: 93, accessibility: 96, seo: 98 },
    detail:
      'An ordering flow end to end: menu, cart, orders and authentication, with the API and the interface built as separate layers.',
  },
  {
    slug: 'ecommerce-pwa',
    title: 'E-commerce PWA',
    description:
      'High-performance Progressive Web App with offline capabilities.',
    stack: ['Service workers', 'IndexedDB', 'PostgreSQL', 'Code splitting'],
    metrics: { performance: 98, accessibility: 100, seo: 100 },
    detail:
      'A storefront that keeps working when the connection drops: service worker caching for the shell, IndexedDB for the cart, and route-level code splitting to keep the first load small.',
  },
  {
    slug: 'coffee-website',
    title: 'Coffee Website',
    description:
      'Dynamic web platform built with Django and PostgreSQL server-side architecture.',
    stack: ['Django', 'PostgreSQL', 'JWT', 'Jinja'],
    metrics: { performance: 95, accessibility: 98, seo: 100 },
    detail:
      'Server-rendered Django with template inheritance and a normalised PostgreSQL schema behind it.',
  },
  {
    slug: 'arabia-webstore',
    title: 'Arabia Webstore',
    description:
      'Modern e-commerce platform with secure APIs, intuitive UI, and real-time payment processing.',
    stack: ['Django REST', 'PostgreSQL', 'React', 'Stripe'],
    metrics: { performance: 92, accessibility: 95, seo: 97 },
    detail:
      'The most complete of the commerce builds: product and order admin, cart and checkout, JWT auth and Stripe payments wired into the order lifecycle.',
  },
  {
    slug: 'job-board',
    title: 'Job Board',
    description:
      'Interactive job portal for job seekers to search and apply for employment opportunities.',
    stack: ['Django', 'DRF', 'PostgreSQL', 'Auth & profiles'],
    metrics: { performance: 94, accessibility: 97, seo: 98 },
    detail:
      'Two audiences in one system: seekers who search and apply, and employers who post and manage listings from an admin panel.',
  },
  {
    slug: 'online-book-store',
    title: 'Online Book Store',
    description:
      'Full-stack bookstore platform with dynamic catalog, user accounts, and secure transactions.',
    stack: ['Node.js', 'Express', 'MongoDB', 'React'],
    metrics: { performance: 91, accessibility: 94, seo: 96 },
    detail:
      'The Node side of my work: an Express API over MongoDB with JWT auth, a cart, order handling and an admin panel for stock.',
  },
  {
    slug: 'library-management-system',
    title: 'Library Management System',
    description:
      'A web-based library platform for managing books, users, and borrowing records efficiently.',
    stack: ['Django', 'PostgreSQL', 'jQuery', 'Role-based access'],
    metrics: { performance: 90, accessibility: 95, seo: 97 },
    detail:
      'Three roles in one system, admin, librarian and member, with borrowing history and due-date alerts driving the data model.',
  },
  {
    slug: 'smart-learning-academy',
    title: 'Smart Learning Academy',
    description:
      'Online learning platform with interactive courses, progress tracking, and student management.',
    stack: ['DRF', 'PostgreSQL', 'React', 'Notifications'],
    metrics: { performance: 96, accessibility: 98, seo: 99 },
    detail:
      'Courses, enrolment and progress tracking, with an admin dashboard for the people running the academy.',
  },
  {
    slug: 'techmate-platform',
    title: 'TechMate Platform',
    description:
      'Collaborative tech community platform connecting developers, engineers, and tech enthusiasts for knowledge sharing and project collaboration.',
    stack: ['DRF', 'PostgreSQL', 'React', 'Role-based access'],
    metrics: { performance: 95, accessibility: 97, seo: 98 },
    detail:
      'Profiles, a discussion system and project collaboration tools, with role-based permissions deciding who can moderate what.',
  },
];

export const allProjects = [...clientSystems, ...builds];

export const projectBySlug = (slug) => allProjects.find((p) => p.slug === slug);

export const stats = [
  { to: 14, suffix: '', label: 'Projects built end to end' },
  { to: 98, suffix: '/100', label: 'Lighthouse, live client site' },
  { to: 2, suffix: '', label: 'Restaurant systems in production' },
  { to: 3, suffix: '', label: 'Client systems live' },
];

export const tech = [
  'Python', 'Django', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker',
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs',
];

export const contact = {
  email: 'mahmoudwafi33@gmail.com',
  phone: '+20 112 760 3628',
  phoneHref: '+201127603628',
  location: 'Alexandria, Egypt',
  tz: 'UTC+2',
  github: 'https://github.com/Mahmoud-Wafi',
  linkedin: 'https://www.linkedin.com/in/mahmoudwafi',
};
