export const programDetailsContent = {
  common: {
    backButton: "Back to All Programs",
    tabs: {
      overview: "Overview",
      curriculum: "Curriculum",
      testimonials: "Testimonials",
    },
    programFeatures: "Program Features",
    schedule: "Schedule",
    enrollButton: "Enroll in This Program",
    requestButton: "Request Curriculum Details",
    interestCard: {
      title: "Interested in This Program?",
      description:
        "Contact us to learn more about the {programTitle} and how it can benefit your child.",
      visitButton: "Schedule a Visit",
      infoButton: "Request Information",
    },
    relatedPrograms: "Related Programs",
    resources: {
      title: "Download Resources",
      items: [
        { name: "Program Brochure", url: "#" },
        { name: "Fee Structure", url: "#" },
      ],
    },
    ctaSection: {
      title: "Ready to Get Started?",
      description:
        "Take the first step towards providing your child with the specialized education and support they need to thrive.",
      applyButton: "Apply Now",
      visitButton: "Schedule a Visit",
    },
  },
  programs: {
    "early-intervention": {
      title: "Early Intervention Program",
      description: "Supporting development in the crucial early years",
      longDescription:
        "Our Early Intervention Program focuses on children aged 2-6 years of age, providing developmental support through Specialised Therapies, Activities of Daily Living and play-based learning.",
      ageRange: "Ages 2-6",
      icon: "Puzzle",
      image: "/placeholder.svg?height=600&width=1200",
      keyFeatures: [
        "Activities of Daily Living (ADL): Toilet training, eating, brushing, dressing, and grooming",
        "Growth and Development: Gross/fine motor through physiotherapy and customized materials",
        "Communication Skill Development: Individualized speech therapy with multisensory approach",
        "Pre Academic Readiness: 'Learning by doing' with multisensory teaching materials",
        "Sensory Integration Therapy: Addressing all eight senses with specialized tools",
        "Parent Guidance & Support: Home programs and periodic counselling",
      ],
      curriculum: [
        {
          title: "Activities of Daily Living",
          description:
            "Systematic teaching of skills like toilet training, eating, brushing, dressing, and grooming to achieve independence.",
        },
        {
          title: "Motor Development",
          description:
            "Gross and fine motor development supported through physiotherapy and physical activities with customized materials.",
        },
        {
          title: "Communication Skills",
          description:
            "Individualized speech therapy program designed for each child's specific needs using multisensory approach.",
        },
        {
          title: "Pre-Academic Skills",
          description:
            "Development of cognition, concentration, and visual-motor perception through multisensory materials.",
        },
        {
          title: "Sensory Integration",
          description:
            "Minimizing sensory processing challenges by engaging all eight senses with specialized tools and technology.",
        },
      ],
      schedule: [
        {
          day: "Monday to Friday",
          time: "9:00 AM - 1:00 PM",
          location: "Early Intervention Center",
        },
      ],
      testimonials: [
        {
          quote:
            "The early intervention program has been transformative for our son. The therapists and teachers work together seamlessly, and we've seen remarkable progress in his communication skills.",
          author: "Priya Sharma",
        },
        {
          quote:
            "We were worried about our daughter's development, but the supportive environment and structured approach of the program has helped her thrive. The parent training component has been invaluable for us.",
          author: "Rajesh Patel",
        },
      ],
    },
    "primary-education": {
      title: "Structured Academic Curriculum",
      description: "Individualized Education Program for children 6-14 years",
      longDescription:
        "An Individualized Education Program tailored to each child's needs, focusing on functional academics, social skills, and therapeutic support.",
      ageRange: "Ages 6-14",
      icon: "BookOpen",
      image: "/placeholder.svg?height=600&width=1200",
      keyFeatures: [
        "Functional Academics: Essential life skills for daily living",
        "Social Skill Development: Structured group activities and community outings",
        "Therapeutic Support: Physiotherapy, OT, Speech Therapy, Behavior Therapy",
        "Vocational Readiness: Task management and responsibility skills",
      ],
      curriculum: [
        {
          title: "Functional Academics",
          description:
            "Teaching essential life skills to help meet daily living needs for children who struggle with mainstream education.",
        },
        {
          title: "Social Skills",
          description:
            "Enhanced through structured activities, group play, pretend play, role play and community outings.",
        },
        {
          title: "Therapeutic Support",
          description:
            "Comprehensive assessment followed by recommended therapies including Physio, OT, Speech, and Behavior Therapy.",
        },
        {
          title: "Vocational Preparation",
          description:
            "Developing prerequisite skills like task management for future employment opportunities.",
        },
      ],
      schedule: [
        {
          day: "Monday to Friday",
          time: "8:30 AM - 2:30 PM",
          location: "Academic Building",
        },
      ],
      testimonials: [
        {
          quote:
            "The individualized approach has made all the difference for my daughter. She's learning at her own pace and gaining confidence every day.",
          author: "Anita Kumar",
        },
        {
          quote:
            "I appreciate how the curriculum balances academics with practical life skills. My son is not only learning to read and write but also developing independence.",
          author: "Suresh Mehta",
        },
      ],
    },
    "vocational-training": {
      title: "Vocational Training Program",
      description: "Practical skills training for independence and employment",
      longDescription:
        "Our vocational training program prepares individuals with special needs for greater independence and potential employment through hands-on training.",
      ageRange: "Ages 14+",
      icon: "Lightbulb",
      image: "/placeholder.svg?height=600&width=1200",
      keyFeatures: [
        "VRUKSH STORES: On-job training in store operations",
        "Crafts: Jewelry, flowers, paper products",
        "Cooking: Weekly menu preparation",
        "Computer Skills: Data Entry, MS Office",
        "Home Management: Basic household chores",
      ],
      curriculum: [
        {
          title: "VRUKSH STORES",
          description:
            "On-job training initiative involving receiving provision lists, organizing products, billing, and handling payments.",
        },
        {
          title: "Crafts Production",
          description:
            "Creating handmade items like jewelry, flowers, paper covers, envelopes, and lamp thread making.",
        },
        {
          title: "Cooking",
          description:
            "Weekly menu preparation including soup, sprouts, vadai, roti with side dish, and vegetable sandwiches.",
        },
        {
          title: "Home Management",
          description:
            "Training in basic home chores like cloth drying, folding, ironing, organizing, and segregating.",
        },
        {
          title: "Computer Skills",
          description: "Training in Data Entry, MS Word and MS Excel.",
        },
      ],
      schedule: [
        {
          day: "Monday to Friday",
          time: "9:00 AM - 3:00 PM",
          location: "Vocational Training Center",
        },
      ],
      testimonials: [
        {
          quote:
            "The vocational program has given my son purpose and direction. He's proud of the products he makes and the skills he's developing.",
          author: "Vikram Singh",
        },
        {
          quote:
            "I never thought my daughter would be able to work in a real job setting, but the training and support from this program have made it possible. She now works part-time at a local nursery.",
          author: "Meena Joshi",
        },
      ],
    },
    // "therapy-services": {
    //   title: "Therapy Services",
    //   description:
    //     "Supporting holistic development through specialized therapies",
    //   longDescription:
    //     "We offer a comprehensive range of therapy services integrated into our educational programs to support holistic development. Our therapists work collaboratively with teachers to ensure a consistent approach to each child's needs.",
    //   ageRange: "All Ages",
    //   icon: "Brain",
    //   image: "/placeholder.svg?height=600&width=1200",
    //   keyFeatures: [
    //     "Speech and language therapy",
    //     "Occupational therapy",
    //     "Physical therapy",
    //     "Behavior therapy",
    //     "Sensory integration therapy",
    //     "Individual and group sessions",
    //   ],
    //   curriculum: [
    //     {
    //       title: "Speech and Language Therapy",
    //       description:
    //         "Assessment and intervention for communication disorders, language development, and articulation difficulties.",
    //     },
    //     {
    //       title: "Occupational Therapy",
    //       description:
    //         "Support for fine motor skills, sensory processing, and activities of daily living to enhance independence.",
    //     },
    //     {
    //       title: "Physical Therapy",
    //       description:
    //         "Interventions to improve gross motor skills, coordination, balance, and mobility for better physical functioning.",
    //     },
    //     {
    //       title: "Behavior Therapy",
    //       description:
    //         "Strategies to address challenging behaviors and develop positive behavioral patterns through evidence-based approaches.",
    //     },
    //     {
    //       title: "Sensory Integration",
    //       description:
    //         "Techniques to help children process and respond appropriately to sensory information from their environment.",
    //     },
    //   ],
    //   schedule: [
    //     {
    //       day: "Monday to Friday",
    //       time: "By appointment",
    //       location: "Therapy Wing",
    //     },
    //   ],
    //   testimonials: [
    //     {
    //       quote:
    //         "The integrated therapy approach has been so beneficial. Instead of taking my child to multiple appointments across town, everything is coordinated at school with professionals who communicate with each other.",
    //       author: "Anjali Desai",
    //     },
    //     {
    //       quote:
    //         "Our son's speech therapist has been incredible. She's found ways to motivate him that we never thought possible, and now he's communicating more than we ever expected.",
    //       author: "Rahul Kapoor",
    //     },
    //   ],
    // },
    "therapy-services": {
  title: "Comprehensive Therapy Services",
  description:
    "Integrated therapeutic interventions for holistic child development",
  longDescription:
    "Our multidisciplinary therapy team provides specialized interventions tailored to each child's unique needs. We combine evidence-based therapeutic approaches with educational strategies to create a seamless support system that enhances learning, communication, physical abilities, and emotional regulation. Our therapists collaborate closely with educators and families to ensure consistent progress across all environments.",
  ageRange: "All Ages (0-18 years)",
  icon: "Brain",
  image: "/therapy-services.jpg",
  keyFeatures: [
    "Individualized therapy plans with measurable goals",
    "Speech and language therapy (including AAC support)",
    "Occupational therapy (sensory integration focus)",
    "Physical therapy (neurodevelopmental approach)",
    "Applied Behavior Analysis (ABA) therapy",
    "Sensory integration therapy rooms",
    "Parent training and home program development",
    "Teletherapy options available",
    "Collaboration with educational team",
    "Progress tracking and quarterly reviews"
  ],
  curriculum: [
    {
      title: "Speech and Language Therapy",
      description:
        "Comprehensive assessment and intervention for articulation, fluency, voice disorders, language delays, and social communication. Specialized programs for non-verbal children including Picture Exchange Communication System (PECS) and high-tech AAC solutions. Feeding and swallowing therapy available."
    },
    {
      title: "Occupational Therapy",
      description:
        "Focus on fine motor development, visual-motor integration, sensory processing disorders, self-care skills, and executive functioning. Includes handwriting without tears program, sensory diets, and adaptive equipment recommendations for school and home environments."
    },
    {
      title: "Physical Therapy",
      description:
        "Neurodevelopmental treatment approach for gross motor delays, postural control, gait training, and functional mobility. Aquatic therapy available. Orthotic and prosthetic training. Adaptive PE program integration."
    },
    {
      title: "Behavior Therapy",
      description:
        "ABA-based interventions including discrete trial training, pivotal response treatment, and verbal behavior approaches. Functional behavior assessments and positive behavior support plans. Social skills groups and self-regulation strategies."
    },
    {
      title: "Sensory Integration Therapy",
      description:
        "Therapeutic use of specialized equipment (swings, crash pads, tactile walls) in our sensory gym. Individualized sensory diets. Wilbarger Protocol and Therapeutic Listening programs available. Environmental modifications for classroom and home."
    },
    {
      title: "Psychological Services",
      description:
        "Cognitive assessments, counseling services, social-emotional skill building, and family support. Anxiety and emotion regulation programs. Parent coaching and sibling support groups available."
    }
  ],
  schedule: [
    {
      day: "Monday to Thursday",
      time: "8:00 AM - 6:00 PM",
      location: "Main Therapy Center"
    },
    {
      day: "Friday",
      time: "8:00 AM - 4:00 PM",
      location: "Main Therapy Center"
    },
    {
      day: "Saturday",
      time: "9:00 AM - 1:00 PM",
      location: "Satellite Location (by appointment)"
    }
  ],
  testimonials: [
    {
      quote:
        "The integrated therapy approach has transformed our daughter's life. In just six months, she went from being non-verbal to using short sentences, thanks to the amazing speech therapist who worked closely with her teachers to reinforce communication strategies throughout her day.",
      author: "Anjali Desai"
    },
    {
      quote:
        "Our son's occupational therapist didn't just help with his handwriting - she changed how he experiences the world. The sensory integration work has reduced his meltdowns from daily to maybe once a month. We finally have our happy boy back!",
      author: "Rahul Kapoor"
    },
    {
      quote:
        "As a pediatrician, I'm incredibly impressed with the quality and coordination of therapies at this center. The progress reports are detailed and measurable, and I can see the difference in my patients who attend here versus other programs.",
      author: "Dr. Priya Mehta"
    },
    {
      quote:
        "The aquatic therapy program has been miraculous for our daughter with cerebral palsy. After years of traditional PT with limited progress, she's gained more strength and mobility in 3 months of water therapy than in the previous 2 years.",
      author: "Sunil and Maya Patel"
    }
  ]
},
    "parent-training": {
      title: "Parent Training Program",
      description: "Empowering families with knowledge and strategies",
      longDescription:
        "Our parent training program is designed to empower families with the knowledge and strategies needed to support their children's development at home. We believe that parents are essential partners in their child's education and therapy.",
      ageRange: "For Parents",
      icon: "Users",
      image: "/placeholder.svg?height=600&width=1200",
      keyFeatures: [
        "Behavior management techniques",
        "Home-based intervention strategies",
        "Support group sessions",
        "Individual consultations",
        "Resource library access",
        "Workshops and seminars",
      ],
      curriculum: [
        {
          title: "Behavior Management",
          description:
            "Practical techniques for preventing and addressing challenging behaviors using positive approaches.",
        },
        {
          title: "Home Intervention",
          description:
            "Strategies to continue therapeutic and educational activities at home to reinforce skills.",
        },
        {
          title: "Support Groups",
          description:
            "Facilitated sessions where parents can share experiences, challenges, and solutions with other families.",
        },
        {
          title: "Resource Navigation",
          description:
            "Guidance on accessing community resources, government benefits, and additional support services.",
        },
        {
          title: "Self-Care Practices",
          description:
            "Techniques for managing stress and maintaining well-being while caring for a child with special needs.",
        },
      ],
      schedule: [
        {
          day: "Workshops",
          time: "Saturdays, 10:00 AM - 12:00 PM",
          location: "Conference Room",
        },
        {
          day: "Support Groups",
          time: "First Wednesday of each month, 6:00 PM - 7:30 PM",
          location: "Community Hall",
        },
      ],
      testimonials: [
        {
          quote:
            "The parent training program has been a lifeline for our family. We've learned strategies that have transformed our home environment and reduced everyone's stress levels.",
          author: "Neha and Sanjay Gupta",
        },
        {
          quote:
            "Being part of the support group has connected us with other families who truly understand our journey. The practical advice from both professionals and other parents has been invaluable.",
          author: "Lakshmi Rao",
        },
      ],
    },
    "summer-programs": {
      title: "Summer Programs",
      description: "Engaging activities during school breaks",
      longDescription:
        "Our summer programs provide engaging activities during school breaks to maintain skills and have fun. These programs are designed to prevent regression of skills while offering enjoyable experiences in a supportive environment.",
      ageRange: "Seasonal",
      icon: "HeartHandshake",
      image: "/placeholder.svg?height=600&width=1200",
      keyFeatures: [
        "Arts and crafts workshops",
        "Outdoor activities and field trips",
        "Social skills development",
        "Therapeutic recreation",
        "Thematic learning projects",
        "Community integration activities",
      ],
      curriculum: [
        {
          title: "Creative Arts",
          description:
            "Exploring various art forms including painting, clay modeling, music, and dance for creative expression.",
        },
        {
          title: "Nature Exploration",
          description:
            "Outdoor activities and field trips to parks, gardens, and nature centers to learn about the environment.",
        },
        {
          title: "Social Adventures",
          description:
            "Structured group activities that promote cooperation, communication, and friendship building.",
        },
        {
          title: "Recreational Therapy",
          description:
            "Fun activities designed to maintain and develop physical abilities, coordination, and sensory processing.",
        },
        {
          title: "Thematic Projects",
          description:
            "Integrated learning experiences built around engaging themes like space, ocean life, or community helpers.",
        },
      ],
      schedule: [
        {
          day: "Summer Session",
          time: "Monday to Friday, 9:00 AM - 1:00 PM",
          location: "Main Campus",
        },
        {
          day: "Winter Camp",
          time: "December 26-30, 10:00 AM - 2:00 PM",
          location: "Activity Center",
        },
      ],
      testimonials: [
        {
          quote:
            "The summer program keeps my son engaged and happy during the break. I've noticed that he returns to school in the fall without losing the progress he made during the year.",
          author: "Deepak Sharma",
        },
        {
          quote:
            "My daughter loves the summer program's field trips and art activities. It gives her a chance to socialize and have fun in a structured environment that meets her needs.",
          author: "Pooja Malhotra",
        },
      ],
    },
  },
};
