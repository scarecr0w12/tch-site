import { WHMCS_CONFIG } from '@/lib/constants';

interface WHMCSResponse {
  result: 'success' | 'error';
  message?: string;
  [key: string]: unknown;
}

interface DomainCheckResult {
  domain: string;
  available: boolean;
  price?: number;
  premium?: boolean;
}

// WHMCS API Client
export class WHMCSClient {
  private apiUrl: string;
  private identifier: string;
  private secret: string;

  constructor() {
    this.apiUrl = process.env.WHMCS_API_URL || WHMCS_CONFIG.apiUrl;
    this.identifier = process.env.WHMCS_API_IDENTIFIER || '';
    this.secret = process.env.WHMCS_API_SECRET || '';
  }

  private async request(action: string, params: Record<string, string> = {}): Promise<WHMCSResponse> {
    const formData = new URLSearchParams({
      identifier: this.identifier,
      secret: this.secret,
      action,
      responsetype: 'json',
      ...params,
    });

    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    if (!response.ok) {
      throw new Error(`WHMCS API error: ${response.status}`);
    }

    return response.json();
  }

  // Check domain availability
  async checkDomain(domain: string): Promise<DomainCheckResult[]> {
    // Extract domain name and TLD
    const parts = domain.split('.');
    let sld: string;
    let tlds: string[];

    if (parts.length >= 2) {
      sld = parts[0];
      tlds = [parts.slice(1).join('.')];
    } else {
      sld = domain;
      tlds = ['com', 'net', 'org', 'io', 'co'];
    }

    try {
      const response = await this.request('DomainWhois', {
        domain: `${sld}.${tlds[0]}`,
      });

      if (response.result === 'success') {
        const status = response.status as string;
        return [{
          domain: `${sld}.${tlds[0]}`,
          available: status === 'available',
          price: 12.99, // Default price, should come from WHMCS
          premium: false,
        }];
      }

      // If WHMCS API fails, return mock results for demo
      return this.getMockResults(sld, tlds);
    } catch (error) {
      console.error('WHMCS API error:', error);
      // Return mock results for demo purposes
      return this.getMockResults(sld, tlds);
    }
  }

  // Mock results for demo/development
  private getMockResults(sld: string, tlds: string[]): DomainCheckResult[] {
    const defaultTlds = ['com', 'net', 'org', 'io', 'co'];
    const checkTlds = tlds.length === 1 && tlds[0] ? [tlds[0], ...defaultTlds.filter(t => t !== tlds[0])] : defaultTlds;

    return checkTlds.slice(0, 5).map((tld, index) => ({
      domain: `${sld}.${tld}`,
      available: index % 2 === 0, // Alternate availability for demo
      price: tld === 'com' ? 12.99 : tld === 'io' ? 39.99 : 14.99,
      premium: false,
    }));
  }

  // Get products from WHMCS
  async getProducts(gid?: number): Promise<unknown[]> {
    try {
      const params: Record<string, string> = {};
      if (gid) params.gid = gid.toString();

      const response = await this.request('GetProducts', params);

      if (response.result === 'success' && response.products) {
        const products = response.products as { product: unknown[] };
        return products.product || [];
      }

      return [];
    } catch (error) {
      console.error('WHMCS GetProducts error:', error);
      return [];
    }
  }

  // Get TLD pricing
  async getTLDPricing(): Promise<unknown[]> {
    try {
      const response = await this.request('GetTLDPricing');

      if (response.result === 'success' && response.pricing) {
        return response.pricing as unknown[];
      }

      return [];
    } catch (error) {
      console.error('WHMCS GetTLDPricing error:', error);
      return [];
    }
  }
}

// Singleton instance
export const whmcsClient = new WHMCSClient();

