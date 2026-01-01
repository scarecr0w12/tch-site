import { Shield, Zap, Headphones, Globe, Clock, Award } from 'lucide-react';
import { Container } from '@/components/ui';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Powered by the latest Intel/AMD processors and NVMe SSD storage for blazing fast performance.',
  },
  {
    icon: Shield,
    title: 'Advanced Security',
    description: 'Free SSL certificates, DDoS protection, and daily malware scanning to keep your site secure.',
  },
  {
    icon: Headphones,
    title: '24/7 Expert Support',
    description: 'Our team of experts is available around the clock to help you with any hosting issues.',
  },
  {
    icon: Globe,
    title: 'Global CDN',
    description: 'Content delivery network included to ensure your website loads fast worldwide.',
  },
  {
    icon: Clock,
    title: '99.9% Uptime',
    description: 'We guarantee 99.9% uptime with our redundant infrastructure and monitoring.',
  },
  {
    icon: Award,
    title: '30-Day Guarantee',
    description: 'Not satisfied? Get a full refund within 30 days, no questions asked.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose The Core Hosting?
          </h2>
          <p className="text-lg text-gray-600">
            We provide enterprise-grade hosting solutions with features designed to help your business succeed online.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 bg-white rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

