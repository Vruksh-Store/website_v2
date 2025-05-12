import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, User, Clock, Facebook, Twitter, Linkedin, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

// Sample blog posts data
const blogPosts = {
  "inclusive-education-every-child-belongs": {
    id: 0,
    title: "Inclusive Education: Building a World Where Every Child Belongs",
    content: `
      <p>Inclusive education is a fundamental right for all children, regardless of their abilities or challenges. At Vruksh Special School, we believe that every child deserves to be valued, supported, and given the opportunity to reach their full potential in an environment that celebrates diversity and promotes belonging.</p>
      
      <h2>What is Inclusive Education?</h2>
      
      <p>Inclusive education means that all students attend and are welcomed by their neighborhood schools in age-appropriate, regular classes and are supported to learn, contribute, and participate in all aspects of school life. It's about creating learning environments that adapt to the needs of all learners, rather than expecting students to fit into existing structures.</p>
      
      <p>True inclusion goes beyond physical placement in a classroom. It involves:</p>
      
      <ul>
        <li>Recognizing and valuing the unique strengths and needs of each student</li>
        <li>Providing appropriate accommodations and supports</li>
        <li>Fostering a sense of belonging and community</li>
        <li>Promoting social connections and friendships</li>
        <li>Setting high expectations for all learners</li>
      </ul>
      
      <h2>The Benefits of Inclusive Education</h2>
      
      <p>Research consistently shows that inclusive education benefits all students, not just those with disabilities or special needs:</p>
      
      <h3>For Students with Special Needs:</h3>
      
      <ul>
        <li>Improved academic outcomes</li>
        <li>Better social skills and peer relationships</li>
        <li>Higher self-esteem and sense of belonging</li>
        <li>Preparation for life in an inclusive society</li>
        <li>Access to a broader curriculum and higher expectations</li>
      </ul>
      
      <h3>For Typically Developing Students:</h3>
      
      <ul>
        <li>Greater appreciation for diversity</li>
        <li>Development of empathy and compassion</li>
        <li>Improved leadership skills</li>
        <li>Enhanced problem-solving abilities</li>
        
        <li>Preparation for living and working in a diverse world</li>
      </ul>
      
      <h2>Our Approach to Inclusive Education</h2>
      
      <p>At Vruksh Special School, we implement inclusive practices through:</p>
      
      <h3>Individualized Education Plans (IEPs)</h3>
      
      <p>We develop comprehensive IEPs that identify each student's strengths, needs, and goals. These plans guide our teaching strategies and ensure that appropriate accommodations and modifications are in place.</p>
      
      <h3>Universal Design for Learning (UDL)</h3>
      
      <p>We embrace UDL principles, which provide multiple means of engagement, representation, and expression. This approach recognizes that students learn in different ways and allows for flexibility in how information is presented and how students demonstrate their knowledge.</p>
      
      <h3>Collaborative Teaching</h3>
      
      <p>Our teachers work collaboratively with special educators, therapists, and support staff to ensure that all students receive the support they need within the regular classroom environment whenever possible.</p>
      
      <h3>Positive Behavior Support</h3>
      
      <p>We implement positive behavior support strategies that focus on teaching appropriate behaviors and creating a supportive environment rather than punishing challenging behaviors.</p>
      
      <h3>Community Building</h3>
      
      <p>We actively foster a sense of community and belonging through classroom meetings, cooperative learning activities, and school-wide events that celebrate diversity and promote inclusion.</p>
      
      <h2>Challenges and Solutions</h2>
      
      <p>We recognize that implementing inclusive education comes with challenges. Some common challenges and our approaches to addressing them include:</p>
      
      <h3>Teacher Preparation</h3>
      
      <p>Challenge: Teachers may feel unprepared to meet the diverse needs of all students.</p>
      <p>Solution: We provide ongoing professional development, mentoring, and support for our teachers to build their capacity for inclusive teaching.</p>
      
      <h3>Resource Allocation</h3>
      
      <p>Challenge: Inclusive education requires adequate resources and support.</p>
      <p>Solution: We strategically allocate resources, seek community partnerships, and advocate for necessary funding to ensure that all students receive the support they need.</p>
      
      <h3>Attitudes and Beliefs</h3>
      
      <p>Challenge: Negative attitudes or misconceptions about inclusion can create barriers.</p>
      <p>Solution: We engage in ongoing education and awareness-building with all stakeholders, sharing success stories and research that demonstrates the benefits of inclusion.</p>
      
      <h2>The Role of Parents and Families</h2>
      
      <p>Parents and families are essential partners in inclusive education. We encourage family involvement through:</p>
      
      <ul>
        <li>Regular communication about student progress</li>
        <li>Participation in IEP development and review</li>
        <li>Parent education workshops and support groups</li>
        <li>Opportunities to volunteer and contribute to school life</li>
        <li>Collaboration in problem-solving and decision-making</li>
      </ul>
      
      <h2>Looking Forward</h2>
      
      <p>Our vision for the future includes:</p>
      
      <ul>
        <li>Expanding our inclusive practices to reach more students</li>
        <li>Strengthening community partnerships to create inclusive opportunities beyond the school</li>
        <li>Conducting research to document and share effective inclusive strategies</li>
        <li>Advocating for policies and funding that support inclusive education</li>
        <li>Continuing to learn and grow as an inclusive community</li>
      </ul>
      
      <p>At Vruksh Special School, we believe that inclusive education is not just a set of practices but a value system that recognizes the worth and dignity of every child. By creating truly inclusive learning environments, we are building a world where every child belongs and has the opportunity to thrive.</p>
    `,
    image: "/placeholder.svg?height=600&width=1200",
    author: "Dr. Meera Patel",
    authorTitle: "Principal, Vruksh Special School",
    authorBio:
      "Dr. Meera Patel has over 20 years of experience in special education and is passionate about creating inclusive learning environments where all children can thrive.",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "June 2, 2023",
    category: "Education",
    tags: ["Inclusive Education", "Special Needs", "Teaching Strategies", "Diversity"],
    readTime: "8 min read",
  },
  "understanding-sensory-processing-challenges": {
    id: 1,
    title: "Understanding Sensory Processing Challenges in Children",
    content: `
      <p>Sensory processing refers to the way our nervous system receives messages from the senses and turns them into appropriate motor and behavioral responses. For many children with special needs, sensory processing can be challenging, affecting their daily functioning and learning.</p>
      
      <h2>What are Sensory Processing Challenges?</h2>
      
      <p>Sensory processing challenges occur when a child has difficulty organizing and responding to information that comes in through the senses. This can involve hypersensitivity (over-responsiveness) or hyposensitivity (under-responsiveness) to sensory input, or a combination of both.</p>
      
      <p>These challenges can affect any of the sensory systems:</p>
      
      <ul>
        <li><strong>Tactile (touch):</strong> Sensitivity to certain textures, clothing tags, or physical contact</li>
        <li><strong>Visual:</strong> Discomfort with bright lights or visual clutter</li>
        <li><strong>Auditory:</strong> Distress from loud or unexpected sounds</li>
        <li><strong>Gustatory (taste):</strong> Limited food preferences due to taste or texture sensitivities</li>
        <li><strong>Olfactory (smell):</strong> Strong reactions to certain odors</li>
        <li><strong>Vestibular:</strong> Challenges with balance, movement, and spatial orientation</li>
        <li><strong>Proprioceptive:</strong> Difficulty understanding where their body is in space</li>
      </ul>
      
      <h2>Signs of Sensory Processing Challenges</h2>
      
      <p>Children with sensory processing challenges may exhibit various behaviors, including:</p>
      
      <h3>Hypersensitivity (Over-responsiveness):</h3>
      
      <ul>
        <li>Covering ears in response to everyday sounds</li>
        <li>Avoiding certain textures in clothing or food</li>
        <li>Becoming overwhelmed in busy environments</li>
        <li>Responding negatively to light touch or unexpected physical contact</li>
        <li>Strong reactions to smells that others may not notice</li>
      </ul>
      
      <h3>Hyposensitivity (Under-responsiveness):</h3>
      
      <ul>
        <li>Seeking intense sensory experiences (spinning, jumping, crashing)</li>
        <li>High pain threshold</li>
        <li>Difficulty recognizing when they need to use the bathroom</li>
        <li>Chewing on objects or clothing</li>
        <li>Touching people or objects excessively</li>
      </ul>
      
      <h2>Impact on Daily Life and Learning</h2>
      
      <p>Sensory processing challenges can significantly impact a child's daily functioning and learning in various ways:</p>
      
      <h3>Academic Challenges:</h3>
      
      <ul>
        <li>Difficulty focusing in a classroom with multiple sensory inputs</li>
        <li>Challenges with handwriting due to poor proprioception</li>
        <li>Reluctance to participate in certain activities</li>
        <li>Becoming overwhelmed during transitions or unstructured time</li>
      </ul>
      
      <h3>Social Challenges:</h3>
      
      <ul>
        <li>Misinterpreting social cues due to sensory overload</li>
        <li>Avoiding social situations that may involve uncomfortable sensory experiences</li>
        <li>Appearing withdrawn or aggressive when overwhelmed</li>
        <li>Difficulty engaging in group play or activities</li>
      </ul>
      
      <h3>Emotional Challenges:</h3>
      
      <ul>
        <li>Anxiety about encountering uncomfortable sensory experiences</li>
        <li>Frustration when others don't understand their needs</li>
        <li>Meltdowns or shutdowns when sensory input becomes overwhelming</li>
        <li>Low self-esteem due to feeling "different" or misunderstood</li>
      </ul>
      
      <h2>Strategies to Support Children with Sensory Processing Challenges</h2>
      
      <p>There are many effective strategies that parents, teachers, and therapists can use to support children with sensory processing challenges:</p>
      
      <h3>Environmental Modifications:</h3>
      
      <ul>
        <li>Creating a designated quiet space for sensory breaks</li>
        <li>Reducing visual clutter in learning environments</li>
        <li>Using noise-canceling headphones or earplugs when needed</li>
        <li>Adjusting lighting to reduce glare or brightness</li>
        <li>Providing flexible seating options (therapy balls, cushions, standing desks)</li>
      </ul>
      
      <h3>Sensory Diet:</h3>
      
      <p>A sensory diet is a personalized activity plan designed to provide the sensory input a child needs throughout the day. Components might include:</p>
      
      <ul>
        <li>Regular movement breaks (jumping, swinging, stretching)</li>
        <li>Deep pressure activities (weighted blankets, bear hugs)</li>
        <li>Proprioceptive input (carrying heavy items, pushing/pulling activities)</li>
        <li>Oral motor activities (chewing gum, using straws for thick liquids)</li>
        <li>Calming activities (slow rocking, listening to soft music)</li>
      </ul>
      
      <h3>Visual Supports:</h3>
      
      <ul>
        <li>Visual schedules to prepare for transitions</li>
        <li>Social stories about sensory experiences</li>
        <li>Visual cues for appropriate sensory-seeking behaviors</li>
        <li>Emotion charts to help identify when sensory overload is occurring</li>
      </ul>
      
      <h3>Self-Regulation Strategies:</h3>
      
      <ul>
        <li>Teaching children to recognize their sensory needs</li>
        <li>Developing a "toolbox" of coping strategies</li>
        <li>Practicing deep breathing and other calming techniques</li>
        <li>Creating a signal system to communicate when sensory breaks are needed</li>
      </ul>
      
      <h2>The Role of Occupational Therapy</h2>
      
      <p>Occupational therapists play a crucial role in supporting children with sensory processing challenges. They can:</p>
      
      <ul>
        <li>Conduct comprehensive sensory assessments</li>
        <li>Develop individualized sensory diets</li>
        <li>Provide direct therapy to improve sensory processing</li>
        <li>Teach self-regulation strategies</li>
        <li>Collaborate with parents and teachers to implement supports across environments</li>
      </ul>
      
      <h2>Supporting Sensory Needs at Home</h2>
      
      <p>Parents can support their child's sensory needs at home by:</p>
      
      <ul>
        <li>Creating a sensory-friendly home environment</li>
        <li>Establishing predictable routines</li>
        <li>Providing opportunities for appropriate sensory input</li>
        <li>Respecting sensory preferences while gradually expanding comfort zones</li>
        <li>Educating family members and friends about sensory needs</li>
        <li>Advocating for accommodations in school and community settings</li>
      </ul>
      
      <h2>Conclusion</h2>
      
      <p>Understanding sensory processing challenges is the first step toward supporting children who experience them. By recognizing these challenges as real neurological differences rather than behavioral problems, we can create environments and strategies that help children navigate their sensory world more comfortably and successfully.</p>
      
      <p>At Vruksh Special School, we incorporate sensory-aware practices into all our programs, recognizing that addressing sensory needs is fundamental to supporting learning, social development, and emotional well-being. Through a combination of environmental modifications, individualized supports, and skill-building, we help children develop the tools they need to manage their sensory experiences and thrive in various environments.</p>
    `,
    image: "/placeholder.svg?height=600&width=1200",
    author: "Dr. Meera Patel",
    authorTitle: "Principal, Vruksh Special School",
    authorBio:
      "Dr. Meera Patel has over 20 years of experience in special education and is passionate about creating inclusive learning environments where all children can thrive.",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "May 15, 2023",
    category: "Education",
    tags: ["Sensory Processing", "Special Needs", "Occupational Therapy", "Classroom Strategies"],
    readTime: "6 min read",
  },
}

