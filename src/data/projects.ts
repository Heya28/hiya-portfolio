export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  overview: string[];
  technicalDetails: string[];
  screenshots: ProjectScreenshot[];
  githubUrl?: string;
  liveDemoUrl?: string;
}

// Add githubUrl / liveDemoUrl when available; links render only when present.
export const projects: Project[] = [
  {
    slug: 'credit-spread-monitor',
    title: 'Credit Spread Monitor',
    summary:
      '[Placeholder: one-line summary of what this project does and why it matters]',
    image: '/images/credit-spread-monitor.jpg',
    imageAlt: '[Placeholder: description of the project screenshot]',
    overview: [
      '[Placeholder: overview of the problem this project addresses and what it does]',
    ],
    technicalDetails: [
      '[Placeholder: architecture, methods, tools, and technical decisions]',
      '[Placeholder: results, limitations, or what you learned]',
    ],
    screenshots: [
      {
        src: '/images/credit-spread-monitor-1.jpg',
        alt: '[Placeholder: description of screenshot one]',
        caption: '[Placeholder: screenshot caption]',
      },
      {
        src: '/images/credit-spread-monitor-2.jpg',
        alt: '[Placeholder: description of screenshot two]',
        caption: '[Placeholder: screenshot caption]',
      },
    ],
  },
  {
    slug: 'placeholder-project-2',
    title: '[Placeholder: project name]',
    summary:
      '[Placeholder: one-line summary of what this project does and why it matters]',
    image: '/images/placeholder-project-2.jpg',
    imageAlt: '[Placeholder: description of the project screenshot]',
    overview: [
      '[Placeholder: overview of the problem this project addresses and what it does]',
    ],
    technicalDetails: [
      '[Placeholder: architecture, methods, tools, and technical decisions]',
      '[Placeholder: results, limitations, or what you learned]',
    ],
    screenshots: [
      {
        src: '/images/placeholder-project-2-1.jpg',
        alt: '[Placeholder: description of screenshot one]',
        caption: '[Placeholder: screenshot caption]',
      },
    ],
  },
  {
    slug: 'placeholder-project-3',
    title: '[Placeholder: project name]',
    summary:
      '[Placeholder: one-line summary of what this project does and why it matters]',
    image: '/images/placeholder-project-3.jpg',
    imageAlt: '[Placeholder: description of the project screenshot]',
    overview: [
      '[Placeholder: overview of the problem this project addresses and what it does]',
    ],
    technicalDetails: [
      '[Placeholder: architecture, methods, tools, and technical decisions]',
      '[Placeholder: results, limitations, or what you learned]',
    ],
    screenshots: [
      {
        src: '/images/placeholder-project-3-1.jpg',
        alt: '[Placeholder: description of screenshot one]',
        caption: '[Placeholder: screenshot caption]',
      },
    ],
  },
];
