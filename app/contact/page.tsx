// // // // // "use client";

// // // // // import type React from "react";

// // // // // import { motion, useInView } from "framer-motion";
// // // // // import { useRef, useState } from "react";
// // // // // import {
// // // // //   MapPin,
// // // // //   Send,
// // // // //   ArrowRight,
// // // // //   MessageSquare,
// // // // //   Calendar,
// // // // //   Users,
// // // // //   CheckCircle,
// // // // //   Phone,
// // // // //   Mail,
// // // // // } from "lucide-react";

// // // // // import { Button } from "@/components/ui/button";
// // // // // import { Input } from "@/components/ui/input";
// // // // // import { Textarea } from "@/components/ui/textarea";
// // // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // // import { PageHeader } from "@/components/page-header";

// // // // // // ✅ REPLACED ALL CONTENT HERE — NO DESIGN CHANGES
// // // // // const contactContent = {
// // // // //   hero: {
// // // // //     subtitle:
// // // // //       "We’re here to support you. Reach out to Vruksh Special School for admissions, programs, or any queries.",
// // // // //     quickContact: [
// // // // //       {
// // // // //         icon: Phone,
// // // // //         title: "Call Us",
// // // // //         value: "9444487829 / 9445326187",
// // // // //       },
// // // // //       {
// // // // //         icon: Mail,
// // // // //         title: "Email Us",
// // // // //         value: "vrukshspecialschool@gmail.com / shannesh@gmail.com",
// // // // //       },
// // // // //       {
// // // // //         icon: MapPin,
// // // // //         title: "Visit Us",
// // // // //         value:
// // // // //           "Plot No.12, 3rd Street, Shanthinikethan Colony, Madambakkam, Chennai – 600126",
// // // // //       },
// // // // //     ],
// // // // //   },

// // // // //   form: {
// // // // //     title: "Send Us a Message",
// // // // //     description:
// // // // //       "Have questions or need assistance? Fill out the form and our team will get back to you shortly.",
// // // // //     subjects: [
// // // // //       { label: "General Inquiry", value: "General Inquiry" },
// // // // //       { label: "Admissions", value: "Admissions" },
// // // // //       { label: "Programs & Services", value: "Programs & Services" },
// // // // //       { label: "Support & Volunteering", value: "Support & Volunteering" },
// // // // //       { label: "Other", value: "Other" },
// // // // //     ],
// // // // //   },

// // // // //   contactInfo: {
// // // // //     items: [
// // // // //       {
// // // // //         icon: MapPin,
// // // // //         title: "Our Location",
// // // // //         content: [
// // // // //           "Plot No.12, 3rd Street, Shanthinikethan Colony,",
// // // // //           "Madambakkam, Chennai – 600126",
// // // // //         ],
// // // // //       },
// // // // //       {
// // // // //         icon: Phone,
// // // // //         title: "Phone Numbers",
// // // // //         content: ["9444487829", "9445326187"],
// // // // //       },
// // // // //       {
// // // // //         icon: Mail,
// // // // //         title: "Email Addresses",
// // // // //         content: ["vrukshspecialschool@gmail.com", "shannesh@gmail.com"],
// // // // //       },
// // // // //       {
// // // // //         icon: Send,
// // // // //         title: "Website",
// // // // //         content: "vrukshspecialschool.org",
// // // // //       },
// // // // //     ],
// // // // //   },

// // // // //   whyContact: [
// // // // //     "Learn more about our programs and facilities.",
// // // // //     "Get guidance on admissions and support services.",
// // // // //     "Schedule a school visit to interact with our team.",
// // // // //     "Understand how we can support your child's unique needs.",
// // // // //   ],

// // // // //   map: {
// // // // //     embedUrl:
// // // // //       "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7774.325127934843!2d80.14293!3d12.98766!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f596cf93715f%3A0x6a3f70831cf8ed52!2sPlot%20No.12%2C%203rd%20Street%2C%20Shanthinikethan%20Colony%2C%20Madambakkam%2C%20Chennai%20600126!5e0!3m2!1sen!2sin!4v1733900300000!5m2!1sen!2sin",
// // // // //   },
// // // // // };

// // // // // export default function ContactPage() {
// // // // //   const [formData, setFormData] = useState({
// // // // //     name: "",
// // // // //     email: "",
// // // // //     phone: "",
// // // // //     subject: "",
// // // // //     message: "",
// // // // //   });
// // // // //   const [isSubmitting, setIsSubmitting] = useState(false);

// // // // //   const heroRef = useRef(null);
// // // // //   const formRef = useRef(null);
// // // // //   const mapRef = useRef(null);

// // // // //   const isHeroInView = useInView(heroRef, { once: true });
// // // // //   const isFormInView = useInView(formRef, { once: true, margin: "-100px" });
// // // // //   const isMapInView = useInView(mapRef, { once: true, margin: "-100px" });

// // // // //   const handleInputChange = (
// // // // //     e: React.ChangeEvent<
// // // // //       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
// // // // //     >
// // // // //   ) => {
// // // // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // // // //   };

// // // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // // //     e.preventDefault();
// // // // //     setIsSubmitting(true);

// // // // //     await new Promise((resolve) => setTimeout(resolve, 2000));

// // // // //     setIsSubmitting(false);
// // // // //     setFormData({
// // // // //       name: "",
// // // // //       email: "",
// // // // //       phone: "",
// // // // //       subject: "",
// // // // //       message: "",
// // // // //     });

// // // // //     alert("Thank you for your message! We'll get back to you soon.");
// // // // //   };

// // // // //   return (
// // // // //     <div className="min-h-screen bg-slate-800/10 overflow-hidden pt-10 md:pt-0">
// // // // //       {/* HERO SECTION */}
// // // // //       <section
// // // // //         ref={heroRef}
// // // // //         className="relative pt-20 sm:pt-32 pb-16 sm:pb-20 overflow-hidden"
// // // // //       >
// // // // //         <div className="container mx-auto px-4 relative z-10">
// // // // //           <motion.div
// // // // //             initial={{ opacity: 0, y: 50 }}
// // // // //             animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // // // //             transition={{ duration: 0.8 }}
// // // // //             className="text-center max-w-5xl mx-auto"
// // // // //           >
// // // // //             <PageHeader
// // // // //               heading="Ready to Connect with Vruksh Special School?"
// // // // //               subheading={contactContent.hero.subtitle}
// // // // //               gradient
// // // // //             />

// // // // //             <motion.div
// // // // //               className="grid sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 max-w-4xl mx-auto"
// // // // //               initial={{ opacity: 0, y: 30 }}
// // // // //               animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // // // //               transition={{ duration: 0.8, delay: 0.6 }}
// // // // //             >
// // // // //               {contactContent.hero.quickContact.map((contact, index) => (
// // // // //                 <motion.div
// // // // //                   key={index}
// // // // //                   initial={{ opacity: 0, y: 20 }}
// // // // //                   animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // // // //                   transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
// // // // //                 >
// // // // //                   <Card className="bg-black/90 backdrop-blur-sm border-slate-700/50 card-hover group cursor-pointer hover:border-emerald-500/50 transition-all duration-300">
// // // // //                     <CardContent className="p-4 sm:p-6 text-center">
// // // // //                       <div className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
// // // // //                         <contact.icon className="w-6 sm:w-8 h-6 sm:h-8 text-emerald-400" />
// // // // //                       </div>
// // // // //                       <h3 className="font-semibold text-white mb-2 text-sm sm:text-base">
// // // // //                         {contact.title}
// // // // //                       </h3>
// // // // //                       <p className="text-slate-300 text-xs sm:text-sm">
// // // // //                         {contact.value}
// // // // //                       </p>
// // // // //                     </CardContent>
// // // // //                   </Card>
// // // // //                 </motion.div>
// // // // //               ))}
// // // // //             </motion.div>
// // // // //           </motion.div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* FORM + INFO SECTION */}
// // // // //       <section
// // // // //         ref={formRef}
// // // // //         className="py-16 sm:py-20 lg:py-24 relative bg-slate-800/20"
// // // // //       >
// // // // //         <div className="container mx-auto px-4">
// // // // //           <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
// // // // //             {/* CONTACT FORM */}
// // // // //             <motion.div
// // // // //               initial={{ opacity: 0, x: -50 }}
// // // // //               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
// // // // //               transition={{ duration: 0.8 }}
// // // // //             >
// // // // //               <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
// // // // //                 <CardHeader className="pb-6">
// // // // //                   <CardTitle className="flex  items-center gap-3 text-xl sm:text-2xl text-white">
// // // // //                     {contactContent.form.title}
// // // // //                   </CardTitle>
// // // // //                   <p className="text-slate-300 text-sm sm:text-base">
// // // // //                     {contactContent.form.description}
// // // // //                   </p>
// // // // //                 </CardHeader>

// // // // //                 <CardContent>
// // // // //                   <form onSubmit={handleSubmit} className="space-y-6">
// // // // //                     <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
// // // // //                       <div className="space-y-2">
// // // // //                         <label
// // // // //                           htmlFor="name"
// // // // //                           className="text-sm font-medium text-slate-300"
// // // // //                         >
// // // // //                           Full Name *
// // // // //                         </label>
// // // // //                         <Input
// // // // //                           id="name"
// // // // //                           name="name"
// // // // //                           value={formData.name}
// // // // //                           onChange={handleInputChange}
// // // // //                           placeholder="Your full name"
// // // // //                           required
// // // // //                           className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 h-12"
// // // // //                         />
// // // // //                       </div>

// // // // //                       <div className="space-y-2">
// // // // //                         <label
// // // // //                           htmlFor="email"
// // // // //                           className="text-sm font-medium text-slate-300"
// // // // //                         >
// // // // //                           Email Address *
// // // // //                         </label>
// // // // //                         <Input
// // // // //                           id="email"
// // // // //                           name="email"
// // // // //                           type="email"
// // // // //                           value={formData.email}
// // // // //                           onChange={handleInputChange}
// // // // //                           required
// // // // //                           placeholder="your.email@example.com"
// // // // //                           className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 h-12"
// // // // //                         />
// // // // //                       </div>
// // // // //                     </div>

// // // // //                     <div className="space-y-2">
// // // // //                       <label
// // // // //                         htmlFor="phone"
// // // // //                         className="text-sm font-medium text-slate-300"
// // // // //                       >
// // // // //                         Phone Number
// // // // //                       </label>
// // // // //                       <Input
// // // // //                         id="phone"
// // // // //                         name="phone"
// // // // //                         type="tel"
// // // // //                         value={formData.phone}
// // // // //                         onChange={handleInputChange}
// // // // //                         placeholder="9444487829"
// // // // //                         className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 h-12"
// // // // //                       />
// // // // //                     </div>

// // // // //                     <div className="space-y-2">
// // // // //                       <label
// // // // //                         htmlFor="subject"
// // // // //                         className="text-sm font-medium text-slate-300"
// // // // //                       >
// // // // //                         Subject *
// // // // //                       </label>
// // // // //                       <select
// // // // //                         id="subject"
// // // // //                         name="subject"
// // // // //                         value={formData.subject}
// // // // //                         onChange={handleInputChange}
// // // // //                         required
// // // // //                         className="w-full h-12 px-3 rounded-lg bg-slate-700/50 border border-slate-600 text-white focus:border-emerald-500"
// // // // //                       >
// // // // //                         <option value="">Select inquiry type</option>
// // // // //                         {contactContent.form.subjects.map((sub, index) => (
// // // // //                           <option key={index} value={sub.value}>
// // // // //                             {sub.label}
// // // // //                           </option>
// // // // //                         ))}
// // // // //                       </select>
// // // // //                     </div>

// // // // //                     <div className="space-y-2">
// // // // //                       <label
// // // // //                         htmlFor="message"
// // // // //                         className="text-sm font-medium text-slate-300"
// // // // //                       >
// // // // //                         Message *
// // // // //                       </label>
// // // // //                       <Textarea
// // // // //                         id="message"
// // // // //                         name="message"
// // // // //                         value={formData.message}
// // // // //                         onChange={handleInputChange}
// // // // //                         placeholder="Tell us how we can help you..."
// // // // //                         required
// // // // //                         rows={6}
// // // // //                         className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 resize-none"
// // // // //                       />
// // // // //                     </div>

// // // // //                     <Button
// // // // //                       type="submit"
// // // // //                       disabled={isSubmitting}
// // // // //                       className="w-full group h-12"
// // // // //                     >
// // // // //                       {isSubmitting ? (
// // // // //                         <>
// // // // //                           <div className="w-5 h-5 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
// // // // //                           Sending Message...
// // // // //                         </>
// // // // //                       ) : (
// // // // //                         <>
// // // // //                           Send Message
// // // // //                           <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
// // // // //                         </>
// // // // //                       )}
// // // // //                     </Button>
// // // // //                   </form>
// // // // //                 </CardContent>
// // // // //               </Card>
// // // // //             </motion.div>

// // // // //             {/* CONTACT INFORMATION */}
// // // // //             <motion.div
// // // // //               initial={{ opacity: 0, x: 50 }}
// // // // //               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
// // // // //               transition={{ duration: 0.8, delay: 0.2 }}
// // // // //               className="space-y-6 sm:space-y-8"
// // // // //             >
// // // // //               <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
// // // // //                 <CardHeader>
// // // // //                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
// // // // //                     Contact Information
// // // // //                   </CardTitle>
// // // // //                 </CardHeader>

// // // // //                 <CardContent className="space-y-6">
// // // // //                   {contactContent.contactInfo.items.map((item, index) => (
// // // // //                     <div key={index} className="flex items-start gap-4">
// // // // //                       <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex-shrink-0">
// // // // //                         <item.icon className="h-5 w-5 text-emerald-400" />
// // // // //                       </div>

// // // // //                       <div>
// // // // //                         <h3 className="text-white font-medium mb-1 text-sm sm:text-base">
// // // // //                           {item.title}
// // // // //                         </h3>

// // // // //                         {Array.isArray(item.content) ? (
// // // // //                           item.content.map((line, i) => (
// // // // //                             <p
// // // // //                               key={i}
// // // // //                               className="text-slate-300 text-xs sm:text-sm"
// // // // //                             >
// // // // //                               {line}
// // // // //                             </p>
// // // // //                           ))
// // // // //                         ) : (
// // // // //                           <p className="text-slate-300 text-xs sm:text-sm">
// // // // //                             {item.content}
// // // // //                           </p>
// // // // //                         )}
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   ))}
// // // // //                 </CardContent>
// // // // //               </Card>

// // // // //               {/* WHY VISIT */}
// // // // //               <Card className="bg-black/90 border-emerald-500/20 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
// // // // //                 <CardHeader>
// // // // //                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
// // // // //                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
// // // // //                       <Calendar className="h-5 w-5 text-emerald-400" />
// // // // //                     </div>
// // // // //                     Schedule a Visit
// // // // //                   </CardTitle>
// // // // //                 </CardHeader>

// // // // //                 <CardContent>
// // // // //                   <p className="text-slate-300 mb-6 text-sm sm:text-base">
// // // // //                     Experience our facilities firsthand and meet our dedicated
// // // // //                     team. We welcome you to visit our school and see how we can
// // // // //                     support your child's journey.
// // // // //                   </p>

// // // // //                   <Button className="w-full group">
// // // // //                     Book a Visit
// // // // //                     <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
// // // // //                   </Button>
// // // // //                 </CardContent>
// // // // //               </Card>

// // // // //               {/* WHY CONTACT */}
// // // // //               <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
// // // // //                 <CardHeader>
// // // // //                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
// // // // //                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
// // // // //                       <Users className="h-5 w-5 text-emerald-400" />
// // // // //                     </div>
// // // // //                     Why Reach Out?
// // // // //                   </CardTitle>
// // // // //                 </CardHeader>

// // // // //                 <CardContent>
// // // // //                   <ul className="space-y-3">
// // // // //                     {contactContent.whyContact.map((reason, index) => (
// // // // //                       <li key={index} className="flex items-start gap-3">
// // // // //                         <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
// // // // //                         <span className="text-slate-300 text-xs sm:text-sm">
// // // // //                           {reason}
// // // // //                         </span>
// // // // //                       </li>
// // // // //                     ))}
// // // // //                   </ul>
// // // // //                 </CardContent>
// // // // //               </Card>
// // // // //             </motion.div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* MAP SECTION */}
// // // // //       <section ref={mapRef} className="py-16 sm:py-20 lg:py-24 bg-slate-800/30">
// // // // //         <div className="container mx-auto px-4">
// // // // //           <motion.div
// // // // //             initial={{ opacity: 0, y: 50 }}
// // // // //             animate={isMapInView ? { opacity: 1, y: 0 } : {}}
// // // // //             transition={{ duration: 0.8 }}
// // // // //             className="text-center mb-8 sm:mb-12"
// // // // //           >
// // // // //             <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
// // // // //               Find Us Here
// // // // //             </h2>
// // // // //             <p className="text-slate-300 max-w-3xl mx-auto text-sm sm:text-base px-4">
// // // // //               Located in the heart of Chennai, our school is easily accessible
// // // // //               and provides a safe, nurturing environment for learning and
// // // // //               growth.
// // // // //             </p>
// // // // //           </motion.div>

// // // // //           <motion.div
// // // // //             initial={{ opacity: 0, scale: 0.95 }}
// // // // //             animate={isMapInView ? { opacity: 1, scale: 1 } : {}}
// // // // //             transition={{ duration: 0.8, delay: 0.2 }}
// // // // //             className="rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50"
// // // // //           >
// // // // //             <iframe
// // // // //               src={contactContent.map.embedUrl}
// // // // //               width="100%"
// // // // //               height="450"
// // // // //               style={{ border: 0 }}
// // // // //               allowFullScreen
// // // // //               loading="lazy"
// // // // //               referrerPolicy="no-referrer-when-downgrade"
// // // // //               title="Vruksh Special School Location"
// // // // //               className="w-full"
// // // // //             ></iframe>
// // // // //           </motion.div>
// // // // //         </div>
// // // // //       </section>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // // "use client";

// // // // // // import type React from "react";

// // // // // // import { motion, useInView } from "framer-motion";
// // // // // // import { useRef, useState, useEffect } from "react";
// // // // // // import {
// // // // // //   MapPin,
// // // // // //   Send,
// // // // // //   ArrowRight,
// // // // // //   Calendar,
// // // // // //   Users,
// // // // // //   CheckCircle,
// // // // // //   Phone,
// // // // // //   Mail,
// // // // // // } from "lucide-react";

// // // // // // import { Button } from "@/components/ui/button";
// // // // // // import { Input } from "@/components/ui/input";
// // // // // // import { Textarea } from "@/components/ui/textarea";
// // // // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // // // import { PageHeader } from "@/components/page-header";

// // // // // // // API KEY
// // // // // // const GOOGLE_MAPS_API_KEY = "AIzaSyBFL5ROAcm2BPAorpTXn9uGdyjuM-rwywQ";

// // // // // // // Content
// // // // // // const contactContent = {
// // // // // //   hero: {
// // // // // //     subtitle:
// // // // // //       "We’re here to support you. Reach out to Vruksh Special School for admissions, programs, or any queries.",
// // // // // //     quickContact: [
// // // // // //       {
// // // // // //         icon: Phone,
// // // // // //         title: "Call Us",
// // // // // //         value: "9444487829 / 9445326187",
// // // // // //       },
// // // // // //       {
// // // // // //         icon: Mail,
// // // // // //         title: "Email Us",
// // // // // //         value: "vrukshspecialschool@gmail.com / shannesh@gmail.com",
// // // // // //       },
// // // // // //       {
// // // // // //         icon: MapPin,
// // // // // //         title: "Visit Us",
// // // // // //         value:
// // // // // //           "Plot No.12, 3rd Street, Shanthinikethan Colony, Madambakkam, Chennai – 600126",
// // // // // //       },
// // // // // //     ],
// // // // // //   },

// // // // // //   form: {
// // // // // //     title: "Send Us a Message",
// // // // // //     description:
// // // // // //       "Have questions or need assistance? Fill out the form and our team will get back to you shortly.",
// // // // // //     subjects: [
// // // // // //       { label: "General Inquiry", value: "General Inquiry" },
// // // // // //       { label: "Admissions", value: "Admissions" },
// // // // // //       { label: "Programs & Services", value: "Programs & Services" },
// // // // // //       { label: "Support & Volunteering", value: "Support & Volunteering" },
// // // // // //       { label: "Other", value: "Other" },
// // // // // //     ],
// // // // // //   },

