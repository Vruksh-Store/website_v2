"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  User,
  Clock,
  Search,
  Filter,
  TrendingUp,
  BookOpen,
  Heart,
  Lightbulb,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

// Sample blog posts data
const blogPosts = [
  {
    id: 1,
    title: "Understanding Sensory Processing Challenges in Children",
    excerpt:
      "Learn about sensory processing challenges and strategies to support children who experience sensory sensitivities in various environments.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Dr. Meera Patel",
    date: "May 15, 2023",
    category: "Education",
    readTime: "6 min read",
    slug: "understanding-sensory-processing-challenges",
  },
  {
    id: 2,
    title: "The Power of Visual Supports in Special Education",
    excerpt:
      "Discover how visual supports can enhance communication, understanding, and independence for children with diverse learning needs.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Rajesh Kumar",
    date: "April 28, 2023",
    category: "Teaching Strategies",
    readTime: "5 min read",
    slug: "power-of-visual-supports",
  },
  {
    id: 3,
    title: "Celebrating Progress: Milestones That Matter",
    excerpt:
      "Why it's important to recognize and celebrate all types of progress, not just traditional academic achievements, in special education.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Anita Sharma",
    date: "April 10, 2023",
    category: "Parenting",
    readTime: "4 min read",
    slug: "celebrating-progress-milestones",
  },
  {
    id: 4,
    title: "Vocational Training Success Stories from Our Students",
    excerpt:
      "Inspiring stories of students who have developed valuable skills and found meaningful opportunities through our vocational training program.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Suresh Mehta",
    date: "March 22, 2023",
    category: "Success Stories",
    readTime: "7 min read",
    slug: "vocational-training-success-stories",
  },
  {
    id: 5,
    title: "Supporting Siblings of Children with Special Needs",
    excerpt:
      "Practical advice for parents on how to support siblings of children with special needs and foster positive relationships.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Dr. Priya Desai",
    date: "March 5, 2023",
    category: "Family Support",
    readTime: "5 min read",
    slug: "supporting-siblings",
  },
  {
    id: 6,
    title: "Assistive Technology: Opening New Doors for Learning",
    excerpt:
      "An overview of current assistive technology tools that are making a difference in special education classrooms.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Vikram Singh",
    date: "February 18, 2023",
    category: "Technology",
    readTime: "6 min read",
    slug: "assistive-technology-learning",
  },
];

// Featured post
const featuredPost = {
  id: 0,
  title: "Inclusive Education: Building a World Where Every Child Belongs",
  excerpt:
    "Explore the principles of inclusive education and how Vruksh Special School is working to create an environment where every child feels valued, supported, and able to reach their full potential regardless of their abilities or challenges.",
  image: "/placeholder.svg?height=600&width=1200",
  author: "Dr. Meera Patel",
  date: "June 2, 2023",
  category: "Education",
  readTime: "8 min read",
  slug: "inclusive-education-every-child-belongs",
};

const categories = [
  {
    name: "Education",
    icon: BookOpen,
    count: 12,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    name: "Parenting",
    icon: Heart,
    count: 8,
    gradient: "from-pink-500 to-rose-600",
  },
  {
    name: "Therapy",
    icon: Lightbulb,
    count: 10,
    gradient: "from-yellow-500 to-orange-600",
  },
  {
    name: "Success Stories",
    icon: TrendingUp,
    count: 6,
    gradient: "from-blue-500 to-indigo-600",
  },
];

