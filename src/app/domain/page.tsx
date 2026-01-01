import { Metadata } from 'next';
import { Globe, Shield, Zap, RefreshCw } from 'lucide-react';
import { Container } from '@/components/ui';
import { DomainSearch } from '@/components/DomainSearch';
import { DOMAIN_TLDS } from '@/lib/pricing-data';
import { formatPrice } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Domain Registration',
  description: 'Register your perfect domain name. Search from hundreds of TLDs with competitive pricing and free WHOIS privacy.',
};

const features = [
  { icon: Shield, title: 'Free WHOIS Privacy', description: 'Protect your personal information' },
  { icon: Zap, title: 'Instant Activation', description: 'Your domain is ready immediately' },
  { icon: RefreshCw, title: 'Easy Management', description: 'Full DNS control panel' },
  { icon: Globe, title: 'Global DNS', description: 'Fast DNS resolution worldwide' },
];

export default function DomainPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Find Your Perfect Domain</h1>
            <p className="text-xl text-gray-300 mb-8">
              Search from hundreds of domain extensions and secure your online identity today.
            </p>
            <DomainSearch />
          </div>
        </Container>
      </section>

      {/* TLD Pricing */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Domain Extensions</h2>
            <p className="text-lg text-gray-600">
              Choose from a wide variety of domain extensions at competitive prices.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {DOMAIN_TLDS.map((tld) => (
              <div
                key={tld.extension}
                className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
              >
                <span className="text-2xl font-bold text-primary">{tld.extension}</span>
                <div className="mt-2">
                  <span className="text-xl font-bold text-gray-900">
                    {formatPrice(tld.registerPrice)}
                  </span>
                  <span className="text-gray-500 text-sm">/yr</span>
                </div>
                {tld.popular && (
                  <span className="inline-block mt-2 px-2 py-1 bg-accent text-gray-900 text-xs font-semibold rounded-full">
                    Popular
                  </span>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Transfer Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Transfer Your Domain</h2>
            <p className="text-xl text-white/90 mb-8">
              Already have a domain? Transfer it to The Core Hosting and get a free 1-year extension.
            </p>
            <a
              href="https://clientarea.thecorehosting.net/cart.php?a=add&domain=transfer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Transfer Domain
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}

