import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { Container } from '@/components/ui';
import { getAllPosts, getCategories } from '@/lib/blog';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Stay updated with the latest news, tutorials, and insights about web hosting, security, and technology.',
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  const categories = await getCategories();

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Blog</h1>
            <p className="text-xl text-gray-300">
              Stay updated with the latest news, tutorials, and insights about web hosting, 
              security, and technology.
            </p>
          </div>
        </Container>
      </section>

      {/* Blog Content */}
      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {posts.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">No Posts Yet</h2>
                  <p className="text-gray-600">
                    Check back soon for new articles and updates!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {posts.map((post) => (
                    <article
                      key={post.slug}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                    >
                      {post.featuredImage && (
                        <Link href={`/blog/${post.slug}`}>
                          <div className="relative h-48 overflow-hidden">
                            <Image
                              src={post.featuredImage}
                              alt={post.title}
                              fill
                              className="object-cover transition-transform duration-300 hover:scale-105"
                            />
                          </div>
                        </Link>
                      )}
                      <div className="p-6">
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {formatDate(post.publishedAt)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {post.readingTime} min read
                          </span>
                        </div>
                        <Link href={`/blog/${post.slug}`}>
                          <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary transition-colors">
                            {post.title}
                          </h2>
                        </Link>
                        <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-primary font-medium">{post.category}</span>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all"
                          >
                            Read More <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Categories */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
                {categories.length === 0 ? (
                  <p className="text-gray-500 text-sm">No categories yet</p>
                ) : (
                  <ul className="space-y-2">
                    {categories.map((category) => (
                      <li key={category.slug}>
                        <Link
                          href={`/blog/category/${category.slug}`}
                          className="flex items-center justify-between text-gray-600 hover:text-primary transition-colors"
                        >
                          <span>{category.name}</span>
                          <span className="text-sm text-gray-400">({category.count})</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Subscribe to Newsletter</h3>
                <p className="text-white/80 text-sm mb-4">
                  Get the latest updates and tips delivered to your inbox.
                </p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                  <button
                    type="submit"
                    className="w-full px-4 py-2 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