// Blog Card Component
function BlogCard({ post, index }: { post: any; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden bg-slate-800/80 border-slate-700/50 card-hover h-full">
        <div className="relative overflow-hidden">
          <Image
            src={post.image || "/placeholder.svg"}
            alt={post.title}
            width={600}
            height={400}
            className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute top-4 right-4">
            <Badge className="bg-slate-800/90 text-emerald-400 border-slate-700/50 backdrop-blur-sm">
              {post.category}
            </Badge>
          </div>
        </div>

        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold text-white line-clamp-2 group-hover:text-emerald-400 transition-colors duration-300">
            {post.title}
          </CardTitle>
        </CardHeader>

        <CardContent className="pb-4">
          <CardDescription className="line-clamp-3 text-base leading-relaxed mb-4 text-slate-300">
            {post.excerpt}
          </CardDescription>

          <div className="flex items-center gap-4 text-sm text-slate-400">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter>
          <Button
            asChild
            variant="ghost"
            className="p-0 h-auto group/btn text-emerald-400 hover:text-emerald-300"
          >
            <Link href={`/blog/${post.slug}`} className="flex items-center">
              Read More
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export default function BlogClientPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 lg:py-40 overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] bg-cover bg-center opacity-5"></div>

        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center text-center space-y-8"
          >
            <div className="space-y-6 max-w-5xl">
              <Badge className="px-4 py-2 text-sm font-medium bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                Knowledge & Resources
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="text-white">Insights & Stories</span>
                <br />
                <span className="text-gradient">That Inspire</span>
              </h1>
              <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
                Discover valuable resources, expert insights, and inspiring
                stories from our journey in special education and child
                development.
              </p>
            </div>

            {/* Search Bar */}
            <div className="w-full max-w-2xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <Input
                  placeholder="Search articles, topics, or authors..."
                  className="pl-12 pr-4 py-6 text-lg bg-slate-800/80 border-slate-700/50 text-white placeholder:text-slate-400 focus:border-emerald-500 rounded-full backdrop-blur-sm"
                />
                <Button
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full px-6 btn-primary"
                >
                  Search
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="w-full py-16 md:py-20 bg-slate-800/50">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <Badge className="px-4 py-2 bg-emerald-500/10 text-emerald-400 border-emerald-500/20 mb-4">
              Featured Article
            </Badge>
            <h2 className="text-2xl font-bold text-white">Editor's Pick</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden bg-slate-800/80 border-slate-700/50 card-hover">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative overflow-hidden">
                  <Image
                    src={featuredPost.image || "/placeholder.svg"}
                    alt={featuredPost.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover min-h-[300px] md:min-h-[400px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                </div>

                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-0">
                        {featuredPost.category}
                      </Badge>
                      <span className="text-sm text-slate-400">
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                      {featuredPost.title}
                    </h3>

                    <p className="text-slate-300 text-lg leading-relaxed">
                      {featuredPost.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{featuredPost.date}</span>
                      </div>
                    </div>

                    <Button asChild className="w-fit btn-primary group">
                      <Link href={`/blog/${featuredPost.slug}`}>
                        Read Full Article
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="w-full py-16 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Explore by Category
            </h2>
            <p className="text-slate-300 text-lg">
              Find articles that match your interests
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={`/blog?category=${category.name.toLowerCase()}`}
                    className="group"
                  >
                    <Card className="h-full bg-slate-800/80 border-slate-700/50 card-hover group-hover:border-emerald-500/50 transition-all duration-300">
                      <CardContent className="p-8 text-center">
                        <div
                          className={`inline-flex p-4 rounded-full bg-gradient-to-r ${category.gradient} mb-4`}
                        >
                          <IconComponent className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-slate-400">
                          {category.count} articles
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="w-full py-16 md:py-20 bg-slate-800/50">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12"
          >
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Latest Articles
              </h2>
              <p className="text-slate-300 text-lg">
                Stay updated with our newest insights
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                <Filter className="h-4 w-4" />
                Filter
              </Button>
            </div>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              Load More Articles
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="w-full py-16 md:py-20 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(16,185,129,0.1),transparent_50%)]"></div>
        <div className="container px-4 md:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="space-y-6">
              <Badge className="px-4 py-2 bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                Stay Connected
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">
                Never Miss an Update
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed">
                Subscribe to our newsletter for the latest articles, resources,
                and insights delivered straight to your inbox every month.
              </p>

              <div className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 py-6 px-4 bg-slate-800/80 border-slate-700/50 text-white placeholder:text-slate-400 focus:border-emerald-500 rounded-full"
                  />
                  <Button className="px-8 py-6 btn-primary rounded-full">
                    Subscribe
                  </Button>
                </div>
                <p className="text-xs text-slate-400 mt-3">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
