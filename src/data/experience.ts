export interface ExperienceEntry {
  /** Stable slug used to build the modal id. */
  id: string;
  /** Job title. Fact supplied by the site owner. */
  title: string;
  /** Organization. Fact supplied by the site owner. */
  organization: string;
  /** PLACEHOLDER — replace with real dates. */
  dates: string;
  /** PLACEHOLDER — replace with a real one-line summary. */
  summary: string;
  /** PLACEHOLDER — replace with real detail paragraphs. */
  details: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: 'igdtuw-undergraduate-researcher',
    title: 'Undergraduate Researcher',
    organization: 'IGDTUW',
    dates: '[Placeholder: dates]',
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
    dates: '[Placeholder: dates]',
    summary: '[Placeholder: one-line summary of the role]',
    details: [
      '[Placeholder: what you worked on — methods, tools, collaborators]',
      '[Placeholder: outcomes, results, or what you learned]',
    ],
  },
];
