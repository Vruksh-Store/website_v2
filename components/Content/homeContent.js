

import {
  Users,
  BookOpen,
  Heart,
  Award,
  CheckCircle2,
  Eye,
  Target,
  Users2,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Home,
  School,
  Activity,
  Smile,
  Layers,
  Image as ImageIcon,
  MessageSquare,
  Mailbox
} from "lucide-react";

 import HeroImg from "../../images/HeroImage.jpg"
 import EarlyImg from "../../images/SENSORY-WALK.jpg"
 import AcademicImg from "../../images/SPEECH-THERAPY.jpg"
 import VocationalImg from "../../images/OCCUPATIONAL-THERAPY-FOR-ADULTS.jpg"
 import TheropyImg from "../../images/Physiotheropy.jpg"

// Home Hero Section
export const hero = {
  title: "Vruksh Special School",
  subtitle: "Empowering Special Needs Children",
  description: "A nurturing environment for children with diverse learning needs to grow, learn and thrive.",
  image: {
    src: HeroImg,
    alt: "Happy children at Vruksh Special School",
    width: 1200,
    height: 800
  },
  buttons: [
    { text: "Learn About Our Programs", variant: "default", icon: BookOpen },
    { text: "Contact Us", variant: "outline", icon: Mail }
  ]
};

// About Section
export const about = {
  heading: "About Vruksh",
  description: "Founded in 2010, Vruksh Special School has been a beacon of hope for children with special needs and their families.",
  values: [
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Our Philosophy",
      description: "We believe every child is unique and deserves personalized attention to unlock their full potential."
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Our Approach",
      description: "Holistic development through customized education plans and therapeutic interventions."
    },
    {
      icon: <Users2 className="h-6 w-6" />,
      title: "Our Community",
      description: "Creating an inclusive environment where children feel accepted and valued."
    }
  ],
  detailedDescription: [
    "Vruksh Special School was established with the vision to provide quality education and care for children with special needs.",
    "Our team of dedicated professionals includes special educators, therapists, and support staff who work tirelessly to create individualized learning experiences.",
    "We serve children with various conditions including Autism Spectrum Disorder, Down Syndrome, Cerebral Palsy, and other developmental challenges."
  ]
};

// Programs Section
// export const programs = {
//   heading: "Our Specialized Programs",
//   description: "Tailored educational programs designed to meet diverse learning needs",
//   tabs: [
//     {
//       value: "early-intervention",
//       label: "Early Intervention",
//       title: "Early Intervention Program",
//       description: "Our early intervention program focuses on children aged 2-6 years, providing developmental support through play-based learning and specialized therapies.",
//      points: [
//         "Sensory integration therapy",
//         "Communication skills development",
//         "Social interaction training",
//         "Pre-academic readiness",
//         "Parent guidance and support"
//       ],
//       image: {
//         src: EarlyImg,
//         alt: "Teacher working with young children",
//         width: 600,
//         height: 400
//       }
//     },
//     {
//       value: "academic-program",
//       label: "Academic Program",
//       title: "Structured Academic Curriculum (6-14 years)",
//       description: "Individualized education plans for school-aged children",
//       points: [
//         "Functional academics",
//         "Life skills training",
//         "Social skills development",
//         "Therapeutic support",
//         "Vocational readiness"
//       ],
//       image: {
//         src: AcademicImg,
//         alt: "Children learning in classroom",
//         width: 600,
//         height: 400
//       }},
//     {
//       value: "vocational-training",
//       label: "Vocational Training",
//       title: "Vocational Training Program",
//       description: "Our vocational training program equips older students with practical skills for greater independence and potential employment opportunities.",
//       points: [
//         "Crafts and handmade products",
//         "Basic computer skills",
//         "Cooking and home management",
//         "Gardening and plant care"
//       ],
//       image: {
//         src: VocationalImg,
//         alt: "Vocational training workshop",
//         width: 600,
//         height: 400
//       }
//     },
//     {
//       value: "therapy-services",
//       label: "Therapy Services",
//       title: "Therapy Services",
//       description: "We offer a comprehensive range of therapy services integrated into our educational programs to support holistic development.",
//       points: [
//         "Occupational Therapy",
//         "Speech and Language Therapy",
//         "Behavior Therapy",
//         "Physical Therapy",
//         "Sensory Integration"
//       ],
//       image: {
//         src: TheropyImg,
//         alt: "Child receiving therapy",
//         width: 600,
//         height: 400
//       }
//     }
//   ]
// };

