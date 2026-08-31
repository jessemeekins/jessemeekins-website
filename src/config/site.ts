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
  availability?: string;
  resumePath?: string;
  social: SocialLink[];
  navigation: NavItem[];
  features: {
    themeToggle: boolean;
    projectFilters: boolean;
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
    'Jesse Meekins turns operational problems into clear requirements, practical systems, and dependable software.',
  biography:
    'A cross-functional professional working at the intersection of leadership, operations, requirements, and software delivery.',
  siteUrl: 'https://jessemeekins.com',
  location: '',
  email: '',
  availability: '',
  resumePath: '',
  social: [],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Services', href: '/services/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Résumé', href: '/resume/' },
    { label: 'Contact', href: '/contact/' },
  ],
  features: {
    themeToggle: true,
    projectFilters: true,
  },
  seo: {
    defaultImage: '/og.png',
    imageAlt: 'Jesse Meekins — clarity, systems, delivery',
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
