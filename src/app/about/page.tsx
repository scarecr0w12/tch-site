import { Metadata } from 'next';
import { Users, Award, Globe, Shield, Clock, Heart } from 'lucide-react';
import { Container } from '@/components/ui';
import { COMPANY_INFO } from '@/lib/constants';
import { CTASection } from '@/components/sections';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about The Core Hosting - your trusted partner for reliable web hosting solutions since our founding.',
};

const stats = [
  { value: '10K+', label: 'Happy Customers' },
  { value: '99.9%', label: 'Uptime Guarantee' },
  { value: '24/7', label: 'Expert Support' },
  { value: '50K+', label: 'Websites Hosted' },
];

const values = [
  { icon: Shield, title: 'Reliability', description: 'We guarantee 99.9% uptime for all our hosting services.' },
  { icon: Clock, title: 'Speed', description: 'Lightning-fast servers with NVMe SSD storage.' },
  { icon: Users, title: 'Support', description: '24/7 expert support team ready to help you.' },
  { icon: Heart, title: 'Customer First', description: 'Your success is our top priority.' },
  { icon: Globe, title: 'Global Reach', description: 'Data centers strategically located worldwide.' },
  { icon: Award, title: 'Quality', description: 'Premium infrastructure and enterprise-grade security.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">About The Core Hosting</h1>
            <p className="text-xl text-gray-300">
              We&apos;re passionate about providing reliable, fast, and secure hosting solutions 
              that help businesses and individuals succeed online.
            </p>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center text-white">
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  The Core Hosting was founded with a simple mission: to provide reliable, 
                  affordable, and high-performance hosting solutions for everyone.
                </p>
                <p>
                  We understand that your website is the foundation of your online presence. 
                  That&apos;s why we&apos;ve built our infrastructure with the latest technology, 
                  including NVMe SSD storage, powerful processors, and redundant network connections.
                </p>
                <p>
                  Our team of hosting experts is available 24/7 to help you with any questions 
                  or issues. We believe in providing personalized support that goes beyond 
                  just solving problems – we want to help you succeed.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-white/90 mb-6">
                To empower businesses and individuals with reliable, fast, and secure hosting 
                solutions that enable them to focus on what matters most – growing their online presence.
              </p>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-white/90">
                To be the most trusted hosting provider, known for exceptional service, 
                cutting-edge technology, and unwavering commitment to customer success.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600">
              These core values guide everything we do at The Core Hosting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact Info */}
      <section className="py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h2>
            <p className="text-lg text-gray-600 mb-8">
              Have questions? We&apos;d love to hear from you.
            </p>
            <div className="space-y-2 text-gray-600">
              <p><strong>Address:</strong> {COMPANY_INFO.address.street}</p>
              <p>{COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} {COMPANY_INFO.address.zip}</p>
              <p><strong>Phone:</strong> {COMPANY_INFO.phone}</p>
              <p><strong>Email:</strong> {COMPANY_INFO.email.support}</p>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