export const programs = {
  heading: "Our Specialized Programs",
  description: "Tailored educational programs designed to meet diverse learning needs",
  tabs: [
    {
      value: "early-intervention",
      label: "Early Intervention",
      title: "Early Intervention Program (2-6 years)",
      description: "Focuses on children aged 2-6 years, providing developmental support through Specialised Therapies, Activities of Daily Living and play-based learning.",
      points: [
        "Activities of Daily Living (ADL): Toilet training, eating, brushing, dressing",
        "Growth and Development: Gross/fine motor through physiotherapy",
        "Communication Skill Development: Individualized speech therapy",
        "Pre Academic Readiness: 'Learning by doing' approach",
        "Sensory Integration Therapy: Addressing all eight senses",
        "Parent Guidance & Support: Home programs and counselling"
      ],
      link: "/programs/early-intervention",
      image: {
        src: EarlyImg,
        alt: "Teacher working with young children",
        width: 600,
        height: 400
      }
    },
    {
      value: "academic-program",
      label: "Academic Program",
      title: "Structured Academic Curriculum (6-14 years)",
      description: "Individualized Education Program tailored to each child's needs",
      points: [
        "Functional Academics: Essential life skills",
        "Social Skill Development: Group activities and outings",
        "Therapeutic Support: Physio, OT, Speech therapies",
        "Vocational Readiness: Task management skills"
      ],
      link: "/programs/primary-education",
      image: {
        src: AcademicImg,
        alt: "Children learning in classroom",
        width: 600,
        height: 400
      }
    },
    {
      value: "vocational-training",
      label: "Vocational Training",
      title: "Vocational Training Program",
      description: "Practical skills training for independence and employment",
      points: [
        "VRUKSH STORES: Departmental store operations",
        "Crafts: Jewellery, flowers, paper products",
        "Cooking: Weekly menu preparation",
        "Computer Skills: Data Entry, MS Office"
      ],
      link: "/programs/vocational-training",
      image: {
        src: VocationalImg,
        alt: "Vocational training workshop",
        width: 600,
        height: 400
      }
    },
    {
      value: "therapy-services",
      label: "Therapy Services",
      title: "Therapy Services",
      description: "Integrated therapies to support development",
      points: [
        "Occupational Therapy",
        "Speech and Language Therapy",
        "Behavior Therapy",
        "Sensory Integration"
      ],
       link: "/programs/therapy-services",
      image: {
        src: TheropyImg,
        alt: "Child receiving therapy",
        width: 600,
        height: 400
      }
    }
  ]
};

// Facilities Section
// export const facilities = {
//   heading: "Our Campus Facilities",
//   description: "Our school is equipped with specialized facilities designed to create an optimal learning environment.",
//   items: [
//     {
//       title: "Sensory Room",
//       description: "A specially designed space with equipment to stimulate or calm the senses through light, sound, touch, and movement.",
//       image: {
//         src: "/placeholder.svg?height=300&width=500",
//         alt: "Sensory room",
//         width: 500,
//         height: 300
//       }
//     },
//     {
//       title: "Therapy Center",
//       description: "Fully equipped spaces for speech, occupational, and physical therapy sessions with specialized equipment.",
//       image: {
//         src: "/placeholder.svg?height=300&width=500",
//         alt: "Therapy center",
//         width: 500,
//         height: 300
//       }
//     },
//     {
//       title: "Adaptive Playground",
//       description: "An inclusive playground designed to be accessible for children of all abilities to play and develop motor skills.",
//       image: {
//         src: "/placeholder.svg?height=300&width=500",
//         alt: "Adaptive playground",
//         width: 500,
//         height: 300
//       }
//     },
//     {
//       title: "Computer Lab",
//       description: "Equipped with adaptive technology and specialized software to support learning and communication.",
//       image: {
//         src: "/placeholder.svg?height=300&width=500",
//         alt: "Computer lab",
//         width: 500,
//         height: 300
//       }
//     },
//     {
//       title: "Art Studio",
//       description: "A creative space for art therapy and expression, with adaptive tools to accommodate different abilities.",
//       image: {
//         src: "/placeholder.svg?height=300&width=500",
//         alt: "Art studio",
//         width: 500,
//         height: 300
//       }
//     },
//     {
//       title: "Cafeteria",
//       description: "A welcoming space serving nutritious meals with accommodations for various dietary needs and eating challenges.",
//       image: {
//         src: "/placeholder.svg?height=300&width=500",
//         alt: "Cafeteria",
//         width: 500,
//         height: 300
//       }
//     }
//   ]
// };

