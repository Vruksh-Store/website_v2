import {
  Users,
  BookOpen,
  Heart,
  Award,
  School,
  User,
  Home,
} from "lucide-react";

// Core Values
export const values = [
  {
    icon: <Users className="h-5 w-5" />,
    title: "Inclusive Environment",
    description:"We create a welcoming space where every special child feels valued and accepted in our equality-based society.",
  },
  {
    icon: <BookOpen className="h-5 w-5" />,
    title: "Personalized Learning",
    description:
      "We implement Individualized Educational Plans (IEP) tailored to each student's unique skills and proficiency levels.",
  },
  {
    icon: <Heart className="h-5 w-5" />,
    title: "Compassionate Understanding",
    description:
      "With deep empathy from personal experience, we nurture special children with genuine care and understanding.",
  },
  {
    icon: <Award className="h-5 w-5" />,
    title: "Self-Reliance Focus",
    description:
      "We strive to make special children not just educated but truly self-reliant through practical skill development.",
  },
];

// Leadership Team
export const team = [
  {
    name: "Mrs. Shanthi Ramesh",
    role: "Founder & Director",
    image: "/placeholder.svg?height=300&width=300",
    bio: "As a parent of a special child and dedicated educator with exceptional record of service, Mrs. Ramesh brings deep understanding of what it takes to nurture special children.",
  },
  {
    name: "Volunteer Educators",
    role: "Teaching Staff",
    image: "/placeholder.svg?height=300&width=300",
    bio: "Our passionate volunteers contribute their time and skills to this noble venture of uplifting special children.",
  },
];

// Mission Section
export const missionHeading = "Our Mission";
export const missionParagraphs = [
  // "To provide viable, quality education to special children that makes them self-reliant and ensures they can earn a livelihood, making their lives on par with others in the society.",
  // "In a world where education is increasingly commercialized and focused on normal children, we stand as advocates for those with special needs who are often left behind.",
  "Vruksh consists of all type of Students who are different and unique in their degree of physical and intellectual capabilities and neurodiversity. Moreover it is an heterogeneous group with respect to age. Vruksh is right now serving from 3 years old child to 48 years old adult. As their needs are different, we need variety of material to teach them and also to provide therapy. Hence it is a must to incorporate customized program for each student as per their need to bring a visible progress in them.",
  "Children below 10 need intensive Physiotherapy, Occupational Therapy, Speech Language Therapy, Sensory Integration, Special Education, Play Therapy, Visual Motor Therapy, Music Therapy, etc. But Quantum of specific therapy depends upon their degree of disability and disorders. ",
  "To provide the above mentioned therapies under one roof in an effective way we need more space. In very short future, we wish to have a better infrastructure with the help of many good hearts. "
];
export const missionQuote =
  "Education is the most powerful weapon which you can use to change the world - especially for special children.";
export const missionImage = {
  src: "/placeholder.svg?height=500&width=600",
  alt: "Special children learning at our school",
  width: 600,
  height: 500,
};

// Core Values Section
export const coreValuesHeading = "Our Core Values";
export const coreValuesDescription =
  "These principles guide our every action in serving special children and creating a more inclusive society.";

// Approach Section
export const approachHeading = "Our Unique Approach";
export const approachDescription =
  "We employ a practical, results-oriented approach focused on developing real-world skills for independent living.";

export const approachCards = [
  {
    title: "Individualized Education Plans",
    description:
      "Customized learning paths developed through careful observation and parent collaboration.",
    points: [
      "Skill-level assessment for each student",
      "Regular IEP reviews and adjustments",
      "Parent participation in plan formulation",
    ],
  },
  {
    title: "Vocational Training",
    description:
      "Practical skill development for future self-reliance and employment opportunities.",
    points: [
      "Data entry skills training",
      "Product weighing and packaging",
      "Computer application proficiency",
      "Corporate partnership opportunities",
    ],
  },
  {
    title: "Community-Based Location",
    description:
      "Strategic placement to serve suburban families who need accessible special education.",
    points: [
      "Conveniently located in Shantiniketan Colony",
      "Serving Tambaram, Chitlapakkam areas",
      "Reducing travel exhaustion for special children",
    ],
  },
];

