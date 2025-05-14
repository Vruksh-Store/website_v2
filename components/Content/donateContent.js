// donateContent.js
export const donateContent = {
  metadata: {
    title: "Donate",
    description: "Support our mission to provide quality education and therapy services for children with special needs.",
  },

  heroSection: {
    heading: "Make a Difference",
    subheading: "Your generous support helps us provide quality education and therapy services for children with special needs.",
    description: "At Vruksh Special School, we believe that every child deserves the opportunity to reach their full potential. Your donation, no matter the size, helps us continue our mission of nurturing special abilities with care and compassion.",
    image: {
      src: "/placeholder.svg?height=600&width=800",
      alt: "Children engaged in learning activities",
    },
  },

  impactSection: {
    title: "Your Impact",
    description: "Your donation directly supports our programs and services, making a meaningful difference in the lives of children with special needs and their families.",
    cards: [
      {
        icon: "School",
        title: "Educational Programs",
        description: "Fund specialized curriculum materials, adaptive equipment, and educational resources that support individualized learning.",
        items: [
          { amount: "₹5,000", description: "Educational materials for one student for a year" },
          { amount: "₹25,000", description: "Adaptive technology for a classroom" },
          { amount: "₹50,000", description: "Curriculum development for a program" },
        ],
      },
      {
        icon: "BookOpen",
        title: "Therapy Services",
        description: "Support speech, occupational, physical, and behavioral therapy services that help children develop essential skills.",
        items: [
          { amount: "₹10,000", description: "Therapy equipment and supplies" },
          { amount: "₹30,000", description: "Therapy sessions for one child for six months" },
          { amount: "₹75,000", description: "Specialized therapy room setup" },
        ],
      },
      {
        icon: "Users",
        title: "Scholarship Fund",
        description: "Help make our programs accessible to all families by contributing to our scholarship fund for those with financial need.",
        items: [
          { amount: "₹20,000", description: "Partial scholarship for one student" },
          { amount: "₹60,000", description: "Full scholarship for one student for a term" },
          { amount: "₹120,000", description: "Full scholarship for one student for a year" },
        ],
      },
      {
        icon: "Lightbulb",
        title: "Vocational Training",
        description: "Support our vocational training program that equips older students with practical skills for greater independence.",
        items: [
          { amount: "₹15,000", description: "Vocational training materials" },
          { amount: "₹40,000", description: "Equipment for vocational workshops" },
          { amount: "₹100,000", description: "Development of a new vocational program" },
        ],
      },
      {
        icon: "Heart",
        title: "Parent Support",
        description: "Fund parent training workshops, support groups, and resources that help families support their children at home.",
        items: [
          { amount: "₹8,000", description: "Parent workshop materials" },
          { amount: "₹25,000", description: "Parent resource library" },
          { amount: "₹50,000", description: "Parent support program for a year" },
        ],
      },
      {
        icon: "Gift",
        title: "Infrastructure",
        description: "Contribute to facility improvements, sensory equipment, and creating an optimal learning environment.",
        items: [
          { amount: "₹30,000", description: "Sensory equipment for one room" },
          { amount: "₹100,000", description: "Classroom renovation" },
          { amount: "₹500,000", description: "Major facility improvement project" },
        ],
      },
    ],
  },

  donateNowSection: {
    title: "Donate Now",
    description: "Choose the donation option that works best for you. All donations are tax-deductible under Section 80G of the Income Tax Act.",
    tabs: [
      {
        value: "one-time",
        label: "One-Time Donation",
        form: {
          amountOptions: ["₹1,000", "₹5,000", "₹10,000", "₹25,000", "₹50,000", "Other"],
          designationOptions: [
            { value: "", label: "Where Needed Most" },
            { value: "educational", label: "Educational Programs" },
            { value: "therapy", label: "Therapy Services" },
            { value: "scholarship", label: "Scholarship Fund" },
            { value: "vocational", label: "Vocational Training" },
            { value: "parent", label: "Parent Support" },
            { value: "infrastructure", label: "Infrastructure" },
          ],
          paymentMethods: ["Credit Card", "Debit Card", "UPI", "Net Banking", "PayTM", "Google Pay"],
          taxReceiptLabel: "I would like to receive a tax receipt for my donation.",
          newsletterLabel: "I would like to receive updates about Vruksh Special School's programs and impact.",
          submitButton: "Donate Now",
        },
      },
      {
        value: "monthly",
        label: "Monthly Giving",
        header: {
          badge: "Vruksh Champions Program",
          title: "Become a Monthly Donor",
          description: "Join our Vruksh Champions program by making a monthly donation. Your sustained support helps us plan effectively and ensure the continuity of our programs.",
        },
        form: {
          amountOptions: ["₹500/month", "₹1,000/month", "₹2,500/month", "₹5,000/month", "₹10,000/month", "Other"],
          designationOptions: [
            { value: "", label: "Where Needed Most" },
            { value: "educational", label: "Educational Programs" },
            { value: "therapy", label: "Therapy Services" },
            { value: "scholarship", label: "Scholarship Fund" },
            { value: "vocational", label: "Vocational Training" },
            { value: "parent", label: "Parent Support" },
            { value: "infrastructure", label: "Infrastructure" },
          ],
          paymentMethods: ["Credit Card", "Debit Card", "UPI", "Net Banking", "Auto Debit", "Standing Instruction"],
          taxReceiptLabel: "I would like to receive a consolidated tax receipt at the end of the financial year.",
          newsletterLabel: "I would like to receive updates about Vruksh Special School's programs and impact.",
          submitButton: "Become a Monthly Donor",
        },
      },
    ],
  },

  otherWaysSection: {
    title: "Other Ways to Give",
    description: "There are many ways to support Vruksh Special School beyond monetary donations. Explore these additional giving options.",
    cards: [
      {
        title: "Corporate Partnerships",
        description: "Partner with us through corporate social responsibility initiatives, employee matching gifts, or sponsorship opportunities.",
        content: {
          description: "We offer various partnership opportunities for businesses looking to make a positive impact in the community while fulfilling their CSR goals.",
          items: [
            "Program sponsorships",
            "Employee volunteer opportunities",
            "Matching gift programs",
          ],
        },
        button: {
          text: "Contact for Partnership",
          link: "/contact",
        },
      },
      {
        title: "In-Kind Donations",
        description: "Donate goods, services, or expertise that can benefit our students and programs.",
        content: {
          description: "We welcome donations of new or gently used items that can enhance our educational programs and facilities.",
          items: [
            "Educational materials and books",
            "Art supplies and musical instruments",
            "Computers and technology equipment",
          ],
        },
        button: {
          text: "Inquire About In-Kind Donations",
          link: "/contact",
        },
      },
      {
        title: "Legacy Giving",
        description: "Make a lasting impact by including Vruksh Special School in your will or estate planning.",
        content: {
          description: "A planned gift allows you to create a legacy that will support children with special needs for generations to come.",
          items: [
            "Bequests in your will",
            "Charitable trusts",
            "Named endowments",
          ],
        },
        button: {
          text: "Learn About Legacy Giving",
          link: "/contact",
        },
      },
      {
        title: "Fundraise for Us",
        description: "Create your own fundraising campaign to support Vruksh Special School.",
        content: {
          description: "Host an event, run a marathon, celebrate a birthday, or create any type of fundraiser to support our mission.",
          items: [
            "Personal fundraising campaigns",
            "Community events",
            "School or club fundraisers",
          ],
        },
        button: {
          text: "Start a Fundraiser",
          link: "/contact",
        },
      },
      {
        title: "Sponsor a Child",
        description: "Make a direct impact by sponsoring a child's education and therapy services.",
        content: {
          description: "Your sponsorship provides comprehensive support for a child at Vruksh Special School, including education, therapy, and other essential services.",
          items: [
            "Full sponsorship: ₹120,000/year",
            "Partial sponsorship: ₹60,000/year",
            "Therapy sponsorship: ₹30,000/year",
          ],
        },
        button: {
          text: "Sponsor a Child",
          link: "/contact",
        },
      },
      {
        title: "Shop for a Cause",
        description: "Support our students by purchasing products made in our vocational training program.",
        content: {
          description: "Our students create beautiful handcrafted products as part of their vocational training. Your purchase directly supports their skill development and confidence.",
          items: [
            "Handmade crafts and jewelry",
            "Greeting cards and stationery",
            "Home decor items",
          ],
        },
        button: {
          text: "Visit Our Store",
          link: "/store",
        },
      },
    ],
  },

  transparencySection: {
    title: "Our Commitment to Transparency",
    description: "We are committed to transparency and accountability in how we use your donations. Our financial statements and annual reports are available for review.",
    items: [
      {
        icon: "Document",
        title: "Annual Reports",
        description: "Detailed information about our programs, impact, and financial performance.",
        button: "View Reports",
      },
      {
        icon: "Financial",
        title: "Financial Statements",
        description: "Audited financial statements showing how donations are allocated and used.",
        button: "View Financials",
      },
      {
        icon: "Certification",
        title: "Certifications",
        description: "Information about our registrations, certifications, and tax-exempt status.",
        button: "View Certifications",
      },
    ],
  },
};