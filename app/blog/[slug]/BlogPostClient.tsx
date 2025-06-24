"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  User,
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface BlogPost {
  id: number;
  title: string;
  content: string;
  image: string;
  author: string;
  authorTitle: string;
  authorBio: string;
  authorImage: string;
  date: string;
  category: string;
  tags: string[];
  readTime: string;
}

interface RelatedPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  category: string;
  slug: string;
}

interface BlogPostClientProps {
  post: BlogPost;
  relatedPosts: RelatedPost[];
}

export default function BlogPostClient({
  post,
  relatedPosts,
}: BlogPostClientProps) {
  const contentRef = useRef(null);
  const relatedRef = useRef(null);

  const isContentInView = useInView(contentRef, {
    once: true,
    margin: "-100px",
  });
  const isRelatedInView = useInView(relatedRef, {
    once: true,
    margin: "-100px",
  });

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="relative py-12 md:py-24 lg:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900/20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center mb-8"
          >
            <Link
              href="/blog"
              className="flex items-center text-emerald-400 mb-6 hover:text-emerald-300 transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
            <Badge className="mb-4 bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
              {post.category}
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-gradient max-w-4xl">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 mt-6 text-slate-400">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-8 rounded-xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-transparent z-10"></div>
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              width={1200}
              height={600}
              className="w-full h-[300px] md:h-[500px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
            {/* Main Content */}
            <motion.div
              ref={contentRef}
              initial={{ opacity: 0, y: 50 }}
              animate={isContentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <article className="prose prose-lg prose-invert max-w-none">
                <div
                  dangerouslySetInnerHTML={{ __html: post.content }}
                  className="text-slate-300 leading-relaxed"
                />
              </article>

              {/* Tags */}
              <div className="mt-12">
                <h3 className="text-xl font-bold mb-4 text-white">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="text-sm bg-slate-800/50 text-slate-300 border-slate-600 hover:bg-slate-700/50"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator className="my-8 bg-slate-700" />

              {/* Author & Share */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <Image
                    src={post.authorImage || "/placeholder.svg"}
                    alt={post.author}
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                  <div>
                    <h3 className="font-bold text-white">{post.author}</h3>
                    <p className="text-sm text-slate-400">{post.authorTitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-400 mr-2">Share:</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-emerald-400"
                  >
                    <Facebook className="h-4 w-4" />
                    <span className="sr-only">Share on Facebook</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-emerald-400"
                  >
                    <Twitter className="h-4 w-4" />
                    <span className="sr-only">Share on Twitter</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-emerald-400"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span className="sr-only">Share on LinkedIn</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-emerald-400"
                  >
                    <Mail className="h-4 w-4" />
                    <span className="sr-only">Share via Email</span>
                  </Button>
                </div>
              </div>

              {/* Author Bio */}
              <div className="mt-8 p-6 bg-slate-800/50 rounded-lg border border-slate-700/50">
                <p className="text-sm text-slate-300">{post.authorBio}</p>
              </div>

              {/* Comments Section */}
              <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6 text-white">Comments</h3>
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="p-6">
                    <p className="text-center text-slate-400 py-8">
                      Comments are currently disabled for this post.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Related Articles */}
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">
                  Related Articles
                </h3>
                <div className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      href={`/blog/${relatedPost.slug}`}
                      className="group"
                    >
                      <div className="flex gap-4 p-3 rounded-lg bg-slate-800/30 hover:bg-slate-800/50 transition-colors border border-slate-700/30">
                        <Image
                          src={relatedPost.image || "/placeholder.svg"}
                          alt={relatedPost.title}
                          width={80}
                          height={60}
                          className="rounded-md object-cover w-20 h-16"
                        />
                        <div>
                          <h4 className="font-medium line-clamp-2 group-hover:text-emerald-400 transition-colors text-white text-sm">
                            {relatedPost.title}
                          </h4>
                          <p className="text-xs text-slate-400 mt-1">
                            {relatedPost.date}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">
                  Categories
                </h3>
                <div className="space-y-2">
                  {[
                    { name: "Education", count: 12 },
                    { name: "Parenting", count: 8 },
                    { name: "Therapy", count: 10 },
                    { name: "Success Stories", count: 6 },
                    { name: "Technology", count: 5 },
                  ].map((category) => (
                    <Link
                      key={category.name}
                      href={`/blog?category=${category.name.toLowerCase()}`}
                      className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 hover:bg-slate-800/50 transition-colors border border-slate-700/30"
                    >
                      <span className="text-slate-300">{category.name}</span>
                      <Badge
                        variant="outline"
                        className="bg-slate-700/50 text-slate-300 border-slate-600"
                      >
                        {category.count}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Subscribe</h3>
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardContent className="p-4">
                    <p className="text-sm text-slate-400 mb-4">
                      Get the latest articles and resources delivered straight
                      to your inbox.
                    </p>
                    <form className="space-y-3">
                      <input
                        type="email"
                        placeholder="Your email address"
                        className="w-full p-3 rounded-md border border-slate-600 bg-slate-800/50 text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none"
                      />
                      <Button className="w-full btn-primary">Subscribe</Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Resources */}
              <div>
                <h3 className="text-xl font-bold mb-4 text-white">Resources</h3>
                <div className="space-y-2">
                  {[
                    "Sensory Processing Guide",
                    "Visual Support Templates",
                    "Parent Handbook",
                  ].map((resource) => (
                    <Link
                      key={resource}
                      href="#"
                      className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/30 hover:bg-slate-800/50 transition-colors border border-slate-700/30"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      <span className="text-slate-300 text-sm">{resource}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts Section */}
      <section ref={relatedRef} className="py-12 md:py-24 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isRelatedInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-gradient">
              Continue Reading
            </h2>
            <p className="text-slate-400 max-w-3xl mb-8">
              Explore more articles and resources from Vruksh Special School.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {relatedPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isRelatedInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group bg-slate-800/50 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2 line-clamp-2 text-white group-hover:text-emerald-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-400 text-sm line-clamp-3 mb-4">
                      {post.excerpt}
                    </p>
                    <Button
                      asChild
                      variant="ghost"
                      className="p-0 h-auto group text-emerald-400 hover:text-emerald-300"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="flex items-center"
                      >
                        Read More
                        <ArrowLeft className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 rotate-180" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline" className="btn-secondary">
              <Link href="/blog">View All Articles</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
