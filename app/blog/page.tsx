import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, User, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

export const metadata = {
  title: "Blog",
  description: "Insights, stories, and resources from Vruksh Special School.",
}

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
]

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
}

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <PageHeader
            heading="Blog & Resources"
            subheading="Insights, stories, and resources from Vruksh Special School to support children with special needs and their families."
            gradient
          />

          <div className="mt-12">
            <Card className="overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative overflow-hidden">
                  <Image
                    src={featuredPost.image || "/placeholder.svg"}
                    alt={featuredPost.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary hover:bg-primary/90">Featured</Badge>
                  </div>
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline">{featuredPost.category}</Badge>
                    <span className="text-sm text-muted-foreground">{featuredPost.readTime}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-3">{featuredPost.title}</h2>
                  <p className="text-muted-foreground mb-4">{featuredPost.excerpt}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{featuredPost.author}</span>
                    <span className="text-muted-foreground">•</span>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{featuredPost.date}</span>
                  </div>
                  <Button asChild className="w-fit group">
                    <Link href={`/blog/${featuredPost.slug}`}>
                      Read Full Article
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <h2 className="text-3xl font-bold">Latest Articles</h2>
            <div className="flex items-center gap-4">
              <div className="relative w-full md:w-64">
                <Input placeholder="Search articles..." className="pl-10" />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
              <select className="p-2 rounded-md border border-input bg-background">
                <option value="">All Categories</option>
                <option value="education">Education</option>
                <option value="parenting">Parenting</option>
                <option value="therapy">Therapy</option>
                <option value="success-stories">Success Stories</option>
                <option value="technology">Technology</option>
              </select>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="overflow-hidden group border-2 hover:border-primary/50 transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="p-4 pb-0">
                  <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-2">
                  <CardDescription className="line-clamp-3 mb-4">{post.excerpt}</CardDescription>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                    <span>•</span>
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                    <span>•</span>
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button asChild variant="ghost" className="p-0 h-auto group">
                    <Link href={`/blog/${post.slug}`} className="flex items-center">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <Button variant="outline" size="lg">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Resource Categories</h2>
            <p className="text-muted-foreground max-w-3xl">
              Explore our collection of resources organized by topic to find information relevant to your needs.
            </p>
            <div className="mt-4 w-20 h-1 bg-primary"></div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Link href="/blog?category=education" className="group">
              <Card className="overflow-hidden h-full transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader className="p-6 pb-2">
                  <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                    </svg>
                  </div>
                  <CardTitle>Educational Resources</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2">
                  <CardDescription>
                    Articles, guides, and strategies for supporting learning and development in children with special
                    needs.
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex items-center text-primary group-hover:underline">
                    <span>Explore Resources</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardFooter>
              </Card>
            </Link>

            <Link href="/blog?category=parenting" className="group">
              <Card className="overflow-hidden h-full transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader className="p-6 pb-2">
                  <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <CardTitle>Parenting Tips</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2">
                  <CardDescription>
                    Practical advice and insights for parents raising children with special needs, from daily routines
                    to advocacy.
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex items-center text-primary group-hover:underline">
                    <span>Explore Resources</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardFooter>
              </Card>
            </Link>

            <Link href="/blog?category=therapy" className="group">
              <Card className="overflow-hidden h-full transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader className="p-6 pb-2">
                  <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                  </div>
                  <CardTitle>Therapy Insights</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2">
                  <CardDescription>
                    Information about various therapy approaches, techniques, and activities that can be implemented at
                    home.
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex items-center text-primary group-hover:underline">
                    <span>Explore Resources</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardFooter>
              </Card>
            </Link>

            <Link href="/blog?category=success-stories" className="group">
              <Card className="overflow-hidden h-full transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader className="p-6 pb-2">
                  <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"></path>
                      <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"></path>
                    </svg>
                  </div>
                  <CardTitle>Success Stories</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2">
                  <CardDescription>
                    Inspiring stories of progress, achievement, and overcoming challenges from our students and
                    families.
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex items-center text-primary group-hover:underline">
                    <span>Explore Resources</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardFooter>
              </Card>
            </Link>

            <Link href="/blog?category=technology" className="group">
              <Card className="overflow-hidden h-full transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader className="p-6 pb-2">
                  <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                      <line x1="8" y1="21" x2="16" y2="21"></line>
                      <line x1="12" y1="17" x2="12" y2="21"></line>
                    </svg>
                  </div>
                  <CardTitle>Assistive Technology</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2">
                  <CardDescription>
                    Information about tools, apps, and devices that can support communication, learning, and
                    independence.
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex items-center text-primary group-hover:underline">
                    <span>Explore Resources</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardFooter>
              </Card>
            </Link>

            <Link href="/blog?category=research" className="group">
              <Card className="overflow-hidden h-full transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader className="p-6 pb-2">
                  <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                    </svg>
                  </div>
                  <CardTitle>Research & Developments</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2">
                  <CardDescription>
                    Updates on current research, new approaches, and developments in the field of special education.
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex items-center text-primary group-hover:underline">
                    <span>Explore Resources</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardFooter>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-muted-foreground max-w-3xl mb-8">
              Stay updated with the latest articles, resources, and news from Vruksh Special School. Our newsletter is
              sent monthly and includes valuable information for parents, educators, and caregivers.
            </p>
            <div className="w-full max-w-md">
              <form className="flex flex-col sm:flex-row gap-2">
                <Input type="email" placeholder="Your email address" className="flex-1" />
                <Button type="submit">Subscribe</Button>
              </form>
              <p className="text-xs text-muted-foreground mt-2">
                We respect your privacy. You can unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
