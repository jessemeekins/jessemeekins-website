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
  title: 'Writing on Golf, Fire Service, Technology & Life',
  description:
    'Essays and observations by Jesse Meekins on golf, fire service, technology, and everyday life.',
  biography:
    'I’m Jesse Meekins, a firefighter, golfer, and developer writing about the things I’m learning along the way.',
  siteUrl: 'https://jessemeekins.com',
  location: '',
  contactFormEndpoint: 'https://formspree.io/f/mkjnjnpz',
  contactFormSubject: 'New message from jessemeekins.com',
  availability: '',
  resumePath: '',
  social: [{ label: 'GitHub', href: 'https://github.com/jessemeekins' }],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Writing', href: '/blog/' },
    { label: 'About', href: '/about/' },
    { label: 'Selected Work', href: '/projects/' },
    { label: 'Contact', href: '/contact/' },
  ],
  copy: {
    home: {
      eyebrow: 'Golf. Fire service. Technology. Life.',
      headingLead: 'A few things worth',
      headingEmphasis: 'writing about.',
      introduction:
        'I’m Jesse Meekins. A firefighter, golfer, and developer making a little more room for writing. This is where I share what I’m learning along the way.',
      primaryAction: 'Explore the writing',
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
    background: '#ffffff',
    surface: '#f5f7fb',
    ink: '#1e293b',
    muted: '#526178',
    accent: '#2563eb',
  },
  dark: {
    background: '#0f172a',
    surface: '#17243a',
    ink: '#f1f5f9',
    muted: '#b4c2d6',
    accent: '#93c5fd',
  },
} as const;