// Facilities Section
export const facilities = {
  heading: "Our Campus Facilities",
  description: "A safe, accessible and stimulating learning environment",
  items: [
    {
      icon: <Home className="h-8 w-8" />,
      title: "Spacious Classrooms",
      description: "Specially designed classrooms with adaptive furniture and learning materials",
      image: {
        src: HeroImg,
        alt: "Special education classroom",
        width: 500,
        height: 350
      }
    },
    {
      icon: <Activity className="h-8 w-8" />,
      title: "Therapy Rooms",
      description: "Dedicated spaces for various therapeutic interventions",
      image: {
        src: HeroImg,
        alt: "Therapy room equipment",
        width: 500,
        height: 350
      }
    },
    {
      icon: <School className="h-8 w-8" />,
      title: "Sensory Integration Room",
      description: "Multi-sensory environment for sensory processing development",
      image: {
        src: HeroImg,
        alt: "Sensory integration equipment",
        width: 500,
        height: 350
      }
    },
    {
      icon: <Smile className="h-8 w-8" />,
      title: "Outdoor Play Area",
      description: "Adaptive playground with safety features for all abilities",
      image: {
        src: HeroImg,
        alt: "Children playing outdoors",
        width: 500,
        height: 350
      }
    }
  ]
};

// Gallery Section
export const gallery = {
  heading: "Gallery",
  description: "Glimpses of life at Vruksh Special School.",
  images: Array(8).fill().map((_, i) => ({
    src: HeroImg,
    alt: `Gallery image ${i+1}`,
    width: 300,
    height: 300
  }))
};

// export const gallery = {
//   heading: "Life at Vruksh",
//   description: "Moments of learning, growth and joy",
//   images: [
//     {
//       src: "/images/gallery1.jpg",
//       alt: "Art activity session",
//       caption: "Creative Arts Class",
//       width: 300,
//       height: 200
//     },
//     {
//       src: "/images/gallery2.jpg",
//       alt: "Music therapy session",
//       caption: "Music Therapy",
//       width: 300,
//       height: 200
//     },
//     {
//       src: "/images/gallery3.jpg",
//       alt: "Outdoor activity",
//       caption: "Sports Day",
//       width: 300,
//       height: 200
//     },
//     {
//       src: "/images/gallery4.jpg",
//       alt: "Group learning activity",
//       caption: "Collaborative Learning",
//       width: 300,
//       height: 200
//     },
//     {
//       src: "/images/gallery5.jpg",
//       alt: "Annual day performance",
//       caption: "Annual Day Celebration",
//       width: 300,
//       height: 200
//     },
//     {
//       src: "/images/gallery6.jpg",
//       alt: "Therapy session",
//       caption: "Occupational Therapy",
//       width: 300,
//       height: 200
//     }
//   ]
// };

// Events Section
export const events = {
  heading: "Upcoming Events",
  description: "Join us for these special events and activities.",
  items: [
    {
      date: { day: "15", month: "May" },
      title: "Annual Day Celebration",
      time: "3:00 PM - 6:00 PM",
      description: "Join us for performances by our students showcasing their talents and achievements.",
      location: "School Auditorium"
    },
    {
      date: { day: "22", month: "May" },
      title: "Parent Workshop",
      time: "10:00 AM - 12:00 PM",
      description: "A workshop on supporting children with sensory processing challenges at home.",
      location: "Conference Room"
    },
    {
      date: { day: "5", month: "Jun" },
      title: "Art Exhibition",
      time: "11:00 AM - 4:00 PM",
      description: "An exhibition showcasing artwork created by our students throughout the academic year.",
      location: "Art Studio"
    },
    // {
    //   date: { day: "18", month: "Jun" },
    //   title: "Sports Day",
    //   time: "9:00 AM - 2:00 PM",
    //   description: "Annual sports event with adapted activities for all students.",
    //   location: "School Grounds"
    // }
  ]
};

