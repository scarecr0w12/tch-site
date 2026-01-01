// Navigation types
export interface NavChild {
  name: string;
  href: string;
  description?: string;
}

export interface NavLink {
  name: string;
  href: string;
  children?: NavChild[];
}

// Pricing types
export interface PricingPlan {
  name: string;
  price: {
    monthly: number;
    yearly: number;
  };
  description: string;
  features: string[];
  popular?: boolean;
  whmcsId: string;
}

// Blog types
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  category: string;
  tags: string[];
  featuredImage?: string;
  readingTime: number;
  published: boolean;
}

export interface BlogCategory {
  name: string;
  slug: string;
  count: number;
}

// Contact form types
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// WHMCS API types
export interface WHMCSProduct {
  id: number;
  name: string;
  description: string;
  pricing: {
    monthly?: number;
    quarterly?: number;
    semiannually?: number;
    annually?: number;
    biennially?: number;
  };
  features?: string[];
}

export interface DomainSearchResult {
  domain: string;
  available: boolean;
  price?: number;
  premium?: boolean;
}