// // // // // //   contactInfo: {
// // // // // //     items: [
// // // // // //       {
// // // // // //         icon: MapPin,
// // // // // //         title: "Our Location",
// // // // // //         content: [
// // // // // //           "Plot No.12, 3rd Street, Shanthinikethan Colony,",
// // // // // //           "Madambakkam, Chennai – 600126",
// // // // // //         ],
// // // // // //       },
// // // // // //       {
// // // // // //         icon: Phone,
// // // // // //         title: "Phone Numbers",
// // // // // //         content: ["9444487829", "9445326187"],
// // // // // //       },
// // // // // //       {
// // // // // //         icon: Mail,
// // // // // //         title: "Email Addresses",
// // // // // //         content: [
// // // // // //           "vrukshspecialschool@gmail.com",
// // // // // //           "shannesh@gmail.com",
// // // // // //         ],
// // // // // //       },
// // // // // //       {
// // // // // //         icon: Send,
// // // // // //         title: "Website",
// // // // // //         content: "vrukshspecialschool.org",
// // // // // //       },
// // // // // //     ],
// // // // // //   },

// // // // // //   whyContact: [
// // // // // //     "Learn more about our programs and facilities.",
// // // // // //     "Get guidance on admissions and support services.",
// // // // // //     "Schedule a school visit to interact with our team.",
// // // // // //     "Understand how we can support your child's unique needs.",
// // // // // //   ],
// // // // // // };

// // // // // // export default function ContactPage() {
// // // // // //   const [formData, setFormData] = useState({
// // // // // //     name: "",
// // // // // //     email: "",
// // // // // //     phone: "",
// // // // // //     subject: "",
// // // // // //     message: "",
// // // // // //   });
// // // // // //   const [isSubmitting, setIsSubmitting] = useState(false);

// // // // // //   const heroRef = useRef(null);
// // // // // //   const formRef = useRef(null);
// // // // // //   const mapRef = useRef(null);

// // // // // //   const isHeroInView = useInView(heroRef, { once: true });
// // // // // //   const isFormInView = useInView(formRef, { once: true, margin: "-100px" });
// // // // // //   const isMapInView = useInView(mapRef, { once: true, margin: "-100px" });

// // // // // //   // GOOGLE MAP INITIALIZATION
// // // // // //   useEffect(() => {
// // // // // //     const loadScript = () => {
// // // // // //       const existing = document.getElementById("gmaps-script");

// // // // // //       if (!existing) {
// // // // // //         const script = document.createElement("script");
// // // // // //         script.id = "gmaps-script";
// // // // // //         script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=initVrukshMap`;
// // // // // //         script.async = true;
// // // // // //         script.defer = true;
// // // // // //         document.body.appendChild(script);
// // // // // //       }
// // // // // //     };

// // // // // //     loadScript();

// // // // // //     // global callback
// // // // // //     (window as any).initVrukshMap = () => {
// // // // // //       const position = { lat: 12.98766, lng: 80.14293 };

// // // // // //       const map = new (window as any).google.maps.Map(document.getElementById("vruksh-map"), {
// // // // // //         zoom: 17,
// // // // // //         center: position,
// // // // // //         mapId: "DEMO_MAP_ID",
// // // // // //       });

// // // // // //       new (window as any).google.maps.Marker({
// // // // // //         position,
// // // // // //         map,
// // // // // //         title: "Vruksh Special School",
// // // // // //         icon: {
// // // // // //           url: "/vruksh-logo.png",
// // // // // //           scaledSize: new (window as any).google.maps.Size(65, 65),
// // // // // //         },
// // // // // //       });
// // // // // //     };
// // // // // //   }, []);

// // // // // //   // FORM HANDLING
// // // // // //   const handleInputChange = (
// // // // // //     e: React.ChangeEvent<
// // // // // //       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
// // // // // //     >
// // // // // //   ) => {
// // // // // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // // // // //   };

// // // // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // // // //     e.preventDefault();
// // // // // //     setIsSubmitting(true);

// // // // // //     await new Promise((resolve) => setTimeout(resolve, 2000));

// // // // // //     setIsSubmitting(false);
// // // // // //     setFormData({
// // // // // //       name: "",
// // // // // //       email: "",
// // // // // //       phone: "",
// // // // // //       subject: "",
// // // // // //       message: "",
// // // // // //     });

// // // // // //     alert("Thank you for your message! We'll get back to you soon.");
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="min-h-screen bg-slate-800/10 overflow-hidden">
// // // // // //       {/* HERO */}
// // // // // //       <section
// // // // // //         ref={heroRef}
// // // // // //         className="relative pt-20 sm:pt-32 pb-16 sm:pb-20 overflow-hidden"
// // // // // //       >
// // // // // //         <div className="container mx-auto px-4 relative z-10">
// // // // // //           <motion.div
// // // // // //             initial={{ opacity: 0, y: 50 }}
// // // // // //             animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // // // // //             transition={{ duration: 0.8 }}
// // // // // //             className="text-center max-w-5xl mx-auto"
// // // // // //           >
// // // // // //             <PageHeader
// // // // // //               heading="Ready to Connect with Vruksh Special School?"
// // // // // //               subheading={contactContent.hero.subtitle}
// // // // // //               gradient
// // // // // //             />

// // // // // //             <motion.div
// // // // // //               className="grid sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 max-w-4xl mx-auto"
// // // // // //               initial={{ opacity: 0, y: 30 }}
// // // // // //               animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // // // // //               transition={{ duration: 0.8, delay: 0.6 }}
// // // // // //             >
// // // // // //               {contactContent.hero.quickContact.map((contact, index) => (
// // // // // //                 <motion.div
// // // // // //                   key={index}
// // // // // //                   initial={{ opacity: 0, y: 20 }}
// // // // // //                   animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // // // // //                   transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
// // // // // //                 >
// // // // // //                   <Card className="bg-black/90 backdrop-blur-sm border-slate-700/50 card-hover group cursor-pointer hover:border-emerald-500/50 transition-all duration-300">
// // // // // //                     <CardContent className="p-4 sm:p-6 text-center">
// // // // // //                       <div className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
// // // // // //                         <contact.icon className="w-6 sm:w-8 h-6 sm:h-8 text-emerald-400" />
// // // // // //                       </div>
// // // // // //                       <h3 className="font-semibold text-white mb-2 text-sm sm:text-base">
// // // // // //                         {contact.title}
// // // // // //                       </h3>
// // // // // //                       <p className="text-slate-300 text-xs sm:text-sm">
// // // // // //                         {contact.value}
// // // // // //                       </p>
// // // // // //                     </CardContent>
// // // // // //                   </Card>
// // // // // //                 </motion.div>
// // // // // //               ))}
// // // // // //             </motion.div>
// // // // // //           </motion.div>
// // // // // //         </div>
// // // // // //       </section>

// // // // // //       {/* FORM + INFO */}
// // // // // //       <section
// // // // // //         ref={formRef}
// // // // // //         className="py-16 sm:py-20 lg:py-24 relative bg-slate-800/20"
// // // // // //       >
// // // // // //         <div className="container mx-auto px-4">
// // // // // //           <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
// // // // // //             {/* CONTACT FORM */}
// // // // // //             <motion.div
// // // // // //               initial={{ opacity: 0, x: -50 }}
// // // // // //               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
// // // // // //               transition={{ duration: 0.8 }}
// // // // // //             >
// // // // // //               <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
// // // // // //                 <CardHeader className="pb-6">
// // // // // //                   <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl text-white">
// // // // // //                     {contactContent.form.title}
// // // // // //                   </CardTitle>
// // // // // //                   <p className="text-slate-300 text-sm sm:text-base">
// // // // // //                     {contactContent.form.description}
// // // // // //                   </p>
// // // // // //                 </CardHeader>

// // // // // //                 <CardContent>
// // // // // //                   <form onSubmit={handleSubmit} className="space-y-6">
// // // // // //                     <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
// // // // // //                       <div className="space-y-2">
// // // // // //                         <label
// // // // // //                           htmlFor="name"
// // // // // //                           className="text-sm font-medium text-slate-300"
// // // // // //                         >
// // // // // //                           Full Name *
// // // // // //                         </label>
// // // // // //                         <Input
// // // // // //                           id="name"
// // // // // //                           name="name"
// // // // // //                           value={formData.name}
// // // // // //                           onChange={handleInputChange}
// // // // // //                           placeholder="Your full name"
// // // // // //                           required
// // // // // //                           className="bg-slate-700/50 border-slate-600 text-white"
// // // // // //                         />
// // // // // //                       </div>

// // // // // //                       <div className="space-y-2">
// // // // // //                         <label
// // // // // //                           htmlFor="email"
// // // // // //                           className="text-sm font-medium text-slate-300"
// // // // // //                         >
// // // // // //                           Email Address *
// // // // // //                         </label>
// // // // // //                         <Input
// // // // // //                           id="email"
// // // // // //                           name="email"
// // // // // //                           type="email"
// // // // // //                           value={formData.email}
// // // // // //                           onChange={handleInputChange}
// // // // // //                           required
// // // // // //                           placeholder="your.email@example.com"
// // // // // //                           className="bg-slate-700/50 border-slate-600 text-white"
// // // // // //                         />
// // // // // //                       </div>
// // // // // //                     </div>

// // // // // //                     <div className="space-y-2">
// // // // // //                       <label
// // // // // //                         htmlFor="phone"
// // // // // //                         className="text-sm font-medium text-slate-300"
// // // // // //                       >
// // // // // //                         Phone Number
// // // // // //                       </label>
// // // // // //                       <Input
// // // // // //                         id="phone"
// // // // // //                         name="phone"
// // // // // //                         type="tel"
// // // // // //                         value={formData.phone}
// // // // // //                         onChange={handleInputChange}
// // // // // //                         placeholder="9444487829"
// // // // // //                         className="bg-slate-700/50 border-slate-600 text-white"
// // // // // //                       />
// // // // // //                     </div>

// // // // // //                     <div className="space-y-2">
// // // // // //                       <label
// // // // // //                         htmlFor="subject"
// // // // // //                         className="text-sm font-medium text-slate-300"
// // // // // //                       >
// // // // // //                         Subject *
// // // // // //                       </label>
// // // // // //                       <select
// // // // // //                         id="subject"
// // // // // //                         name="subject"
// // // // // //                         value={formData.subject}
// // // // // //                         onChange={handleInputChange}
// // // // // //                         required
// // // // // //                         className="w-full h-12 px-3 rounded-lg bg-slate-700/50 border border-slate-600 text-white"
// // // // // //                       >
// // // // // //                         <option value="">Select inquiry type</option>
// // // // // //                         {contactContent.form.subjects.map((sub, index) => (
// // // // // //                           <option key={index} value={sub.value}>
// // // // // //                             {sub.label}
// // // // // //                           </option>
// // // // // //                         ))}
// // // // // //                       </select>
// // // // // //                     </div>

// // // // // //                     <div className="space-y-2">
// // // // // //                       <label
// // // // // //                         htmlFor="message"
// // // // // //                         className="text-sm font-medium text-slate-300"
// // // // // //                       >
// // // // // //                         Message *
// // // // // //                       </label>
// // // // // //                       <Textarea
// // // // // //                         id="message"
// // // // // //                         name="message"
// // // // // //                         value={formData.message}
// // // // // //                         onChange={handleInputChange}
// // // // // //                         placeholder="Tell us how we can help you..."
// // // // // //                         required
// // // // // //                         rows={6}
// // // // // //                         className="bg-slate-700/50 border-slate-600 text-white resize-none"
// // // // // //                       />
// // // // // //                     </div>

// // // // // //                     <Button
// // // // // //                       type="submit"
// // // // // //                       disabled={isSubmitting}
// // // // // //                       className="w-full group h-12"
// // // // // //                     >
// // // // // //                       {isSubmitting ? (
// // // // // //                         <>
// // // // // //                           <div className="w-5 h-5 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
// // // // // //                           Sending Message...
// // // // // //                         </>
// // // // // //                       ) : (
// // // // // //                         <>
// // // // // //                           Send Message
// // // // // //                           <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
// // // // // //                         </>
// // // // // //                       )}
// // // // // //                     </Button>
// // // // // //                   </form>
// // // // // //                 </CardContent>
// // // // // //               </Card>
// // // // // //             </motion.div>

// // // // // //             {/* CONTACT INFO */}
// // // // // //             <motion.div
// // // // // //               initial={{ opacity: 0, x: 50 }}
// // // // // //               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
// // // // // //               transition={{ duration: 0.8 }}
// // // // // //               className="space-y-6 sm:space-y-8"
// // // // // //             >
// // // // // //               <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm">
// // // // // //                 <CardHeader>
// // // // // //                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
// // // // // //                     Contact Information
// // // // // //                   </CardTitle>
// // // // // //                 </CardHeader>

// // // // // //                 <CardContent className="space-y-6">
// // // // // //                   {contactContent.contactInfo.items.map((item, index) => (
// // // // // //                     <div key={index} className="flex items-start gap-4">
// // // // // //                       <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex-shrink-0">
// // // // // //                         <item.icon className="h-5 w-5 text-emerald-400" />
// // // // // //                       </div>

// // // // // //                       <div>
// // // // // //                         <h3 className="text-white font-medium mb-1 text-sm sm:text-base">
// // // // // //                           {item.title}
// // // // // //                         </h3>

// // // // // //                         {Array.isArray(item.content) ? (
// // // // // //                           item.content.map((line, i) => (
// // // // // //                             <p
// // // // // //                               key={i}
// // // // // //                               className="text-slate-300 text-xs sm:text-sm"
// // // // // //                             >
// // // // // //                               {line}
// // // // // //                             </p>
// // // // // //                           ))
// // // // // //                         ) : (
// // // // // //                           <p className="text-slate-300 text-xs sm:text-sm">
// // // // // //                             {item.content}
// // // // // //                           </p>
// // // // // //                         )}
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   ))}
// // // // // //                 </CardContent>
// // // // // //               </Card>

// // // // // //               {/* WHY VISIT */}
// // // // // //               <Card className="bg-black/90 border-emerald-500/20 backdrop-blur-sm">
// // // // // //                 <CardHeader>
// // // // // //                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
// // // // // //                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
// // // // // //                       <Calendar className="h-5 w-5 text-emerald-400" />
// // // // // //                     </div>
// // // // // //                     Schedule a Visit
// // // // // //                   </CardTitle>
// // // // // //                 </CardHeader>

// // // // // //                 <CardContent>
// // // // // //                   <p className="text-slate-300 mb-6 text-sm sm:text-base">
// // // // // //                     Experience our facilities firsthand and meet our dedicated
// // // // // //                     team. We welcome you to visit our school and see how we can
// // // // // //                     support your child's journey.
// // // // // //                   </p>

// // // // // //                   <Button className="w-full group">
// // // // // //                     Book a Visit
// // // // // //                     <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
// // // // // //                   </Button>
// // // // // //                 </CardContent>
// // // // // //               </Card>

// // // // // //               {/* WHY CONTACT */}
// // // // // //               <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm">
// // // // // //                 <CardHeader>
// // // // // //                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
// // // // // //                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
// // // // // //                       <Users className="h-5 w-5 text-emerald-400" />
// // // // // //                     </div>
// // // // // //                     Why Reach Out?
// // // // // //                   </CardTitle>
// // // // // //                 </CardHeader>

// // // // // //                 <CardContent>
// // // // // //                   <ul className="space-y-3">
// // // // // //                     {contactContent.whyContact.map((reason, index) => (
// // // // // //                       <li key={index} className="flex items-start gap-3">
// // // // // //                         <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
// // // // // //                         <span className="text-slate-300 text-xs sm:text-sm">
// // // // // //                           {reason}
// // // // // //                         </span>
// // // // // //                       </li>
// // // // // //                     ))}
// // // // // //                   </ul>
// // // // // //                 </CardContent>
// // // // // //               </Card>
// // // // // //             </motion.div>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </section>

// // // // // //       {/* MAP SECTION */}
// // // // // //       <section
// // // // // //         ref={mapRef}
// // // // // //         className="py-16 sm:py-20 lg:py-24 bg-slate-800/30"
// // // // // //       >
// // // // // //         <div className="container mx-auto px-4">
// // // // // //           <motion.div
// // // // // //             initial={{ opacity: 0, y: 50 }}
// // // // // //             animate={isMapInView ? { opacity: 1, y: 0 } : {}}
// // // // // //             transition={{ duration: 0.8 }}
// // // // // //             className="text-center mb-8 sm:mb-12"
// // // // // //           >
// // // // // //             <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
// // // // // //               Find Us Here
// // // // // //             </h2>
// // // // // //             <p className="text-slate-300 max-w-3xl mx-auto text-sm sm:text-base px-4">
// // // // // //               Located in the heart of Chennai, our school is easily accessible
// // // // // //               and provides a safe, nurturing environment for learning and growth.
// // // // // //             </p>
// // // // // //           </motion.div>

// // // // // //           <motion.div
// // // // // //             initial={{ opacity: 0, scale: 0.95 }}
// // // // // //             animate={isMapInView ? { opacity: 1, scale: 1 } : {}}
// // // // // //             transition={{ duration: 0.8, delay: 0.2 }}
// // // // // //             className="rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50"
// // // // // //           >
// // // // // //             <div id="vruksh-map" className="w-full h-[450px]" />
// // // // // //           </motion.div>
// // // // // //         </div>
// // // // // //       </section>
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // // Required to avoid TypeScript error
// // // // // // declare global {
// // // // // //   interface Window {
// // // // // //     initVrukshMap: () => void;
// // // // // //     google: any;
// // // // // //   }
// // // // // // }

// // // // "use client"

// // // // import type React from "react"

// // // // import { motion, useInView } from "framer-motion"
// // // // import { useRef, useState } from "react"
// // // // import { MapPin, Send, ArrowRight, Calendar, Users, CheckCircle, Phone, Mail } from "lucide-react"

// // // // import { Button } from "@/components/ui/button"
// // // // import { Input } from "@/components/ui/input"
// // // // import { Textarea } from "@/components/ui/textarea"
// // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// // // // import { PageHeader } from "@/components/page-header"

// // // // // ✅ REPLACED ALL CONTENT HERE — NO DESIGN CHANGES
// // // // const contactContent = {
// // // //   hero: {
// // // //     subtitle: "We’re here to support you. Reach out to Vruksh Special School for admissions, programs, or any queries.",
// // // //     quickContact: [
// // // //       {
// // // //         icon: Phone,
// // // //         title: "Call Us",
// // // //         value: "9444487829 / 9445326187",
// // // //       },
// // // //       {
// // // //         icon: Mail,
// // // //         title: "Email Us",
// // // //         value: "vrukshspecialschool@gmail.com / shannesh@gmail.com",
// // // //       },
// // // //       {
// // // //         icon: MapPin,
// // // //         title: "Visit Us",
// // // //         value: "Plot No.12, 3rd Street, Shanthinikethan Colony, Madambakkam, Chennai – 600126",
// // // //       },
// // // //     ],
// // // //   },

// // // //   form: {
// // // //     title: "Send Us a Message",
// // // //     description: "Have questions or need assistance? Fill out the form and our team will get back to you shortly.",
// // // //     subjects: [
// // // //       { label: "General Inquiry", value: "General Inquiry" },
// // // //       { label: "Admissions", value: "Admissions" },
// // // //       { label: "Programs & Services", value: "Programs & Services" },
// // // //       { label: "Support & Volunteering", value: "Support & Volunteering" },
// // // //       { label: "Other", value: "Other" },
// // // //     ],
// // // //   },

