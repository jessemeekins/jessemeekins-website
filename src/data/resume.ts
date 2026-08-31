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
    'Cross-functional professional combining operational leadership, systems analysis, project coordination, and software development to turn complex needs into practical delivery plans.',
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
