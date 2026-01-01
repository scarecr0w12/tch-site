// VPS Hosting Plans
export const VPS_HOSTING_PLANS = [
  {
    name: 'VPS-01',
    price: { monthly: 15, yearly: 162 },
    description: 'Super fast VPS Hosting, and easy to use control panel.',
    features: ['1 vCPU', '1 GB RAM', '20GB NVMe storage', '100/Mbps network', '1 Dedicated IP', '500GB Bandwidth'],
    whmcsId: 'vps-01',
    popular: false,
  },
  {
    name: 'VPS-02',
    price: { monthly: 27, yearly: 280.80 },
    description: 'Super fast VPS Hosting, and easy to use control panel.',
    features: ['1 vCPU', '2 GB RAM', '40GB NVMe storage', '100/Mbps network', '1 Dedicated IP', '1TB Bandwidth'],
    whmcsId: 'vps-02',
    popular: true,
  },
  {
    name: 'VPS-03',
    price: { monthly: 38, yearly: 267.20 },
    description: 'Super fast VPS Hosting, and easy to use control panel.',
    features: ['2 vCPU', '4 GB RAM', '60GB NVMe storage', '100/Mbps network', '1 Dedicated IP', '1TB Bandwidth'],
    whmcsId: 'vps-03',
    popular: false,
  },
  {
    name: 'VPS-05',
    price: { monthly: 70, yearly: 604.80 },
    description: 'Super fast VPS Hosting, and easy to use control panel.',
    features: ['4 vCPU', '8 GB RAM', '100GB NVMe storage', '100/Mbps network', '1 Dedicated IP', '2TB Bandwidth'],
    whmcsId: 'vps-05',
    popular: false,
  },
];

// Managed WordPress Hosting Plans
export const WORDPRESS_HOSTING_PLANS = [
  {
    name: 'Starter Plan',
    price: { monthly: 25, yearly: 255 },
    description: 'Packed with great features, such as Automated updates, daily backups, Full analytics, and site reports.',
    features: ['1 WordPress Site', '20GB NVMe Storage', '1TB Bandwidth', 'Unlimited Pageviews', 'Normal Performance', 'Weekly Backups'],
    whmcsId: 'wp-starter',
  },
  {
    name: 'Premium Plan',
    price: { monthly: 50, yearly: 510 },
    description: 'Packed with great features, such as Automated updates, daily backups, Full analytics, and site reports.',
    features: ['5 WordPress Sites', '50GB NVMe Storage', '3TB Bandwidth', 'Unlimited Pageviews', 'Premium Performance', 'Weekly Backups'],
    whmcsId: 'wp-premium',
  },
  {
    name: 'Business Plan',
    price: { monthly: 75, yearly: 765 },
    description: 'Packed with great features, such as Automated updates, daily backups, Full analytics, and site reports.',
    features: ['Unlimited WordPress Sites', 'Unlimited NVMe Storage', 'Unlimited Bandwidth', 'Unlimited Pageviews', 'Premium Performance', 'Daily Backups'],
    whmcsId: 'wp-business',
  },
];

// Dedicated Server Plans
export const DEDICATED_SERVER_PLANS = [
  {
    name: 'R-1',
    price: { monthly: 114.39, yearly: 1304.01 },
    description: 'Perfect dedicated server for any project you may have.',
    features: ['Intel Xeon-E 2136', '32 GB RAM', '500/Mbps Public Network', '500/Mbps Private Network', '2x HDD SATA 4TB Soft RAID', 'Unlimited Bandwidth'],
    whmcsId: 'dedicated-r1',
  },
  {
    name: 'R-2',
    price: { monthly: 122.19, yearly: 1392.93 },
    description: 'Perfect dedicated server for any project you may have.',
    features: ['Intel Xeon-D 2141I', '32 GB RAM', '500/Mbps Public Network', '500/Mbps Private Network', '2x HDD SATA 4TB Soft RAID', 'Unlimited Bandwidth'],
    popular: true,
    whmcsId: 'dedicated-r2',
  },
  {
    name: 'A-3',
    price: { monthly: 251.54, yearly: 2867.52 },
    description: 'Perfect dedicated server for any project you may have.',
    features: ['AMD Ryzen 9 5900X', '32 GB RAM', '1/Gbps Public Network', '2/Gbps Private Network', '2x HDD SATA 4TB Soft RAID', 'Unlimited Bandwidth'],
    whmcsId: 'dedicated-a3',
  },
  {
    name: 'A-5',
    price: { monthly: 442.98, yearly: 5049.92 },
    description: 'Perfect dedicated server for any project you may have.',
    features: ['AMD Epyc 7413', '128 GB RAM', '1/Gbps Public Network', '2/Gbps Private Network', '2x HDD SATA 4TB Soft RAID', 'Unlimited Bandwidth'],
    whmcsId: 'dedicated-a5',
  },
];

// Domain TLD Pricing
export const DOMAIN_TLDS = [
  { extension: '.com', registerPrice: 12.99, renewPrice: 14.99, popular: true },
  { extension: '.net', registerPrice: 11.49, renewPrice: 13.49, popular: true },
  { extension: '.org', registerPrice: 13.03, renewPrice: 15.03, popular: false },
  { extension: '.io', registerPrice: 39.99, renewPrice: 44.99, popular: true },
  { extension: '.co', registerPrice: 24.99, renewPrice: 29.99, popular: false },
  { extension: '.dev', registerPrice: 14.99, renewPrice: 16.99, popular: false },
];

