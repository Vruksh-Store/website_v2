"use client";

import type React from "react";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  MapPin,
  Send,
  ArrowRight,
  MessageSquare,
  Calendar,
  Users,
  CheckCircle,
  Phone,
  Mail,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";

// ✅ REPLACED ALL CONTENT HERE — NO DESIGN CHANGES
const contactContent = {
  hero: {
    subtitle:
      "We’re here to support you. Reach out to Vruksh Special School for admissions, programs, or any queries.",
    quickContact: [
      {
        icon: Phone,
        title: "Call Us",
        value: "9444487829 / 9445326187",
      },
      {
        icon: Mail,
        title: "Email Us",
        value: "vrukshspecialschool@gmail.com / shannesh@gmail.com",
      },
      {
        icon: MapPin,
        title: "Visit Us",
        value:
          "Plot No.12, 3rd Street, Shanthinikethan Colony, Madambakkam, Chennai – 600126",
      },
    ],
  },

  form: {
    title: "Send Us a Message",
    description:
      "Have questions or need assistance? Fill out the form and our team will get back to you shortly.",
    subjects: [
      { label: "General Inquiry", value: "General Inquiry" },
      { label: "Admissions", value: "Admissions" },
      { label: "Programs & Services", value: "Programs & Services" },
      { label: "Support & Volunteering", value: "Support & Volunteering" },
      { label: "Other", value: "Other" },
    ],
  },

  contactInfo: {
    items: [
      {
        icon: MapPin,
        title: "Our Location",
        content: [
          "Plot No.12, 3rd Street, Shanthinikethan Colony,",
          "Madambakkam, Chennai – 600126",
        ],
      },
      {
        icon: Phone,
        title: "Phone Numbers",
        content: ["9444487829", "9445326187"],
      },
      {
        icon: Mail,
        title: "Email Addresses",
        content: ["vrukshspecialschool@gmail.com", "shannesh@gmail.com"],
      },
      {
        icon: Send,
        title: "Website",
        content: "vrukshspecialschool.org",
      },
    ],
  },

  whyContact: [
    "Learn more about our programs and facilities.",
    "Get guidance on admissions and support services.",
    "Schedule a school visit to interact with our team.",
    "Understand how we can support your child's unique needs.",
  ],

  map: {
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7774.325127934843!2d80.14293!3d12.98766!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f596cf93715f%3A0x6a3f70831cf8ed52!2sPlot%20No.12%2C%203rd%20Street%2C%20Shanthinikethan%20Colony%2C%20Madambakkam%2C%20Chennai%20600126!5e0!3m2!1sen!2sin!4v1733900300000!5m2!1sen!2sin",
  },
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const heroRef = useRef(null);
  const formRef = useRef(null);
  const mapRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isFormInView = useInView(formRef, { once: true, margin: "-100px" });
  const isMapInView = useInView(mapRef, { once: true, margin: "-100px" });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    alert("Thank you for your message! We'll get back to you soon.");
  };

  return (
    <div className="min-h-screen bg-slate-800/10 overflow-hidden pt-10 md:pt-0">
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="relative pt-20 sm:pt-32 pb-16 sm:pb-20 overflow-hidden"
      >
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <PageHeader
              heading="Ready to Connect with Vruksh Special School?"
              subheading={contactContent.hero.subtitle}
              gradient
            />

            <motion.div
              className="grid sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {contactContent.hero.quickContact.map((contact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                >
                  <Card className="bg-black/90 backdrop-blur-sm border-slate-700/50 card-hover group cursor-pointer hover:border-emerald-500/50 transition-all duration-300">
                    <CardContent className="p-4 sm:p-6 text-center">
                      <div className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <contact.icon className="w-6 sm:w-8 h-6 sm:h-8 text-emerald-400" />
                      </div>
                      <h3 className="font-semibold text-white mb-2 text-sm sm:text-base">
                        {contact.title}
                      </h3>
                      <p className="text-slate-300 text-xs sm:text-sm">
                        {contact.value}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FORM + INFO SECTION */}
      <section
        ref={formRef}
        className="py-16 sm:py-20 lg:py-24 relative bg-slate-800/20"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* CONTACT FORM */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <CardHeader className="pb-6">
                  <CardTitle className="flex  items-center gap-3 text-xl sm:text-2xl text-white">
                    {contactContent.form.title}
                  </CardTitle>
                  <p className="text-slate-300 text-sm sm:text-base">
                    {contactContent.form.description}
                  </p>
                </CardHeader>

                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="text-sm font-medium text-slate-300"
                        >
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                          required
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 h-12"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-sm font-medium text-slate-300"
                        >
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="your.email@example.com"
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="text-sm font-medium text-slate-300"
                      >
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="9444487829"
                        className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="subject"
                        className="text-sm font-medium text-slate-300"
                      >
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full h-12 px-3 rounded-lg bg-slate-700/50 border border-slate-600 text-white focus:border-emerald-500"
                      >
                        <option value="">Select inquiry type</option>
                        {contactContent.form.subjects.map((sub, index) => (
                          <option key={index} value={sub.value}>
                            {sub.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-slate-300"
                      >
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us how we can help you..."
                        required
                        rows={6}
                        className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full group h-12"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* CONTACT INFORMATION */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 sm:space-y-8"
            >
              <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
                    Contact Information
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-6">
                  {contactContent.contactInfo.items.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex-shrink-0">
                        <item.icon className="h-5 w-5 text-emerald-400" />
                      </div>

                      <div>
                        <h3 className="text-white font-medium mb-1 text-sm sm:text-base">
                          {item.title}
                        </h3>

                        {Array.isArray(item.content) ? (
                          item.content.map((line, i) => (
                            <p
                              key={i}
                              className="text-slate-300 text-xs sm:text-sm"
                            >
                              {line}
                            </p>
                          ))
                        ) : (
                          <p className="text-slate-300 text-xs sm:text-sm">
                            {item.content}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* WHY VISIT */}
              <Card className="bg-black/90 border-emerald-500/20 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-emerald-400" />
                    </div>
                    Schedule a Visit
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-slate-300 mb-6 text-sm sm:text-base">
                    Experience our facilities firsthand and meet our dedicated
                    team. We welcome you to visit our school and see how we can
                    support your child's journey.
                  </p>

                  <Button className="w-full group">
                    Book a Visit
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>

              {/* WHY CONTACT */}
              <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
                      <Users className="h-5 w-5 text-emerald-400" />
                    </div>
                    Why Reach Out?
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3">
                    {contactContent.whyContact.map((reason, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-300 text-xs sm:text-sm">
                          {reason}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section ref={mapRef} className="py-16 sm:py-20 lg:py-24 bg-slate-800/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isMapInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Find Us Here
            </h2>
            <p className="text-slate-300 max-w-3xl mx-auto text-sm sm:text-base px-4">
              Located in the heart of Chennai, our school is easily accessible
              and provides a safe, nurturing environment for learning and
              growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isMapInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50"
          >
            <iframe
              src={contactContent.map.embedUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vruksh Special School Location"
              className="w-full"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// "use client";

// import type React from "react";

// import { motion, useInView } from "framer-motion";
// import { useRef, useState, useEffect } from "react";
// import {
//   MapPin,
//   Send,
//   ArrowRight,
//   Calendar,
//   Users,
//   CheckCircle,
//   Phone,
//   Mail,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { PageHeader } from "@/components/page-header";

// // API KEY
// const GOOGLE_MAPS_API_KEY = "AIzaSyBFL5ROAcm2BPAorpTXn9uGdyjuM-rwywQ";

// // Content
// const contactContent = {
//   hero: {
//     subtitle:
//       "We’re here to support you. Reach out to Vruksh Special School for admissions, programs, or any queries.",
//     quickContact: [
//       {
//         icon: Phone,
//         title: "Call Us",
//         value: "9444487829 / 9445326187",
//       },
//       {
//         icon: Mail,
//         title: "Email Us",
//         value: "vrukshspecialschool@gmail.com / shannesh@gmail.com",
//       },
//       {
//         icon: MapPin,
//         title: "Visit Us",
//         value:
//           "Plot No.12, 3rd Street, Shanthinikethan Colony, Madambakkam, Chennai – 600126",
//       },
//     ],
//   },

//   form: {
//     title: "Send Us a Message",
//     description:
//       "Have questions or need assistance? Fill out the form and our team will get back to you shortly.",
//     subjects: [
//       { label: "General Inquiry", value: "General Inquiry" },
//       { label: "Admissions", value: "Admissions" },
//       { label: "Programs & Services", value: "Programs & Services" },
//       { label: "Support & Volunteering", value: "Support & Volunteering" },
//       { label: "Other", value: "Other" },
//     ],
//   },

//   contactInfo: {
//     items: [
//       {
//         icon: MapPin,
//         title: "Our Location",
//         content: [
//           "Plot No.12, 3rd Street, Shanthinikethan Colony,",
//           "Madambakkam, Chennai – 600126",
//         ],
//       },
//       {
//         icon: Phone,
//         title: "Phone Numbers",
//         content: ["9444487829", "9445326187"],
//       },
//       {
//         icon: Mail,
//         title: "Email Addresses",
//         content: [
//           "vrukshspecialschool@gmail.com",
//           "shannesh@gmail.com",
//         ],
//       },
//       {
//         icon: Send,
//         title: "Website",
//         content: "vrukshspecialschool.org",
//       },
//     ],
//   },

//   whyContact: [
//     "Learn more about our programs and facilities.",
//     "Get guidance on admissions and support services.",
//     "Schedule a school visit to interact with our team.",
//     "Understand how we can support your child's unique needs.",
//   ],
// };

// export default function ContactPage() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const heroRef = useRef(null);
//   const formRef = useRef(null);
//   const mapRef = useRef(null);

//   const isHeroInView = useInView(heroRef, { once: true });
//   const isFormInView = useInView(formRef, { once: true, margin: "-100px" });
//   const isMapInView = useInView(mapRef, { once: true, margin: "-100px" });

//   // GOOGLE MAP INITIALIZATION
//   useEffect(() => {
//     const loadScript = () => {
//       const existing = document.getElementById("gmaps-script");

//       if (!existing) {
//         const script = document.createElement("script");
//         script.id = "gmaps-script";
//         script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=initVrukshMap`;
//         script.async = true;
//         script.defer = true;
//         document.body.appendChild(script);
//       }
//     };

//     loadScript();

//     // global callback
//     (window as any).initVrukshMap = () => {
//       const position = { lat: 12.98766, lng: 80.14293 };

//       const map = new (window as any).google.maps.Map(document.getElementById("vruksh-map"), {
//         zoom: 17,
//         center: position,
//         mapId: "DEMO_MAP_ID",
//       });

//       new (window as any).google.maps.Marker({
//         position,
//         map,
//         title: "Vruksh Special School",
//         icon: {
//           url: "/vruksh-logo.png",
//           scaledSize: new (window as any).google.maps.Size(65, 65),
//         },
//       });
//     };
//   }, []);

//   // FORM HANDLING
//   const handleInputChange = (
//     e: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >
//   ) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     await new Promise((resolve) => setTimeout(resolve, 2000));

//     setIsSubmitting(false);
//     setFormData({
//       name: "",
//       email: "",
//       phone: "",
//       subject: "",
//       message: "",
//     });

//     alert("Thank you for your message! We'll get back to you soon.");
//   };

//   return (
//     <div className="min-h-screen bg-slate-800/10 overflow-hidden">
//       {/* HERO */}
//       <section
//         ref={heroRef}
//         className="relative pt-20 sm:pt-32 pb-16 sm:pb-20 overflow-hidden"
//       >
//         <div className="container mx-auto px-4 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center max-w-5xl mx-auto"
//           >
//             <PageHeader
//               heading="Ready to Connect with Vruksh Special School?"
//               subheading={contactContent.hero.subtitle}
//               gradient
//             />

//             <motion.div
//               className="grid sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 max-w-4xl mx-auto"
//               initial={{ opacity: 0, y: 30 }}
//               animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.8, delay: 0.6 }}
//             >
//               {contactContent.hero.quickContact.map((contact, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
//                   transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
//                 >
//                   <Card className="bg-black/90 backdrop-blur-sm border-slate-700/50 card-hover group cursor-pointer hover:border-emerald-500/50 transition-all duration-300">
//                     <CardContent className="p-4 sm:p-6 text-center">
//                       <div className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
//                         <contact.icon className="w-6 sm:w-8 h-6 sm:h-8 text-emerald-400" />
//                       </div>
//                       <h3 className="font-semibold text-white mb-2 text-sm sm:text-base">
//                         {contact.title}
//                       </h3>
//                       <p className="text-slate-300 text-xs sm:text-sm">
//                         {contact.value}
//                       </p>
//                     </CardContent>
//                   </Card>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* FORM + INFO */}
//       <section
//         ref={formRef}
//         className="py-16 sm:py-20 lg:py-24 relative bg-slate-800/20"
//       >
//         <div className="container mx-auto px-4">
//           <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
//             {/* CONTACT FORM */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.8 }}
//             >
//               <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
//                 <CardHeader className="pb-6">
//                   <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl text-white">
//                     {contactContent.form.title}
//                   </CardTitle>
//                   <p className="text-slate-300 text-sm sm:text-base">
//                     {contactContent.form.description}
//                   </p>
//                 </CardHeader>

//                 <CardContent>
//                   <form onSubmit={handleSubmit} className="space-y-6">
//                     <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
//                       <div className="space-y-2">
//                         <label
//                           htmlFor="name"
//                           className="text-sm font-medium text-slate-300"
//                         >
//                           Full Name *
//                         </label>
//                         <Input
//                           id="name"
//                           name="name"
//                           value={formData.name}
//                           onChange={handleInputChange}
//                           placeholder="Your full name"
//                           required
//                           className="bg-slate-700/50 border-slate-600 text-white"
//                         />
//                       </div>

//                       <div className="space-y-2">
//                         <label
//                           htmlFor="email"
//                           className="text-sm font-medium text-slate-300"
//                         >
//                           Email Address *
//                         </label>
//                         <Input
//                           id="email"
//                           name="email"
//                           type="email"
//                           value={formData.email}
//                           onChange={handleInputChange}
//                           required
//                           placeholder="your.email@example.com"
//                           className="bg-slate-700/50 border-slate-600 text-white"
//                         />
//                       </div>
//                     </div>

//                     <div className="space-y-2">
//                       <label
//                         htmlFor="phone"
//                         className="text-sm font-medium text-slate-300"
//                       >
//                         Phone Number
//                       </label>
//                       <Input
//                         id="phone"
//                         name="phone"
//                         type="tel"
//                         value={formData.phone}
//                         onChange={handleInputChange}
//                         placeholder="9444487829"
//                         className="bg-slate-700/50 border-slate-600 text-white"
//                       />
//                     </div>

//                     <div className="space-y-2">
//                       <label
//                         htmlFor="subject"
//                         className="text-sm font-medium text-slate-300"
//                       >
//                         Subject *
//                       </label>
//                       <select
//                         id="subject"
//                         name="subject"
//                         value={formData.subject}
//                         onChange={handleInputChange}
//                         required
//                         className="w-full h-12 px-3 rounded-lg bg-slate-700/50 border border-slate-600 text-white"
//                       >
//                         <option value="">Select inquiry type</option>
//                         {contactContent.form.subjects.map((sub, index) => (
//                           <option key={index} value={sub.value}>
//                             {sub.label}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div className="space-y-2">
//                       <label
//                         htmlFor="message"
//                         className="text-sm font-medium text-slate-300"
//                       >
//                         Message *
//                       </label>
//                       <Textarea
//                         id="message"
//                         name="message"
//                         value={formData.message}
//                         onChange={handleInputChange}
//                         placeholder="Tell us how we can help you..."
//                         required
//                         rows={6}
//                         className="bg-slate-700/50 border-slate-600 text-white resize-none"
//                       />
//                     </div>

//                     <Button
//                       type="submit"
//                       disabled={isSubmitting}
//                       className="w-full group h-12"
//                     >
//                       {isSubmitting ? (
//                         <>
//                           <div className="w-5 h-5 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                           Sending Message...
//                         </>
//                       ) : (
//                         <>
//                           Send Message
//                           <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
//                         </>
//                       )}
//                     </Button>
//                   </form>
//                 </CardContent>
//               </Card>
//             </motion.div>

//             {/* CONTACT INFO */}
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.8 }}
//               className="space-y-6 sm:space-y-8"
//             >
//               <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm">
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
//                     Contact Information
//                   </CardTitle>
//                 </CardHeader>

//                 <CardContent className="space-y-6">
//                   {contactContent.contactInfo.items.map((item, index) => (
//                     <div key={index} className="flex items-start gap-4">
//                       <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex-shrink-0">
//                         <item.icon className="h-5 w-5 text-emerald-400" />
//                       </div>

//                       <div>
//                         <h3 className="text-white font-medium mb-1 text-sm sm:text-base">
//                           {item.title}
//                         </h3>

//                         {Array.isArray(item.content) ? (
//                           item.content.map((line, i) => (
//                             <p
//                               key={i}
//                               className="text-slate-300 text-xs sm:text-sm"
//                             >
//                               {line}
//                             </p>
//                           ))
//                         ) : (
//                           <p className="text-slate-300 text-xs sm:text-sm">
//                             {item.content}
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   ))}
//                 </CardContent>
//               </Card>

//               {/* WHY VISIT */}
//               <Card className="bg-black/90 border-emerald-500/20 backdrop-blur-sm">
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
//                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
//                       <Calendar className="h-5 w-5 text-emerald-400" />
//                     </div>
//                     Schedule a Visit
//                   </CardTitle>
//                 </CardHeader>

//                 <CardContent>
//                   <p className="text-slate-300 mb-6 text-sm sm:text-base">
//                     Experience our facilities firsthand and meet our dedicated
//                     team. We welcome you to visit our school and see how we can
//                     support your child's journey.
//                   </p>

//                   <Button className="w-full group">
//                     Book a Visit
//                     <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
//                   </Button>
//                 </CardContent>
//               </Card>

//               {/* WHY CONTACT */}
//               <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm">
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
//                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
//                       <Users className="h-5 w-5 text-emerald-400" />
//                     </div>
//                     Why Reach Out?
//                   </CardTitle>
//                 </CardHeader>

//                 <CardContent>
//                   <ul className="space-y-3">
//                     {contactContent.whyContact.map((reason, index) => (
//                       <li key={index} className="flex items-start gap-3">
//                         <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
//                         <span className="text-slate-300 text-xs sm:text-sm">
//                           {reason}
//                         </span>
//                       </li>
//                     ))}
//                   </ul>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* MAP SECTION */}
//       <section
//         ref={mapRef}
//         className="py-16 sm:py-20 lg:py-24 bg-slate-800/30"
//       >
//         <div className="container mx-auto px-4">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isMapInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-8 sm:mb-12"
//           >
//             <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
//               Find Us Here
//             </h2>
//             <p className="text-slate-300 max-w-3xl mx-auto text-sm sm:text-base px-4">
//               Located in the heart of Chennai, our school is easily accessible
//               and provides a safe, nurturing environment for learning and growth.
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={isMapInView ? { opacity: 1, scale: 1 } : {}}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50"
//           >
//             <div id="vruksh-map" className="w-full h-[450px]" />
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// }

// // Required to avoid TypeScript error
// declare global {
//   interface Window {
//     initVrukshMap: () => void;
//     google: any;
//   }
// }