// // // //   contactInfo: {
// // // //     items: [
// // // //       {
// // // //         icon: MapPin,
// // // //         title: "Our Location",
// // // //         content: ["Plot No.12, 3rd Street, Shanthinikethan Colony,", "Madambakkam, Chennai – 600126"],
// // // //       },
// // // //       {
// // // //         icon: Phone,
// // // //         title: "Phone Numbers",
// // // //         content: ["9444487829", "9445326187"],
// // // //       },
// // // //       {
// // // //         icon: Mail,
// // // //         title: "Email Addresses",
// // // //         content: ["vrukshspecialschool@gmail.com", "shannesh@gmail.com"],
// // // //       },
// // // //       {
// // // //         icon: Send,
// // // //         title: "Website",
// // // //         content: "vrukshspecialschool.org",
// // // //       },
// // // //     ],
// // // //   },

// // // //   whyContact: [
// // // //     "Learn more about our programs and facilities.",
// // // //     "Get guidance on admissions and support services.",
// // // //     "Schedule a school visit to interact with our team.",
// // // //     "Understand how we can support your child's unique needs.",
// // // //   ],

// // // //   map: {
// // // //     embedUrl:
// // // //       "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7774.325127934843!2d80.14293!3d12.98766!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f596cf93715f%3A0x6a3f70831cf8ed52!2sPlot%20No.12%2C%203rd%20Street%2C%20Shanthinikethan%20Colony%2C%20Madambakkam%2C%20Chennai%20600126!5e0!3m2!1sen!2sin!4v1733900300000!5m2!1sen!2sin",
// // // //   },
// // // // }

// // // // export default function ContactPage() {
// // // //   const [formData, setFormData] = useState({
// // // //     name: "",
// // // //     email: "",
// // // //     phone: "",
// // // //     subject: "",
// // // //     message: "",
// // // //   })
// // // //   const [isSubmitting, setIsSubmitting] = useState(false)

// // // //   const heroRef = useRef(null)
// // // //   const formRef = useRef(null)
// // // //   const mapRef = useRef(null)

// // // //   const isHeroInView = useInView(heroRef, { once: true })
// // // //   const isFormInView = useInView(formRef, { once: true, margin: "-100px" })
// // // //   const isMapInView = useInView(mapRef, { once: true, margin: "-100px" })

// // // //   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
// // // //     setFormData({ ...formData, [e.target.name]: e.target.value })
// // // //   }

// // // //   const handleSubmit = async (e: React.FormEvent) => {
// // // //     e.preventDefault()
// // // //     setIsSubmitting(true)

// // // //     await new Promise((resolve) => setTimeout(resolve, 2000))

// // // //     setIsSubmitting(false)
// // // //     setFormData({
// // // //       name: "",
// // // //       email: "",
// // // //       phone: "",
// // // //       subject: "",
// // // //       message: "",
// // // //     })

// // // //     alert("Thank you for your message! We'll get back to you soon.")
// // // //   }

// // // //   return (
// // // //     <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 overflow-hidden pt-10 md:pt-0">
// // // //       {/* HERO SECTION */}
// // // //       <section ref={heroRef} className="relative pt-20 sm:pt-32 pb-16 sm:pb-20 overflow-hidden">
// // // //         <div className="container mx-auto px-4 relative z-10">
// // // //           <motion.div
// // // //             initial={{ opacity: 0, y: 50 }}
// // // //             animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // // //             transition={{ duration: 0.8 }}
// // // //             className="text-center max-w-5xl mx-auto"
// // // //           >
// // // //             <PageHeader
// // // //               heading="Ready to Connect with Vruksh Special School?"
// // // //               subheading={contactContent.hero.subtitle}
// // // //               gradient
// // // //             />

// // // //             <motion.div
// // // //               className="grid sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 max-w-4xl mx-auto"
// // // //               initial={{ opacity: 0, y: 30 }}
// // // //               animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // // //               transition={{ duration: 0.8, delay: 0.6 }}
// // // //             >
// // // //               {contactContent.hero.quickContact.map((contact, index) => (
// // // //                 <motion.div
// // // //                   key={index}
// // // //                   initial={{ opacity: 0, y: 20 }}
// // // //                   animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // // //                   transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
// // // //                 >
// // // //                   <Card className="bg-white backdrop-blur-sm border-2 border-emerald-100 card-hover group cursor-pointer hover:border-emerald-400 hover:shadow-xl transition-all duration-300">
// // // //                     <CardContent className="p-4 sm:p-6 text-center">
// // // //                       <div className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-2xl bg-gradient-to-br from-emerald-100 to-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform">
// // // //                         <contact.icon className="w-6 sm:w-8 h-6 sm:h-8 text-emerald-600" />
// // // //                       </div>
// // // //                       <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">{contact.title}</h3>
// // // //                       <p className="text-gray-600 text-xs sm:text-sm">{contact.value}</p>
// // // //                     </CardContent>
// // // //                   </Card>
// // // //                 </motion.div>
// // // //               ))}
// // // //             </motion.div>
// // // //           </motion.div>
// // // //         </div>
// // // //       </section>

// // // //       {/* FORM + INFO SECTION */}
// // // //       <section ref={formRef} className="py-16 sm:py-20 lg:py-24 relative bg-blue-50/30">
// // // //         <div className="container mx-auto px-4">
// // // //           <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
// // // //             {/* CONTACT FORM */}
// // // //             <motion.div
// // // //               initial={{ opacity: 0, x: -50 }}
// // // //               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
// // // //               transition={{ duration: 0.8 }}
// // // //             >
// // // //               <Card className="bg-white border-2 border-emerald-100 backdrop-blur-sm hover:border-emerald-300 hover:shadow-xl transition-all duration-300">
// // // //                 <CardHeader className="pb-6">
// // // //                   <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl text-gray-900">
// // // //                     {contactContent.form.title}
// // // //                   </CardTitle>
// // // //                   <p className="text-gray-600 text-sm sm:text-base">{contactContent.form.description}</p>
// // // //                 </CardHeader>

// // // //                 <CardContent>
// // // //                   <form onSubmit={handleSubmit} className="space-y-6">
// // // //                     <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
// // // //                       <div className="space-y-2">
// // // //                         <label htmlFor="name" className="text-sm font-medium text-gray-700">
// // // //                           Full Name *
// // // //                         </label>
// // // //                         <Input
// // // //                           id="name"
// // // //                           name="name"
// // // //                           value={formData.name}
// // // //                           onChange={handleInputChange}
// // // //                           placeholder="Your full name"
// // // //                           required
// // // //                           className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:ring-emerald-500 h-12"
// // // //                         />
// // // //                       </div>

// // // //                       <div className="space-y-2">
// // // //                         <label htmlFor="email" className="text-sm font-medium text-gray-700">
// // // //                           Email Address *
// // // //                         </label>
// // // //                         <Input
// // // //                           id="email"
// // // //                           name="email"
// // // //                           type="email"
// // // //                           value={formData.email}
// // // //                           onChange={handleInputChange}
// // // //                           required
// // // //                           placeholder="your.email@example.com"
// // // //                           className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:ring-emerald-500 h-12"
// // // //                         />
// // // //                       </div>
// // // //                     </div>

// // // //                     <div className="space-y-2">
// // // //                       <label htmlFor="phone" className="text-sm font-medium text-gray-700">
// // // //                         Phone Number
// // // //                       </label>
// // // //                       <Input
// // // //                         id="phone"
// // // //                         name="phone"
// // // //                         type="tel"
// // // //                         value={formData.phone}
// // // //                         onChange={handleInputChange}
// // // //                         placeholder="9444487829"
// // // //                         className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:ring-emerald-500 h-12"
// // // //                       />
// // // //                     </div>

// // // //                     <div className="space-y-2">
// // // //                       <label htmlFor="subject" className="text-sm font-medium text-gray-700">
// // // //                         Subject *
// // // //                       </label>
// // // //                       <select
// // // //                         id="subject"
// // // //                         name="subject"
// // // //                         value={formData.subject}
// // // //                         onChange={handleInputChange}
// // // //                         required
// // // //                         className="w-full h-12 px-3 rounded-lg bg-gray-50 border border-gray-300 text-gray-900 focus:border-emerald-500 focus:ring-emerald-500"
// // // //                       >
// // // //                         <option value="">Select inquiry type</option>
// // // //                         {contactContent.form.subjects.map((sub, index) => (
// // // //                           <option key={index} value={sub.value}>
// // // //                             {sub.label}
// // // //                           </option>
// // // //                         ))}
// // // //                       </select>
// // // //                     </div>

// // // //                     <div className="space-y-2">
// // // //                       <label htmlFor="message" className="text-sm font-medium text-gray-700">
// // // //                         Message *
// // // //                       </label>
// // // //                       <Textarea
// // // //                         id="message"
// // // //                         name="message"
// // // //                         value={formData.message}
// // // //                         onChange={handleInputChange}
// // // //                         placeholder="Tell us how we can help you..."
// // // //                         required
// // // //                         rows={6}
// // // //                         className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:ring-emerald-500 resize-none"
// // // //                       />
// // // //                     </div>

// // // //                     <Button type="submit" disabled={isSubmitting} className="w-full group h-12">
// // // //                       {isSubmitting ? (
// // // //                         <>
// // // //                           <div className="w-5 h-5 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
// // // //                           Sending Message...
// // // //                         </>
// // // //                       ) : (
// // // //                         <>
// // // //                           Send Message
// // // //                           <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
// // // //                         </>
// // // //                       )}
// // // //                     </Button>
// // // //                   </form>
// // // //                 </CardContent>
// // // //               </Card>
// // // //             </motion.div>

// // // //             {/* CONTACT INFORMATION */}
// // // //             <motion.div
// // // //               initial={{ opacity: 0, x: 50 }}
// // // //               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
// // // //               transition={{ duration: 0.8, delay: 0.2 }}
// // // //               className="space-y-6 sm:space-y-8"
// // // //             >
// // // //               <Card className="bg-white border-2 border-emerald-100 backdrop-blur-sm hover:border-emerald-300 hover:shadow-xl transition-all duration-300">
// // // //                 <CardHeader>
// // // //                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-gray-900">
// // // //                     Contact Information
// // // //                   </CardTitle>
// // // //                 </CardHeader>

// // // //                 <CardContent className="space-y-6">
// // // //                   {contactContent.contactInfo.items.map((item, index) => (
// // // //                     <div key={index} className="flex items-start gap-4">
// // // //                       <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-100 to-blue-100 flex-shrink-0">
// // // //                         <item.icon className="h-5 w-5 text-emerald-600" />
// // // //                       </div>

// // // //                       <div>
// // // //                         <h3 className="text-gray-900 font-medium mb-1 text-sm sm:text-base">{item.title}</h3>

// // // //                         {Array.isArray(item.content) ? (
// // // //                           item.content.map((line, i) => (
// // // //                             <p key={i} className="text-gray-600 text-xs sm:text-sm">
// // // //                               {line}
// // // //                             </p>
// // // //                           ))
// // // //                         ) : (
// // // //                           <p className="text-gray-600 text-xs sm:text-sm">{item.content}</p>
// // // //                         )}
// // // //                       </div>
// // // //                     </div>
// // // //                   ))}
// // // //                 </CardContent>
// // // //               </Card>

// // // //               {/* WHY VISIT */}
// // // //               <Card className="bg-white border-2 border-emerald-200 backdrop-blur-sm hover:border-emerald-300 hover:shadow-xl transition-all duration-300">
// // // //                 <CardHeader>
// // // //                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-gray-900">
// // // //                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-blue-100 flex items-center justify-center">
// // // //                       <Calendar className="h-5 w-5 text-emerald-600" />
// // // //                     </div>
// // // //                     Schedule a Visit
// // // //                   </CardTitle>
// // // //                 </CardHeader>

// // // //                 <CardContent>
// // // //                   <p className="text-gray-600 mb-6 text-sm sm:text-base">
// // // //                     Experience our facilities firsthand and meet our dedicated team. We welcome you to visit our school
// // // //                     and see how we can support your child's journey.
// // // //                   </p>

// // // //                   <Button className="w-full group">
// // // //                     Book a Visit
// // // //                     <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
// // // //                   </Button>
// // // //                 </CardContent>
// // // //               </Card>

// // // //               {/* WHY CONTACT */}
// // // //               <Card className="bg-white border-2 border-emerald-100 backdrop-blur-sm hover:border-emerald-300 hover:shadow-xl transition-all duration-300">
// // // //                 <CardHeader>
// // // //                   <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-gray-900">
// // // //                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-blue-100 flex items-center justify-center">
// // // //                       <Users className="h-5 w-5 text-emerald-600" />
// // // //                     </div>
// // // //                     Why Reach Out?
// // // //                   </CardTitle>
// // // //                 </CardHeader>

// // // //                 <CardContent>
// // // //                   <ul className="space-y-3">
// // // //                     {contactContent.whyContact.map((reason, index) => (
// // // //                       <li key={index} className="flex items-start gap-3">
// // // //                         <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
// // // //                         <span className="text-gray-600 text-xs sm:text-sm">{reason}</span>
// // // //                       </li>
// // // //                     ))}
// // // //                   </ul>
// // // //                 </CardContent>
// // // //               </Card>
// // // //             </motion.div>
// // // //           </div>
// // // //         </div>
// // // //       </section>

// // // //       {/* MAP SECTION */}
// // // //       <section ref={mapRef} className="py-16 sm:py-20 lg:py-24 bg-emerald-50/30">
// // // //         <div className="container mx-auto px-4">
// // // //           <motion.div
// // // //             initial={{ opacity: 0, y: 50 }}
// // // //             animate={isMapInView ? { opacity: 1, y: 0 } : {}}
// // // //             transition={{ duration: 0.8 }}
// // // //             className="text-center mb-8 sm:mb-12"
// // // //           >
// // // //             <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Find Us Here</h2>
// // // //             <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base px-4">
// // // //               Located in the heart of Chennai, our school is easily accessible and provides a safe, nurturing
// // // //               environment for learning and growth.
// // // //             </p>
// // // //           </motion.div>

// // // //           <motion.div
// // // //             initial={{ opacity: 0, scale: 0.95 }}
// // // //             animate={isMapInView ? { opacity: 1, scale: 1 } : {}}
// // // //             transition={{ duration: 0.8, delay: 0.2 }}
// // // //             className="rounded-2xl overflow-hidden shadow-2xl border-2 border-emerald-200"
// // // //           >
// // // //             <iframe
// // // //               src={contactContent.map.embedUrl}
// // // //               width="100%"
// // // //               height="450"
// // // //               style={{ border: 0 }}
// // // //               allowFullScreen
// // // //               loading="lazy"
// // // //               referrerPolicy="no-referrer-when-downgrade"
// // // //               title="Vruksh Special School Location"
// // // //               className="w-full"
// // // //             ></iframe>
// // // //           </motion.div>
// // // //         </div>
// // // //       </section>
// // // //     </div>
// // // //   )
// // // // }

// // // "use client"

// // // import type React from "react"

// // // import { motion, useInView } from "framer-motion"
// // // import { useRef, useState } from "react"
// // // import { MapPin, Send, ArrowRight, Calendar, Users, CheckCircle, Phone, Mail } from "lucide-react"

// // // import { Button } from "@/components/ui/button"
// // // import { Input } from "@/components/ui/input"
// // // import { Textarea } from "@/components/ui/textarea"
// // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// // // import { PageHeader } from "@/components/page-header"

// // // const contactContent = {
// // //   hero: {
// // //     subtitle: "We're here to support you. Reach out to Vruksh Special School for admissions, programs, or any queries.",
// // //     quickContact: [
// // //       {
// // //         icon: Phone,
// // //         title: "Call Us",
// // //         value: "9444487829 / 9445326187",
// // //       },
// // //       {
// // //         icon: Mail,
// // //         title: "Email Us",
// // //         value: "vrukshspecialschool@gmail.com / shannesh@gmail.com",
// // //       },
// // //       {
// // //         icon: MapPin,
// // //         title: "Visit Us",
// // //         value: "Plot No.12, 3rd Street, Shanthinikethan Colony, Madambakkam, Chennai – 600126",
// // //       },
// // //     ],
// // //   },

// // //   form: {
// // //     title: "Send Us a Message",
// // //     description: "Have questions or need assistance? Fill out the form and our team will get back to you shortly.",
// // //     subjects: [
// // //       { label: "General Inquiry", value: "General Inquiry" },
// // //       { label: "Admissions", value: "Admissions" },
// // //       { label: "Programs & Services", value: "Programs & Services" },
// // //       { label: "Support & Volunteering", value: "Support & Volunteering" },
// // //       { label: "Other", value: "Other" },
// // //     ],
// // //   },

// // //   contactInfo: {
// // //     items: [
// // //       {
// // //         icon: MapPin,
// // //         title: "Our Location",
// // //         content: ["Plot No.12, 3rd Street, Shanthinikethan Colony,", "Madambakkam, Chennai – 600126"],
// // //       },
// // //       {
// // //         icon: Phone,
// // //         title: "Phone Numbers",
// // //         content: ["9444487829", "9445326187"],
// // //       },
// // //       {
// // //         icon: Mail,
// // //         title: "Email Addresses",
// // //         content: ["vrukshspecialschool@gmail.com", "shannesh@gmail.com"],
// // //       },
// // //       {
// // //         icon: Send,
// // //         title: "Website",
// // //         content: "vrukshspecialschool.org",
// // //       },
// // //     ],
// // //   },

// // //   whyContact: [
// // //     "Learn more about our programs and facilities.",
// // //     "Get guidance on admissions and support services.",
// // //     "Schedule a school visit to interact with our team.",
// // //     "Understand how we can support your child's unique needs.",
// // //   ],

// // //   map: {
// // //     embedUrl:
// // //       "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7774.325127934843!2d80.14293!3d12.98766!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f596cf93715f%3A0x6a3f70831cf8ed52!2sPlot%20No.12%2C%203rd%20Street%2C%20Shanthinikethan%20Colony%2C%20Madambakkam%2C%20Chennai%20600126!5e0!3m2!1sen!2sin!4v1733900300000!5m2!1sen!2sin",
// // //   },
// // // }

// // // const colors = {
// // //   balticBlue: {
// // //     50: "#fbfcfe",
// // //     100: "#b9e9fc",
// // //     200: "#73d4fa",
// // //     300: "#2dbef7",
// // //     400: "#089bd5",
// // //     500: "#05668d",
// // //     600: "#045372",
// // //     700: "#033e56",
// // //     800: "#022a39",
// // //     900: "#01151d",
// // //   },
// // //   richCerulean: {
// // //     50: "#d7e5ef",
// // //     100: "#afcbde",
// // //     200: "#88b1ce",
// // //     300: "#6097be",
// // //     400: "#427aa1",
// // //     500: "#356282",
// // //     600: "#284a62",
// // //     700: "#1b3141",
// // //     800: "#0d1921",
// // //     900: "#040b13",
// // //   },
// // //   aliceBlue: {
// // //     50: "#fbfcfe",
// // //     100: "#f7fafd",
// // //     200: "#f3f7fc",
// // //     300: "#eff4fb",
// // //     400: "#ebf2fa",
// // //     500: "#9dbfe7",
// // //     600: "#508dd3",
// // //     700: "#275d9b",
// // //     800: "#132f4e",
// // //     900: "#051529",
// // //   },
// // //   sageGreen: {
// // //     50: "#e1efd2",
// // //     100: "#c3dfa5",
// // //     200: "#a5ce78",
// // //     300: "#87be4b",
// // //     400: "#679436",
// // //     500: "#53782b",
// // //     600: "#3e5a20",
// // //     700: "#293c16",
// // //     800: "#151e0b",
// // //     900: "#0a0f05",
// // //   },
// // //   limeMoss: {
// // //     50: "#f6ffbf",
// // //     100: "#eeff7e",
// // //     200: "#e5ff3e",
// // //     300: "#dbfd00",
// // //     400: "#a5be00",
// // //     500: "#839700",
// // //     600: "#627100",
// // //     700: "#414b00",
// // //     800: "#212600",
// // //     900: "#0f1200",
// // //   },
// // // }

// // // export default function ContactPage() {
// // //   const [formData, setFormData] = useState({
// // //     name: "",
// // //     email: "",
// // //     phone: "",
// // //     subject: "",
// // //     message: "",
// // //   })
// // //   const [isSubmitting, setIsSubmitting] = useState(false)

// // //   const heroRef = useRef(null)
// // //   const formRef = useRef(null)
// // //   const mapRef = useRef(null)

