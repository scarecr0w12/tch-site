import Link from 'next/link';
import { Server, Monitor, Cloud, Globe, Mail, Gamepad2, Users, Layers } from 'lucide-react';
import { Container } from '@/components/ui';
import { cn } from '@/lib/utils';

const services = [
  {
    icon: Monitor,
    title: 'Shared Hosting',
    description: 'Ground floor hosting services for personal and small business websites.',
    href: '/hosting/shared',
    color: 'bg-blue-500',
  },
  {
    icon: Layers,
    title: 'WordPress Hosting',
    description: 'Optimized WordPress hosting with automatic updates and expert support.',
    href: '/hosting/wordpress',
    color: 'bg-purple-500',
  },
  {
    icon: Server,
    title: 'VPS Hosting',
    description: 'Superior VPS hosting with dedicated resources and full root access.',
    href: '/hosting/vps',
    color: 'bg-green-500',
  },
  {
    icon: Cloud,
    title: 'Cloud Hosting',
    description: 'Scalable cloud infrastructure for growing businesses.',
    href: '/hosting/cloud',
    color: 'bg-orange-500',
  },
  {
    icon: Server,
    title: 'Dedicated Servers',
    description: 'Powerful dedicated servers for enterprise-level performance.',
    href: '/hosting/dedicated',
    color: 'bg-red-500',
  },
  {
    icon: Users,
    title: 'Reseller Hosting',
    description: 'Start your own hosting business with our reseller plans.',
    href: '/hosting/reseller',
    color: 'bg-teal-500',
  },
  {
    icon: Mail,
    title: 'Email Hosting',
    description: 'Professional email hosting with spam protection.',
    href: '/hosting/email',
    color: 'bg-indigo-500',
  },
  {
    icon: Gamepad2,
    title: 'Game Hosting',
    description: 'High-performance game servers for popular titles.',
    href: '/hosting/game',
    color: 'bg-pink-500',
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Our Hosting Solutions
          </h2>
          <p className="text-lg text-gray-300">
            From basic shared hosting to powerful dedicated servers, we have the perfect solution for every need.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-primary hover:bg-gray-800 transition-all duration-300"
            >
              <div
                className={cn(
                  'w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110',
                  service.color
                )}
              >
                <service.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-blue-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-300 text-sm">{service.description}</p>
            </Link>
          ))}
        </div>

        {/* Domain Search CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 p-6 bg-gradient-to-r from-primary to-secondary rounded-2xl">
            <Globe className="h-12 w-12 text-white" />
            <div className="text-left">
              <h3 className="text-xl font-semibold">Need a Domain?</h3>
              <p className="text-white/80">Search and register your perfect domain today.</p>
            </div>
            <Link
              href="/domain"
              className="ml-4 px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Search Domains
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

