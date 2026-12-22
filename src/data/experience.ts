export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  dates: string;
  summary: string;
  details: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: 'igdtuw-undergraduate-researcher',
    title: 'Undergraduate Researcher',
    organization: 'IGDTUW',
    dates: 'Nov 2026 - Present',
    summary: '[Placeholder: one-line summary of the role]',
    details: [
      '[Placeholder: what you worked on — methods, tools, collaborators]',
      '[Placeholder: outcomes, results, or what you learned]',
    ],
  },
  {
    id: 'drdo-research-intern',
    title: 'Research Intern',
    organization: 'DRDO',
    dates: 'May 2026 - July 2026',
    summary: '[Placeholder: one-line summary of the role]',
    details: [
      '[Placeholder: what you worked on — methods, tools, collaborators]',
      '[Placeholder: outcomes, results, or what you learned]',
    ],
  },
];