// Leadership Team Section
export const leadershipHeading = "Our Dedicated Team";
export const leadershipDescription =
  "Meet the compassionate individuals committed to making a difference in the lives of special children.";

// Intellectual Disability Section
export const intellectualDisability = {
  heading: "Our Educational Philosophy",
  description: [
    "We believe special children face challenges in two key areas:",
    {
      title: "Learning Adaptation",
      content: "The ability to learn through conventional teaching methods",
    },
    {
      title: "Life Skills Development",
      content: "Skills necessary for day-to-day independence and self-reliance",
    },
  ],
  additionalInfo:
    "With proper support and individualized education, we help these special children adapt and cope better with challenges to lead fulfilling lives.",
  process: [
    "Our first step is identifying each child's inherent strengths through careful observation and parent consultation.",
    "We then design customized programs that give them the best chance to reshape their lives, with success depending on the cooperation between our educators and caregivers.",
  ],
};

// Why Special School Section
export const whySpecialSchool = {
  heading: "Why Our Special School?",
  content: [
    "In a generation where education commercialization has taken gargantuan proportions, normal children get priority while special children are left behind.",
    "We exist to ensure special children aren't left behind in the mad race for success, with uncompromising commitment as our hallmark.",
  ],
  foundingStory: {
    content:
      "Our school was born from Mrs. Shanthi Ramesh's personal experience as a parent of a special child and her desire to create meaningful change. This gives her unique insight into both the children's and caregivers' challenges.",
    icon: <Heart className="h-5 w-5" />,
  },
};

// School Information Section
export const schoolInfo = [
  {
    title: "Strategic Location",
    icon: <Home className="h-5 w-5" />,
    content:"Located in Shantiniketan Colony, Madambakkam to serve special children in Tambaram, Chitlapakkam and surrounding suburban areas who would otherwise need to travel far to city-based special schools.",
  },
  {
    title: "Admission Policy",
    icon: <User className="h-5 w-5" />,
    content:"We admit special students above age 13. Our vision is to accommodate all special children irrespective of age by 2015.",
  },
  {
    title: "Affordable Education",
    icon: <School className="h-5 w-5" />,
    content: "We charge nominal fees based on parents' economic background, sometimes waiving fees entirely for families in need, as our motto is service, not commercial exploitation.",
  },
];

// Benefits Section
export const benefits = {
  heading: "Our Programs & Benefits",
  programs: [
    {
      title: "Skill Development",
      icon: <School className="h-5 w-5" />,
      services: [
        "Individualized Education Plans",
        "Computer skills training",
        "Vocational skill development",
        "Corporate tie-ups for practical experience",
      ],
    },
    {
      title: "Success Stories",
      icon: <BookOpen className="h-5 w-5" />,
      services: [
        "Students mastering product weighing/packing",
        "Rapid proficiency in computer applications",
        "Developing marketable skills",
      ],
    },
  ],
  additionalActivities: [
    "Community engagement programs",
    "Public awareness initiatives",
  ],
  supportServices: [
    "Parent education and support",
    "Caregiver guidance programs",
  ],
  financialSupport:
    "Being run by committed educational philanthropists, we provide affordable education with fee waivers for needy families.",
};

// Management Section
export const management = {
  heading: "Our Management",
  content: "Our school is led by Mrs. Shanthi Ramesh and supported by:",
  team: [
    "Dedicated volunteers",
    "Educational philanthropists",
    "Community supporters",
    "Corporate partners",
  ],
  note: "Our team is united in the vision to create educational opportunities that transform lives of special children and promote an equality-based society.",
};

// FAQ Section
export const faq = {
  heading: "Frequently Asked Questions",
  items: [
    {
      question: "What parental involvement is expected?",
      answer:
        "Parents must proactively reinforce learning at home, participate in IEP development, and maintain a peaceful environment for skill reinforcement.",
    },
    {
      question: "What makes your approach unique?",
      answer:
        "Our Individualized Education Plans are customized after careful assessment and parent consultation, with regular reviews to adjust to student progress.",
    },
    {
      question: "How has the community responded?",
      answer:
        "We've received outstanding support - from birthday celebrations with our children to visits expressing solidarity with our cause.",
    },
  ],
};
