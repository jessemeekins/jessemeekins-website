export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  title: string;
  description: string;
  biography: string;
  siteUrl: string;
  location?: string;
  email?: string;
  contactFormEndpoint?: string;
  contactFormSubject: string;
  availability?: string;
  resumePath?: string;
  social: SocialLink[];
  navigation: NavItem[];
  copy: {
    home: {
      eyebrow: string;
      headingLead: string;
      headingEmphasis: string;
      introduction: string;
      primaryAction: string;
      secondaryAction: string;
    };
    cta: {
      eyebrow: string;
      title: string;
      description: string;
      action: string;
    };
    footer: string;
  };
  features: {
    themeToggle: boolean;
    projectFilters: boolean;
    contactForm: boolean;
  };
  seo: {
    defaultImage?: string;
    imageAlt?: string;
  };
}

export const siteConfig: SiteConfig = {
  name: 'Jesse Meekins',
  shortName: 'JM',
  title: 'Project Manager, Systems Analyst, and Developer',
  description:
    'The personal portfolio of Jesse Meekins, featuring software projects, systems thinking, project management, and ongoing product ideas.',
  biography:
    'I combine project management, systems analysis, operational leadership, and hands-on software development to build practical tools and explore useful product ideas.',
  siteUrl: 'https://jessemeekins.com',
  location: '',
  email: 'jessemeekins@me.com',
  contactFormEndpoint: 'https://formspree.io/f/mkjnjnpz',
  contactFormSubject: 'New portfolio contact from jessemeekins.com',
  availability: '',
  resumePath: '',
  social: [{ label: 'GitHub', href: 'https://github.com/jessemeekins' }],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'What I Do', href: '/services/' },
    { label: 'Selected Work', href: '/projects/' },
    { label: 'Résumé', href: '/resume/' },
    { label: 'Contact', href: '/contact/' },
  ],
  copy: {
    home: {
      eyebrow: 'Independent projects and freelance work',
      headingLead: 'I turn practical ideas into',
      headingEmphasis: 'organized, useful software.',
      introduction:
        'I’m Jesse Meekins—a project manager and developer building applications, exploring product ideas, and documenting the work behind them.',
      primaryAction: 'View selected work',
      secondaryAction: 'About me',
    },
    cta: {
      eyebrow: 'Open to the right conversation',
      title: 'Interested in the work?',
      description:
        'I’m open to thoughtful freelance projects, technical collaboration, and conversations about the applications featured here.',
      action: 'Let’s connect',
    },
    footer: 'Designed and built by Jesse Meekins.',
  },
  features: {
    themeToggle: true,
    projectFilters: true,
    contactForm: true,
  },
  seo: {
    defaultImage: '/og.png',
    imageAlt: 'Jesse Meekins — Projects. Systems. Code.',
  },
};

export const theme = {
  light: {
    background: '#f7f4ed',
    surface: '#fffdf8',
    ink: '#15202b',
    muted: '#5f6c78',
    accent: '#b98224',
  },
  dark: {
    background: '#09131e',
    surface: '#101d29',
    ink: '#eef2f3',
    muted: '#a5b2bc',
    accent: '#d6a74f',
  },
} as const;
