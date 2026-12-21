export const site = {
  title: 'Hiya Trehan',
  description: 'Portfolio of Hiya Trehan.',
  wordmark: 'hiya trehan',
  navLabel: 'Primary',
  nav: [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'projects', label: 'Projects' },
    { id: 'writing', label: 'Writing' },
    { id: 'contact', label: 'Contact' },
  ],
  headings: {
    about: 'About Me',
    work: 'Research & Experience',
    projects: 'Selected Systems & Products',
    writing: 'Essays & field notes',
    contact: 'Friends?',
  },
  about: {
    subtitle: '[Placeholder subtitle — replace with your own short line.]',
    intro:
      '[Placeholder intro paragraph — replace with a short introduction about yourself, your studies, what you are working on, and what you are curious about.]',
    leafCaption: 'resilience, slow steady growth',
    linksLabel: 'Links',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Heya28',
        external: true,
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/REPLACE_WITH_LINKEDIN_HANDLE',
        external: true,
      },
      {
        label: 'LeetCode',
        href: 'https://leetcode.com/u/REPLACE_WITH_LEETCODE_HANDLE',
        external: true,
      },
      {
        label: 'Email',
        href: 'mailto:hiyatrehan@gmail.com',
        external: false,
      },
    ],
  },
} as const;
