export const SITE_CONFIG = {
  name: 'NS Lab',
  markName: "NS' Lab",
  officialSlogan: 'Innovation Has No Limits.',
  logoTagline: 'Innovation Has No Limits.',
  closingMessage: 'We imagine. We engineer. We innovate.',
  description:
    'NS Lab transforms ambitious ideas into intelligent digital products, powerful business solutions and meaningful digital experiences.',
  copyright: '© 2026 NS Lab. All Rights Reserved.',
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined) || '',
  contact: {
    email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || 'nextgensolution.lab@gmail.com',
    phone: (import.meta.env.VITE_CONTACT_PHONE as string | undefined) || '+91 6381586863',
    phones: ['+91 6381586863', '+91 8122617195'],
    location:
      (import.meta.env.VITE_CONTACT_LOCATION as string | undefined) ||
      'Remote & On-Site Collaboration',
    responseNote: 'Enquiries are typically reviewed within 1 business day.',
    placeholderNotice:
      'Replace placeholder contact details in frontend/.env before public launch.',
  },
  socials: [
    {
      label: 'Instagram',
      href:
        (import.meta.env.VITE_SOCIAL_INSTAGRAM as string | undefined) ||
        'https://www.instagram.com/nextgensolution.lab/',
      handle: '@nextgensolution.lab',
      qrImage: '/assets/instagram-qr.png',
    },
  ],
  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ],
} as const;
