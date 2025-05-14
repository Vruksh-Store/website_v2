// content/testimonialsContent.js
export const testimonialsContent = {
  metadata: {
    title: "Testimonials",
    description: "Hear from parents, students, and community members about their experiences with Vruksh Special School.",
  },
  header: {
    heading: "Testimonials",
    subheading: "Hear from parents, students, and community members about their experiences with Vruksh Special School.",
  },
  tabs: {
    parents: "Parents",
    students: "Students",
    community: "Community",
  },
  parentTestimonials: [
    {
      quote: "Finding Vruksh Special School was a turning point for our family. The dedicated staff has helped our son develop communication skills we never thought possible. The individualized approach and constant support have made all the difference.",
      name: "Priya Sharma",
      role: "Parent of Arjun, Age 8",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote: "The vocational training program has been transformative for our son. He's learning practical skills and developing a sense of purpose. We're grateful for the supportive community at Vruksh and the opportunities they've created for his future.",
      name: "Rajesh Patel",
      role: "Parent of Vikram, Age 16",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote: "The early intervention program has been a blessing for our daughter. The therapists work closely with us to ensure consistency at home, and we've seen remarkable progress in her development. The parent training component has been invaluable.",
      name: "Anita Kumar",
      role: "Parent of Meera, Age 4",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote: "The integrated therapy approach has been so beneficial. Instead of taking my child to multiple appointments across town, everything is coordinated at school with professionals who communicate with each other. It's made our lives so much easier.",
      name: "Suresh Mehta",
      role: "Parent of Rahul, Age 10",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote: "The parent support group at Vruksh has been a lifeline for us. Connecting with other families who understand our journey has been incredibly valuable. The school truly cares about the whole family, not just the student.",
      name: "Neha Gupta",
      role: "Parent of Aditya, Age 7",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote: "The summer program keeps my daughter engaged and happy during the break. I've noticed that she returns to school in the fall without losing the progress she made during the year. The staff's dedication is evident in everything they do.",
      name: "Lakshmi Rao",
      role: "Parent of Divya, Age 12",
      image: "/placeholder.svg?height=60&width=60",
    },
  ],
  studentTestimonials: [
    {
      quote: "I like making things in the craft room. My teachers help me learn new things. I have friends here and we play together. I like coming to school every day.",
      name: "Ravi",
      role: "Student, Age 14",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote: "I work in the school store now. I learned how to make greeting cards and jewelry. People buy what I make. It makes me happy. My teachers are nice and help me.",
      name: "Sonia",
      role: "Student, Age 17",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote: "I can read now. I couldn't before. I like the computer class and art class. My speech teacher helps me talk better. I have many friends at school.",
      name: "Arjun",
      role: "Student, Age 9",
      image: "/placeholder.svg?height=60&width=60",
    },
  ],
  studentArtwork: {
    title: "Student Artwork & Expressions",
    description: "Many of our students express their thoughts and feelings through art, music, and other creative outlets. Here are some examples of their work and expressions.",
    items: 4,
  },
  communityTestimonials: [
    {
      quote: "As a local business owner, I've had the pleasure of providing internship opportunities to students from Vruksh Special School. Their vocational training program is exceptional, preparing students with practical skills and a strong work ethic. The students have been valuable additions to our team.",
      name: "Vikram Singh",
      role: "Owner, Green Gardens Nursery",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote: "Vruksh Special School has been an incredible partner in our community outreach programs. Their awareness initiatives have helped educate the public about the capabilities and potential of individuals with special needs. The school's commitment to inclusion extends beyond their walls.",
      name: "Dr. Anjali Desai",
      role: "Director, Community Health Foundation",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote: "As a volunteer at Vruksh, I've witnessed firsthand the dedication and expertise of the staff. The individualized attention each student receives is remarkable. The school creates a nurturing environment where students can develop at their own pace and celebrate their unique abilities.",
      name: "Rahul Kapoor",
      role: "Community Volunteer",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote: "The products created by students in the vocational program are of exceptional quality. We proudly display and sell these items in our store, and customers are always impressed by the craftsmanship. Vruksh is doing important work in building skills and confidence in these talented young people.",
      name: "Meena Joshi",
      role: "Owner, Handcrafted Treasures Boutique",
      image: "/placeholder.svg?height=60&width=60",
    },
  ],
  communityEvents: {
    title: "Community Events & Partnerships",
    description: "Vruksh Special School actively engages with the community through various events, partnerships, and initiatives.",
    items: [
      {
        title: "Annual Awareness Walk",
        description: "Our annual awareness walk brings together hundreds of community members to promote understanding and acceptance of individuals with special needs.",
      },
      {
        title: "Business Partnerships",
        description: "We partner with local businesses to provide internship and employment opportunities for our older students, creating pathways to independence.",
      },
      {
        title: "Community Workshops",
        description: "We offer workshops for community members on topics related to special education, inclusion, and disability awareness.",
      },
      {
        title: "Inclusive Arts Festival",
        description: "Our annual arts festival showcases the creative talents of our students alongside other artists in the community, celebrating diversity in expression.",
      },
    ],
  },
  videoTestimonials: {
    title: "Video Testimonials",
    items: [
      {
        title: "A Journey of Growth and Discovery - Family 1",
        duration: "3:45",
      },
      {
        title: "A Journey of Growth and Discovery - Family 2",
        duration: "3:45",
      },
      {
        title: "A Journey of Growth and Discovery - Family 3",
        duration: "3:45",
      },
    ],
  },
  shareStory: {
    title: "Share Your Story",
    description: "We'd love to hear about your experience with Vruksh Special School. Your story can inspire others and help us continue to improve our programs and services.",
    form: {
      name: "Name",
      email: "Email",
      relationship: "Relationship to Vruksh",
      relationshipOptions: [
        { value: "", label: "Select your relationship" },
        { value: "parent", label: "Parent" },
        { value: "student", label: "Student" },
        { value: "alumni", label: "Alumni" },
        { value: "staff", label: "Staff" },
        { value: "volunteer", label: "Volunteer" },
        { value: "community", label: "Community Member" },
        { value: "other", label: "Other" },
      ],
      testimonial: "Your Story",
      photo: "Upload Photo (Optional)",
      permission: "I give permission for Vruksh Special School to share my story on their website and other materials.",
      submit: "Submit Your Story",
    },
  },
};