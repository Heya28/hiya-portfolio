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
    contact: 'Say hello',
  },
  links: [
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:hiyatrehan@gmail.com',
      external: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Heya28',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/hiya-trehan-2127a4317/',
      external: true,
    },
  ],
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
  },
  contact: {
    placeholder:
      "[Placeholder] Whether it's a project, an idea, or just a hello — I'd love to hear from you.",
  },
} as const;
