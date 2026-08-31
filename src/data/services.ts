export interface Service {
  title: string;
  description: string;
  value: string;
  number: string;
}

export const services: Service[] = [
  {
    number: '01',
    title: 'Project Management',
    description:
      'I organize projects that begin with open questions, clarify who owns what, and keep the work visible from planning through review.',
    value: 'Practical plans, clear decisions, and steady follow-through.',
  },
  {
    number: '02',
    title: 'Systems Analysis',
    description:
      'I turn real operating needs into requirements, workflows, data relationships, and decisions that can guide a build.',
    value: 'A clearer picture of what the system needs to do and why.',
  },
  {
    number: '03',
    title: 'Software Development',
    description:
      'I build focused web applications and tools around the work people actually need to complete.',
    value: 'Useful software shaped by a practical problem.',
  },
  {
    number: '04',
    title: 'Technology Integration',
    description:
      'I map how tools, data, and processes fit together, then plan connections that reduce duplicate work and unclear handoffs.',
    value: 'Technology that fits the surrounding workflow.',
  },
  {
    number: '05',
    title: 'Process & Workflow Improvement',
    description:
      'I study how work moves today, identify friction, and design changes that are understandable enough to maintain.',
    value: 'Simpler steps and more visible responsibilities.',
  },
  {
    number: '06',
    title: 'Technical Documentation',
    description:
      'I document requirements, decisions, workflows, and system behavior so the work remains understandable later.',
    value: 'Useful context that does not disappear after a meeting.',
  },
];
