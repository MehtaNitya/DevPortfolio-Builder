export const sectionLabels = {
  hero: 'Hero',
  skills: 'Skills',
  projects: 'Projects',
  socials: 'Social',
};

export const defaultPortfolio = {
  mode: 'dark',
  theme: 'minimal',
  device: 'desktop',
  profile: {
    name: 'Aarav Mehta',
    title: 'Frontend Engineer crafting ambitious interfaces for product-led teams',
    bio: 'I design and build performant React experiences with a sharp focus on systems, motion, and conversion-driven UX. My work lives at the intersection of engineering rigor and startup velocity.',
    location: 'Bangalore, India',
  },
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Next.js', 'Design Systems'],
  projects: [
    {
      name: 'Pulseboard',
      summary: 'A real-time analytics workspace for SaaS teams with collaborative dashboards, event funnels, and automated weekly insights.',
      stack: 'React, Node.js, Postgres',
      link: 'https://pulseboard.dev',
    },
    {
      name: 'Framekit',
      summary: 'An internal design system and component platform that reduced delivery time for new product surfaces across three squads.',
      stack: 'Storybook, Tokens, Vite',
      link: 'https://framekit.dev',
    },
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com/aarav' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/aarav' },
    { label: 'X', url: 'https://x.com/aarav' },
  ],
  sectionOrder: ['hero', 'skills', 'projects', 'socials'],
  visibleSections: {
    hero: true,
    skills: true,
    projects: true,
    socials: true,
  },
};
