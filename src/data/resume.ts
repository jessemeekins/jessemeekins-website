export interface ExperienceEntry {
  organization: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface EducationEntry {
  institution: string;
  credential: string;
  period?: string;
}

export const resume = {
  summary:
    'I combine operational leadership, project planning, systems analysis, and software development to turn practical ideas into organized, useful work.',
  competencies: [
    'Project planning',
    'Requirements analysis',
    'Workflow design',
    'Stakeholder communication',
    'Software development',
    'Technology integration',
    'Process improvement',
    'Technical documentation',
  ],
  experience: [] as ExperienceEntry[],
  education: [] as EducationEntry[],
  certifications: [] as string[],
  selectedProjectSlugs: [
    'tee-time-booking-application',
    'puttlab-ai',
    'league-manager-v3',
  ],
};
