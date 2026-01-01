import Link from 'next/link';
import { Check, Star } from 'lucide-react';
import { Container, Button } from '@/components/ui';
import { SHARED_HOSTING_PLANS } from '@/lib/constants';
import { cn, formatPrice } from '@/lib/utils';

interface PricingSectionProps {
  title?: string;
  subtitle?: string;
  plans?: typeof SHARED_HOSTING_PLANS;
}

export function PricingSection({
  title = 'Simple Pricing to Launch Your Website',
  subtitle = 'Choose the perfect plan for your needs. All plans include free SSL, email hosting, and 24/7 support.',
  plans = SHARED_HOSTING_PLANS,
}: PricingSectionProps) {
  return (
    <section className="py-20 bg-gray-50">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-lg text-gray-600">{subtitle}</p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                'relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
                plan.popular && 'ring-2 ring-primary'
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent text-gray-900 text-xs font-semibold rounded-full">
                    <Star className="h-3 w-3 fill-current" />
                    Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Plan Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    {formatPrice(plan.price.monthly)}
                  </span>
                  <span className="text-gray-500">/mo</span>
                </div>

                {/* CTA Button */}
                <Link href={`/hosting/shared?plan=${plan.whmcsId}`} className="block">
                  <Button
                    variant={plan.popular ? 'primary' : 'secondary'}
                    fullWidth
                    className="mb-6"
                  >
                    Get Started
                  </Button>
                </Link>

                {/* Features */}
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

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Need more power? Check out our VPS and Dedicated Server options.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/hosting/vps">
              <Button variant="ghost">View VPS Plans →</Button>
            </Link>
            <Link href="/hosting/dedicated">
              <Button variant="ghost">View Dedicated Servers →</Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

