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
  projects: {
    previousLabel: 'Previous projects',
    nextLabel: 'Next projects',
    githubLabel: 'GitHub',
    liveDemoLabel: 'Live Demo',
    opensInNewTabLabel: 'opens in a new tab',
    backLabel: 'Back to projects',
    contentsLabel: 'Contents',
    overviewLabel: 'Overview',
    technicalDetailsLabel: 'Technical details',
    screenshotsLabel: 'Screenshots',
  },
  projectsEmpty: '[Placeholder] Projects are on their way.',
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
    intro: ['Hi! I am Hiya.',
      'My [resume] can share my skills and work experiences, but it does not convey my thought process, passion for research and a continuous curiosity to learn more. Through this portfolio, I wish to document my learning journey, share silly little thoughts and capture those 2AM motivation bursts.', 
      'Currently exploring Systems for ML and AI safety, and enjoying every confusing, rewarding moment of it. It is an area that I hope to work in, because the more I read, the more curious I get. '
    ],
    stripIntro: "A list of things I'm curious about:",
    stripItems: [
      { text: 'why can an AI be confident and still be wrong?' },
      { text: 'the hidden bottlenecks in AI inference' },
      {
        old: 'AI found a vulnerability.',
        text: 'it proposed a hypothesis.',
      },
      { text: 'the art of asking better questions' },
      { text: 'the economics of human behaviour' },
      {text: 'can intelligence exist without consciousness?'},
      {text:'can regulation keep pace with AI development?'}
    ],
    resumeUrl: 'https://drive.google.com/file/d/1HVhns55pUf4_Bd_shstmLXfdgqqxZfZI/view?usp=sharing',
    resumeAriaLabel: 'resume (opens in a new tab)',
  },
  contact: {
    placeholder:
      "Discussions, ideas, tangents. All are welcome.",
  },
} as const;
