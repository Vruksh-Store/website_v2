import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default contactContent = {
  hero: {
    title: {
      part1: "Get in",
      part2: "Touch",
    },
    subtitle:
      "Ready to start your child's transformative journey? We're here to answer your questions, schedule visits, and provide all the support you need.",
    quickContact: [
      {
        icon: Phone,
        title: "Call Us",
        value: "+91 94444 87829",
      },
      {
        icon: Mail,
        title: "Email Us",
        value: "vrukshspecialschool@gmail.com",
      },
      {
        icon: Clock,
        title: "Visit Us",
        value: "Mon-Fri: 8AM-4PM",
      },
    ],
  },

  form: {
    title: "Send Us a Message",
    description:
      "Fill out the form below and we'll get back to you within 24 hours. We're excited to learn about your child and how we can help.",
    subjects: [
      { value: "admission", label: "Admission Inquiry" },
      { value: "program", label: "Program Information" },
      { value: "visit", label: "Schedule a Visit" },
      { value: "therapy", label: "Therapy Services" },
      { value: "volunteer", label: "Volunteer Opportunities" },
      { value: "donation", label: "Donation Inquiry" },
      { value: "other", label: "Other" },
    ],
  },

  contactInfo: {
    items: [
      {
        icon: MapPin,
        title: "Our Location",
        content: [
          "Plot No:12, 3rd Street,",
          "Shanthinikethan Colony,",
          "Madambakkam, Chennai – 600 126",
        ],
      },
      {
        icon: Phone,
        title: "Phone Numbers",
        content: [
          "Main Office: +91 94444 87829",
          "Admissions: +91 98765 43210",
        ],
      },
      {
        icon: Mail,
        title: "Email Addresses",
        content: [
          "info@vrukshspecialschool.org",
          "vrukshspecialschool@gmail.com",
        ],
      },
      {
        icon: Clock,
        title: "Working Hours",
        content: [
          "Monday - Friday: 8:00 AM - 4:00 PM",
          "Saturday: 9:00 AM - 1:00 PM",
          "Sunday: Closed",
        ],
      },
    ],
  },

  whyContact: [
    "Learn about our specialized programs and services",
    "Schedule a personalized school tour and assessment",
    "Discuss your child's specific needs with our experts",
    "Get information about admission process and requirements",
    "Explore therapy services and support options",
    "Connect with our parent community and support network",
  ],

  map: {
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497699.9973874144!2d77.35073573214738!3d12.95384772557775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1712861149897!5m2!1sen!2sin",
  },
};
