import { Metadata } from 'next';
import Link from 'next/link';
import { Check, Star, Shield, Zap, Headphones, HardDrive } from 'lucide-react';
import { Container, Button } from '@/components/ui';
import { SHARED_HOSTING_PLANS, WHMCS_CONFIG } from '@/lib/constants';
import { formatPrice, cn } from '@/lib/utils';
import { CTASection } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Shared Hosting',
  description: 'Affordable shared hosting plans perfect for personal websites, blogs, and small businesses. Starting at just $3.99/month.',
};

const features = [
  { icon: Zap, title: 'Lightning Fast', description: 'NVMe SSD storage for optimal speed' },
  { icon: Shield, title: 'Free SSL', description: 'SSL certificates included with all plans' },
  { icon: Headphones, title: '24/7 Support', description: 'Expert support around the clock' },
  { icon: HardDrive, title: 'Daily Backups', description: 'Automatic daily backups available' },
];

export default function SharedHostingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Shared Hosting</h1>
            <p className="text-xl text-gray-300 mb-8">
              Ground floor hosting services, perfect for your first website. Get started with reliable, 
              affordable hosting that grows with your needs.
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Plan</h2>
            <p className="text-lg text-gray-600">
              All plans include free SSL, one-click installs, and 24/7 expert support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SHARED_HOSTING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  'relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
                  plan.popular && 'ring-2 ring-primary'
                )}
              >
                {plan.popular && (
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
                    <Button variant={plan.popular ? 'primary' : 'secondary'} fullWidth className="mb-6">
                      Order Now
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

      {/* Features Detail */}
      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Everything You Need to Get Started
              </h2>
              <div className="space-y-6">
                {features.map((feature) => (
                  <div key={feature.title} className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">30-Day Money-Back Guarantee</h3>
              <p className="text-white/90 mb-6">
                Try our shared hosting risk-free. If you&apos;re not completely satisfied within 
                the first 30 days, we&apos;ll give you a full refund.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5" /> No questions asked
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5" /> Full refund guaranteed
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-5 w-5" /> Easy cancellation process
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

