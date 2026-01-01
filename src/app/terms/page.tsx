import { Metadata } from 'next';
import { Container } from '@/components/ui';
import { COMPANY_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for The Core Hosting services.',
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Terms of Service</h1>
            <p className="text-gray-300">Last updated: January 1, 2024</p>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container size="md">
          <div className="prose prose-lg max-w-none">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the services provided by {COMPANY_INFO.name}, you agree to be bound 
              by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>

            <h2>2. Description of Services</h2>
            <p>
              {COMPANY_INFO.name} provides web hosting services including but not limited to shared hosting, 
              VPS hosting, dedicated servers, domain registration, and related services.
            </p>

            <h2>3. Account Registration</h2>
            <p>
              To use our services, you must create an account and provide accurate, complete information. 
              You are responsible for maintaining the confidentiality of your account credentials.
            </p>

            <h2>4. Acceptable Use Policy</h2>
            <p>You agree not to use our services for:</p>
            <ul>
              <li>Any illegal activities or purposes</li>
              <li>Distributing malware, viruses, or harmful code</li>
              <li>Sending spam or unsolicited communications</li>
              <li>Infringing on intellectual property rights</li>
              <li>Hosting content that is defamatory, obscene, or harmful</li>
              <li>Attempting to gain unauthorized access to systems</li>
            </ul>

            <h2>5. Payment Terms</h2>
            <p>
              Payment is due at the time of service activation. We accept major credit cards and other 
              payment methods as specified on our website. All fees are non-refundable unless otherwise stated.
            </p>

            <h2>6. Service Level Agreement</h2>
            <p>
              We strive to maintain 99.9% uptime for all hosting services. In the event of downtime 
              exceeding our SLA, you may be eligible for service credits as outlined in our SLA policy.
            </p>

            <h2>7. Data Backup</h2>
            <p>
              While we perform regular backups, you are responsible for maintaining your own backups. 
              We are not liable for any data loss.
            </p>

            <h2>8. Termination</h2>
            <p>
              We reserve the right to suspend or terminate your account for violation of these terms. 
              You may cancel your account at any time through your client area.
            </p>

            <h2>9. Limitation of Liability</h2>
            <p>
              {COMPANY_INFO.name} shall not be liable for any indirect, incidental, special, or 
              consequential damages arising from the use of our services.
            </p>

            <h2>10. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Continued use of our services 
              after changes constitutes acceptance of the new terms.
            </p>

            <h2>11. Contact Information</h2>
            <p>
              For questions about these Terms of Service, please contact us at:
            </p>
            <p>
              {COMPANY_INFO.name}<br />
              {COMPANY_INFO.address.street}<br />
              {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} {COMPANY_INFO.address.zip}<br />
              Email: {COMPANY_INFO.email.support}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}