// // //   const isHeroInView = useInView(heroRef, { once: true })
// // //   const isFormInView = useInView(formRef, { once: true, margin: "-100px" })
// // //   const isMapInView = useInView(mapRef, { once: true, margin: "-100px" })

// // //   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
// // //     setFormData({ ...formData, [e.target.name]: e.target.value })
// // //   }

// // //   const handleSubmit = async (e: React.FormEvent) => {
// // //     e.preventDefault()
// // //     setIsSubmitting(true)

// // //     await new Promise((resolve) => setTimeout(resolve, 2000))

// // //     setIsSubmitting(false)
// // //     setFormData({
// // //       name: "",
// // //       email: "",
// // //       phone: "",
// // //       subject: "",
// // //       message: "",
// // //     })

// // //     alert("Thank you for your message! We'll get back to you soon.")
// // //   }

// // //   return (
// // //     <div className="min-h-screen overflow-hidden pt-10 md:pt-0" style={{ backgroundColor: colors.aliceBlue[50] }}>
// // //       {/* HERO SECTION */}
// // //       <section ref={heroRef} className="relative pt-20 sm:pt-32 pb-16 sm:pb-20 overflow-hidden">
// // //         <div className="absolute inset-0 opacity-20">
// // //           <div
// // //             className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl"
// // //             style={{ backgroundColor: colors.richCerulean[200] }}
// // //           ></div>
// // //           <div
// // //             className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl"
// // //             style={{ backgroundColor: colors.sageGreen[200] }}
// // //           ></div>
// // //         </div>

// // //         <div className="container mx-auto px-4 relative z-10">
// // //           <motion.div
// // //             initial={{ opacity: 0, y: 50 }}
// // //             animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // //             transition={{ duration: 0.8 }}
// // //             className="text-center max-w-5xl mx-auto"
// // //           >
// // //             <PageHeader
// // //               heading="Ready to Connect with Vruksh Special School?"
// // //               subheading={contactContent.hero.subtitle}
// // //               gradient
// // //             />

// // //             <motion.div
// // //               className="grid sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 max-w-4xl mx-auto"
// // //               initial={{ opacity: 0, y: 30 }}
// // //               animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // //               transition={{ duration: 0.8, delay: 0.6 }}
// // //             >
// // //               {contactContent.hero.quickContact.map((contact, index) => (
// // //                 <motion.div
// // //                   key={index}
// // //                   initial={{ opacity: 0, y: 20 }}
// // //                   animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// // //                   transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
// // //                 >
// // //                   <Card
// // //                     className="group cursor-pointer transition-all duration-300 hover:shadow-2xl"
// // //                     style={{
// // //                       backgroundColor: "#ffffff",
// // //                       border: `2px solid ${colors.balticBlue[200]}`,
// // //                     }}
// // //                     onMouseEnter={(e) => {
// // //                       e.currentTarget.style.borderColor = colors.balticBlue[500]
// // //                     }}
// // //                     onMouseLeave={(e) => {
// // //                       e.currentTarget.style.borderColor = colors.balticBlue[200]
// // //                     }}
// // //                   >
// // //                     <CardContent className="p-4 sm:p-6 text-center">
// // //                       <div
// // //                         className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"
// // //                         style={{
// // //                           background: `linear-gradient(135deg, ${colors.aliceBlue[300]} 0%, ${colors.richCerulean[300]} 100%)`,
// // //                         }}
// // //                       >
// // //                         <contact.icon className="w-6 sm:w-8 h-6 sm:h-8" style={{ color: colors.balticBlue[500] }} />
// // //                       </div>
// // //                       <h3 className="font-semibold mb-2 text-sm sm:text-base" style={{ color: colors.balticBlue[900] }}>
// // //                         {contact.title}
// // //                       </h3>
// // //                       <p className="text-xs sm:text-sm" style={{ color: colors.balticBlue[700] }}>
// // //                         {contact.value}
// // //                       </p>
// // //                     </CardContent>
// // //                   </Card>
// // //                 </motion.div>
// // //               ))}
// // //             </motion.div>
// // //           </motion.div>
// // //         </div>
// // //       </section>

// // //       {/* FORM + INFO SECTION */}
// // //       <section
// // //         ref={formRef}
// // //         className="py-16 sm:py-20 lg:py-24 relative"
// // //         style={{ backgroundColor: colors.aliceBlue[100] }}
// // //       >
// // //         <div className="container mx-auto px-4">
// // //           <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
// // //             {/* CONTACT FORM */}
// // //             <motion.div
// // //               initial={{ opacity: 0, x: -50 }}
// // //               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
// // //               transition={{ duration: 0.8 }}
// // //             >
// // //               <Card
// // //                 className="transition-all duration-300 hover:shadow-2xl"
// // //                 style={{
// // //                   backgroundColor: "#ffffff",
// // //                   border: `2px solid ${colors.balticBlue[300]}`,
// // //                 }}
// // //                 onMouseEnter={(e) => {
// // //                   e.currentTarget.style.borderColor = colors.balticBlue[500]
// // //                 }}
// // //                 onMouseLeave={(e) => {
// // //                   e.currentTarget.style.borderColor = colors.balticBlue[300]
// // //                 }}
// // //               >
// // //                 <CardHeader className="pb-6 border-b" style={{ borderColor: colors.aliceBlue[400] }}>
// // //                   <CardTitle
// // //                     className="flex items-center gap-3 text-xl sm:text-2xl"
// // //                     style={{ color: colors.balticBlue[900] }}
// // //                   >
// // //                     {contactContent.form.title}
// // //                   </CardTitle>
// // //                   <p className="text-sm sm:text-base" style={{ color: colors.balticBlue[700] }}>
// // //                     {contactContent.form.description}
// // //                   </p>
// // //                 </CardHeader>

// // //                 <CardContent>
// // //                   <form onSubmit={handleSubmit} className="space-y-6 pt-6">
// // //                     <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
// // //                       <div className="space-y-2">
// // //                         <label
// // //                           htmlFor="name"
// // //                           className="text-sm font-semibold"
// // //                           style={{ color: colors.balticBlue[900] }}
// // //                         >
// // //                           Full Name *
// // //                         </label>
// // //                         <Input
// // //                           id="name"
// // //                           name="name"
// // //                           value={formData.name}
// // //                           onChange={handleInputChange}
// // //                           placeholder="Your full name"
// // //                           required
// // //                           className="h-12"
// // //                           style={{
// // //                             backgroundColor: colors.aliceBlue[200],
// // //                             borderColor: colors.balticBlue[300],
// // //                             color: colors.balticBlue[900],
// // //                           }}
// // //                         />
// // //                       </div>

// // //                       <div className="space-y-2">
// // //                         <label
// // //                           htmlFor="email"
// // //                           className="text-sm font-semibold"
// // //                           style={{ color: colors.balticBlue[900] }}
// // //                         >
// // //                           Email Address *
// // //                         </label>
// // //                         <Input
// // //                           id="email"
// // //                           name="email"
// // //                           type="email"
// // //                           value={formData.email}
// // //                           onChange={handleInputChange}
// // //                           required
// // //                           placeholder="your.email@example.com"
// // //                           className="h-12"
// // //                           style={{
// // //                             backgroundColor: colors.aliceBlue[200],
// // //                             borderColor: colors.balticBlue[300],
// // //                             color: colors.balticBlue[900],
// // //                           }}
// // //                         />
// // //                       </div>
// // //                     </div>

// // //                     <div className="space-y-2">
// // //                       <label
// // //                         htmlFor="phone"
// // //                         className="text-sm font-semibold"
// // //                         style={{ color: colors.balticBlue[900] }}
// // //                       >
// // //                         Phone Number
// // //                       </label>
// // //                       <Input
// // //                         id="phone"
// // //                         name="phone"
// // //                         type="tel"
// // //                         value={formData.phone}
// // //                         onChange={handleInputChange}
// // //                         placeholder="9444487829"
// // //                         className="h-12"
// // //                         style={{
// // //                           backgroundColor: colors.aliceBlue[200],
// // //                           borderColor: colors.balticBlue[300],
// // //                           color: colors.balticBlue[900],
// // //                         }}
// // //                       />
// // //                     </div>

// // //                     <div className="space-y-2">
// // //                       <label
// // //                         htmlFor="subject"
// // //                         className="text-sm font-semibold"
// // //                         style={{ color: colors.balticBlue[900] }}
// // //                       >
// // //                         Subject *
// // //                       </label>
// // //                       <select
// // //                         id="subject"
// // //                         name="subject"
// // //                         value={formData.subject}
// // //                         onChange={handleInputChange}
// // //                         required
// // //                         className="w-full h-12 px-3 rounded-lg"
// // //                         style={{
// // //                           backgroundColor: colors.aliceBlue[200],
// // //                           borderColor: colors.balticBlue[300],
// // //                           color: colors.balticBlue[900],
// // //                           border: `1px solid ${colors.balticBlue[300]}`,
// // //                         }}
// // //                       >
// // //                         <option value="">Select inquiry type</option>
// // //                         {contactContent.form.subjects.map((sub, index) => (
// // //                           <option key={index} value={sub.value}>
// // //                             {sub.label}
// // //                           </option>
// // //                         ))}
// // //                       </select>
// // //                     </div>

// // //                     <div className="space-y-2">
// // //                       <label
// // //                         htmlFor="message"
// // //                         className="text-sm font-semibold"
// // //                         style={{ color: colors.balticBlue[900] }}
// // //                       >
// // //                         Message *
// // //                       </label>
// // //                       <Textarea
// // //                         id="message"
// // //                         name="message"
// // //                         value={formData.message}
// // //                         onChange={handleInputChange}
// // //                         placeholder="Tell us how we can help you..."
// // //                         required
// // //                         rows={6}
// // //                         className="resize-none"
// // //                         style={{
// // //                           backgroundColor: colors.aliceBlue[200],
// // //                           borderColor: colors.balticBlue[300],
// // //                           color: colors.balticBlue[900],
// // //                         }}
// // //                       />
// // //                     </div>

// // //                     <Button
// // //                       type="submit"
// // //                       disabled={isSubmitting}
// // //                       className="w-full group h-12 text-white"
// // //                       style={{ backgroundColor: colors.sageGreen[500] }}
// // //                       onMouseEnter={(e) => {
// // //                         e.currentTarget.style.backgroundColor = colors.sageGreen[600]
// // //                       }}
// // //                       onMouseLeave={(e) => {
// // //                         e.currentTarget.style.backgroundColor = colors.sageGreen[500]
// // //                       }}
// // //                     >
// // //                       {isSubmitting ? (
// // //                         <>
// // //                           <div className="w-5 h-5 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
// // //                           Sending Message...
// // //                         </>
// // //                       ) : (
// // //                         <>
// // //                           Send Message
// // //                           <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
// // //                         </>
// // //                       )}
// // //                     </Button>
// // //                   </form>
// // //                 </CardContent>
// // //               </Card>
// // //             </motion.div>

// // //             {/* CONTACT INFORMATION */}
// // //             <motion.div
// // //               initial={{ opacity: 0, x: 50 }}
// // //               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
// // //               transition={{ duration: 0.8, delay: 0.2 }}
// // //               className="space-y-6 sm:space-y-8"
// // //             >
// // //               {/* Contact Info Card */}
// // //               <Card
// // //                 className="transition-all duration-300 hover:shadow-2xl"
// // //                 style={{
// // //                   backgroundColor: "#ffffff",
// // //                   border: `2px solid ${colors.balticBlue[300]}`,
// // //                 }}
// // //                 onMouseEnter={(e) => {
// // //                   e.currentTarget.style.borderColor = colors.balticBlue[500]
// // //                 }}
// // //                 onMouseLeave={(e) => {
// // //                   e.currentTarget.style.borderColor = colors.balticBlue[300]
// // //                 }}
// // //               >
// // //                 <CardHeader className="border-b" style={{ borderColor: colors.aliceBlue[400] }}>
// // //                   <CardTitle
// // //                     className="flex items-center gap-3 text-lg sm:text-xl"
// // //                     style={{ color: colors.balticBlue[900] }}
// // //                   >
// // //                     Contact Information
// // //                   </CardTitle>
// // //                 </CardHeader>

// // //                 <CardContent className="space-y-6 pt-6">
// // //                   {contactContent.contactInfo.items.map((item, index) => (
// // //                     <div key={index} className="flex items-start gap-4">
// // //                       <div
// // //                         className="p-3 rounded-xl flex-shrink-0"
// // //                         style={{
// // //                           background: `linear-gradient(135deg, ${colors.aliceBlue[300]} 0%, ${colors.richCerulean[300]} 100%)`,
// // //                         }}
// // //                       >
// // //                         <item.icon className="h-5 w-5 text-white" />
// // //                       </div>

// // //                       <div>
// // //                         <h3
// // //                           className="font-semibold mb-1 text-sm sm:text-base"
// // //                           style={{ color: colors.balticBlue[900] }}
// // //                         >
// // //                           {item.title}
// // //                         </h3>

// // //                         {Array.isArray(item.content) ? (
// // //                           item.content.map((line, i) => (
// // //                             <p key={i} className="text-xs sm:text-sm" style={{ color: colors.balticBlue[700] }}>
// // //                               {line}
// // //                             </p>
// // //                           ))
// // //                         ) : (
// // //                           <p className="text-xs sm:text-sm" style={{ color: colors.balticBlue[700] }}>
// // //                             {item.content}
// // //                           </p>
// // //                         )}
// // //                       </div>
// // //                     </div>
// // //                   ))}
// // //                 </CardContent>
// // //               </Card>

// // //               {/* Schedule Visit Card */}
// // //               <Card
// // //                 className="transition-all duration-300 hover:shadow-2xl"
// // //                 style={{
// // //                   backgroundColor: "#ffffff",
// // //                   border: `2px solid ${colors.richCerulean[300]}`,
// // //                 }}
// // //                 onMouseEnter={(e) => {
// // //                   e.currentTarget.style.borderColor = colors.richCerulean[500]
// // //                 }}
// // //                 onMouseLeave={(e) => {
// // //                   e.currentTarget.style.borderColor = colors.richCerulean[300]
// // //                 }}
// // //               >
// // //                 <CardHeader className="border-b" style={{ borderColor: colors.aliceBlue[400] }}>
// // //                   <CardTitle
// // //                     className="flex items-center gap-3 text-lg sm:text-xl"
// // //                     style={{ color: colors.balticBlue[900] }}
// // //                   >
// // //                     <div
// // //                       className="w-10 h-10 rounded-full flex items-center justify-center"
// // //                       style={{
// // //                         background: `linear-gradient(135deg, ${colors.limeMoss[400]} 0%, ${colors.sageGreen[400]} 100%)`,
// // //                       }}
// // //                     >
// // //                       <Calendar className="h-5 w-5 text-white" />
// // //                     </div>
// // //                     Schedule a Visit
// // //                   </CardTitle>
// // //                 </CardHeader>

// // //                 <CardContent className="pt-6">
// // //                   <p className="mb-6 text-sm sm:text-base" style={{ color: colors.balticBlue[700] }}>
// // //                     Experience our facilities firsthand and meet our dedicated team. We welcome you to visit our school
// // //                     and see how we can support your child's journey.
// // //                   </p>

// // //                   <Button
// // //                     className="w-full group text-white"
// // //                     style={{ backgroundColor: colors.richCerulean[500] }}
// // //                     onMouseEnter={(e) => {
// // //                       e.currentTarget.style.backgroundColor = colors.richCerulean[600]
// // //                     }}
// // //                     onMouseLeave={(e) => {
// // //                       e.currentTarget.style.backgroundColor = colors.richCerulean[500]
// // //                     }}
// // //                   >
// // //                     Book a Visit
// // //                     <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
// // //                   </Button>
// // //                 </CardContent>
// // //               </Card>

// // //               {/* Why Contact Card */}
// // //               <Card
// // //                 className="transition-all duration-300 hover:shadow-2xl"
// // //                 style={{
// // //                   backgroundColor: "#ffffff",
// // //                   border: `2px solid ${colors.balticBlue[300]}`,
// // //                 }}
// // //                 onMouseEnter={(e) => {
// // //                   e.currentTarget.style.borderColor = colors.balticBlue[500]
// // //                 }}
// // //                 onMouseLeave={(e) => {
// // //                   e.currentTarget.style.borderColor = colors.balticBlue[300]
// // //                 }}
// // //               >
// // //                 <CardHeader className="border-b" style={{ borderColor: colors.aliceBlue[400] }}>
// // //                   <CardTitle
// // //                     className="flex items-center gap-3 text-lg sm:text-xl"
// // //                     style={{ color: colors.balticBlue[900] }}
// // //                   >
// // //                     <div
// // //                       className="w-10 h-10 rounded-full flex items-center justify-center"
// // //                       style={{
// // //                         background: `linear-gradient(135deg, ${colors.sageGreen[400]} 0%, ${colors.limeMoss[400]} 100%)`,
// // //                       }}
// // //                     >
// // //                       <Users className="h-5 w-5 text-white" />
// // //                     </div>
// // //                     Why Reach Out?
// // //                   </CardTitle>
// // //                 </CardHeader>

// // //                 <CardContent className="pt-6">
// // //                   <ul className="space-y-3">
// // //                     {contactContent.whyContact.map((reason, index) => (
// // //                       <li key={index} className="flex items-start gap-3">
// // //                         <CheckCircle
// // //                           className="h-4 w-4 mt-0.5 flex-shrink-0"
// // //                           style={{ color: colors.sageGreen[500] }}
// // //                         />
// // //                         <span className="text-xs sm:text-sm" style={{ color: colors.balticBlue[700] }}>
// // //                           {reason}
// // //                         </span>
// // //                       </li>
// // //                     ))}
// // //                   </ul>
// // //                 </CardContent>
// // //               </Card>
// // //             </motion.div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* MAP SECTION */}
// // //       <section ref={mapRef} className="py-16 sm:py-20 lg:py-24" style={{ backgroundColor: colors.aliceBlue[50] }}>
// // //         <div className="container mx-auto px-4">
// // //           <motion.div
// // //             initial={{ opacity: 0, y: 50 }}
// // //             animate={isMapInView ? { opacity: 1, y: 0 } : {}}
// // //             transition={{ duration: 0.8 }}
// // //             className="text-center mb-8 sm:mb-12"
// // //           >
// // //             <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: colors.balticBlue[900] }}>
// // //               Find Us Here
// // //             </h2>
// // //             <p className="max-w-3xl mx-auto text-sm sm:text-base px-4" style={{ color: colors.balticBlue[700] }}>
// // //               Located in the heart of Chennai, our school is easily accessible and provides a safe, nurturing
// // //               environment for learning and growth.
// // //             </p>
// // //           </motion.div>

// // //           <motion.div
// // //             initial={{ opacity: 0, scale: 0.95 }}
// // //             animate={isMapInView ? { opacity: 1, scale: 1 } : {}}
// // //             transition={{ duration: 0.8, delay: 0.2 }}
// // //             className="rounded-2xl overflow-hidden shadow-2xl"
// // //             style={{ border: `2px solid ${colors.richCerulean[400]}` }}
// // //           >
// // //             <iframe
// // //               src={contactContent.map.embedUrl}
// // //               width="100%"
// // //               height="450"
// // //               style={{ border: 0 }}
// // //               allowFullScreen
// // //               loading="lazy"
// // //               referrerPolicy="no-referrer-when-downgrade"
// // //               title="Vruksh Special School Location"
// // //               className="w-full"
// // //             ></iframe>
// // //           </motion.div>
// // //         </div>
// // //       </section>
// // //     </div>
// // //   )
// // // }

// // "use client"

// // import type React from "react"

// // import { motion, useInView } from "framer-motion"
// // import { useRef, useState } from "react"
// // import { MapPin, Send, ArrowRight, Calendar, Users, CheckCircle, Phone, Mail, Clock, Globe } from "lucide-react"

// // import { Button } from "@/components/ui/button"
// // import { Input } from "@/components/ui/input"
// // import { Textarea } from "@/components/ui/textarea"
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// // import { PageHeader } from "@/components/page-header"

