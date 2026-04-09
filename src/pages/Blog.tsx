import { BLOG_POSTS } from '@/constants';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Tech Insights & News</h1>
          <p className="text-xl text-muted-foreground">
            Stay updated with the latest trends, product reviews, and expert tips from the mobile world.
          </p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search articles..." className="pl-10 h-12" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-12">
          {BLOG_POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Card className="border-none shadow-none bg-transparent overflow-hidden">
                <div className="aspect-[2/1] overflow-hidden rounded-3xl mb-6">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <Badge variant="secondary" className="rounded-full">{post.category}</Badge>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" /> {post.author}
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold group-hover:text-primary transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {post.excerpt}
                  </p>
                  <Button variant="link" className="p-0 h-auto text-lg gap-2 group-hover:translate-x-2 transition-transform">
                    Read Full Article <ArrowRight className="h-5 w-5" />
                  </Button>
                </div>
              </Card>
            </motion.article>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="space-y-12">
          {/* Categories */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Tag className="h-5 w-5 text-primary" /> Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Tech News', 'Product Reviews', 'Tutorials', 'Mobile Tips', 'Repair Guides', 'Accessories'].map((cat) => (
                <Button key={cat} variant="outline" size="sm" className="rounded-full">
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          {/* Popular Posts */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold">Popular Posts</h3>
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <div className="h-20 w-20 shrink-0 rounded-xl overflow-hidden bg-muted">
                    <img
                      src={`https://picsum.photos/seed/popular-${i}/200/200`}
                      alt="Popular post"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                      The Future of Foldable Phones: What to Expect in 2025
                    </h4>
                    <span className="text-xs text-muted-foreground">March 12, 2024</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter Signup */}
          <Card className="bg-muted/50 border-none shadow-md">
            <CardContent className="p-8 space-y-4">
              <h3 className="text-xl font-bold">Never Miss an Update</h3>
              <p className="text-sm text-muted-foreground">
                Get the best tech news and exclusive offers delivered to your inbox weekly.
              </p>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <Input placeholder="Your email address" />
                <Button className="w-full">Subscribe Now</Button>
              </form>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
