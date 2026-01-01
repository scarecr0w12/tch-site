import { Star, Quote } from 'lucide-react';
import { Container } from '@/components/ui';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Small Business Owner',
    content: 'The Core Hosting has been amazing for my e-commerce site. Fast loading times and excellent customer support. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Web Developer',
    content: 'As a developer, I need reliable hosting with good performance. The Core Hosting delivers on both fronts with their VPS solutions.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Blogger',
    content: 'Switched from another host and the difference is night and day. My WordPress site loads so much faster now!',
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600">
            Don&apos;t just take our word for it. Here&apos;s what our customers have to say about their experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="p-8 bg-white rounded-2xl shadow-lg border border-gray-100 relative"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-600 mb-6">{testimonial.content}</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

