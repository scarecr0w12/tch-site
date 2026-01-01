'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Phone, Mail, MapPin } from 'lucide-react';
import { Container, Logo, Button } from '@/components/ui';
import { NAV_LINKS, COMPANY_INFO, WHMCS_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="hidden lg:block bg-gray-900 text-white py-2">
        <Container>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <a href={`tel:${COMPANY_INFO.phone}`} className="flex items-center gap-2 hover:text-primary-light">
                <Phone className="h-4 w-4" />
                {COMPANY_INFO.phone}
              </a>
              <a href={`mailto:${COMPANY_INFO.email.sales}`} className="flex items-center gap-2 hover:text-primary-light">
                <Mail className="h-4 w-4" />
                {COMPANY_INFO.email.sales}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{COMPANY_INFO.address.city}, {COMPANY_INFO.address.state}</span>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Navigation */}
      <nav className="py-4">
        <Container>
          <div className="flex items-center justify-between">
            <Logo />

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.children && setOpenDropdown(link.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {link.children ? (
                    <>
                      <button className="flex items-center gap-1 text-gray-700 hover:text-primary font-medium">
                        {link.name}
                        <ChevronDown className="h-4 w-4" />
                      </button>
                      {openDropdown === link.name && (
                        <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border py-2 z-50">
                          {link.children.map((child) => (
                            <Link
                              key={child.name}
                              href={child.href}
                              className="block px-4 py-2 hover:bg-gray-50"
                            >
                              <span className="font-medium text-gray-900">{child.name}</span>
                              {child.description && (
                                <span className="block text-sm text-gray-500">{child.description}</span>
                              )}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link href={link.href} className="text-gray-700 hover:text-primary font-medium">
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link href={WHMCS_CONFIG.clientAreaUrl}>
                <Button variant="primary">Client Area</Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </Container>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <Container>
            <div className="py-4 space-y-4">
              {NAV_LINKS.map((link) => (
                <div key={link.name}>
                  {link.children ? (
                    <details className="group">
                      <summary className="flex items-center justify-between py-2 text-gray-700 font-medium cursor-pointer">
                        {link.name}
                        <ChevronDown className="h-4 w-4 group-open:rotate-180 transition-transform" />
                      </summary>
                      <div className="pl-4 space-y-2 mt-2">
                        {link.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="block py-2 text-gray-600 hover:text-primary"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link
                      href={link.href}
                      className="block py-2 text-gray-700 font-medium hover:text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <Link href={WHMCS_CONFIG.clientAreaUrl} className="block">
                <Button variant="primary" fullWidth>Client Area</Button>
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

