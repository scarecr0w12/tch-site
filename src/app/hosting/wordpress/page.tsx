import { Metadata } from 'next';
import Link from 'next/link';
import { Check, Star, Zap, Shield, RefreshCw, BarChart } from 'lucide-react';
import { Container, Button } from '@/components/ui';
import { WORDPRESS_HOSTING_PLANS } from '@/lib/pricing-data';
import { WHMCS_CONFIG } from '@/lib/constants';
import { formatPrice, cn } from '@/lib/utils';
import { CTASection } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Managed WordPress Hosting',
  description: 'Premium managed WordPress hosting with automated updates, daily backups, and expert support. Starting at $25/month.',
};

const features = [
  { icon: Zap, title: 'Optimized Speed', description: 'WordPress-optimized servers for blazing fast performance' },
  { icon: Shield, title: 'Enhanced Security', description: 'Malware scanning and automatic security patches' },
  { icon: RefreshCw, title: 'Auto Updates', description: 'Automatic WordPress core and plugin updates' },
  { icon: BarChart, title: 'Analytics', description: 'Built-in analytics and performance monitoring' },
];

export default function WordPressHostingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Managed WordPress Hosting</h1>
            <p className="text-xl text-gray-300 mb-8">
              Premium WordPress hosting with automated updates, daily backups, and expert support. 
              Focus on your content while we handle the technical details.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                  <feature.icon className="h-4 w-4 text-primary-light" />
                  <span className="text-sm">{feature.title}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your WordPress Plan</h2>
            <p className="text-lg text-gray-600">
              All plans include free SSL, staging environments, and 24/7 WordPress expert support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {WORDPRESS_HOSTING_PLANS.map((plan, index) => (
              <div
                key={plan.name}
                className={cn(
                  'relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
                  index === 1 && 'ring-2 ring-primary'
                )}
              >
                {index === 1 && (
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent text-gray-900 text-xs font-semibold rounded-full">
                      <Star className="h-3 w-3 fill-current" />
                      Popular
                    </span>
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-500 text-sm mb-6">{plan.description}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">
                      {formatPrice(plan.price.monthly)}
                    </span>
                    <span className="text-gray-500">/mo</span>
                  </div>

                  <Link
                    href={`${WHMCS_CONFIG.clientAreaUrl}/cart.php?a=add&pid=${plan.whmcsId}`}
                    className="block"
                  >
                    <Button variant={index === 1 ? 'primary' : 'secondary'} fullWidth className="mb-6">
                      Get Started
                    </Button>
                  </Link>

                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Features Section */}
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

      <CTASection />
    </>
  );
}

