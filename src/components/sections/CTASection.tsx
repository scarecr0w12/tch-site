import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Container, Button } from '@/components/ui';

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-secondary">
      <Container>
        <div className="text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Join thousands of satisfied customers who trust The Core Hosting for their web hosting needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/hosting/shared">
              <Button variant="white" size="lg">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="secondary" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                <MessageCircle className="mr-2 h-5 w-5" />
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