// Sample related posts
const relatedPosts = [
  {
    id: 2,
    title: "The Power of Visual Supports in Special Education",
    excerpt:
      "Discover how visual supports can enhance communication, understanding, and independence for children with diverse learning needs.",
    image: "/placeholder.svg?height=200&width=300",
    author: "Rajesh Kumar",
    date: "April 28, 2023",
    category: "Teaching Strategies",
    slug: "power-of-visual-supports",
  },
  {
    id: 3,
    title: "Celebrating Progress: Milestones That Matter",
    excerpt:
      "Why it's important to recognize and celebrate all types of progress, not just traditional academic achievements, in special education.",
    image: "/placeholder.svg?height=200&width=300",
    author: "Anita Sharma",
    date: "April 10, 2023",
    category: "Parenting",
    slug: "celebrating-progress-milestones",
  },
  {
    id: 5,
    title: "Supporting Siblings of Children with Special Needs",
    excerpt:
      "Practical advice for parents on how to support siblings of children with special needs and foster positive relationships.",
    image: "/placeholder.svg?height=200&width=300",
    author: "Dr. Priya Desai",
    date: "March 5, 2023",
    category: "Family Support",
    slug: "supporting-siblings",
  },
]

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug as keyof typeof blogPosts]

  if (!post) {
    return {
      title: "Post Not Found",
    }
  }

  return {
    title: post.title,
    description: post.content.substring(0, 160).replace(/<[^>]*>/g, ""),
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug as keyof typeof blogPosts]

  if (!post) {
    notFound()
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-8">
            <Link href="/blog" className="flex items-center text-primary mb-6 hover:underline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
            <Badge className="mb-4">{post.category}</Badge>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl bg-gradient-to-r from-primary to-teal-400 bg-clip-text text-transparent">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 mt-6 text-muted-foreground">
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
          </div>

          <div className="relative mt-8 rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent z-10"></div>
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              width={1200}
              height={600}
              className="w-full h-[300px] md:h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
            <div>
              <article className="prose prose-lg dark:prose-invert max-w-none">
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              </article>

              <div className="mt-12">
                <h3 className="text-xl font-bold mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator className="my-8" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Image
                    src={post.authorImage || "/placeholder.svg"}
                    alt={post.author}
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                  <div>
                    <h3 className="font-bold">{post.author}</h3>
                    <p className="text-sm text-muted-foreground">{post.authorTitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground mr-2">Share:</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Facebook className="h-4 w-4" />
                    <span className="sr-only">Share on Facebook</span>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Twitter className="h-4 w-4" />
                    <span className="sr-only">Share on Twitter</span>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Linkedin className="h-4 w-4" />
                    <span className="sr-only">Share on LinkedIn</span>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Mail className="h-4 w-4" />
                    <span className="sr-only">Share via Email</span>
                  </Button>
                </div>
              </div>

              <div className="mt-8 p-6 bg-muted rounded-lg">
                <p className="text-sm">{post.authorBio}</p>
              </div>

              <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6">Comments</h3>
                <Card>
                  <CardContent className="p-6">
                    <p className="text-center text-muted-foreground py-8">
                      Comments are currently disabled for this post.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`} className="group">
                      <div className="flex gap-4 p-2 rounded-lg hover:bg-muted transition-colors">
                        <Image
                          src={relatedPost.image || "/placeholder.svg"}
                          alt={relatedPost.title}
                          width={80}
                          height={60}
                          className="rounded-md object-cover w-20 h-16"
                        />
                        <div>
                          <h4 className="font-medium line-clamp-2 group-hover:text-primary transition-colors">
                            {relatedPost.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1">{relatedPost.date}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Categories</h3>
                <div className="space-y-2">
                  <Link
                    href="/blog?category=education"
                    className="flex justify-between items-center p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <span>Education</span>
                    <Badge variant="outline">12</Badge>
                  </Link>
                  <Link
                    href="/blog?category=parenting"
                    className="flex justify-between items-center p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <span>Parenting</span>
                    <Badge variant="outline">8</Badge>
                  </Link>
                  <Link
                    href="/blog?category=therapy"
                    className="flex justify-between items-center p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <span>Therapy</span>
                    <Badge variant="outline">10</Badge>
                  </Link>
                  <Link
                    href="/blog?category=success-stories"
                    className="flex justify-between items-center p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <span>Success Stories</span>
                    <Badge variant="outline">6</Badge>
                  </Link>
                  <Link
                    href="/blog?category=technology"
                    className="flex justify-between items-center p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <span>Technology</span>
                    <Badge variant="outline">5</Badge>
                  </Link>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Subscribe</h3>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground mb-4">
                      Get the latest articles and resources delivered straight to your inbox.
                    </p>
                    <form className="space-y-2">
                      <input
                        type="email"
                        placeholder="Your email address"
                        className="w-full p-2 rounded-md border border-input bg-background"
                      />
                      <Button className="w-full">Subscribe</Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Resources</h3>
                <div className="space-y-2">
                  <Link href="#" className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors">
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
                      className="text-primary"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                    <span>Sensory Processing Guide</span>
                  </Link>
                  <Link href="#" className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors">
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
                      className="text-primary"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                    <span>Visual Support Templates</span>
                  </Link>
                  <Link href="#" className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors">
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
                      className="text-primary"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                    <span>Parent Handbook</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Continue Reading</h2>
            <p className="text-muted-foreground max-w-3xl mb-8">
              Explore more articles and resources from Vruksh Special School.
            </p>
            <div className="grid gap-6 md:grid-cols-3 w-full max-w-5xl">
              {relatedPosts.map((post) => (
                <Card
                  key={post.id}
                  className="overflow-hidden group border-2 hover:border-primary/50 transition-all duration-300"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-lg mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-4">{post.excerpt}</p>
                    <Button asChild variant="ghost" className="p-0 h-auto group">
                      <Link href={`/blog/${post.slug}`} className="flex items-center">
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Button asChild variant="outline" className="mt-8">
              <Link href="/blog">View All Articles</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