// // // Color palette from your specification
// // const colors = {
// //   balticBlue: {
// //     50: "#f0f8fc",
// //     100: "#b9e9fc",
// //     200: "#73d4fa",
// //     300: "#2dbef7",
// //     400: "#089bd5",
// //     500: "#05668d",
// //     600: "#045372",
// //     700: "#033e56",
// //     800: "#022a39",
// //     900: "#01151d",
// //   },
// //   richCerulean: {
// //     50: "#e8f0f7",
// //     100: "#d7e5ef",
// //     200: "#afcbde",
// //     300: "#88b1ce",
// //     400: "#6097be",
// //     500: "#427aa1",
// //     600: "#356282",
// //     700: "#284a62",
// //     800: "#1b3141",
// //     900: "#0d1921",
// //   },
// //   aliceBlue: {
// //     50: "#fbfcfe",
// //     100: "#f7fafd",
// //     200: "#f3f7fc",
// //     300: "#eff4fb",
// //     400: "#ebf2fa",
// //     500: "#9dbfe7",
// //     600: "#508dd3",
// //     700: "#275d9b",
// //     800: "#132f4e",
// //     900: "#051529",
// //   },
// //   sageGreen: {
// //     50: "#f5f9f0",
// //     100: "#e1efd2",
// //     200: "#c3dfa5",
// //     300: "#a5ce78",
// //     400: "#87be4b",
// //     500: "#679436",
// //     600: "#53782b",
// //     700: "#3e5a20",
// //     800: "#293c16",
// //     900: "#151e0b",
// //   },
// //   limeMoss: {
// //     50: "#fbffe6",
// //     100: "#f6ffbf",
// //     200: "#eeff7e",
// //     300: "#e5ff3e",
// //     400: "#dbfd00",
// //     500: "#a5be00",
// //     600: "#839700",
// //     700: "#627100",
// //     800: "#414b00",
// //     900: "#212600",
// //   },
// // }

// // const contactContent = {
// //   hero: {
// //     subtitle: "We're here to support you. Reach out to Vruksh Special School for admissions, programs, or any queries.",
// //     quickContact: [
// //       {
// //         icon: Phone,
// //         title: "Call Us",
// //         value: "9444487829 / 9445326187",
// //         description: "Available 9 AM - 5 PM",
// //         accentColor: colors.balticBlue[500],
// //       },
// //       {
// //         icon: Mail,
// //         title: "Email Us",
// //         value: "vrukshspecialschool@gmail.com",
// //         description: "shannesh@gmail.com",
// //         accentColor: colors.sageGreen[500],
// //       },
// //       {
// //         icon: MapPin,
// //         title: "Visit Us",
// //         value: "Madambakkam, Chennai",
// //         description: "Plot No.12, 3rd Street, Shanthinikethan Colony",
// //         accentColor: colors.richCerulean[500],
// //       },
// //     ],
// //   },

// //   form: {
// //     title: "Send Us a Message",
// //     description: "Have questions or need assistance? Fill out the form and our team will get back to you shortly.",
// //     subjects: [
// //       { label: "General Inquiry", value: "General Inquiry" },
// //       { label: "Admissions", value: "Admissions" },
// //       { label: "Programs & Services", value: "Programs & Services" },
// //       { label: "Support & Volunteering", value: "Support & Volunteering" },
// //       { label: "Other", value: "Other" },
// //     ],
// //   },

// //   contactInfo: {
// //     title: "Get in Touch",
// //     description: "We're always ready to assist you with any questions or concerns.",
// //     items: [
// //       {
// //         icon: MapPin,
// //         title: "Our Location",
// //         content: [
// //           "Plot No.12, 3rd Street, Shanthinikethan Colony,",
// //           "Madambakkam, Chennai – 600126",
// //         ],
// //         accentColor: colors.balticBlue[500],
// //       },
// //       {
// //         icon: Phone,
// //         title: "Phone Numbers",
// //         content: ["9444487829", "9445326187"],
// //         accentColor: colors.sageGreen[500],
// //       },
// //       {
// //         icon: Mail,
// //         title: "Email Addresses",
// //         content: ["vrukshspecialschool@gmail.com", "shannesh@gmail.com"],
// //         accentColor: colors.richCerulean[500],
// //       },
// //       {
// //         icon: Clock,
// //         title: "Office Hours",
// //         content: ["Monday - Friday: 9:00 AM - 5:00 PM", "Saturday: 9:00 AM - 1:00 PM"],
// //         accentColor: colors.limeMoss[500],
// //       },
// //     ],
// //   },

// //   whyContact: [
// //     {
// //       title: "Programs & Facilities",
// //       description: "Learn more about our specialized programs and state-of-the-art facilities.",
// //       icon: Users,
// //       color: colors.balticBlue[500],
// //     },
// //     {
// //       title: "Admissions Guidance",
// //       description: "Get personalized guidance on admissions and support services for your child.",
// //       icon: CheckCircle,
// //       color: colors.sageGreen[500],
// //     },
// //     {
// //       title: "School Visit",
// //       description: "Schedule a visit to interact with our team and experience our environment.",
// //       icon: Calendar,
// //       color: colors.richCerulean[500],
// //     },
// //     {
// //       title: "Personalized Support",
// //       description: "Understand how we can support your child's unique needs and abilities.",
// //       icon: Globe,
// //       color: colors.limeMoss[500],
// //     },
// //   ],

// //   map: {
// //     embedUrl:
// //       "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7774.325127934843!2d80.14293!3d12.98766!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f596cf93715f%3A0x6a3f70831cf8ed52!2sPlot%20No.12%2C%203rd%20Street%2C%20Shanthinikethan%20Colony%2C%20Madambakkam%2C%20Chennai%20600126!5e0!3m2!1sen!2sin!4v1733900300000!5m2!1sen!2sin",
// //   },
// // }

// // export default function ContactPage() {
// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     subject: "",
// //     message: "",
// //   })
// //   const [isSubmitting, setIsSubmitting] = useState(false)

// //   const heroRef = useRef(null)
// //   const formRef = useRef(null)
// //   const mapRef = useRef(null)

// //   const isHeroInView = useInView(heroRef, { once: true })
// //   const isFormInView = useInView(formRef, { once: true, margin: "-100px" })
// //   const isMapInView = useInView(mapRef, { once: true, margin: "-100px" })

// //   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value })
// //   }

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault()
// //     setIsSubmitting(true)

// //     await new Promise((resolve) => setTimeout(resolve, 2000))

// //     setIsSubmitting(false)
// //     setFormData({
// //       name: "",
// //       email: "",
// //       phone: "",
// //       subject: "",
// //       message: "",
// //     })

// //     alert("Thank you for your message! We'll get back to you soon.")
// //   }

// //   return (
// //     <div className="min-h-screen overflow-hidden" style={{ backgroundColor: colors.aliceBlue[50] }}>
// //       {/* HERO SECTION */}
// //       <section ref={heroRef} className="relative pt-24 sm:pt-32 pb-16 sm:pb-20 overflow-hidden">
// //         {/* Background Elements */}
// //         <div className="absolute inset-0 overflow-hidden">
// //           <div
// //             className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-10 blur-3xl"
// //             style={{ backgroundColor: colors.balticBlue[300] }}
// //           />
// //           <div
// //             className="absolute top-60 -left-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
// //             style={{ backgroundColor: colors.sageGreen[300] }}
// //           />
// //           <div
// //             className="absolute -bottom-40 right-1/3 w-64 h-64 rounded-full opacity-10 blur-3xl"
// //             style={{ backgroundColor: colors.richCerulean[300] }}
// //           />
// //         </div>

// //         <div className="container mx-auto px-4 relative z-10">
// //           <motion.div
// //             initial={{ opacity: 0, y: 50 }}
// //             animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// //             transition={{ duration: 0.8 }}
// //             className="text-center max-w-5xl mx-auto"
// //           >
// //             <PageHeader
// //               heading="Connect with Vruksh Special School"
// //               subheading={contactContent.hero.subtitle}
// //               gradient
// //             />

// //             <motion.div
// //               className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-12 lg:mt-16 max-w-6xl mx-auto"
// //               initial={{ opacity: 0, y: 30 }}
// //               animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// //               transition={{ duration: 0.8, delay: 0.3 }}
// //             >
// //               {contactContent.hero.quickContact.map((contact, index) => (
// //                 <motion.div
// //                   key={index}
// //                   initial={{ opacity: 0, y: 20 }}
// //                   animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
// //                   transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
// //                 >
// //                   <Card className="h-full group cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl border-2 bg-white relative overflow-hidden">
// //                     {/* Accent Border */}
// //                     <div
// //                       className="absolute top-0 left-0 w-full h-1.5 transition-all duration-500 group-hover:h-2"
// //                       style={{ backgroundColor: contact.accentColor }}
// //                     />

// //                     <CardContent className="p-6 lg:p-8 text-center">
// //                       <div className="relative">
// //                         <div
// //                           className="w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500"
// //                           style={{
// //                             backgroundColor: `${contact.accentColor}15`,
// //                             border: `2px solid ${contact.accentColor}30`
// //                           }}
// //                         >
// //                           <contact.icon
// //                             className="w-8 h-8 lg:w-10 lg:h-10 transition-transform duration-500 group-hover:scale-110"
// //                             style={{ color: contact.accentColor }}
// //                           />
// //                         </div>

// //                         <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
// //                       </div>

// //                       <h3
// //                         className="font-bold text-lg lg:text-xl mb-2 transition-colors duration-500 group-hover:translate-y-[-2px]"
// //                         style={{ color: contact.accentColor }}
// //                       >
// //                         {contact.title}
// //                       </h3>

// //                       <p className="font-semibold text-gray-800 mb-1 text-base lg:text-lg">
// //                         {contact.value}
// //                       </p>

// //                       <p className="text-gray-600 text-sm lg:text-base">
// //                         {contact.description}
// //                       </p>
// //                     </CardContent>
// //                   </Card>
// //                 </motion.div>
// //               ))}
// //             </motion.div>
// //           </motion.div>
// //         </div>
// //       </section>

// //       {/* FORM + INFO SECTION */}
// //       <section
// //         ref={formRef}
// //         className="py-16 lg:py-24 relative"
// //         style={{
// //           background: `linear-gradient(135deg, ${colors.aliceBlue[50]} 0%, ${colors.aliceBlue[100]} 50%, ${colors.aliceBlue[50]} 100%)`
// //         }}
// //       >
// //         <div className="container mx-auto px-4">
// //           <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
// //             {/* CONTACT FORM */}
// //             <motion.div
// //               initial={{ opacity: 0, x: -50 }}
// //               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
// //               transition={{ duration: 0.8 }}
// //               className="lg:sticky lg:top-8"
// //             >
// //               <Card className="border-0 shadow-2xl overflow-hidden transition-all duration-500 hover:shadow-3xl">
// //                 {/* Form Header */}
// //                 <div
// //                   className="px-6 pt-8 pb-6"
// //                   style={{
// //                     background: `linear-gradient(135deg, ${colors.balticBlue[50]} 0%, ${colors.richCerulean[50]} 100%)`,
// //                     borderBottom: `3px solid ${colors.balticBlue[300]}`
// //                   }}
// //                 >
// //                   <CardTitle className="flex items-center gap-3 text-2xl lg:text-3xl font-bold mb-2">
// //                     <Send className="w-7 h-7" style={{ color: colors.balticBlue[500] }} />
// //                     <span style={{ color: colors.balticBlue[900] }}>
// //                       {contactContent.form.title}
// //                     </span>
// //                   </CardTitle>
// //                   <p className="text-gray-700 text-base lg:text-lg">
// //                     {contactContent.form.description}
// //                   </p>
// //                 </div>

// //                 <CardContent className="p-6 lg:p-8">
// //                   <form onSubmit={handleSubmit} className="space-y-6">
// //                     <div className="grid sm:grid-cols-2 gap-6">
// //                       <div className="space-y-3">
// //                         <label htmlFor="name" className="text-sm font-semibold uppercase tracking-wider">
// //                           Full Name *
// //                         </label>
// //                         <Input
// //                           id="name"
// //                           name="name"
// //                           value={formData.name}
// //                           onChange={handleInputChange}
// //                           placeholder="Your full name"
// //                           required
// //                           className="h-14 rounded-lg border-2 focus:border-2 transition-all duration-300 text-lg"
// //                           style={{
// //                             backgroundColor: "white",
// //                             borderColor: colors.balticBlue[200],
// //                             color: colors.balticBlue[900],
// //                           }}
// //                         />
// //                       </div>

// //                       <div className="space-y-3">
// //                         <label htmlFor="email" className="text-sm font-semibold uppercase tracking-wider">
// //                           Email Address *
// //                         </label>
// //                         <Input
// //                           id="email"
// //                           name="email"
// //                           type="email"
// //                           value={formData.email}
// //                           onChange={handleInputChange}
// //                           required
// //                           placeholder="your.email@example.com"
// //                           className="h-14 rounded-lg border-2 focus:border-2 transition-all duration-300 text-lg"
// //                           style={{
// //                             backgroundColor: "white",
// //                             borderColor: colors.balticBlue[200],
// //                             color: colors.balticBlue[900],
// //                           }}
// //                         />
// //                       </div>
// //                     </div>

// //                     <div className="space-y-3">
// //                       <label htmlFor="phone" className="text-sm font-semibold uppercase tracking-wider">
// //                         Phone Number
// //                       </label>
// //                       <Input
// //                         id="phone"
// //                         name="phone"
// //                         type="tel"
// //                         value={formData.phone}
// //                         onChange={handleInputChange}
// //                         placeholder="9444487829"
// //                         className="h-14 rounded-lg border-2 focus:border-2 transition-all duration-300 text-lg"
// //                         style={{
// //                           backgroundColor: "white",
// //                           borderColor: colors.balticBlue[200],
// //                           color: colors.balticBlue[900],
// //                         }}
// //                       />
// //                     </div>

// //                     <div className="space-y-3">
// //                       <label htmlFor="subject" className="text-sm font-semibold uppercase tracking-wider">
// //                         Subject *
// //                       </label>
// //                       <div className="relative">
// //                         <select
// //                           id="subject"
// //                           name="subject"
// //                           value={formData.subject}
// //                           onChange={handleInputChange}
// //                           required
// //                           className="w-full h-14 px-4 rounded-lg border-2 appearance-none focus:border-2 transition-all duration-300 text-lg cursor-pointer"
// //                           style={{
// //                             backgroundColor: "white",
// //                             borderColor: colors.balticBlue[200],
// //                             color: colors.balticBlue[900],
// //                           }}
// //                         >
// //                           <option value="">Select inquiry type</option>
// //                           {contactContent.form.subjects.map((sub, index) => (
// //                             <option key={index} value={sub.value}>
// //                               {sub.label}
// //                             </option>
// //                           ))}
// //                         </select>
// //                         <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
// //                           <ArrowRight className="w-5 h-5 rotate-90" style={{ color: colors.balticBlue[500] }} />
// //                         </div>
// //                       </div>
// //                     </div>

// //                     <div className="space-y-3">
// //                       <label htmlFor="message" className="text-sm font-semibold uppercase tracking-wider">
// //                         Message *
// //                       </label>
// //                       <Textarea
// //                         id="message"
// //                         name="message"
// //                         value={formData.message}
// //                         onChange={handleInputChange}
// //                         placeholder="Tell us how we can help you..."
// //                         required
// //                         rows={6}
// //                         className="rounded-lg border-2 focus:border-2 transition-all duration-300 resize-none text-lg"
// //                         style={{
// //                           backgroundColor: "white",
// //                           borderColor: colors.balticBlue[200],
// //                           color: colors.balticBlue[900],
// //                         }}
// //                       />
// //                     </div>

// //                     <Button
// //                       type="submit"
// //                       disabled={isSubmitting}
// //                       className="w-full h-14 text-lg font-semibold rounded-lg transition-all duration-500 transform hover:scale-[1.02] group relative overflow-hidden"
// //                       style={{
// //                         backgroundColor: colors.sageGreen[500],
// //                       }}
// //                     >
// //                       <span className="relative z-10 flex items-center justify-center">
// //                         {isSubmitting ? (
// //                           <>
// //                             <div className="w-6 h-6 mr-3 border-2 border-white/50 border-t-white rounded-full animate-spin" />
// //                             Sending Message...
// //                           </>
// //                         ) : (
// //                           <>
// //                             Send Message
// //                             <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
// //                           </>
// //                         )}
// //                       </span>
// //                       <div
// //                         className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
// //                         style={{
// //                           background: `linear-gradient(90deg, ${colors.sageGreen[500]} 0%, ${colors.limeMoss[500]} 100%)`
// //                         }}
// //                       />
// //                     </Button>
// //                   </form>
// //                 </CardContent>
// //               </Card>
// //             </motion.div>

// //             {/* CONTACT INFORMATION & FEATURES */}
// //             <motion.div
// //               initial={{ opacity: 0, x: 50 }}
// //               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
// //               transition={{ duration: 0.8, delay: 0.2 }}
// //               className="space-y-8"
// //             >
// //               {/* Contact Info Section */}
// //               <Card className="border-0 shadow-xl overflow-hidden">
// //                 <div
// //                   className="px-6 pt-8 pb-6"
// //                   style={{
// //                     background: `linear-gradient(135deg, ${colors.richCerulean[50]} 0%, ${colors.balticBlue[50]} 100%)`,
// //                     borderBottom: `3px solid ${colors.richCerulean[300]}`
// //                   }}
// //                 >
// //                   <CardTitle className="flex items-center gap-3 text-xl lg:text-2xl font-bold mb-2">
// //                     <div
// //                       className="w-12 h-12 rounded-full flex items-center justify-center"
// //                       style={{ backgroundColor: colors.richCerulean[100] }}
// //                     >
// //                       <Phone className="w-6 h-6" style={{ color: colors.richCerulean[500] }} />
// //                     </div>
// //                     <span style={{ color: colors.richCerulean[900] }}>
// //                       {contactContent.contactInfo.title}
// //                     </span>
// //                   </CardTitle>
// //                   <p className="text-gray-700">
// //                     {contactContent.contactInfo.description}
// //                   </p>
// //                 </div>

// //                 <CardContent className="p-6 space-y-6">
// //                   {contactContent.contactInfo.items.map((item, index) => (
// //                     <motion.div
// //                       key={index}
// //                       whileHover={{ scale: 1.02, x: 5 }}
// //                       className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300 hover:shadow-lg"
// //                       style={{
// //                         backgroundColor: `${item.accentColor}08`,
// //                         border: `1px solid ${item.accentColor}20`
// //                       }}
// //                     >
// //                       <div
// //                         className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
// //                         style={{
// //                           backgroundColor: `${item.accentColor}15`,
// //                           border: `2px solid ${item.accentColor}30`
// //                         }}
// //                       >
// //                         <item.icon className="w-6 h-6" style={{ color: item.accentColor }} />
// //                       </div>

// //                       <div className="flex-1">
// //                         <h3
// //                           className="font-bold text-lg mb-1"
// //                           style={{ color: item.accentColor }}
// //                         >
// //                           {item.title}
// //                         </h3>

// //                         {Array.isArray(item.content) ? (
// //                           <div className="space-y-1">
// //                             {item.content.map((line, i) => (
// //                               <p
// //                                 key={i}
// //                                 className="text-gray-700 font-medium"
// //                               >
// //                                 {line}
// //                               </p>
// //                             ))}
// //                           </div>
// //                         ) : (
// //                           <p className="text-gray-700 font-medium">
// //                             {item.content}
// //                           </p>
// //                         )}
// //                       </div>
// //                     </motion.div>
// //                   ))}
// //                 </CardContent>
// //               </Card>

// //               {/* Why Contact Grid */}
// //               <div className="grid sm:grid-cols-2 gap-6">
// //                 {contactContent.whyContact.map((reason, index) => (
// //                   <motion.div
// //                     key={index}
// //                     whileHover={{
// //                       scale: 1.05,
// //                       rotateY: 5,
// //                       transition: { duration: 0.3 }
// //                     }}
// //                   >
// //                     <Card className="h-full border-0 shadow-lg transition-all duration-500 hover:shadow-2xl group overflow-hidden">
// //                       <div
// //                         className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
// //                         style={{
// //                           background: `linear-gradient(135deg, ${reason.color}15 0%, transparent 100%)`
// //                         }}
// //                       />

