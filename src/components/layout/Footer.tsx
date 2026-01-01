import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Mail, CreditCard } from 'lucide-react';
import { Container, Logo, Button } from '@/components/ui';
import { SITE_CONFIG, COMPANY_INFO, FOOTER_LINKS } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Column */}
            <div className="space-y-4">
              <Logo variant="light" />
              <p className="text-gray-400 text-sm leading-relaxed">
                Our mission is to make life easier for website developers and their customers.
                We do it by offering easy to use, fast and reliable web hosting services.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={SITE_CONFIG.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href={SITE_CONFIG.links.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href={SITE_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Services</h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.services.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Newsletter</h3>
              <form className="space-y-3">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary hover:text-primary-light"
                  >
                    <Mail className="h-5 w-5" />
                  </button>
                </div>
                <Button variant="primary" fullWidth>Subscribe</Button>
              </form>

              {/* Payment Methods */}
              <div className="mt-6">
                <h4 className="text-sm font-semibold mb-3">We Accept</h4>
                <div className="flex items-center gap-2">
                  <div className="bg-white rounded p-1">
                    <CreditCard className="h-6 w-8 text-blue-600" />
                  </div>
                  <div className="bg-white rounded p-1">
                    <CreditCard className="h-6 w-8 text-red-500" />
                  </div>
                  <div className="bg-white rounded p-1">
                    <CreditCard className="h-6 w-8 text-blue-800" />
                  </div>
                  <div className="bg-white rounded p-1">
                    <CreditCard className="h-6 w-8 text-yellow-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              Copyright © {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6">
              {FOOTER_LINKS.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}

