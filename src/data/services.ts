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
      'Structure ambiguous initiatives, align contributors, and keep delivery visible from kickoff through closeout.',
    value: 'Clear ownership, realistic plans, and fewer surprises.',
  },
  {
    number: '02',
    title: 'Systems Analysis',
    description:
      'Translate operational needs into requirements, workflows, data relationships, and implementation-ready decisions.',
    value: 'A shared understanding of what to build and why.',
  },
  {
    number: '03',
    title: 'Software Development',
    description:
      'Create focused web applications and internal tools around the work people actually need to perform.',
    value: 'Dependable software shaped by real operating context.',
  },
  {
    number: '04',
    title: 'Technology Integration',
    description:
      'Connect tools, data, and processes so information moves cleanly across the organization.',
    value: 'Less duplicate effort and more reliable handoffs.',
  },
  {
    number: '05',
    title: 'Process & Workflow Improvement',
    description:
      'Map current-state work, identify friction, and design practical improvements that teams can sustain.',
    value: 'Simpler operations with clearer controls.',
  },
  {
    number: '06',
    title: 'Technical Documentation',
    description:
      'Turn system knowledge into useful requirements, guides, diagrams, and decision records.',
    value: 'Knowledge that remains usable beyond a single conversation.',
  },
];
