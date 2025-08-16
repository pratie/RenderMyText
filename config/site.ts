export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: 'RenderMyText',
  description:
    'Transform plain text into photorealistic images with naturally embedded text. Create signs, posters, storefronts, and marketing materials in seconds.',
  navItems: [
    {
      label: 'Features',
      href: '/#features',
    },
    {
      label: 'How it works',
      href: '/#how-it-works',
    },
    {
      label: 'Pricing',
      href: '/#pricing',
    },
  ],
  navMenuItems: [
    {
      label: 'Features',
      href: '/#features',
    },
    {
      label: 'How it works',
      href: '/#how-it-works',
    },
    {
      label: 'Pricing',
      href: '/#pricing',
    },
    {
      label: 'Dashboard',
      href: '/dashboard',
    },
  ],
  links: {
    github: '#',
    twitter: '#',
    docs: '/docs',
    discord: '#',
    sponsor: '#',
  },
};
