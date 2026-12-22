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
    projects: 'My Projects',
    writing: 'Writing...',
    contact: "Let's connect",
  },
  work: {
    openHint: 'Open details',
    closeLabel: 'Close',
    fullscreenLabel: 'Full screen',
    exitFullscreenLabel: 'Exit full screen',
  },
  about: {
    headingParts: [
      { text: 'About', accent: false },
      { text: 'Me', accent: true },
    ],
    subtitle: {
      prefix: 'Junior @',
      linkText: 'IGDTUW',
      href: 'https://www.igdtuw.ac.in/',
    },
    intro: 'Hi! I am Hiya,',
    portraitAlt: '[Placeholder] Portrait of Hiya Trehan',
    linksLabel: 'Links',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Heya28',
        external: true,
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/hiya-trehan-2127a4317/',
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