// //                       <CardContent className="p-6 relative">
// //                         <div className="flex items-start gap-4">
// //                           <div
// //                             className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
// //                             style={{
// //                               backgroundColor: `${reason.color}15`,
// //                               border: `2px solid ${reason.color}30`
// //                             }}
// //                           >
// //                             <reason.icon className="w-7 h-7" style={{ color: reason.color }} />
// //                           </div>

// //                           <div className="flex-1">
// //                             <h4
// //                               className="font-bold text-lg mb-2 transition-colors duration-500"
// //                               style={{ color: reason.color }}
// //                             >
// //                               {reason.title}
// //                             </h4>
// //                             <p className="text-gray-600 text-sm leading-relaxed">
// //                               {reason.description}
// //                             </p>
// //                           </div>
// //                         </div>

// //                         <div
// //                           className="absolute bottom-0 left-0 w-full h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
// //                           style={{ backgroundColor: reason.color }}
// //                         />
// //                       </CardContent>
// //                     </Card>
// //                   </motion.div>
// //                 ))}
// //               </div>

// //               {/* Schedule Visit CTA */}
// //               <Card className="border-0 shadow-xl overflow-hidden">
// //                 <div
// //                   className="px-6 pt-8 pb-6 text-center"
// //                   style={{
// //                     background: `linear-gradient(135deg, ${colors.limeMoss[100]} 0%, ${colors.sageGreen[100]} 100%)`,
// //                   }}
// //                 >
// //                   <Calendar className="w-16 h-16 mx-auto mb-4" style={{ color: colors.limeMoss[500] }} />
// //                   <CardTitle className="text-2xl font-bold mb-3" style={{ color: colors.limeMoss[700] }}>
// //                     Schedule a Visit
// //                   </CardTitle>
// //                   <p className="text-gray-700 text-lg mb-6">
// //                     Experience our nurturing environment and meet our dedicated team in person.
// //                   </p>

// //                   <Button
// //                     className="h-14 px-8 text-lg font-semibold rounded-full transition-all duration-500 transform hover:scale-105 group"
// //                     style={{
// //                       backgroundColor: colors.limeMoss[500],
// //                     }}
// //                   >
// //                     <span className="flex items-center gap-3">
// //                       Book Your Visit
// //                       <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
// //                     </span>
// //                   </Button>
// //                 </div>
// //               </Card>
// //             </motion.div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* MAP SECTION */}
// //       <section
// //         ref={mapRef}
// //         className="py-16 lg:py-24 relative overflow-hidden"
// //         style={{
// //           background: `linear-gradient(135deg, ${colors.balticBlue[50]} 0%, ${colors.richCerulean[50]} 100%)`
// //         }}
// //       >
// //         {/* Decorative Elements */}
// //         <div className="absolute inset-0 overflow-hidden">
// //           <div className="absolute top-0 left-0 w-64 h-64 rounded-full opacity-5"
// //                style={{ backgroundColor: colors.balticBlue[300] }} />
// //           <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-5"
// //                style={{ backgroundColor: colors.sageGreen[300] }} />
// //         </div>

// //         <div className="container mx-auto px-4 relative z-10">
// //           <motion.div
// //             initial={{ opacity: 0, y: 50 }}
// //             animate={isMapInView ? { opacity: 1, y: 0 } : {}}
// //             transition={{ duration: 0.8 }}
// //             className="text-center mb-12 lg:mb-16"
// //           >
// //             <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
// //                  style={{
// //                    backgroundColor: colors.balticBlue[100],
// //                    border: `3px solid ${colors.balticBlue[300]}`
// //                  }}>
// //               <MapPin className="w-10 h-10" style={{ color: colors.balticBlue[500] }} />
// //             </div>

// //             <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: colors.balticBlue[900] }}>
// //               Find Our Campus
// //             </h2>
// //             <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
// //               Located in the heart of Chennai, our school provides a safe, nurturing environment
// //               that's easily accessible for families across the city.
// //             </p>
// //           </motion.div>

// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.95, y: 30 }}
// //             animate={isMapInView ? { opacity: 1, scale: 1, y: 0 } : {}}
// //             transition={{ duration: 0.8, delay: 0.2 }}
// //             className="rounded-2xl overflow-hidden shadow-3xl border-4"
// //             style={{ borderColor: colors.balticBlue[200] }}
// //           >
// //             <iframe
// //               src={contactContent.map.embedUrl}
// //               width="100%"
// //               height="500"
// //               style={{ border: 0 }}
// //               allowFullScreen
// //               loading="lazy"
// //               referrerPolicy="no-referrer-when-downgrade"
// //               title="Vruksh Special School Location"
// //               className="w-full"
// //             />

// //             {/* Map Overlay Info */}
// //             <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-xs">
// //               <div className="flex items-center gap-3 mb-2">
// //                 <div className="w-3 h-3 rounded-full animate-pulse"
// //                      style={{ backgroundColor: colors.sageGreen[500] }} />
// //                 <span className="font-bold" style={{ color: colors.balticBlue[900] }}>
// //                   Vruksh Special School
// //                 </span>
// //               </div>
// //               <p className="text-sm text-gray-700">
// //                 Plot No.12, 3rd Street, Shanthinikethan Colony, Madambakkam
// //               </p>
// //             </div>
// //           </motion.div>

// //           {/* Additional Location Info */}
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             animate={isMapInView ? { opacity: 1, y: 0 } : {}}
// //             transition={{ duration: 0.8, delay: 0.4 }}
// //             className="mt-12 grid md:grid-cols-3 gap-6"
// //           >
// //             <Card className="border-0 shadow-lg">
// //               <CardContent className="p-6 text-center">
// //                 <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center"
// //                      style={{ backgroundColor: colors.sageGreen[100] }}>
// //                   <span className="text-2xl font-bold" style={{ color: colors.sageGreen[500] }}>15</span>
// //                 </div>
// //                 <h4 className="font-bold text-lg mb-2" style={{ color: colors.balticBlue[900] }}>
// //                   Minutes from Tambaram
// //                 </h4>
// //                 <p className="text-gray-600">Conveniently located near major transport hubs</p>
// //               </CardContent>
// //             </Card>

// //             <Card className="border-0 shadow-lg">
// //               <CardContent className="p-6 text-center">
// //                 <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center"
// //                      style={{ backgroundColor: colors.richCerulean[100] }}>
// //                   <span className="text-2xl font-bold" style={{ color: colors.richCerulean[500] }}>P</span>
// //                 </div>
// //                 <h4 className="font-bold text-lg mb-2" style={{ color: colors.balticBlue[900] }}>
// //                   Ample Parking
// //                 </h4>
// //                 <p className="text-gray-600">Safe and secure parking facilities available</p>
// //               </CardContent>
// //             </Card>

// //             <Card className="border-0 shadow-lg">
// //               <CardContent className="p-6 text-center">
// //                 <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center"
// //                      style={{ backgroundColor: colors.limeMoss[100] }}>
// //                   <span className="text-2xl font-bold" style={{ color: colors.limeMoss[500] }}>✓</span>
// //                 </div>
// //                 <h4 className="font-bold text-lg mb-2" style={{ color: colors.balticBlue[900] }}>
// //                   Wheelchair Accessible
// //                 </h4>
// //                 <p className="text-gray-600">Fully accessible infrastructure</p>
// //               </CardContent>
// //             </Card>
// //           </motion.div>
// //         </div>
// //       </section>
// //     </div>
// //   )
// // }

// "use client"

// import type React from "react"

// import { motion, useInView } from "framer-motion"
// import { useRef, useState } from "react"
// import { MapPin, Send, ArrowRight, Calendar, Users, CheckCircle, Phone, Mail, Clock, Globe, X } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { PageHeader } from "@/components/page-header"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

// // Color palette from your specification
// const colors = {
//   balticBlue: {
//     50: "#f0f8fc",
//     100: "#b9e9fc",
//     200: "#73d4fa",
//     300: "#2dbef7",
//     400: "#089bd5",
//     500: "#05668d",
//     600: "#045372",
//     700: "#033e56",
//     800: "#022a39",
//     900: "#01151d",
//   },
//   richCerulean: {
//     50: "#e8f0f7",
//     100: "#d7e5ef",
//     200: "#afcbde",
//     300: "#88b1ce",
//     400: "#6097be",
//     500: "#427aa1",
//     600: "#356282",
//     700: "#284a62",
//     800: "#1b3141",
//     900: "#0d1921",
//   },
//   aliceBlue: {
//     50: "#fbfcfe",
//     100: "#f7fafd",
//     200: "#f3f7fc",
//     300: "#eff4fb",
//     400: "#ebf2fa",
//     500: "#9dbfe7",
//     600: "#508dd3",
//     700: "#275d9b",
//     800: "#132f4e",
//     900: "#051529",
//   },
//   sageGreen: {
//     50: "#f5f9f0",
//     100: "#e1efd2",
//     200: "#c3dfa5",
//     300: "#a5ce78",
//     400: "#87be4b",
//     500: "#679436",
//     600: "#53782b",
//     700: "#3e5a20",
//     800: "#293c16",
//     900: "#151e0b",
//   },
//   limeMoss: {
//     50: "#fbffe6",
//     100: "#f6ffbf",
//     200: "#eeff7e",
//     300: "#e5ff3e",
//     400: "#dbfd00",
//     500: "#a5be00",
//     600: "#839700",
//     700: "#627100",
//     800: "#414b00",
//     900: "#212600",
//   },
// }
// const contactContent = {
//   hero: {
//     subtitle:
//       "We're here to support you. Reach out to Vruksh Special School for admissions, programs, or any queries.",
//     quickContact: [
//       {
//         icon: Phone,
//         title: "Call Us",
//         value: "9444487829 / 9445326187",
//         description: "Available 9 AM - 5 PM",
//        bgColor: colors.sageGreen[50],
//         textColor: colors.balticBlue[900],
//         borderColor: colors.balticBlue[900],
//         accentColor: colors.balticBlue[500],
//       },
//       {
//         icon: Mail,
//         title: "Email Us",
//         value: "vrukshspecialschool@gmail.com",
//         description: "shannesh@gmail.com",
//         bgColor: colors.sageGreen[50],
//         textColor: colors.sageGreen[900],
//         borderColor: colors.sageGreen[900],
//         accentColor: colors.sageGreen[500],
//       },
//       {
//         icon: MapPin,
//         title: "Visit Us",
//         value: "Madambakkam, Chennai",
//         description: "Plot No.12, 3rd Street, Shanthinikethan Colony",
//         bgColor: colors.sageGreen[50],
//         textColor: colors.balticBlue[900],
//         borderColor: colors.balticBlue[900],
//         accentColor: colors.balticBlue[500],
//       },
//     ],
//   },

//   form: {
//     title: "Send Us a Message",
//     description: "Have questions or need assistance? Fill out the form and our team will get back to you shortly.",
//     subjects: [
//       { label: "General Inquiry", value: "General Inquiry" },
//       { label: "Admissions", value: "Admissions" },
//       { label: "Programs & Services", value: "Programs & Services" },
//       { label: "Support & Volunteering", value: "Support & Volunteering" },
//       { label: "Other", value: "Other" },
//     ],
//   },

//   contactInfo: {
//     title: "Get in Touch",
//     description: "We're always ready to assist you with any questions or concerns.",
//     items: [
//       {
//         icon: MapPin,
//         title: "Our Location",
//         content: [
//           "Plot No.12, 3rd Street, Shanthinikethan Colony,",
//           "Madambakkam, Chennai – 600126",
//         ],
//         bgColor: colors.balticBlue[50],
//         textColor: colors.balticBlue[900],
//         accentColor: colors.balticBlue[700],
//         borderColor: colors.balticBlue[800],
//       },
//       {
//         icon: Phone,
//         title: "Phone Numbers",
//         content: ["9444487829", "9445326187"],
//         bgColor: colors.balticBlue[50],
//         textColor: colors.balticBlue[900],
//         accentColor: colors.balticBlue[700],
//         borderColor: colors.balticBlue[800],
//       },
//       {
//         icon: Mail,
//         title: "Email Addresses",
//         content: ["vrukshspecialschool@gmail.com", "shannesh@gmail.com"],
//         bgColor: colors.balticBlue[50],
//         textColor: colors.balticBlue[900],
//         accentColor: colors.balticBlue[700],
//         borderColor: colors.balticBlue[800],
//       },
//       {
//         icon: Clock,
//         title: "Office Hours",
//         content: ["Monday - Friday: 9:00 AM - 5:00 PM", "Saturday: 9:00 AM - 1:00 PM"],
//         bgColor: colors.balticBlue[50],
//         textColor: colors.balticBlue[900],
//         accentColor: colors.balticBlue[700],
//         borderColor: colors.balticBlue[800],
//       },
//     ],
//   },

//   whyContact: [
//     {
//       title: "Programs & Facilities",
//       description: "Learn more about our specialized programs and state-of-the-art facilities.",
//       icon: Users,
//       bgColor: colors.balticBlue[50],
//       textColor: colors.balticBlue[900],
//       accentColor: colors.balticBlue[700],
//     },
//     {
//       title: "Admissions Guidance",
//       description: "Get personalized guidance on admissions and support services for your child.",
//       icon: CheckCircle,
//       bgColor: colors.sageGreen[50],
//       textColor: colors.sageGreen[900],
//       accentColor: colors.sageGreen[500],

//     },
//     {
//       title: "School Visit",
//       description: "Schedule a visit to interact with our team and experience our environment.",
//       icon: Calendar,
//       bgColor: colors.sageGreen[50],
//       textColor: colors.sageGreen[900],
//       accentColor: colors.sageGreen[500],
//     },
//     {
//       title: "Personalized Support",
//       description: "Understand how we can support your child's unique needs and abilities.",
//       icon: Globe,
//       bgColor: colors.balticBlue[50],
//       textColor: colors.balticBlue[900],
//       accentColor: colors.balticBlue[700],
//     },
//   ],

//   map: {
//     embedUrl:
//       "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7774.325127934843!2d80.14293!3d12.98766!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f596cf93715f%3A0x6a3f70831cf8ed52!2sPlot%20No.12%2C%203rd%20Street%2C%20Shanthinikethan%20Colony%2C%20Madambakkam%2C%20Chennai%20600126!5e0!3m2!1sen!2sin!4v1733900300000!5m2!1sen!2sin",
//   },
// }

// export default function ContactPage() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   })
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [isLocationDialogOpen, setIsLocationDialogOpen] = useState(false)

//   const heroRef = useRef<HTMLElement>(null)
//   const formRef = useRef<HTMLElement>(null)
//   const mapRef = useRef<HTMLElement>(null)

//   const isHeroInView = useInView(heroRef, { once: true })
//   const isFormInView = useInView(formRef, { once: true, margin: "-100px" })
//   const isMapInView = useInView(mapRef, { once: true, margin: "-100px" })

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value })
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setIsSubmitting(true)

//     await new Promise((resolve) => setTimeout(resolve, 2000))

//     setIsSubmitting(false)
//     setFormData({
//       name: "",
//       email: "",
//       phone: "",
//       subject: "",
//       message: "",
//     })

//     alert("Thank you for your message! We'll get back to you soon.")
//   }

//   return (
//     <div className="min-h-screen overflow-hidden" style={{ backgroundColor: colors.aliceBlue[50] }}>
//       {/* Location Dialog */}
//       <Dialog open={isLocationDialogOpen} onOpenChange={setIsLocationDialogOpen}>
//         <DialogContent className="sm:max-w-md" style={{ backgroundColor: colors.aliceBlue[50] }}>
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2">
//               <MapPin className="w-5 h-5" style={{ color: colors.balticBlue[500] }} />
//               <span style={{ color: colors.balticBlue[900] }}>Our Location</span>
//             </DialogTitle>
//             <DialogDescription style={{ color: colors.balticBlue[700] }}>
//               Detailed address and directions
//             </DialogDescription>
//           </DialogHeader>
//           <div className="space-y-4">
//             <div className="p-4 rounded-lg" style={{ backgroundColor: colors.balticBlue[50] }}>
//               <h4 className="font-bold mb-2" style={{ color: colors.balticBlue[900] }}>Complete Address</h4>
//               <p className="space-y-1" style={{ color: colors.balticBlue[700] }}>
//                 <span>Plot No.12, 3rd Street</span><br />
//                 <span>Shanthinikethan Colony</span><br />
//                 <span>Madambakkam</span><br />
//                 <span>Chennai – 600126</span>
//               </p>
//             </div>
//             <div className="p-4 rounded-lg" style={{ backgroundColor: colors.sageGreen[50] }}>
//               <h4 className="font-bold mb-2" style={{ color: colors.sageGreen[900] }}>Landmarks</h4>
//               <ul className="space-y-1" style={{ color: colors.sageGreen[700] }}>
//                 <li>• Near Madambakkam Main Road</li>
//                 <li>• 1km from Madambakkam Lake</li>
//                 <li>• Opposite to Shanthi Nagar Park</li>
//               </ul>
//             </div>
//             <div className="flex gap-2 pt-4">
//               <Button
//                 className="flex-1"
//                 onClick={() => setIsLocationDialogOpen(false)}
//                 style={{ backgroundColor: colors.balticBlue[500] }}
//               >
//                 Got it
//               </Button>
//               <Button
//                 className="flex-1"
//                 variant="outline"
//                 onClick={() => {
//                   setIsLocationDialogOpen(false)
//                   // Scroll to map section
//                   mapRef.current?.scrollIntoView({ behavior: 'smooth' })
//                 }}
//                 style={{
//                   borderColor: colors.balticBlue[300],
//                   color: colors.balticBlue[700]
//                 }}
//               >
//                 View on Map
//               </Button>
//             </div>
//           </div>
//         </DialogContent>
//       </Dialog>

//       {/* HERO SECTION */}
//       <section ref={heroRef} className="relative pt-24 sm:pt-32 pb-16 sm:pb-20 overflow-hidden">
//         {/* Background Elements */}
//         <div className="absolute inset-0 overflow-hidden">
//           <div
//             className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-10 blur-3xl"
//             style={{ backgroundColor: colors.balticBlue[800] }}
//           />
//           <div
//             className="absolute top-60 -left-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
//             style={{ backgroundColor: colors.sageGreen[800] }}
//           />
//           <div
//             className="absolute -bottom-40 right-1/3 w-64 h-64 rounded-full opacity-10 blur-3xl"
//             style={{ backgroundColor: colors.richCerulean[800] }}
//           />
//         </div>

//         <div className="container mx-auto px-4 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center max-w-5xl mx-auto"
//           >
//             <PageHeader
//               heading="Connect with Vruksh Special School"
//               subheading={contactContent.hero.subtitle}
//               gradient
//             />

//             <motion.div
//               className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-12 lg:mt-16 max-w-6xl mx-auto"
//               initial={{ opacity: 0, y: 30 }}
//               animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.8, delay: 0.3 }}
//             >
//               {contactContent.hero.quickContact.map((contact, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
//                   transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
//                 >
//                   <div
//                     className="h-full group cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl rounded-2xl p-6 relative overflow-hidden"
//                     style={{
//                       backgroundColor: contact.bgColor,
//                       border: `2px solid ${contact.borderColor}`,
//                     }}
//                     onMouseEnter={(e) => {
//                       e.currentTarget.style.borderColor = contact.accentColor
//                     }}
//                     onMouseLeave={(e) => {
//                       e.currentTarget.style.borderColor = contact.borderColor
//                     }}
//                   >
//                     {/* Accent Border */}
//                     <div
//                       className="absolute top-0 left-0 w-full h-1 transition-all duration-500 group-hover:h-2"
//                       style={{ backgroundColor: contact.accentColor }}
//                     />

//                     <div className="text-center">
//                       <div className="relative">
//                         <div
//                           className="w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500"
//                           style={{
//                             backgroundColor: `${contact.accentColor}15`,
//                             border: `2px solid ${contact.accentColor}30`
//                           }}
//                         >
//                           <contact.icon
//                             className="w-8 h-8 lg:w-10 lg:h-10 transition-transform duration-500 group-hover:scale-110"
//                             style={{ color: contact.accentColor }}
//                           />
//                         </div>
//                       </div>

