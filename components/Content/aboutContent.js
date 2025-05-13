// aboutContent.js

import {
  Users,
  BookOpen,
  Heart,
  Award,
  CheckCircle2,
} from "lucide-react";

// Core Values
export const values = [
  {
    icon: <Users className="h-5 w-5" />,
    title: "Inclusive Environment",
    description:
      "We create a welcoming space where every child feels valued and accepted regardless of their abilities.",
  },
  {
    icon: <BookOpen className="h-5 w-5" />,
    title: "Personalized Learning",
    description:
      "We tailor our teaching methods to meet the unique needs and learning styles of each student.",
  },
  {
    icon: <Heart className="h-5 w-5" />,
    title: "Compassionate Care",
    description:
      "We approach every child with empathy, understanding, and genuine care for their well-being.",
  },
  {
    icon: <Award className="h-5 w-5" />,
    title: "Excellence in Education",
    description:
      "We strive for the highest standards in special education through continuous improvement and innovation.",
  },
];

// Leadership Team
export const team = [
  {
    name: "Dr. Priya Sharma",
    role: "Founder & Director",
    image: "/placeholder.svg?height=300&width=300",
    bio: "With over 20 years of experience in special education, Dr. Sharma founded Vruksh Special School with a vision to transform the lives of children with special needs.",
  },
  {
    name: "Rajesh Kumar",
    role: "Head of Academics",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Rajesh brings 15 years of expertise in curriculum development and implementation for special education programs.",
  },
  {
    name: "Dr. Anita Desai",
    role: "Chief Therapist",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Dr. Desai oversees all therapeutic services, ensuring each child receives the specialized care they need to thrive.",
  },
  {
    name: "Vikram Patel",
    role: "Community Outreach Director",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Vikram works to build partnerships with the community and raise awareness about special education needs.",
  },
];

// Mission Section
export const missionHeading = "Our Mission";
export const missionParagraphs = [
  "At Vruksh Special School, our mission is to provide quality education and therapeutic services to children with special needs, helping them develop their full potential in a supportive and nurturing environment.",
  "We believe that every child, regardless of their abilities, deserves the opportunity to learn, grow, and thrive. Our approach is centered on understanding each child's unique needs and tailoring our teaching methods accordingly.",
];
export const missionQuote =
  "If they can't learn the way we teach, we teach the way they learn.";
export const missionImage = {
  src: "/placeholder.svg?height=500&width=600",
  alt: "Students at Vruksh Special School",
  width: 600,
  height: 500,
};

// Core Values Section
export const coreValuesHeading = "Our Core Values";
export const coreValuesDescription =
  "These values guide everything we do at Vruksh Special School, from our teaching methods to our interactions with students, parents, and the community.";

// Approach Section
export const approachHeading = "Our Approach";
export const approachDescription =
  "We employ a holistic approach to education that addresses the academic, social, emotional, and physical needs of each child.";

export const approachCards = [
  {
    title: "Individualized Education Plans",
    description:
      "We develop personalized learning plans for each student based on their unique strengths, challenges, and learning styles.",
    points: [
      "Customized learning objectives",
      "Regular progress assessments",
      "Adaptive teaching strategies",
    ],
  },
  {
    title: "Therapeutic Services",
    description:
      "We offer a range of therapeutic services to support the development of essential skills and abilities.",
    points: [
      "Speech and language therapy",
      "Occupational therapy",
      "Physical therapy",
      "Sensory integration activities",
    ],
  },
  {
    title: "Supportive Environment",
    description:
      "We create a nurturing and inclusive environment where children feel safe, valued, and motivated to learn.",
    points: [
      "Small class sizes",
      "Trained and compassionate staff",
      "Accessible facilities",
      "Positive reinforcement",
    ],
  },
];

// Leadership Team Section
export const leadershipHeading = "Our Leadership Team";
export const leadershipDescription =
  "Meet the dedicated professionals who lead our school with passion, expertise, and a commitment to excellence.";
