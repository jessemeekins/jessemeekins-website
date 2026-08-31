export type ProjectCategory =
  'Applications' | 'AI & Analytics' | 'Operations' | 'Integration';
export type ProjectStatus =
  'Case study' | 'In development' | 'Concept validation';

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  role: string;
  technologies: string[];
  problem: string;
  approach: string;
  capabilities: string[];
  outcome: string;
  repositoryUrl?: string;
  liveUrl?: string;
  featured: boolean;
  visual: 'schedule' | 'intelligence' | 'league' | 'integration';
  requirements?: string[];
  responsibilities?: string[];
  workflow?: string[];
  testing?: string[];
  lessons?: string[];
}

export const projects: Project[] = [
  {
    slug: 'tee-time-booking-application',
    title: 'Tee Time Booking Application',
    shortDescription:
      'A scheduling concept focused on making tee-time discovery and reservation workflows easier to understand and manage.',
    category: 'Applications',
    status: 'Case study',
    role: 'Product definition, systems analysis, and development',
    technologies: [
      'TypeScript',
      'Web application architecture',
      'Responsive UI',
    ],
    problem:
      'Booking workflows involve availability, time windows, party size, and confirmation states. Without a clear model, customers and operators can lose confidence in what is available and what has been reserved.',
    approach:
      'Frame the experience around a small set of predictable decisions, define the reservation state model first, and keep availability visible throughout the flow.',
    capabilities: [
      'Availability discovery by date and time',
      'Party-size and reservation detail capture',
      'Clear booking-state feedback',
      'Responsive customer and operator views',
    ],
    outcome:
      'The case study establishes a reusable product and system model for a booking experience. Production usage and measured outcomes have not yet been documented.',
    featured: true,
    visual: 'schedule',
    requirements: [
      'Make available times understandable at a glance.',
      'Prevent ambiguous or incomplete reservation states.',
      'Support a focused mobile experience without removing operational context.',
      'Keep implementation choices adaptable to future scheduling rules.',
    ],
    responsibilities: [
      'Defined the core user journey and system boundaries.',
      'Converted booking rules into interface and data requirements.',
      'Structured reusable components and responsive interaction states.',
      'Documented assumptions that require stakeholder validation.',
    ],
    workflow: [
      'Select date and party needs',
      'Review available time inventory',
      'Confirm reservation details',
      'Return a clear booking state',
    ],
    testing: [
      'Validate keyboard and mobile interaction paths.',
      'Exercise empty, loading, unavailable, and confirmation states.',
      'Check time and party-size boundary conditions.',
      'Verify responsive layout and semantic structure.',
    ],
    lessons: [
      'Availability is a system state, not simply a visual list.',
      'A concise flow still needs explicit recovery and confirmation paths.',
      'Operational rules should be verified before they become application logic.',
    ],
  },
  {
    slug: 'puttlab-ai',
    title: 'PuttLab AI',
    shortDescription:
      'An exploratory golf-performance concept that organizes practice observations into useful feedback and next actions.',
    category: 'AI & Analytics',
    status: 'Concept validation',
    role: 'Product strategy, workflow design, and prototyping',
    technologies: [
      'AI-assisted analysis',
      'Data visualization',
      'Product prototyping',
    ],
    problem:
      'Practice data is only valuable when a player can understand what changed and what to work on next.',
    approach:
      'Start with the coaching decision, define the minimum useful inputs, and present recommendations with visible context rather than opaque certainty.',
    capabilities: [
      'Session capture',
      'Pattern summaries',
      'Practice recommendations',
      'Progress review',
    ],
    outcome:
      'The concept demonstrates a responsible feedback workflow. Model accuracy and field results remain subjects for future validation.',
    featured: true,
    visual: 'intelligence',
  },
  {
    slug: 'league-manager-v3',
    title: 'League Manager V3',
    shortDescription:
      'A structured management system concept for organizing league schedules, participants, standings, and administrative work.',
    category: 'Operations',
    status: 'In development',
    role: 'Systems analysis, application architecture, and development',
    technologies: ['TypeScript', 'Relational data modeling', 'Workflow design'],
    problem:
      'League administration combines recurring schedules, changing rosters, results, and communication across many participants.',
    approach:
      'Model the operating rules explicitly, separate administrative work from participant views, and build around auditable state changes.',
    capabilities: [
      'Roster management',
      'Schedule coordination',
      'Results tracking',
      'Administrative controls',
    ],
    outcome:
      'The current work defines the core management model and priority workflows; production claims are intentionally deferred.',
    featured: true,
    visual: 'league',
  },
  {
    slug: 'technology-integration-services',
    title: 'Technology Integration Services',
    shortDescription:
      'A portfolio case study for evaluating operational needs and connecting systems, devices, and support processes.',
    category: 'Integration',
    status: 'Case study',
    role: 'Discovery, requirements, implementation planning, and documentation',
    technologies: [
      'Systems integration',
      'Process mapping',
      'Technical documentation',
    ],
    problem:
      'Technology changes can add complexity when ownership, interfaces, support expectations, and operating procedures are unclear.',
    approach:
      'Map the current environment, make dependencies visible, define acceptance criteria, and plan implementation around service continuity.',
    capabilities: [
      'Current-state assessment',
      'Integration mapping',
      'Implementation planning',
      'Support documentation',
    ],
    outcome:
      'The case study documents a repeatable integration method without naming clients or implying unverified deployments.',
    featured: false,
    visual: 'integration',
  },
];

export const projectCategories = [
  ...new Set(projects.map((project) => project.category)),
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