//                       <h3
//                         className="font-bold text-lg lg:text-xl mb-2 transition-colors duration-500 group-hover:translate-y-[-2px]"
//                         style={{ color: contact.textColor }}
//                       >
//                         {contact.title}
//                       </h3>

//                       <p
//                         className="font-semibold mb-1 text-base lg:text-lg"
//                         style={{ color: contact.textColor }}
//                       >
//                         {contact.value}
//                       </p>

//                       <p
//                         className="text-sm lg:text-base opacity-80"
//                         style={{ color: contact.textColor }}
//                       >
//                         {contact.description}
//                       </p>
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* FORM + INFO SECTION */}
//       <section
//         ref={formRef}
//         className="py-16 lg:py-24 relative"
//         style={{
//           background: `linear-gradient(135deg, ${colors.aliceBlue[100]} 0%, ${colors.aliceBlue[200]} 50%, ${colors.aliceBlue[100]} 100%)`
//         }}
//       >
//         <div className="container mx-auto px-4">
//           <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
//             {/* CONTACT FORM */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.8 }}
//               className="lg:sticky lg:top-8"
//             >
//               <div className="rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-3xl"
//                    style={{
//                      backgroundColor: colors.balticBlue[50],
//                      border: `2px solid ${colors.balticBlue[900]}`
//                    }}>
//                 {/* Form Header */}
//                 <div
//                   className="px-6 pt-8 pb-6"
//                   style={{
//                     background: `linear-gradient(135deg, ${colors.sageGreen[500]} 0%, ${colors.sageGreen[500]} 100%)`,
//                     borderBottom: `3px solid ${colors.sageGreen[900]}`
//                   }}
//                 >
//                   <div className="flex items-center gap-3 text-2xl lg:text-3xl font-bold mb-2">
//                     <Send className="w-7 h-7" style={{ color: colors.balticBlue[900] }} />
//                     <span style={{ color: colors.balticBlue[900] }}>
//                       {contactContent.form.title}
//                     </span>
//                   </div>
//                   <p style={{ color: colors.balticBlue[900] }}>
//                     {contactContent.form.description}
//                   </p>
//                 </div>

//                 <div className="p-6 lg:p-8">
//                   <form onSubmit={handleSubmit} className="space-y-6">
//                     <div className="grid sm:grid-cols-2 gap-6">
//                       <div className="space-y-3">
//                         <label htmlFor="name" className="text-sm font-semibold uppercase tracking-wider" style={{ color: colors.balticBlue[900] }}>
//                           Full Name *
//                         </label>
//                         <Input
//                           id="name"
//                           name="name"
//                           value={formData.name}
//                           onChange={handleInputChange}
//                           placeholder="Your full name"
//                           required
//                           className="h-14 rounded-lg border-2 focus:border-2 transition-all duration-300 text-lg"
//                           style={{
//                             backgroundColor: colors.aliceBlue[50],
//                             borderColor: colors.sageGreen[500],
//                             color: colors.balticBlue[900],
//                           }}
//                         />
//                       </div>

//                       <div className="space-y-3">
//                         <label htmlFor="email" className="text-sm font-semibold uppercase tracking-wider" style={{ color: colors.balticBlue[900] }}>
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
//                           className="h-14 rounded-lg border-2 focus:border-2 transition-all duration-300 text-lg"
//                           style={{
//                             backgroundColor: colors.aliceBlue[50],
//                             borderColor: colors.sageGreen[500],
//                             color: colors.balticBlue[900],
//                           }}
//                         />
//                       </div>
//                     </div>

//                     <div className="space-y-3">
//                       <label htmlFor="phone" className="text-sm font-semibold uppercase tracking-wider" style={{ color: colors.balticBlue[900] }}>
//                         Phone Number
//                       </label>
//                       <Input
//                         id="phone"
//                         name="phone"
//                         type="tel"
//                         value={formData.phone}
//                         onChange={handleInputChange}
//                         placeholder="9444487829"
//                         className="h-14 rounded-lg border-2 focus:border-2 transition-all duration-300 text-lg"
//                         style={{
//                           backgroundColor: colors.aliceBlue[50],
//                           borderColor: colors.sageGreen[500],
//                           color: colors.balticBlue[900],
//                         }}
//                       />
//                     </div>

//                     <div className="space-y-3">
//                       <label htmlFor="subject" className="text-sm font-semibold uppercase tracking-wider" style={{ color: colors.balticBlue[900] }}>
//                         Subject *
//                       </label>
//                       <div className="relative">
//                         <select
//                           id="subject"
//                           name="subject"
//                           value={formData.subject}
//                           onChange={handleInputChange}
//                           required
//                           className="w-full h-14 px-4 rounded-lg border-2 appearance-none focus:border-2 transition-all duration-300 text-lg cursor-pointer"
//                           style={{
//                             backgroundColor: colors.aliceBlue[50],
//                             borderColor: colors.sageGreen[500],
//                             color: colors.balticBlue[900],
//                           }}
//                         >
//                           <option value="">Select inquiry type</option>
//                           {contactContent.form.subjects.map((sub, index) => (
//                             <option key={index} value={sub.value}>
//                               {sub.label}
//                             </option>
//                           ))}
//                         </select>
//                         <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                           <ArrowRight className="w-5 h-5 rotate-90" style={{ color: colors.sageGreen[500]}} />
//                         </div>
//                       </div>
//                     </div>

//                     <div className="space-y-3">
//                       <label htmlFor="message" className="text-sm font-semibold uppercase tracking-wider" style={{ color: colors.balticBlue[900] }}>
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
//                         className="rounded-lg border-2 focus:border-2 transition-all duration-300 resize-none text-lg"
//                         style={{
//                           backgroundColor: colors.aliceBlue[50],
//                           borderColor: colors.sageGreen[500],
//                           color: colors.balticBlue[900],
//                         }}
//                       />
//                     </div>

//                     <Button
//                       type="submit"
//                       disabled={isSubmitting}
//                       className="w-full h-14 text-lg font-semibold rounded-lg transition-all duration-500 transform hover:scale-[1.02] group relative overflow-hidden"
//                       style={{
//                         backgroundColor: colors.sageGreen[500],
//                       }}
//                     >
//                       <span className="relative z-10 flex items-center justify-center">
//                         {isSubmitting ? (
//                           <>
//                             <div className="w-6 h-6 mr-3 border-2 border-white/50 border-t-white rounded-full animate-spin" />
//                             Sending Message...
//                           </>
//                         ) : (
//                           <>
//                             Send Message
//                             <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
//                           </>
//                         )}
//                       </span>
//                       <div
//                         className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
//                         style={{
//                           background: `linear-gradient(90deg, ${colors.sageGreen[500]} 0%, ${colors.limeMoss[500]} 100%)`
//                         }}
//                       />
//                     </Button>
//                   </form>
//                 </div>
//               </div>
//             </motion.div>

//             {/* CONTACT INFORMATION & FEATURES */}
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               animate={isFormInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               className="space-y-8"
//             >
//               {/* Contact Info Section */}
//               <div className="rounded-2xl overflow-hidden shadow-xl"
//                    style={{
//                      backgroundColor: colors.richCerulean[50],
//                      border: `2px solid ${colors.richCerulean[800]}`
//                    }}>
//                 <div
//                   className="px-6 pt-8 pb-6"
//                   style={{
//                     background: colors.balticBlue[700],
//                     borderBottom: `3px solid ${colors.richCerulean[800]}`
//                   }}
//                 >
//                   <div className="flex items-center gap-3 text-xl lg:text-2xl font-bold mb-2">
//                     <div
//                       className="w-12 h-12 rounded-full flex items-center justify-center"
//                       style={{ backgroundColor: colors.richCerulean[100] }}
//                     >
//                       <Phone className="w-6 h-6" style={{ color: colors.richCerulean[700] }} />
//                     </div>
//                     <span style={{ color: colors.richCerulean[50] }}>
//                       {contactContent.contactInfo.title}
//                     </span>
//                   </div>
//                   <p style={{ color: colors.richCerulean[50] }}>
//                     {contactContent.contactInfo.description}
//                   </p>
//                 </div>

//                 <div className="p-6 space-y-6">
//                   {contactContent.contactInfo.items.map((item, index) => (
//                     <motion.div
//                       key={index}
//                       whileHover={{ scale: 1.02, x: 5 }}
//                       className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300 hover:shadow-lg"
//                       style={{
//                         backgroundColor: item.bgColor,
//                         border: `2px solid ${item.borderColor || item.accentColor + '40'}`
//                       }}
//                     >
//                       <div
//                         className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
//                         style={{
//                           backgroundColor: `${item.accentColor}15`,
//                           border: `2px solid ${item.accentColor}30`
//                         }}
//                       >
//                         <item.icon className="w-6 h-6" style={{ color: item.accentColor }} />
//                       </div>

//                       <div className="flex-1">
//                         <h4
//                           className="font-bold text-lg mb-1"
//                           style={{ color: item.textColor }}
//                         >
//                           {item.title}
//                         </h4>

//                         {Array.isArray(item.content) ? (
//                           <div className="space-y-1">
//                             {item.content.map((line, i) => (
//                               <p
//                                 key={i}
//                                 className="font-medium"
//                                 style={{ color: item.textColor }}
//                               >
//                                 {line}
//                               </p>
//                             ))}
//                           </div>
//                         ) : (
//                           <p className="font-medium" style={{ color: item.textColor }}>
//                             {item.content}
//                           </p>
//                         )}
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               </div>

//               {/* Why Contact Grid */}
//               <div className="grid sm:grid-cols-2 gap-6">
//                 {contactContent.whyContact.map((reason, index) => (
//                   <motion.div
//                     key={index}
//                     whileHover={{
//                       scale: 1.05,
//                       rotateY: 5,
//                       transition: { duration: 0.3 }
//                     }}
//                   >
//                     <div className="h-full rounded-2xl border-2 shadow-lg transition-all duration-500 hover:shadow-2xl group overflow-hidden p-6"
//                          style={{
//                            backgroundColor: reason.bgColor,
//                            borderColor: reason.accentColor + '40'
//                          }}>
//                       <div className="flex items-start gap-4">
//                         <div
//                           className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
//                           style={{
//                             backgroundColor: `${reason.accentColor}15`,
//                             border: `2px solid ${reason.accentColor}30`
//                           }}
//                         >
//                           <reason.icon className="w-7 h-7" style={{ color: reason.accentColor }} />
//                         </div>

//                         <div className="flex-1">
//                           <h4
//                             className="font-bold text-lg mb-2 transition-colors duration-500"
//                             style={{ color: reason.textColor }}
//                           >
//                             {reason.title}
//                           </h4>
//                           <p style={{ color: reason.textColor, opacity: 0.9 }} className="text-sm leading-relaxed">
//                             {reason.description}
//                           </p>
//                         </div>
//                       </div>

//                       <div
//                         className="mt-4 h-1 w-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
//                         style={{ backgroundColor: reason.accentColor }}
//                       />
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>

//               {/* Schedule Visit CTA */}
//               <div className="rounded-2xl overflow-hidden shadow-xl p-8 text-center"
//                    style={{
//                      backgroundColor: colors.limeMoss[100],
//                      border: `2px solid ${colors.limeMoss[300]}`
//                    }}>
//                 <Calendar className="w-16 h-16 mx-auto mb-4" style={{ color: colors.limeMoss[600] }} />
//                 <h3 className="text-2xl font-bold mb-3" style={{ color: colors.limeMoss[800] }}>
//                   Schedule a Visit
//                 </h3>
//                 <p className="text-lg mb-6" style={{ color: colors.limeMoss[700] }}>
//                   Experience our nurturing environment and meet our dedicated team in person.
//                 </p>

//                 <Button
//                   className="h-14 px-8 text-lg font-semibold rounded-full transition-all duration-500 transform hover:scale-105 group"
//                   style={{
//                     backgroundColor: colors.limeMoss[500],
//                   }}
//                 >
//                   <span className="flex items-center gap-3">
//                     Book Your Visit
//                     <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
//                   </span>
//                 </Button>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* MAP SECTION */}
//       <section
//         ref={mapRef}
//         className="py-16 lg:py-24 relative overflow-hidden"
//         style={{
//           background: `linear-gradient(135deg, ${colors.balticBlue[100]} 0%, ${colors.richCerulean[100]} 100%)`
//         }}
//       >
//         {/* Decorative Elements */}
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute top-0 left-0 w-64 h-64 rounded-full opacity-10"
//                style={{ backgroundColor: colors.balticBlue[300] }} />
//           <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10"
//                style={{ backgroundColor: colors.sageGreen[300] }} />
//         </div>

//         <div className="container mx-auto px-4 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isMapInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-12 lg:mb-16"
//           >
//             <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
//                  style={{
//                    backgroundColor: colors.balticBlue[200],
//                    border: `3px solid ${colors.balticBlue[400]}`
//                  }}>
//               <MapPin className="w-10 h-10" style={{ color: colors.balticBlue[700] }} />
//             </div>

//             <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: colors.balticBlue[900] }}>
//               Find Our Campus
//             </h2>
//             <p className="text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: colors.balticBlue[700] }}>
//               Located in the heart of Chennai, our school provides a safe, nurturing environment
//               that's easily accessible for families across the city.
//             </p>

//             {/* Address Card above map */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={isMapInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               className="mt-8 inline-block"
//             >
//               <div
//                 className="inline-flex items-center gap-3 px-6 py-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg group"
//                 style={{
//                   backgroundColor: colors.sageGreen[100],
//                   border: `2px solid ${colors.sageGreen[300]}`
//                 }}
//                 onClick={() => setIsLocationDialogOpen(true)}
//               >
//                 <div className="w-10 h-10 rounded-lg flex items-center justify-center"
//                      style={{ backgroundColor: colors.sageGreen[200] }}>
//                   <MapPin className="w-5 h-5" style={{ color: colors.sageGreen[700] }} />
//                 </div>
//                 <div className="text-left">
//                   <p className="font-bold text-lg group-hover:underline" style={{ color: colors.sageGreen[900] }}>
//                     View Complete Address
//                   </p>
//                   <p className="text-sm" style={{ color: colors.sageGreen[700] }}>
//                     Click to see detailed location information
//                   </p>
//                 </div>
//                 <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1"
//                           style={{ color: colors.sageGreen[700] }} />
//               </div>
//             </motion.div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.95, y: 30 }}
//             animate={isMapInView ? { opacity: 1, scale: 1, y: 0 } : {}}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="rounded-2xl overflow-hidden shadow-3xl border-4"
//             style={{ borderColor: colors.balticBlue[300] }}
//           >
//             <iframe
//               src={contactContent.map.embedUrl}
//               width="100%"
//               height="500"
//               style={{ border: 0 }}
//               allowFullScreen
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//               title="Vruksh Special School Location"
//               className="w-full"
//             />
//           </motion.div>

//           {/* Additional Location Info */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={isMapInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8, delay: 0.6 }}
//             className="mt-12 grid md:grid-cols-3 gap-6"
//           >
//             {[
//               {
//                 value: "15",
//                 label: "Minutes from Tambaram",
//                 description: "Conveniently located near major transport hubs",
//                 bgColor: colors.sageGreen[100],
//                 textColor: colors.sageGreen[900],
//                 accentColor: colors.sageGreen[500],
//               },
//               {
//                 value: "P",
//                 label: "Ample Parking",
//                 description: "Safe and secure parking facilities available",
//                 bgColor: colors.richCerulean[100],
//                 textColor: colors.richCerulean[900],
//                 accentColor: colors.richCerulean[500],
//               },
//               {
//                 value: "✓",
//                 label: "Wheelchair Accessible",
//                 description: "Fully accessible infrastructure",
//                 bgColor: colors.limeMoss[100],
//                 textColor: colors.limeMoss[900],
//                 accentColor: colors.limeMoss[500],
//               },
//             ].map((item, index) => (
//               <div
//                 key={index}
//                 className="rounded-xl p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl"
//                 style={{
//                   backgroundColor: item.bgColor,
//                   border: `2px solid ${item.accentColor + '40'}`
//                 }}
//               >
//                 <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center"
//                      style={{ backgroundColor: item.accentColor + '30' }}>
//                   <span className="text-2xl font-bold" style={{ color: item.accentColor }}>{item.value}</span>
//                 </div>
//                 <h4 className="font-bold text-lg mb-2" style={{ color: item.textColor }}>
//                   {item.label}
//                 </h4>
//                 <p style={{ color: item.textColor, opacity: 0.8 }}>{item.description}</p>
//               </div>
//             ))}
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   )
// }

"use client";

import type React from "react";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  MapPin,
  Send,
  ArrowRight,
  Calendar,
  Users,
  CheckCircle,
  Phone,
  Mail,
  Clock,
  Globe,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

// Simplified color palette using only sage green and baltic blue
const colors = {
  balticBlue: {
    50: "#f0f8fc",
    100: "#b9e9fc",
    200: "#73d4fa",
    300: "#2dbef7",
    400: "#089bd5",
    500: "#05668d",
    600: "#045372",
    700: "#033e56",
    800: "#022a39",
    900: "#01151d",
  },
  sageGreen: {
    50: "#f5f9f0",
    100: "#e1efd2",
    200: "#c3dfa5",
    300: "#a5ce78",
    400: "#87be4b",
    500: "#679436",
    600: "#53782b",
    700: "#3e5a20",
    800: "#293c16",
    900: "#151e0b",
  },
  white: "#ffffff",
  gray: {
    50: "#f9fafb",
    100: "#f3f4f6",
    200: "#e5e7eb",
    300: "#d1d5db",
    400: "#9ca3af",
    500: "#6b7280",
    600: "#4b5563",
    700: "#374151",
    800: "#1f2937",
    900: "#111827",
  },
};

