// content/programContent.js
export default {
  metadata: {
    title: "Programs",
    description:
      "Explore our specialized educational programs designed to meet diverse learning needs.",
  },
  header: {
    heading: "Our Programs",
    subheading:
      "Explore our specialized educational programs designed to meet diverse learning needs.",
  },
  programs: [
    {
      title: "Early Intervention",
      description:
        "Developmental support through play-based learning and specialized therapies",
      icon: "Puzzle",
      ageRange: "Ages 2-6",
      features: [
        "Sensory integration activities",
        "Pre-academic skills development",
        "Communication and social skills",
      ],
      link: "/programs/early-intervention",
      image: "/placeholder.svg?height=300&width=600",
    },
    {
      title: "Primary Education",
      description:
        "Structured curriculum adapted to meet individual learning needs",
      icon: "BookOpen",
      ageRange: "Ages 6-14",
      features: [
        "Functional Academics: Essential life skills",
        "Social Skill Development: Group activities and outings",
        "Therapeutic Support: Physio, OT, Speech therapies",
        "Vocational Readiness: Task management skills",
      ],
      link: "/programs/primary-education",
      image: "/placeholder.svg?height=300&width=600",
    },
    {
      title: "Vocational Training",
      description:
        "Practical skills for greater independence and employment opportunities",
      icon: "Lightbulb",
      ageRange: "Ages 14+",
      features: [
        "Crafts and handmade products",
        "Basic computer skills",
        "Cooking and home management",
      ],
      link: "/programs/vocational-training",
      image: "/placeholder.svg?height=300&width=600",
    },
    {
      title: "Therapy Services",
      description:
        "Comprehensive therapy services integrated into educational programs",
      icon: "Brain",
      ageRange: "All Ages",
      features: [
        "Speech and language therapy",
        "Occupational therapy",
        "Physical therapy",
      ],
      link: "/programs/therapy-services",
      image: "/placeholder.svg?height=300&width=600",
    },
    {
      title: "Parent Training",
      description:
        "Empowering parents with knowledge and strategies to support their children",
      icon: "Users",
      ageRange: "For Parents",
      features: [
        "Behavior management techniques",
        "Home-based intervention strategies",
        "Support group sessions",
      ],
      link: "/programs/parent-training",
      image: "/placeholder.svg?height=300&width=600",
    },
    {
      title: "Summer Programs",
      description:
        "Engaging activities during school breaks to maintain skills and have fun",
      icon: "HeartHandshake",
      ageRange: "Seasonal",
      features: [
        "Arts and crafts workshops",
        "Outdoor activities and field trips",
        "Social skills development",
      ],
      link: "/programs/summer-programs",
      image: "/placeholder.svg?height=300&width=600",
    },
  ],
  approach: {
    title: "Our Approach to Special Education",
    description:
      "At Vruksh Special School, we believe in a holistic approach to education that addresses the unique needs of each child. Our programs are designed to:",
    features: [
      "Develop independence and self-confidence",
      "Build communication and social skills",
      "Enhance cognitive and motor skills",
      "Foster emotional regulation and well-being",
      "Prepare for meaningful community integration",
    ],
    cta: {
      text: "Schedule a Consultation",
      link: "/contact",
    },
    image: {
      src: "/placeholder.svg?height=600&width=800",
      alt: "Students engaged in learning activities",
    },
  },
  faqs: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "How do I know which program is right for my child?",
        answer:
          "Our admission process includes a comprehensive assessment to determine the most appropriate program for your child based on their age, abilities, and needs. Our team will guide you through this process and make recommendations.",
      },
      {
        question: "What is the student-to-teacher ratio in your programs?",
        answer:
          "We maintain small class sizes with a low student-to-teacher ratio, typically 4:1 or 5:1, depending on the program and the specific needs of the students. Some programs may have additional teaching assistants.",
      },
      {
        question: "Do you offer transportation services?",
        answer:
          "Yes, we offer transportation services within a certain radius of the school. Please contact our administrative office for details about routes and availability.",
      },
      {
        question: "How often will I receive updates on my child's progress?",
        answer:
          "We provide quarterly progress reports and conduct parent-teacher meetings twice a year. Additionally, we maintain regular communication through a communication book and are available for individual meetings as needed.",
      },
      {
        question:
          "Are your programs year-round or do you follow a traditional school calendar?",
        answer:
          "Our core educational programs follow a traditional school calendar with breaks. However, we offer summer programs during the longer breaks to provide continuity and prevent regression of skills.",
      },
      {
        question: "What qualifications do your teachers and therapists have?",
        answer:
          "All our teachers have specialized training in special education, and our therapists are licensed professionals in their respective fields. Many staff members have advanced degrees and certifications in areas such as autism spectrum disorders, behavior analysis, and sensory integration.",
      },
    ],
    cta: {
      text: "Still have questions about our programs?",
      buttonText: "Contact Us",
      link: "/contact",
    },
  },
};
