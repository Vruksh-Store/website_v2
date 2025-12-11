import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  User,
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
} from "lucide-react";
import BlogPostClient from "./BlogPostClient";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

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
    `,
    image: "/placeholder.svg?height=600&width=1200",
    author: "Dr. Meera Patel",
    authorTitle: "Principal, Vruksh Special School",
    authorBio:
      "Dr. Meera Patel has over 20 years of experience in special education and is passionate about creating inclusive learning environments where all children can thrive.",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "June 2, 2023",
    category: "Education",
    tags: [
      "Inclusive Education",
      "Special Needs",
      "Teaching Strategies",
      "Diversity",
    ],
    readTime: "8 min read",
  },
  "understanding-sensory-processing-challenges": {
    id: 1,
    title: "Understanding Sensory Processing Challenges in Children",
    content: `
      <p>Sensory processing refers to the way our nervous system receives messages from the senses and turns them into appropriate motor and behavioral responses. For many children with special needs, sensory processing can be challenging, affecting their daily functioning and learning.</p>
      
      <h2>What are Sensory Processing Challenges?</h2>
      
      <p>Sensory processing challenges occur when a child has difficulty organizing and responding to information that comes in through the senses. This can involve hypersensitivity (over-responsiveness) or hyposensitivity (under-responsiveness) to sensory input, or a combination of both.</p>
    `,
    image: "/placeholder.svg?height=600&width=1200",
    author: "Dr. Meera Patel",
    authorTitle: "Principal, Vruksh Special School",
    authorBio:
      "Dr. Meera Patel has over 20 years of experience in special education and is passionate about creating inclusive learning environments where all children can thrive.",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "May 15, 2023",
    category: "Education",
    tags: [
      "Sensory Processing",
      "Special Needs",
      "Occupational Therapy",
      "Classroom Strategies",
    ],
    readTime: "6 min read",
  },
};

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
];

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug as keyof typeof blogPosts];

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.content.substring(0, 160).replace(/<[^>]*>/g, ""),
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug as keyof typeof blogPosts];

  if (!post) {
    notFound();
  }

  return <BlogPostClient post={post} relatedPosts={relatedPosts} />;
}