const contactContent = {
  hero: {
    subtitle:
      "We're here to support you. Reach out to Vruksh Special School for admissions, programs, or any queries.",
    quickContact: [
      {
        icon: Phone,
        title: "Call Us",
        value: "9444487829 / 9445326187",
        description: "Available 9 AM - 5 PM",
        bgColor: colors.sageGreen[50],
        textColor: colors.sageGreen[900],
        borderColor: colors.sageGreen[300],
        accentColor: colors.sageGreen[500],
      },
      {
        icon: Mail,
        title: "Email Us",
        value: "vrukshspecialschool@gmail.com",
        description: "shannesh@gmail.com",
        bgColor: colors.balticBlue[50],
        textColor: colors.balticBlue[900],
        borderColor: colors.balticBlue[300],
        accentColor: colors.balticBlue[500],
      },
      {
        icon: MapPin,
        title: "Visit Us",
        value: "Madambakkam, Chennai",
        description: "Plot No.12, 3rd Street, Shanthinikethan Colony",
        bgColor: colors.sageGreen[50],
        textColor: colors.sageGreen[900],
        borderColor: colors.sageGreen[300],
        accentColor: colors.sageGreen[500],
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
    title: "Get in Touch",
    description:
      "We're always ready to assist you with any questions or concerns.",
    items: [
      {
        icon: MapPin,
        title: "Our Location",
        content: [
          "Plot No.12, 3rd Street, Shanthinikethan Colony,",
          "Madambakkam, Chennai – 600126",
        ],
        bgColor: colors.balticBlue[50],
        textColor: colors.balticBlue[900],
        accentColor: colors.balticBlue[500],
        borderColor: colors.balticBlue[300],
      },
      {
        icon: Phone,
        title: "Phone Numbers",
        content: ["9444487829", "9445326187"],
        bgColor: colors.sageGreen[50],
        textColor: colors.sageGreen[900],
        accentColor: colors.sageGreen[500],
        borderColor: colors.sageGreen[300],
      },
      {
        icon: Mail,
        title: "Email Addresses",
        content: ["vrukshspecialschool@gmail.com", "shannesh@gmail.com"],
        bgColor: colors.balticBlue[50],
        textColor: colors.balticBlue[900],
        accentColor: colors.balticBlue[500],
        borderColor: colors.balticBlue[300],
      },
      {
        icon: Clock,
        title: "Office Hours",
        content: [
          "Monday - Friday: 9:00 AM - 5:00 PM",
          "Saturday: 9:00 AM - 1:00 PM",
        ],
        bgColor: colors.sageGreen[50],
        textColor: colors.sageGreen[900],
        accentColor: colors.sageGreen[500],
        borderColor: colors.sageGreen[300],
      },
    ],
  },

  whyContact: [
    {
      title: "Programs & Facilities",
      description:
        "Learn more about our specialized programs and state-of-the-art facilities.",
      icon: Users,
      bgColor: colors.balticBlue[50],
      textColor: colors.balticBlue[900],
      accentColor: colors.balticBlue[500],
      borderColor: colors.balticBlue[300],
    },
    {
      title: "Admissions Guidance",
      description:
        "Get personalized guidance on admissions and support services for your child.",
      icon: CheckCircle,
      bgColor: colors.sageGreen[50],
      textColor: colors.sageGreen[900],
      accentColor: colors.sageGreen[500],
      borderColor: colors.sageGreen[300],
    },
    {
      title: "School Visit",
      description:
        "Schedule a visit to interact with our team and experience our environment.",
      icon: Calendar,
      bgColor: colors.balticBlue[50],
      textColor: colors.balticBlue[900],
      accentColor: colors.balticBlue[500],
      borderColor: colors.balticBlue[300],
    },
    {
      title: "Personalized Support",
      description:
        "Understand how we can support your child's unique needs and abilities.",
      icon: Globe,
      bgColor: colors.sageGreen[50],
      textColor: colors.sageGreen[900],
      accentColor: colors.sageGreen[500],
      borderColor: colors.sageGreen[300],
    },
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
  const [isLocationDialogOpen, setIsLocationDialogOpen] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLElement>(null);
  const whyContactRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLElement>(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isFormInView = useInView(formRef, { once: true, margin: "-100px" });
  const isWhyContactInView = useInView(whyContactRef, {
    once: true,
    margin: "-100px",
  });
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
    <div
      className="min-h-screen overflow-hidden"
      style={{ backgroundColor: colors.white }}
    >
      {/* Location Dialog */}
      <Dialog
        open={isLocationDialogOpen}
        onOpenChange={setIsLocationDialogOpen}
      >
        <DialogContent
          className="sm:max-w-md"
          style={{ backgroundColor: colors.white }}
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin
                className="w-5 h-5"
                style={{ color: colors.balticBlue[500] }}
              />
              <span style={{ color: colors.balticBlue[900] }}>
                Our Location
              </span>
            </DialogTitle>
            <DialogDescription style={{ color: colors.balticBlue[700] }}>
              Detailed address and directions
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div
              className="p-4 rounded-lg"
              style={{ backgroundColor: colors.balticBlue[50] }}
            >
              <h4
                className="font-bold mb-2"
                style={{ color: colors.balticBlue[900] }}
              >
                Complete Address
              </h4>
              <p
                className="space-y-1"
                style={{ color: colors.balticBlue[700] }}
              >
                <span>Plot No.12, 3rd Street</span>
                <br />
                <span>Shanthinikethan Colony</span>
                <br />
                <span>Madambakkam</span>
                <br />
                <span>Chennai – 600126</span>
              </p>
            </div>
            <div
              className="p-4 rounded-lg"
              style={{ backgroundColor: colors.sageGreen[50] }}
            >
              <h4
                className="font-bold mb-2"
                style={{ color: colors.sageGreen[900] }}
              >
                Landmarks
              </h4>
              <ul
                className="space-y-1"
                style={{ color: colors.sageGreen[700] }}
              >
                <li>• Near Madambakkam Main Road</li>
                <li>• 1km from Madambakkam Lake</li>
                <li>• Opposite to Shanthi Nagar Park</li>
              </ul>
            </div>
            <div className="flex gap-2 pt-4">
              <Button
                className="flex-1"
                onClick={() => setIsLocationDialogOpen(false)}
                style={{ backgroundColor: colors.balticBlue[500] }}
              >
                Got it
              </Button>
              <Button
                className="flex-1"
                variant="outline"
                onClick={() => {
                  setIsLocationDialogOpen(false);
                  mapRef.current?.scrollIntoView({ behavior: "smooth" });
                }}
                style={{
                  borderColor: colors.balticBlue[300],
                  color: colors.balticBlue[700],
                }}
              >
                View on Map
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* SECTION 1: HERO - Subtle dot pattern background */}
      <section
        ref={heroRef}
        className="relative pt-24 sm:pt-32 pb-16 sm:pb-20 overflow-hidden"
      >
        {/* Background Pattern - Subtle dots */}
        <div className="absolute inset-0 overflow-hidden opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(${colors.balticBlue[500]} 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(${colors.sageGreen[500]} 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
              backgroundPosition: "20px 20px",
            }}
          />
        </div>

        {/* Subtle gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${colors.white} 0%, ${colors.gray[50]} 100%)`,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <PageHeader
              heading="Connect with Vruksh Special School"
              subheading={contactContent.hero.subtitle}
              gradient
            />

            <motion.div
              className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-12 lg:mt-16 max-w-6xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {contactContent.hero.quickContact.map((contact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                >
                  <div
                    className="h-full group cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-lg rounded-2xl p-6 relative overflow-hidden backdrop-blur-sm"
                    style={{
                      backgroundColor: `${contact.bgColor}dd`,
                      border: `1px solid ${contact.borderColor}`,
                      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.05)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = contact.accentColor;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = contact.borderColor;
                    }}
                  >
                    {/* Accent Border */}
                    <div
                      className="absolute top-0 left-0 w-full h-1 transition-all duration-500 group-hover:h-2"
                      style={{ backgroundColor: contact.accentColor }}
                    />

                    <div className="text-center">
                      <div className="relative">
                        <div
                          className="w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500"
                          style={{
                            backgroundColor: `${contact.accentColor}15`,
                            border: `1px solid ${contact.accentColor}30`,
                          }}
                        >
                          <contact.icon
                            className="w-8 h-8 lg:w-10 lg:h-10 transition-transform duration-500 group-hover:scale-110"
                            style={{ color: contact.accentColor }}
                          />
                        </div>
                      </div>

                      <h3
                        className="font-bold text-lg lg:text-xl mb-2 transition-colors duration-500 group-hover:translate-y-[-2px]"
                        style={{ color: contact.textColor }}
                      >
                        {contact.title}
                      </h3>

                      <p
                        className="font-semibold mb-1 text-base lg:text-lg"
                        style={{ color: contact.textColor }}
                      >
                        {contact.value}
                      </p>

                      <p
                        className="text-sm lg:text-base opacity-80"
                        style={{ color: contact.textColor }}
                      >
                        {contact.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: FORM & CONTACT INFO - Subtle wave pattern */}
      <section
        ref={formRef}
        className="py-16 lg:py-24 relative overflow-hidden"
      >
        {/* Wave Pattern Background */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <svg
            className="absolute w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="wave-pattern"
                x="0"
                y="0"
                width="100"
                height="100"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 50 Q25 40,50 50 T100 50"
                  fill="none"
                  stroke={colors.sageGreen[300]}
                  strokeWidth="1"
                />
                <path
                  d="M0 70 Q25 60,50 70 T100 70"
                  fill="none"
                  stroke={colors.balticBlue[300]}
                  strokeWidth="1"
                />
                <path
                  d="M0 30 Q25 20,50 30 T100 30"
                  fill="none"
                  stroke={colors.sageGreen[300]}
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wave-pattern)" />
          </svg>
        </div>

        {/* Subtle gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${colors.sageGreen[50]}15 0%, ${colors.balticBlue[50]}15 100%)`,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* CONTACT FORM */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="lg:sticky lg:top-8"
            >
              <div
                className="rounded-2xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-xl backdrop-blur-sm"
                style={{
                  backgroundColor: `${colors.white}dd`,
                  border: `1px solid ${colors.sageGreen[200]}`,
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
                }}
              >
                {/* Form Header */}
                <div
                  className="px-6 pt-8 pb-6"
                  style={{
                    backgroundColor: colors.balticBlue[500],
                    borderBottom: `2px solid ${colors.balticBlue[600]}`,
                  }}
                >
                  <div className="flex items-center gap-3 text-2xl lg:text-3xl font-bold mb-2">
                    <Send className="w-7 h-7" style={{ color: colors.white }} />
                    <span style={{ color: colors.white }}>
                      {contactContent.form.title}
                    </span>
                  </div>
                  <p style={{ color: colors.white, opacity: 0.9 }}>
                    {contactContent.form.description}
                  </p>
                </div>

                <div className="p-6 lg:p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label
                          htmlFor="name"
                          className="text-sm font-semibold uppercase tracking-wider"
                          style={{ color: colors.balticBlue[900] }}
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
                          className="h-14 rounded-lg border-2 focus:border-2 transition-all duration-300 text-lg"
                          style={{
                            backgroundColor: colors.white,
                            borderColor: colors.sageGreen[200],
                            color: colors.gray[900],
                          }}
                        />
                      </div>

                      <div className="space-y-3">
                        <label
                          htmlFor="email"
                          className="text-sm font-semibold uppercase tracking-wider"
                          style={{ color: colors.balticBlue[900] }}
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
                          className="h-14 rounded-lg border-2 focus:border-2 transition-all duration-300 text-lg"
                          style={{
                            backgroundColor: colors.white,
                            borderColor: colors.sageGreen[200],
                            color: colors.gray[900],
                          }}
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label
                        htmlFor="phone"
                        className="text-sm font-semibold uppercase tracking-wider"
                        style={{ color: colors.balticBlue[900] }}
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
                        className="h-14 rounded-lg border-2 focus:border-2 transition-all duration-300 text-lg"
                        style={{
                          backgroundColor: colors.white,
                          borderColor: colors.sageGreen[200],
                          color: colors.gray[900],
                        }}
                      />
                    </div>

                    <div className="space-y-3">
                      <label
                        htmlFor="subject"
                        className="text-sm font-semibold uppercase tracking-wider"
                        style={{ color: colors.balticBlue[900] }}
                      >
                        Subject *
                      </label>
                      <div className="relative">
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                          className="w-full h-14 px-4 rounded-lg border-2 appearance-none focus:border-2 transition-all duration-300 text-lg cursor-pointer"
                          style={{
                            backgroundColor: colors.white,
                            borderColor: colors.sageGreen[200],
                            color: colors.gray[900],
                          }}
                        >
                          <option value="">Select inquiry type</option>
                          {contactContent.form.subjects.map((sub, index) => (
                            <option key={index} value={sub.value}>
                              {sub.label}
                            </option>
                          ))}
                        </select>
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                          <ArrowRight
                            className="w-5 h-5 rotate-90"
                            style={{ color: colors.sageGreen[500] }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label
                        htmlFor="message"
                        className="text-sm font-semibold uppercase tracking-wider"
                        style={{ color: colors.balticBlue[900] }}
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
                        className="rounded-lg border-2 focus:border-2 transition-all duration-300 resize-none text-lg"
                        style={{
                          backgroundColor: colors.white,
                          borderColor: colors.sageGreen[200],
                          color: colors.gray[900],
                        }}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 text-lg font-semibold rounded-lg transition-all duration-500 transform hover:scale-[1.02] group relative overflow-hidden"
                      style={{
                        backgroundColor: colors.balticBlue[500],
                        boxShadow: "0 4px 20px rgba(5, 102, 141, 0.3)",
                      }}
                    >
                      <span className="relative z-10 flex items-center justify-center">
                        {isSubmitting ? (
                          <>
                            <div className="w-6 h-6 mr-3 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                            Sending Message...
                          </>
                        ) : (
                          <>
                            Send Message
                            <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                          </>
                        )}
                      </span>
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          backgroundColor: colors.balticBlue[600],
                        }}
                      />
                    </Button>
                  </form>
                </div>
              </div>
            </motion.div>

            {/* CONTACT INFORMATION */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              {/* Contact Info Section */}
              <div
                className="rounded-2xl overflow-hidden shadow-lg backdrop-blur-sm"
                style={{
                  backgroundColor: `${colors.white}dd`,
                  border: `1px solid ${colors.balticBlue[200]}`,
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
                }}
              >
                <div
                  className="px-6 pt-8 pb-6"
                  style={{
                    backgroundColor: colors.balticBlue[500],
                    borderBottom: `2px solid ${colors.balticBlue[600]}`,
                  }}
                >
                  <div className="flex items-center gap-3 text-xl lg:text-2xl font-bold mb-2">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: colors.white }}
                    >
                      <Phone
                        className="w-6 h-6"
                        style={{ color: colors.balticBlue[500] }}
                      />
                    </div>
                    <span style={{ color: colors.white }}>
                      {contactContent.contactInfo.title}
                    </span>
                  </div>
                  <p style={{ color: colors.white, opacity: 0.9 }}>
                    {contactContent.contactInfo.description}
                  </p>
                </div>

                <div className="p-6 space-y-6">
                  {contactContent.contactInfo.items.map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="flex items-start gap-4 p-4 rounded-xl transition-all duration-300 hover:shadow-md"
                      style={{
                        backgroundColor: item.bgColor,
                        border: `1px solid ${item.borderColor}`,
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: `${item.accentColor}15`,
                          border: `1px solid ${item.accentColor}30`,
                        }}
                      >
                        <item.icon
                          className="w-6 h-6"
                          style={{ color: item.accentColor }}
                        />
                      </div>

                      <div className="flex-1">
                        <h4
                          className="font-bold text-lg mb-1"
                          style={{ color: item.textColor }}
                        >
                          {item.title}
                        </h4>

                        {Array.isArray(item.content) ? (
                          <div className="space-y-1">
                            {item.content.map((line, i) => (
                              <p
                                key={i}
                                className="font-medium"
                                style={{ color: item.textColor }}
                              >
                                {line}
                              </p>
                            ))}
                          </div>
                        ) : (
                          <p
                            className="font-medium"
                            style={{ color: item.textColor }}
                          >
                            {item.content}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY CONTACT US - Subtle grid pattern */}
      <section
        ref={whyContactRef}
        className="py-16 lg:py-24 relative overflow-hidden"
      >
        {/* Grid Pattern Background */}
        <div className="absolute inset-0 overflow-hidden opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(${colors.sageGreen[300]} 1px, transparent 1px), linear-gradient(90deg, ${colors.sageGreen[300]} 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        {/* Subtle gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${colors.balticBlue[50]}15 0%, ${colors.sageGreen[50]}15 100%)`,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isWhyContactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 lg:mb-16"
          >
            <h2
              className="text-4xl lg:text-5xl font-bold mb-6"
              style={{ color: colors.balticBlue[900] }}
            >
              Why Contact Us?
            </h2>
            <p
              className="text-xl max-w-3xl mx-auto leading-relaxed"
              style={{ color: colors.balticBlue[700] }}
            >
              Discover how we can support your child's unique journey with
              personalized attention and specialized programs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isWhyContactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {contactContent.whyContact.map((reason, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  transition: { duration: 0.3 },
                }}
              >
                <div
                  className="h-full rounded-2xl border-2 shadow-lg transition-all duration-500 hover:shadow-xl group overflow-hidden p-6 backdrop-blur-sm"
                  style={{
                    backgroundColor: `${reason.bgColor}dd`,
                    borderColor: reason.borderColor,
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.05)",
                  }}
                >
                  <div className="flex flex-col items-center text-center gap-4">
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
                      style={{
                        backgroundColor: `${reason.accentColor}15`,
                        border: `1px solid ${reason.accentColor}30`,
                      }}
                    >
                      <reason.icon
                        className="w-8 h-8"
                        style={{ color: reason.accentColor }}
                      />
                    </div>

                    <div className="flex-1">
                      <h4
                        className="font-bold text-lg mb-2 transition-colors duration-500"
                        style={{ color: reason.textColor }}
                      >
                        {reason.title}
                      </h4>
                      <p
                        style={{ color: reason.textColor, opacity: 0.9 }}
                        className="text-sm leading-relaxed"
                      >
                        {reason.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mt-4 h-1 w-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                    style={{ backgroundColor: reason.accentColor }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: MAP - Subtle topographic pattern */}
      <section ref={mapRef} className="py-16 lg:py-24 relative overflow-hidden">
        {/* Topographic Pattern Background */}
        <div className="absolute inset-0 overflow-hidden opacity-5">
          <svg
            className="absolute w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="topo-pattern"
                x="0"
                y="0"
                width="120"
                height="120"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="60" cy="60" r="2" fill={colors.balticBlue[300]} />
                <circle cx="30" cy="30" r="2" fill={colors.balticBlue[300]} />
                <circle cx="90" cy="90" r="2" fill={colors.balticBlue[300]} />
                <circle cx="30" cy="90" r="2" fill={colors.sageGreen[300]} />
                <circle cx="90" cy="30" r="2" fill={colors.sageGreen[300]} />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#topo-pattern)" />
          </svg>
        </div>

        {/* Subtle gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${colors.balticBlue[50]} 0%, ${colors.white} 100%)`,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isMapInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 lg:mb-16"
          >
            <div
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 backdrop-blur-sm"
              style={{
                backgroundColor: `${colors.sageGreen[100]}dd`,
                border: `2px solid ${colors.sageGreen[300]}`,
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.05)",
              }}
            >
              <MapPin
                className="w-10 h-10"
                style={{ color: colors.sageGreen[600] }}
              />
            </div>

            <h2
              className="text-4xl lg:text-5xl font-bold mb-4"
              style={{ color: colors.balticBlue[900] }}
            >
              Find Our Campus
            </h2>
            <p
              className="text-xl max-w-3xl mx-auto leading-relaxed"
              style={{ color: colors.balticBlue[700] }}
            >
              Located in the heart of Chennai, our school provides a safe,
              nurturing environment that's easily accessible for families across
              the city.
            </p>

            {/* Address Card above map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isMapInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 inline-block"
            >
              <div
                className="inline-flex items-center gap-3 px-6 py-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg group backdrop-blur-sm"
                style={{
                  backgroundColor: `${colors.white}dd`,
                  border: `1px solid ${colors.balticBlue[200]}`,
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
                }}
                onClick={() => setIsLocationDialogOpen(true)}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: colors.balticBlue[100] }}
                >
                  <MapPin
                    className="w-5 h-5"
                    style={{ color: colors.balticBlue[500] }}
                  />
                </div>
                <div className="text-left">
                  <p
                    className="font-bold text-lg group-hover:underline"
                    style={{ color: colors.balticBlue[900] }}
                  >
                    View Complete Address
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: colors.balticBlue[700] }}
                  >
                    Click to see detailed location information
                  </p>
                </div>
                <ArrowRight
                  className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1"
                  style={{ color: colors.balticBlue[500] }}
                />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={isMapInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="rounded-2xl overflow-hidden shadow-2xl border-2 backdrop-blur-sm"
            style={{
              borderColor: colors.balticBlue[200],
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.1)",
            }}
          >
            <iframe
              src={contactContent.map.embedUrl}
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vruksh Special School Location"
              className="w-full"
            />
          </motion.div>

          {/* Additional Location Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isMapInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 grid md:grid-cols-3 gap-6"
          >
            {[
              {
                value: "15",
                label: "Minutes from Tambaram",
                description: "Conveniently located near major transport hubs",
                bgColor: colors.sageGreen[50],
                textColor: colors.sageGreen[900],
                accentColor: colors.sageGreen[500],
              },
              {
                value: "P",
                label: "Ample Parking",
                description: "Safe and secure parking facilities available",
                bgColor: colors.balticBlue[50],
                textColor: colors.balticBlue[900],
                accentColor: colors.balticBlue[500],
              },
              {
                value: "✓",
                label: "Wheelchair Accessible",
                description: "Fully accessible infrastructure",
                bgColor: colors.sageGreen[50],
                textColor: colors.sageGreen[900],
                accentColor: colors.sageGreen[500],
              },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-xl p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg backdrop-blur-sm"
                style={{
                  backgroundColor: `${item.bgColor}dd`,
                  border: `1px solid ${item.accentColor + "40"}`,
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.05)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ backgroundColor: item.accentColor + "30" }}
                >
                  <span
                    className="text-2xl font-bold"
                    style={{ color: item.accentColor }}
                  >
                    {item.value}
                  </span>
                </div>
                <h4
                  className="font-bold text-lg mb-2"
                  style={{ color: item.textColor }}
                >
                  {item.label}
                </h4>
                <p style={{ color: item.textColor, opacity: 0.8 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
