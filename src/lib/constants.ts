// Site configuration constants
export const SITE_CONFIG = {
  name: 'The Core Hosting',
  description: 'Affordable Hosting Solutions - Find all the Hosting Solutions you\'ll need in a single location. Shared hosting, VPS service, Dedicated hardware, and Managed services.',
  url: 'https://www.thecorehosting.net',
  ogImage: '/images/og-image.png',
  links: {
    facebook: 'https://www.facebook.com/thecorehosting/',
    twitter: 'https://twitter.com/thecorehosting1',
    linkedin: '#',
  },
};

export const COMPANY_INFO = {
  name: 'The Core Hosting, LLC',
  address: {
    street: '2205 W 136th Avenue, Ste 106 PMB 64269',
    city: 'Broomfield',
    state: 'Colorado',
    zip: '80023',
    country: 'United States of America',
  },
  phone: '+1(833) 321-5499',
  email: {
    sales: 'sales@thecorehosting.net',
    support: 'support@thecorehosting.net',
  },
};

export const WHMCS_CONFIG = {
  apiUrl: process.env.WHMCS_API_URL || 'https://clientarea.thecorehosting.net/includes/api.php',
  identifier: process.env.WHMCS_API_IDENTIFIER || '',
  secret: process.env.WHMCS_API_SECRET || '',
  clientAreaUrl: 'https://clientarea.thecorehosting.net',
};

interface NavChild {
  name: string;
  href: string;
  description?: string;
}

interface NavLink {
  name: string;
  href: string;
  children?: NavChild[];
}

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '/' },
  {
    name: 'Hosting',
    href: '#',
    children: [
      { name: 'Shared Hosting', href: '/hosting/shared', description: 'Ground floor hosting services' },
      { name: 'WordPress Hosting', href: '/hosting/wordpress', description: 'Quick and easy WordPress Hosting' },
      { name: 'VPS Hosting', href: '/hosting/vps', description: 'Superior VPS hosting' },
      { name: 'Reseller Hosting', href: '/hosting/reseller', description: 'Reseller Hosting Server' },
      { name: 'Dedicated Server', href: '/hosting/dedicated', description: 'Powerful Dedicated server' },
      { name: 'Game Hosting', href: '/hosting/game', description: 'Powerful Game server' },
      { name: 'Email Hosting', href: '/hosting/email', description: 'Super fast email server' },
      { name: 'Cloud Hosting', href: '/hosting/cloud', description: 'Powerful Cloud Hosting' },
    ],
  },
  { name: 'Domain', href: '/domain' },
  { name: 'The Codex', href: '/codex' },
  {
    name: 'About',
    href: '#',
    children: [
      { name: 'Blog', href: '/blog', description: 'Read our latest articles' },
      { name: 'Contact', href: '/contact', description: 'Get in touch with us' },
      { name: 'Services', href: '/services', description: 'View all our services' },
      { name: 'Terms & Conditions', href: '/terms', description: 'Our terms of service' },
    ],
  },
];

export const FOOTER_LINKS = {
  quickLinks: [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'About', href: '/about' },
    { name: 'Domain', href: '/domain' },
    { name: 'Services', href: '/services' },
    { name: 'The Codex', href: '/codex' },
  ],
  services: [
    { name: 'Managed WordPress Hosting', href: '/hosting/wordpress' },
    { name: 'Shared Hosting', href: '/hosting/shared' },
    { name: 'VPS Hosting', href: '/hosting/vps' },
  ],
  legal: [
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
  ],
};

// Pricing data (fallback when WHMCS API unavailable)
export const SHARED_HOSTING_PLANS = [
  {
    name: 'Basic',
    price: { monthly: 3.99, yearly: 40.70 },
    description: 'Get started today with the basic set of resources and services.',
    features: ['1 Domain', '10GB Storage', '300GB Bandwidth', '5 E-Mail Addresses', 'One-Click Installs', 'Weekly Backups'],
    whmcsId: 'basic-shared',
  },
  {
    name: 'Premium',
    price: { monthly: 6.99, yearly: 71.30 },
    description: 'Get started today with the basic set of resources and services.',
    features: ['5 Domains', '50GB Storage', '1TB Bandwidth', 'Unlimited E-Mail Addresses', 'One-Click Installs', 'Weekly Backups'],
    whmcsId: 'premium-shared',
  },
  {
    name: 'Deluxe',
    price: { monthly: 9.99, yearly: 101.90 },
    description: 'Get started today with the basic set of resources and services.',
    features: ['Unlimited Domains', '100GB Storage', 'Unlimited Bandwidth', 'Unlimited E-Mail Addresses', 'One-Click Installs', 'Daily Backups'],
    popular: true,
    whmcsId: 'deluxe-shared',
  },
  {
    name: 'Unlimited',
    price: { monthly: 19.99, yearly: 203.90 },
    description: 'Get started today with the basic set of resources and services.',
    features: ['Unlimited Domains', 'Unlimited Storage', 'Unlimited Bandwidth', 'Unlimited E-Mail Addresses', 'One-Click Installs', 'Daily Backups'],
    whmcsId: 'unlimited-shared',
  },
];