// Testimonials Section
// export const testimonials = {
//   heading: "Parent Testimonials",
//   description: "Hear from parents about their experience with Vruksh Special School.",
//   items: [
//     {
//       name: "Priya Sharma",
//       role: "Parent of Arjun, Age 8",
//       image: "/placeholder.svg?height=64&width=64",
//       quote: "The dedicated staff at Vruksh has made such a difference in my son's life. His communication skills have improved tremendously, and he looks forward to going to school every day."
//     },
//     {
//       name: "Rajesh Patel",
//       role: "Parent of Meera, Age 10",
//       image: "/placeholder.svg?height=64&width=64",
//       quote: "Finding Vruksh was a blessing for our family. The individualized approach has helped my daughter gain confidence and independence."
//     },
//     {
//       name: "Anita and Suresh Kumar",
//       role: "Parents of Vikram, Age 12",
//       image: "/placeholder.svg?height=64&width=64",
//       quote: "The vocational training program has been transformative for our son. He's learning practical skills and developing a sense of purpose."
//     },
    // {
    //   name: "Neha Gupta",
    //   role: "Parent of Rohan, Age 7",
    //   image: "/placeholder.svg?height=64&width=64",
    //   quote: "The therapists at Vruksh have worked wonders with our son. His progress in just six months has exceeded our expectations."
    // }
//   ]
// };


export const testimonials = {
  heading: "Parent Experiences",
  description: "What families say about their Vruksh journey",
  items: [
    {
      name: "Mrs. Sharma",
      role: "Parent of Rohan (8 years)",
      quote: "Vruksh has transformed our lives. Rohan's communication skills have improved remarkably in just one year.",
      image: {
        src: HeroImg,
        alt: "Parent testimonial",
        width: 100,
        height: 100
      }
    },
    {
      name: "Mr. and Mrs. Patel",
      role: "Parents of Anaya (6 years)",
      quote: "The individualized attention and therapy integration has helped Anaya make progress we never thought possible.",
      image: {
        src: "/images/parent2.jpg",
        alt: "Parent testimonial",
        width: 100,
        height: 100
      }
    },
    {
      name: "Mrs. Gupta",
      role: "Parent of Arjun (10 years)",
      quote: "The vocational training program has given Arjun practical skills and boosted his confidence tremendously.",
      image: {
        src: "/images/parent3.jpg",
        alt: "Parent testimonial",
        width: 100,
        height: 100
      }
    }
  ]
};

// Contact Section
export const contact = {
  heading: "Contact Us",
  description: "We're here to answer your questions and provide information about our programs and services.",
  info: [
    {
      icon: <MapPin className="h-5 w-5" />,
      title: "Our Location",
      content: `Plot No:12, 3rd Street, Shanthinikethan Colony,
Madambakkam, Chennai – 600 126.`
    },
    {
      icon: <Phone className="h-5 w-5" />,
      title: "Phone",
      content: `Main Office: +91 94444 87829\nAdmissions: +91 22 8765 4321`
    },
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Email",
      content: `info@vrukshspecialschool.org\nvrukshspecialschool@gmail.com`
    },
    {
      icon: <Calendar className="h-5 w-5" />,
      title: "Hours",
      content: `Monday - Friday: 8:00 AM - 3:30 PM\nSaturday: 9:00 AM - 12:00 PM (Office only)\nSunday: Closed`
    }
  ],
  form: {
    fields: [
      { id: "name", label: "Full Name", type: "text", required: true },
      { id: "email", label: "Email Address", type: "email", required: true },
      { id: "phone", label: "Phone Number", type: "tel", required: true },
      { id: "child-name", label: "Child's Name", type: "text" },
      { id: "child-age", label: "Child's Age", type: "number" }
    ],
    options: [
      { value: "", label: "Select inquiry type" },
      { value: "admission", label: "Admission Inquiry" },
      { value: "program", label: "Program Information" },
      { value: "visit", label: "Schedule a Visit" },
      { value: "volunteer", label: "Volunteer Opportunities" },
      { value: "donation", label: "Donation Inquiry" },
      { value: "other", label: "Other" }
    ],
    message: {
      label: "Your Message",
      placeholder: "Tell us how we can help..."
    }
  }
};