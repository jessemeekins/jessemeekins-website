export type ProjectCategory =
  'Applications' | 'AI & Analytics' | 'Operations' | 'Integration';
export type ProjectStatus =
  'Portfolio project' | 'In development' | 'Prototype' | 'Working concept';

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
  nextSteps?: string[];
}

export const projects: Project[] = [
  {
    slug: 'tee-time-booking-application',
    title: 'Tee Time Booking Application',
    shortDescription:
      'I designed this booking application concept to make tee-time discovery and reservation states easier to understand.',
    category: 'Applications',
    status: 'Portfolio project',
    role: 'I shaped the product requirements, system model, and interface direction.',
    technologies: [
      'TypeScript',
      'Web application architecture',
      'Responsive UI',
    ],
    problem:
      'Booking workflows combine availability, time windows, party size, and confirmation states. Without a clear model, people can lose confidence in what is available and what has been reserved.',
    approach:
      'I framed the experience around a small set of predictable decisions, defined the reservation state model first, and kept availability visible throughout the flow.',
    capabilities: [
      'Availability discovery by date and time',
      'Party-size and reservation detail capture',
      'Clear booking-state feedback',
      'Responsive player and administrator views',
    ],
    outcome:
      'This remains a portfolio project that documents the booking model and core interface direction. It is not presented as a deployed commercial product.',
    featured: true,
    visual: 'schedule',
    requirements: [
      'Make available times understandable at a glance.',
      'Prevent ambiguous or incomplete reservation states.',
      'Support a focused mobile experience without removing operational context.',
      'Keep implementation choices adaptable to future scheduling rules.',
    ],
    responsibilities: [
      'I defined the core user journey and system boundaries.',
      'I converted booking rules into interface and data requirements.',
      'I structured reusable components and responsive interaction states.',
      'I documented assumptions that still need real-world validation.',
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
    nextSteps: [
      'Validate scheduling rules with people who manage tee-time inventory.',
      'Build out error recovery and administrator workflows.',
      'Decide whether the project should move from portfolio study to deployable prototype.',
    ],
  },
  {
    slug: 'puttlab-ai',
    title: 'PuttLab AI',
    shortDescription:
      'I’m exploring a golf-practice concept that turns session observations into clearer feedback and useful next steps.',
    category: 'AI & Analytics',
    status: 'Working concept',
    role: 'I’m defining the product idea, feedback workflow, and prototype direction.',
    technologies: [
      'AI-assisted analysis',
      'Data visualization',
      'Product prototyping',
    ],
    problem:
      'Practice data is only valuable when a player can understand what changed and what to work on next.',
    approach:
      'I’m starting with the coaching decision, defining the minimum useful inputs, and presenting recommendations with visible context rather than opaque certainty.',
    capabilities: [
      'Session capture',
      'Pattern summaries',
      'Practice recommendations',
      'Progress review',
    ],
    outcome:
      'This is a working concept. The feedback workflow is taking shape, while model accuracy and real practice results still need validation.',
    featured: true,
    visual: 'intelligence',
    nextSteps: [
      'Define a small, testable session-data model.',
      'Prototype the feedback and recommendation views.',
      'Evaluate whether the concept is genuinely useful during practice.',
    ],
  },
  {
    slug: 'league-manager-v3',
    title: 'League Manager V3',
    shortDescription:
      'I’m developing a management application for league schedules, participants, standings, and recurring administrative work.',
    category: 'Operations',
    status: 'In development',
    role: 'I’m handling the systems analysis, application architecture, and development.',
    technologies: ['TypeScript', 'Relational data modeling', 'Workflow design'],
    problem:
      'League administration combines recurring schedules, changing rosters, results, and communication across many participants.',
    approach:
      'I’m modeling the operating rules explicitly, separating administrative work from participant views, and building around visible state changes.',
    capabilities: [
      'Roster management',
      'Schedule coordination',
      'Results tracking',
      'Administrative controls',
    ],
    outcome:
      'The application is in active development. The core management model and priority workflows are defined, but it is not presented as a finished production system.',
    featured: true,
    visual: 'league',
    nextSteps: [
      'Complete the highest-priority administrative workflows.',
      'Test schedule and standings rules against edge cases.',
      'Prepare a controlled deployment plan when the core workflow is stable.',
    ],
  },
  {
    slug: 'technology-integration-services',
    title: 'Technology Integration Services',
    shortDescription:
      'I use this portfolio project to show how I assess operational needs and plan connections between systems, devices, and support processes.',
    category: 'Integration',
    status: 'Portfolio project',
    role: 'I focus on discovery, requirements, implementation planning, and documentation.',
    technologies: [
      'Systems integration',
      'Process mapping',
      'Technical documentation',
    ],
    problem:
      'Technology changes can add complexity when ownership, interfaces, support expectations, and operating procedures are unclear.',
    approach:
      'I map the current environment, make dependencies visible, define acceptance criteria, and plan implementation around continuity of work.',
    capabilities: [
      'Current-state assessment',
      'Integration mapping',
      'Implementation planning',
      'Support documentation',
    ],
    outcome:
      'This is a portfolio narrative of my integration approach. It does not identify clients or claim an unverified deployment.',
    featured: false,
    visual: 'integration',
    nextSteps: [
      'Replace the general narrative with an approved, non-sensitive example when available.',
      'Add a verified integration diagram or project artifact.',
      'Document lessons from a completed implementation without exposing private details.',
    ],
  },
];

export const projectCategories = [
  ...new Set(projects.map((project) => project.category)),
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
