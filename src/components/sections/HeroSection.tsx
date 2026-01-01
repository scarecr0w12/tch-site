'use client';

import { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { Container, Button } from '@/components/ui';
import { DOMAIN_TLDS } from '@/lib/pricing-data';

export function HeroSection() {
  const [domain, setDomain] = useState('');

  const handleDomainSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (domain) {
      window.location.href = `/domain?search=${encodeURIComponent(domain)}`;
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #1e73be 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, #8224e3 0%, transparent 50%)`,
        }} />
      </div>

      <Container className="relative py-20 md:py-28 lg:py-36">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
            <span className="text-sm font-medium">🚀 Enterprise-Grade Hosting</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
            Affordable Hosting Solutions
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              for Your Success
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Find all the Hosting Solutions you&apos;ll need in a single location. Shared hosting, 
            VPS service, Dedicated hardware, and Managed services.
          </p>

          {/* Domain Search */}
          <form onSubmit={handleDomainSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex flex-col sm:flex-row gap-3 bg-white rounded-xl p-2 shadow-2xl">
              <div className="flex-1 flex items-center gap-3 px-4">
                <Search className="h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Find your perfect domain..."
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="flex-1 py-3 text-gray-900 placeholder-gray-400 outline-none"
                />
              </div>
              <Button type="submit" variant="primary" size="lg" className="shrink-0">
                Search Domain
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </form>

          {/* TLD Badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {DOMAIN_TLDS.slice(0, 5).map((tld) => (
              <div
                key={tld.extension}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full"
              >
                <span className="font-semibold">{tld.extension}</span>
                <span className="text-primary-light">${tld.registerPrice}/yr</span>
              </div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
            <div className="flex items-center gap-2">
              <span className="text-green-400 font-bold text-2xl">99.9%</span>
              <span className="text-sm">Uptime</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400 font-bold text-2xl">24/7</span>
              <span className="text-sm">Support</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400 font-bold text-2xl">30-Day</span>
              <span className="text-sm">Money Back</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400 font-bold text-2xl">Free</span>
              <span className="text-sm">SSL Certificates</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

