import { Trophy, Award, Medal, Star } from "lucide-react";

export const awardsMetadata = {
  title: "Awards & Recognition",
  description: "Celebrating our achievements and recognition in special education.",
};

export const pageHeader = {
  heading: "Awards & Recognition",
  subheading: "Celebrating our achievements and commitment to excellence in special education.",
  gradient: true
};

export const awards = [
  {
    id: 1,
    year: "2023",
    icon: Trophy,
    title: "Excellence in Special Education",
    description: "Awarded by the National Association for Special Education for our innovative teaching methodologies and inclusive practices.",
    presentedBy: "National Association for Special Education",
    image: {
      src: "/images/awards/excellence-award.jpg",
      alt: "Excellence in Special Education Award",
      width: 600,
      height: 300
    }
  },
  {
    id: 2,
    year: "2022",
    icon: Award,
    title: "Inclusive Education Champion",
    description: "Recognized for our commitment to creating an inclusive learning environment that celebrates diversity and promotes equal opportunities.",
    presentedBy: "Inclusive Education Foundation",
    image: {
      src: "/images/awards/inclusive-education.jpg",
      alt: "Inclusive Education Champion Award",
      width: 600,
      height: 300
    }
  },
  {
    id: 3,
    year: "2021",
    icon: Medal,
    title: "Community Impact Award",
    description: "Honored for our significant contribution to the community through awareness programs, parent support initiatives, and advocacy for children with special needs.",
    presentedBy: "City Council of Mumbai",
    image: {
      src: "/images/awards/community-impact.jpg",
      alt: "Community Impact Award",
      width: 600,
      height: 300
    }
  },
  {
    id: 4,
    year: "2020",
    icon: Star,
    title: "Innovation in Therapy Services",
    description: "Recognized for our integrated therapy approach and innovative techniques that have shown remarkable results in supporting children's development.",
    presentedBy: "Association of Therapy Professionals",
    image: {
      src: "/images/awards/therapy-innovation.jpg",
      alt: "Innovation in Therapy Services Award",
      width: 600,
      height: 300
    }
  },
  {
    id: 5,
    year: "2019",
    icon: Trophy,
    title: "Educational Leadership Award",
    description: "Awarded to our principal, Dr. Meera Patel, for her visionary leadership and dedication to advancing special education practices.",
    presentedBy: "Education Excellence Forum",
    image: {
      src: "/images/awards/leadership-award.jpg",
      alt: "Educational Leadership Award",
      width: 600,
      height: 300
    }
  },
  {
    id: 6,
    year: "2018",
    icon: Award,
    title: "Best Vocational Training Program",
    description: "Honored for our exceptional vocational training program that has successfully prepared students for meaningful employment and independence.",
    presentedBy: "Vocational Education Society",
    image: {
      src: "/images/awards/vocational-training.jpg",
      alt: "Best Vocational Training Program Award",
      width: 600,
      height: 300
    }
  }
];

export const certifications = {
  heading: "Certifications & Accreditations",
  items: [
    {
      icon: "shield",
      title: "National Accreditation for Special Education Institutions",
      description: "Accredited for meeting the highest standards in special education curriculum, facilities, and staff qualifications."
    },
    {
      icon: "zap",
      title: "ISO 9001:2015 Certification",
      description: "Certified for implementing quality management systems that consistently provide services meeting student and regulatory requirements."
    },
    {
      icon: "layers",
      title: "Rehabilitation Council of India Recognition",
      description: "Recognized by the Rehabilitation Council of India for maintaining high standards in special education and rehabilitation services."
    }
  ]
};

export const staffAchievements = {
  heading: "Staff Achievements",
  staff: [
    {
      name: "Dr. Meera Patel",
      role: "Principal",
      image: {
        src: "/images/staff/dr-meera-patel.jpg",
        alt: "Dr. Meera Patel",
        width: 300,
        height: 300
      },
      achievements: [
        {
          icon: Medal,
          title: "National Teacher Award 2022",
          description: "For outstanding contribution to special education"
        },
        {
          icon: Medal,
          title: "Published Research",
          description: "\"Innovative Approaches in Teaching Children with Autism\" in the International Journal of Special Education"
        },
        {
          icon: Medal,
          title: "Speaker",
          description: "Keynote speaker at the National Conference on Inclusive Education 2023"
        }
      ]
    },
    {
      name: "Rajesh Kumar",
      role: "Head of Vocational Training",
      image: {
        src: "/images/staff/rajesh-kumar.jpg",
        alt: "Rajesh Kumar",
        width: 300,
        height: 300
      },
      achievements: [
        {
          icon: Medal,
          title: "Innovation in Vocational Training Award 2021",
          description: "For developing the school's successful vocational program"
        },
        {
          icon: Medal,
          title: "Community Partnership Award",
          description: "For establishing partnerships with local businesses for student internships"
        },
        {
          icon: Medal,
          title: "Certification",
          description: "Advanced certification in Vocational Rehabilitation for Special Needs"
        }
      ]
    },
    {
      name: "Priya Sharma",
      role: "Lead Speech Therapist",
      image: {
        src: "/images/staff/priya-sharma.jpg",
        alt: "Priya Sharma",
        width: 300,
        height: 300
      },
      achievements: [
        {
          icon: Medal,
          title: "Excellence in Therapy Award 2023",
          description: "From the Association of Speech and Language Therapists"
        },
        {
          icon: Medal,
          title: "Research Grant",
          description: "Received grant for research on augmentative communication techniques"
        },
        {
          icon: Medal,
          title: "Workshop Facilitator",
          description: "Conducts national workshops on communication strategies for non-verbal children"
        }
      ]
    },
    {
      name: "Anand Desai",
      role: "Special Education Coordinator",
      image: {
        src: "/images/staff/anand-desai.jpg",
        alt: "Anand Desai",
        width: 300,
        height: 300
      },
      achievements: [
        {
          icon: Medal,
          title: "Innovative Teaching Award 2022",
          description: "For developing adaptive teaching methodologies"
        },
        {
          icon: Medal,
          title: "Published Author",
          description: "Co-authored a book on inclusive classroom strategies"
        },
        {
          icon: Medal,
          title: "Advanced Certification",
          description: "In assistive technology implementation for special education"
        }
      ]
    }
  ]
};

export const commitment = {
  heading: "Our Commitment to Excellence",
  description: "At Vruksh Special School, we are dedicated to maintaining the highest standards in special education. Our awards and recognitions reflect our ongoing commitment to providing exceptional services and support to our students and their families.",
  points: [
    {
      icon: "refresh-cw",
      title: "Continuous Improvement",
      description: "We constantly evaluate and enhance our programs and services to provide the best possible education."
    },
    {
      icon: "book-open",
      title: "Professional Development",
      description: "We invest in ongoing training and education for our staff to stay at the forefront of special education practices."
    },
    {
      icon: "lightbulb",
      title: "Innovation",
      description: "We embrace new methodologies, technologies, and approaches to enhance learning outcomes for our students."
    }
  ]
};