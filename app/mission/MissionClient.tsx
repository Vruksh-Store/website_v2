// "use client";

// import { useRef, useState, useEffect } from "react";
// import { motion, useInView } from "framer-motion";
// import Image from "next/image";
// import {
//   ArrowRight,
//   Brain,
//   Heart,
//   Users,
//   Target,
//   BookOpen,
//   CheckCircle2,
//   ArrowLeft,
//   Sparkles,
//   GraduationCap,
//   Activity,
//   Briefcase,
//   Home,
//   Utensils,
//   Flower2,
//   Gem,
//   Package,
//   Award,
//   ClipboardCheck,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { PageHeader } from "@/components/page-header";
// import Link from "next/link";
// import Img1 from "../../images/ChildrenDay/DSC_4134.jpg";
// import Img2 from "../../images/DSC06051.jpg";
// import Img3 from "../../images/DSC06052.jpg";

// export default function MissionClient() {
//   const missionRef = useRef(null);
//   const approachRef = useRef(null);
//   const commitmentRef = useRef(null);
//   const therapyRef = useRef(null);
//   const adultRef = useRef(null);
//   const activitiesRef = useRef(null);

//   const isMissionInView = useInView(missionRef, {
//     once: true,
//     margin: "-100px",
//   });
//   const isApproachInView = useInView(approachRef, {
//     once: true,
//     margin: "-100px",
//   });
//   const isCommitmentInView = useInView(commitmentRef, {
//     once: true,
//     margin: "-100px",
//   });
//   const isTherapyInView = useInView(therapyRef, {
//     once: true,
//     margin: "-100px",
//   });
//   const isAdultInView = useInView(adultRef, { once: true, margin: "-100px" });
//   const isActivitiesInView = useInView(activitiesRef, {
//     once: true,
//     margin: "-100px",
//   });

//   // Image Carousel State
//   const [currentImage, setCurrentImage] = useState(0);
//   const missionImages = [Img1, Img2, Img3];

//   // Auto-play carousel
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImage((prev) => (prev + 1) % missionImages.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   const missionPillars = [
//     {
//       icon: <Brain className="h-6 w-6" />,
//       title: "Early Intervention",
//       description:
//         "Providing Early Intervention to kids below 2 years to bring them out from Autism Spectrum Disorder (ASD) & other intellectual challenges.",
//     },
//     {
//       icon: <Heart className="h-6 w-6" />,
//       title: "Comprehensive Therapy",
//       description:
//         "Satisfying the therapy needs of various age groups with our multidisciplinary team of professionals.",
//     },
//     {
//       icon: <Briefcase className="h-6 w-6" />,
//       title: "Vocational Development",
//       description:
//         "Making them independent / Self-reliant by developing them vocationally.",
//     },
//     {
//       icon: <Award className="h-6 w-6" />,
//       title: "Self-Sustained Living",
//       description:
//         "Rehabilitating them as Self-sustained human beings by providing employment opportunities.",
//     },
//     {
//       icon: <Users className="h-6 w-6" />,
//       title: "Parental Guidance",
//       description:
//         "Guiding Parents psychologically, emotionally to bring change in their well-being.",
//     },
//     {
//       icon: <Target className="h-6 w-6" />,
//       title: "Inclusive Facility",
//       description:
//         "Providing facility to all age groups of special needs people, irrespective of their degree of disability.",
//     },
//   ];

//   const intellectualAssessments = [
//     "Gross Motor Skills",
//     "Fine Motor Skills",
//     "Cognition Development",
//     "Self-help Abilities",
//     "Speech & Communication",
//     "Social Skills",
//   ];

//   const therapyTypes = [
//     { icon: <Activity className="h-5 w-5" />, name: "Physical Therapy" },
//     {
//       icon: <ClipboardCheck className="h-5 w-5" />,
//       name: "Occupational Therapy",
//     },
//     { icon: <Sparkles className="h-5 w-5" />, name: "Speech Therapy" },
//     { icon: <BookOpen className="h-5 w-5" />, name: "Play Therapy" },
//     { icon: <Brain className="h-5 w-5" />, name: "Sensory Integration" },
//   ];

//   const preVocationalSkills = [
//     "Counting & Sorting",
//     "Cutting and Pasting",
//     "Stacking & Filing",
//     "Packing & Arranging",
//     "Shifting & Organizing",
//   ];

//   const housekeepingSkills = [
//     "Cloth folding",
//     "Dishwashing",
//     "Wiping & Mopping",
//     "Drying clothes",
//     "Arranging things",
//     "Ironing clothes",
//     "Bed making",
//   ];

//   const cookerySchedule = [
//     { day: "Monday", items: ["Sprout Bhelpuri", "Vegetable Soup"] },
//     { day: "Tuesday", items: ["Cucumber Salad", "Fruit Salad", "Sundal"] },
//     { day: "Wednesday", items: ["Salem Thattai Set"] },
//     { day: "Thursday", items: ["Chapathi & Thakkali Thokku"] },
//     { day: "Friday", items: ["Vegetable Sandwich"] },
//   ];

//   const creativeActivities = [
//     { icon: <Flower2 className="h-5 w-5" />, name: "Handmade Flowers" },
//     { icon: <Gem className="h-5 w-5" />, name: "Jewellery Making" },
//     { icon: <Package className="h-5 w-5" />, name: "Newspaper Products" },
//   ];

//   return (
//     <div className="min-h-screen overflow-hidden">
//       {/* Hero Section */}
//       <section className="relative pt-20 pb-12 md:py-24 lg:py-32 bg-slate-800/10">
//         <div className="container relative px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, ease: "easeOut" }}
//             className="flex justify-center mb-8"
//           >
//             <Link
//               href="/about"
//               className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-emerald-400 hover:text-emerald-300 transition-all duration-300 hover:bg-white/10 hover:scale-[1.03]"
//             >
//               <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
//               <span className="font-medium">Back to About</span>
//             </Link>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <PageHeader
//               heading="Our Comprehensive Mission"
//               subheading="Providing quality education, therapy, and vocational training to special needs individuals across all age groups, creating pathways to independence and self-sustained living."
//               gradient
//             />
//           </motion.div>
//         </div>
//       </section>

//       {/* Image Carousel */}
//       <section className="py-8 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden"
//           >
//             {missionImages.map((src, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: currentImage === index ? 1 : 0 }}
//                 transition={{ duration: 0.8 }}
//                 className="absolute inset-0"
//               >
//                 <Image
//                   src={src}
//                   alt={`Mission activity ${index + 1}`}
//                   fill
//                   className="object-cover"
//                   priority={index === 0}
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
//               </motion.div>
//             ))}

//             {/* Dots Indicator */}
//             <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
//               {missionImages.map((_, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => setCurrentImage(index)}
//                   className={`w-2 h-2 rounded-full transition-all ${
//                     currentImage === index
//                       ? "bg-emerald-400 w-6"
//                       : "bg-white/50 hover:bg-white/80"
//                   }`}
//                 />
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Our Mission Pillars */}
//       <section ref={missionRef} className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl font-bold mb-6 text-gradient">
//               Our Mission Framework
//             </h2>
//             <p className="text-slate-400 max-w-3xl mx-auto text-lg">
//               A comprehensive approach to special needs education and
//               development
//             </p>
//           </motion.div>
//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {missionPillars.map((pillar, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//               >
//                 <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full group hover:scale-[1.02]">
//                   <CardHeader className="text-center">
//                     <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit group-hover:bg-emerald-500/30 transition-colors group-hover:scale-110">
//                       <div className="text-emerald-400">{pillar.icon}</div>
//                     </div>
//                     <CardTitle className="text-lg text-white mt-4">
//                       {pillar.title}
//                     </CardTitle>
//                   </CardHeader>
//                   <CardContent className="text-center">
//                     <p className="text-slate-300 text-sm leading-relaxed">
//                       {pillar.description}
//                     </p>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Early Intervention Section */}
//       <section ref={approachRef} className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isApproachInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="grid gap-12 lg:grid-cols-2 items-center"
//           >
//             <div>
//               <h2 className="text-3xl font-bold mb-6 text-gradient">
//                 Early Intervention Program
//               </h2>
//               <p className="text-slate-300 text-lg leading-relaxed mb-6">
//                 For children below 3 years, we provide comprehensive early
//                 intervention programs consisting of detailed assessments and
//                 targeted therapies.
//               </p>

//               <div className="space-y-6">
//                 <div>
//                   <h3 className="text-xl font-semibold text-emerald-400 mb-4">
//                     Assessment of Intellectual Level
//                   </h3>
//                   <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//                     {intellectualAssessments.map((skill, index) => (
//                       <motion.div
//                         key={skill}
//                         initial={{ opacity: 0, scale: 0.9 }}
//                         animate={
//                           isApproachInView ? { opacity: 1, scale: 1 } : {}
//                         }
//                         transition={{ delay: index * 0.1 }}
//                         className="flex items-center gap-2 p-3 rounded-lg bg-slate-800/50"
//                       >
//                         <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
//                         <span className="text-sm text-slate-300">{skill}</span>
//                       </motion.div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="space-y-6">
//               <h3 className="text-xl font-semibold text-emerald-400">
//                 Assessment of Therapy Needs
//               </h3>
//               <p className="text-slate-400 mb-6">
//                 Need-based therapy provided by our experienced multidisciplinary
//                 team:
//               </p>

//               <div className="space-y-4">
//                 {therapyTypes.map((therapy, index) => (
//                   <motion.div
//                     key={therapy.name}
//                     initial={{ opacity: 0, x: 20 }}
//                     animate={isApproachInView ? { opacity: 1, x: 0 } : {}}
//                     transition={{ delay: index * 0.1 }}
//                     className="flex items-center gap-4 p-4 rounded-lg bg-slate-800/30 border border-slate-700/50 hover:border-emerald-500/30 transition-colors"
//                   >
//                     <div className="p-2 rounded-full bg-emerald-500/20">
//                       <div className="text-emerald-400">{therapy.icon}</div>
//                     </div>
//                     <div>
//                       <h4 className="font-medium text-white">{therapy.name}</h4>
//                       <p className="text-sm text-slate-400">
//                         Provided by experienced professionals including Special
//                         Educators, Physiotherapists, Occupational Therapists &
//                         Speech Language Pathologists
//                       </p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Adult Training & Fitness */}
//       <section ref={adultRef} className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isAdultInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//           >
//             <h2 className="text-3xl font-bold mb-6 text-gradient text-center">
//               Adult Development Program
//             </h2>
//             <p className="text-slate-400 text-center max-w-3xl mx-auto mb-12 text-lg">
//               Comprehensive fitness and skill development for adults above 16
//               years
//             </p>

//             <div className="grid gap-8 lg:grid-cols-2">
//               {/* Fitness Section */}
//               <Card className="bg-black/90 border-slate-700/50">
//                 <CardHeader>
//                   <CardTitle className="text-gradient">
//                     Fitness & Well-being
//                   </CardTitle>
//                   <p className="text-slate-400">
//                     Maintaining fitness and reducing obesity through:
//                   </p>
//                 </CardHeader>
//                 <CardContent>
//                   <ul className="space-y-3">
//                     <li className="flex items-center gap-3">
//                       <Activity className="h-5 w-5 text-emerald-400" />
//                       <span className="text-slate-300">
//                         Heavy Physical Exercises
//                       </span>
//                     </li>
//                     {[
//                       "Treadmill",
//                       "Static Cycle",
//                       "Elliptical Trainer",
//                       "Twister",
//                     ].map((equipment, index) => (
//                       <li key={equipment} className="flex items-center gap-3">
//                         <CheckCircle2 className="h-5 w-5 text-emerald-400" />
//                         <span className="text-slate-300">{equipment}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </CardContent>
//               </Card>

//               {/* Pre-Vocational Skills */}
//               <Card className="bg-black/90 border-slate-700/50">
//                 <CardHeader>
//                   <CardTitle className="text-gradient">
//                     Pre-Vocational Training
//                   </CardTitle>
//                   <p className="text-slate-400">
//                     Essential skills for vocational readiness:
//                   </p>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="space-y-4">
//                     <div>
//                       <h4 className="font-medium text-white mb-2">
//                         Pre-requisite Skills
//                       </h4>
//                       <div className="flex flex-wrap gap-2">
//                         {preVocationalSkills.map((skill) => (
//                           <span
//                             key={skill}
//                             className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-sm"
//                           >
//                             {skill}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Life Skills Section */}
//       <section ref={commitmentRef} className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isCommitmentInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//           >
//             <h2 className="text-3xl font-bold mb-8 text-gradient text-center">
//               Life Skills Development
//             </h2>

//             <div className="grid gap-8 lg:grid-cols-2 mb-12">
//               {/* Housekeeping Skills */}
//               <Card className="bg-black/90 border-slate-700/50">
//                 <CardHeader>
//                   <div className="flex items-center gap-3">
//                     <Home className="h-6 w-6 text-emerald-400" />
//                     <CardTitle className="text-gradient">
//                       Housekeeping Skills
//                     </CardTitle>
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="grid grid-cols-2 gap-3">
//                     {housekeepingSkills.map((skill) => (
//                       <div
//                         key={skill}
//                         className="flex items-center gap-2 p-2 rounded bg-slate-800/30"
//                       >
//                         <CheckCircle2 className="h-4 w-4 text-emerald-400" />
//                         <span className="text-sm text-slate-300">{skill}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </CardContent>
//               </Card>

//               {/* Cookery Schedule */}
//               <Card className="bg-black/90 border-slate-700/50">
//                 <CardHeader>
//                   <div className="flex items-center gap-3">
//                     <Utensils className="h-6 w-6 text-emerald-400" />
//                     <CardTitle className="text-gradient">
//                       Weekly Cookery Schedule
//                     </CardTitle>
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="space-y-3">
//                     {cookerySchedule.map((day) => (
//                       <div
//                         key={day.day}
//                         className="p-3 rounded-lg bg-slate-800/30"
//                       >
//                         <h4 className="font-medium text-white mb-1">
//                           {day.day}
//                         </h4>
//                         <p className="text-sm text-slate-300">
//                           {day.items.join(" / ")}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                   <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
//                     <p className="text-sm text-emerald-300">
//                       Daily: 3 students involved in tea making activity for all
//                       staff members
//                     </p>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Creative Activities & Income Generation */}
//       <section ref={activitiesRef} className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isActivitiesInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center"
//           >
//             <h2 className="text-3xl font-bold mb-6 text-gradient">
//               Creative Enterprises & Income Generation
//             </h2>
//             <p className="text-slate-400 max-w-3xl mx-auto mb-12 text-lg">
//               Students create beautiful products and generate income that is
//               distributed as stipends every 6 months
//             </p>

//             <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto mb-12">
//               {creativeActivities.map((activity, index) => (
//                 <motion.div
//                   key={activity.name}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={isActivitiesInView ? { opacity: 1, y: 0 } : {}}
//                   transition={{ delay: index * 0.2 }}
//                 >
//                   <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full text-center">
//                     <CardHeader>
//                       <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit">
//                         <div className="text-emerald-400">{activity.icon}</div>
//                       </div>
//                       <CardTitle className="text-white mt-4">
//                         {activity.name}
//                       </CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                       <p className="text-slate-300 text-sm">
//                         {activity.name === "Handmade Flowers" &&
//                           "Using cloth and Thamboolam flowers"}
//                         {activity.name === "Jewellery Making" &&
//                           "Necklaces, Anklets, Bracelets & more"}
//                         {activity.name === "Newspaper Products" &&
//                           "Trash covers, packing covers of different sizes"}
//                       </p>
//                     </CardContent>
//                   </Card>
//                 </motion.div>
//               ))}
//             </div>

//             {/* Income Distribution Highlight */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={isActivitiesInView ? { opacity: 1, scale: 1 } : {}}
//               transition={{ delay: 0.6 }}
//               className="max-w-2xl mx-auto p-6 rounded-xl bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-500/30 backdrop-blur-sm"
//             >
//               <div className="flex items-center justify-center gap-3 mb-4">
//                 <Award className="h-8 w-8 text-emerald-400" />
//                 <h3 className="text-2xl font-bold text-white">
//                   Income Distribution
//                 </h3>
//               </div>
//               <p className="text-lg text-slate-300">
//                 All income generated through these activities is distributed as{" "}
//                 <span className="text-emerald-300 font-semibold">
//                   stipends to Vocational Group students once every 6 months
//                 </span>
//                 , providing financial independence and recognition for their
//                 hard work.
//               </p>
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <div className="text-center space-y-6">
//             <h2 className="text-3xl font-bold text-gradient">
//               Support Our Mission
//             </h2>
//             <p className="text-slate-400 max-w-2xl mx-auto text-lg">
//               Join us in creating pathways to independence and dignity for
//               special needs individuals
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Button
//                 asChild
//                 size="lg"
//                 className="text-white group bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700"
//               >
//                 <a href="/donate">
//                   Support Our Programs
//                   <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                 </a>
//               </Button>
//               <Button
//                 asChild
//                 size="lg"
//                 className="bg-transparent text-white border-2 hover:bg-white/10"
//               >
//                 <a href="/contact">Visit Our Facility</a>
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }


"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  Brain,
  Heart,
  Users,
  Target,
  BookOpen,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  GraduationCap,
  Activity,
  Briefcase,
  Home,
  Utensils,
  Flower2,
  Gem,
  Package,
  Award,
  ClipboardCheck,
  Target as TargetIcon,
  Shield,
  Zap,
  School,
  Map,
  Lightbulb,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import Link from "next/link";
import Img1 from "../../images/ChildrenDay/DSC_4134.jpg";
import Img2 from "../../images/DSC06051.jpg";
import Img3 from "../../images/DSC06052.jpg";

import Skills from "../skills/page"

export default function MissionClient() {
  const missionIconRef = useRef(null);
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);

  const isMissionIconInView = useInView(missionIconRef, { once: true, margin: "-100px" });
  const isSection1InView = useInView(section1Ref, { once: true, margin: "-100px" });
  const isSection2InView = useInView(section2Ref, { once: true, margin: "-100px" });
  const isSection3InView = useInView(section3Ref, { once: true, margin: "-100px" });

  // Image Carousel State
  const [currentImage, setCurrentImage] = useState(0);
  const missionImages = [Img1, Img2, Img3];

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % missionImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Mission content organized into sections
  const missionPoints = [
    {
      id: 1,
      title: "Our Mission Statement",
      icon: <TargetIcon className="h-8 w-8" />,
      content: "Educating people with Special needs of different types of physical and mental challenges.",
      color: "emerald"
    },
    {
      id: 2,
      title: "Early Intervention",
      icon: <Brain className="h-8 w-8" />,
      content: "Providing Early Intervention to the kids below 2 years of age to bring them out from Autism Spectrum Disorder (ASD) & from other intellectual challenges.",
      color: "blue"
    },
    {
      id: 3,
      title: "Therapy Provision",
      icon: <Heart className="h-8 w-8" />,
      content: "Satisfying the therapy needs of various age groups.",
      color: "purple"
    },
    {
      id: 4,
      title: "Vocational Development",
      icon: <GraduationCap className="h-8 w-8" />,
      content: "Making them independent / Self-reliant by developing them vocationally.",
      color: "amber"
    }
  ];

  const additionalMissionPoints = [
    {
      id: 5,
      title: "Employment Rehabilitation",
      icon: <Briefcase className="h-8 w-8" />,
      content: "Rehabilitating them as a Self-sustained human being by providing them employment opportunities.",
      color: "rose"
    },
    {
      id: 6,
      title: "Government Rights Guidance",
      icon: <Shield className="h-8 w-8" />,
      content: "Guiding them to get the benefits from the Government and making them to realize their rights in different aspects.",
      color: "cyan"
    },
    {
      id: 7,
      title: "Parental Support",
      icon: <Users className="h-8 w-8" />,
      content: "Guiding the Parents psychologically, emotionally to bring change in their well-being.",
      color: "emerald"
    },
    {
      id: 8,
      title: "Inclusive Facility",
      icon: <School className="h-8 w-8" />,
      content: "Providing facility to all age group of special needs people, irrespective of their degree of physical disability and intellectual level.",
      color: "blue"
    }
  ];

  const earlyInterventionPoints = [
    {
      id: 9,
      title: "Early Intervention Program",
      icon: <Zap className="h-8 w-8" />,
      content: "For children below 3 years: Early intervention program will be given. It consists of Assessment of the Intellectual level, Assessment of the therapy needs.",
      color: "purple"
    }
  ];

  const intellectualAssessmentPoints = [
    {
      id: 10,
      title: "Intellectual Level Assessment",
      icon: <ClipboardCheck className="h-8 w-8" />,
      content: "Assessment of Intellectual level is done in various phases like Gross Motor, Fine Motor, Cognition, Self-help, Speech & Communication, Social skills.",
      color: "amber"
    }
  ];

  const therapyAssessmentPoints = [
    {
      id: 11,
      title: "Therapy Needs Assessment",
      icon: <Activity className="h-8 w-8" />,
      content: "Assessment of Therapy needs includes Physical therapy, Occupational therapy, Speech therapy, Play therapy, Sensory integration.",
      color: "rose"
    }
  ];

  const ageAppropriateTherapy = [
    {
      id: 12,
      title: "Age Appropriate Therapy",
      icon: <Star className="h-8 w-8" />,
      content: "Need based therapy will be provided which will be appropriate to their age.",
      color: "cyan"
    }
  ];

  const therapyImplementation = [
    {
      id: 13,
      title: "Therapy Implementation",
      icon: <Sparkles className="h-8 w-8" />,
      content: "Early intervention group kids will be provided therapy based on their Assessment finding to carry out their activities of daily living, through occupational therapy. To improve their social skills, play therapy and speech therapy will be provided. To improve their mobility physio therapy will be provided.",
      color: "emerald"
    }
  ];

  const professionalTeam = [
    {
      id: 14,
      title: "Professional Team",
      icon: <Users className="h-8 w-8" />,
      content: "The above mentioned therapies will be provided by the experienced professionals of multidisciplinary team which consists of a Special Educator, Physiotherapist, Occupational therapist & a Speech Language Pathologist.",
      color: "blue"
    }
  ];

  const adultProgram = [
    {
      id: 15,
      title: "Adult Fitness Program",
      icon: <Activity className="h-8 w-8" />,
      content: "For Adults to maintain their fitness and to reduce their obesity & to reduce their problem behavior, physical exertion will be provided by heavy physical exercises, and by using Treadmill, Static cycle, Elliptical trainer & Twister etc.",
      color: "purple"
    }
  ];

  // Therapy types for grid display
  const therapyTypes = [
    "Physical therapy",
    "Occupational therapy",
    "Speech therapy",
    "Play therapy",
    "Sensory integration"
  ];

  // Intellectual assessment areas
  const assessmentAreas = [
    "Gross Motor",
    "Fine Motor",
    "Cognition",
    "Self-help",
    "Speech & Communication",
    "Social skills"
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 md:py-24 lg:py-32 bg-slate-800/10">
        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex justify-center mb-8"
          >
            <Link
              href="/about"
              className="
                group flex items-center gap-2 
                px-4 py-2 rounded-full 
                bg-white/5 backdrop-blur-md 
                border border-white/10 
                text-emerald-400 
                hover:text-emerald-300 
                transition-all duration-300
                hover:bg-white/10 hover:scale-[1.03]
              "
            >
              <ArrowLeft
                className="
                  h-4 w-4 
                  transition-transform duration-300 
                  group-hover:-translate-x-1
                "
              />
              <span className="font-medium">Back to About</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <PageHeader
              heading="Our Mission"
              subheading="An 80G and CSR certified charitable trust dedicated to empowering individuals with special needs through comprehensive education, therapy, and vocational training."
              gradient
            />
          </motion.div>
        </div>
      </section>

      {/* Image Carousel */}
      <section className="py-8 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden"
          >
            {missionImages.map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: currentImage === index ? 1 : 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <Image
                  src={src}
                  alt={`Mission activity ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </motion.div>
            ))}

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {missionImages.map((_, index) => (
                <Button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentImage === index
                      ? "bg-emerald-400 w-6"
                      : "bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Icon Section */}
      <section ref={missionIconRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isMissionIconInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative p-8 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30">
                <TargetIcon className="h-24 w-24 text-blue-400" />
              </div>
            </div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Our Mission Framework
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              A comprehensive approach to empowering individuals with special needs through education, therapy, and vocational development
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 1: Left Image + Right Content */}
      <section ref={section1Ref} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left Column - Tall Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isSection1InView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="sticky top-24">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
                  <Image
                    src={Img2}
                    alt="Mission in action - Education and therapy"
                    width={600}
                    height={800}
                    className="w-full h-[800px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Comprehensive Support System
                    </h3>
                    <p className="text-slate-200">
                      Education, therapy, and vocational training under one roof
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - 4 Mission Points */}
            <div className="space-y-8 mt-10">
              {missionPoints.map((item, index) => {
                let borderColor = "";
                let bgColor = "";
                let iconBgColor = "";
                
                switch(item.color) {
                  case 'emerald':
                    borderColor = "border-emerald-500/30";
                    bgColor = "bg-emerald-500/5";
                    iconBgColor = "bg-emerald-500/20";
                    break;
                  case 'blue':
                    borderColor = "border-blue-500/30";
                    bgColor = "bg-blue-500/5";
                    iconBgColor = "bg-blue-500/20";
                    break;
                  case 'purple':
                    borderColor = "border-purple-500/30";
                    bgColor = "bg-purple-500/5";
                    iconBgColor = "bg-purple-500/20";
                    break;
                  case 'amber':
                    borderColor = "border-amber-500/30";
                    bgColor = "bg-amber-500/5";
                    iconBgColor = "bg-amber-500/20";
                    break;
                }

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isSection1InView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className={`p-6 rounded-2xl border ${borderColor} ${bgColor} backdrop-blur-sm`}
                  >
                    <div className="flex items-start gap-6">
                      <div className={`p-4 rounded-xl ${iconBgColor} flex-shrink-0`}>
                        <div className={`text-${item.color}-400`}>
                          {item.icon}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-3">
                          {item.title}
                        </h3>
                        <p className="text-slate-300 text-lg leading-relaxed">
                          {item.content}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Left Content + Right Image */}
      <section ref={section2Ref} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left Column - 4 Additional Mission Points */}
            <div className="space-y-8 mt-10">
              {additionalMissionPoints.map((item, index) => {
                let borderColor = "";
                let bgColor = "";
                let iconBgColor = "";
                
                switch(item.color) {
                  case 'rose':
                    borderColor = "border-rose-500/30";
                    bgColor = "bg-rose-500/5";
                    iconBgColor = "bg-rose-500/20";
                    break;
                  case 'cyan':
                    borderColor = "border-cyan-500/30";
                    bgColor = "bg-cyan-500/5";
                    iconBgColor = "bg-cyan-500/20";
                    break;
                  case 'emerald':
                    borderColor = "border-emerald-500/30";
                    bgColor = "bg-emerald-500/5";
                    iconBgColor = "bg-emerald-500/20";
                    break;
                  case 'blue':
                    borderColor = "border-blue-500/30";
                    bgColor = "bg-blue-500/5";
                    iconBgColor = "bg-blue-500/20";
                    break;
                }

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isSection2InView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className={`p-6 rounded-2xl border ${borderColor} ${bgColor} backdrop-blur-sm`}
                  >
                    <div className="flex items-start gap-6">
                      <div className={`p-4 rounded-xl ${iconBgColor} flex-shrink-0`}>
                        <div className={`text-${item.color}-400`}>
                          {item.icon}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-3">
                          {item.title}
                        </h3>
                        <p className="text-slate-300 text-lg leading-relaxed">
                          {item.content}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Right Column - Tall Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isSection2InView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="sticky top-24">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
                  <Image
                    src={Img1}
                    alt="Professional therapy sessions"
                    width={600}
                    height={800}
                    className="w-full h-[800px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Professional Therapy Services
                    </h3>
                    <p className="text-slate-200">
                      Expert-led therapy sessions for all age groups
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Early Intervention Section */}
      <section className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Early Intervention Program */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              {earlyInterventionPoints.map((item) => (
                <div
                  key={item.id}
                  className={`p-8 rounded-2xl border border-${item.color}-500/30 bg-${item.color}-500/5 backdrop-blur-sm`}
                >
                  <div className="flex items-center gap-6 mb-6">
                    <div className={`p-4 rounded-xl bg-${item.color}-500/20`}>
                      <div className={`text-${item.color}-400`}>
                        {item.icon}
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-slate-300 text-xl leading-relaxed">
                    {item.content}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Assessment Grids */}
            <div className="grid gap-8 md:grid-cols-2 mb-12">
              {/* Intellectual Assessment */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 backdrop-blur-sm"
              >
                {intellectualAssessmentPoints.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 rounded-xl bg-amber-500/20">
                        <div className="text-amber-400">
                          {item.icon}
                        </div>
                      </div>
                      <h4 className="text-2xl font-bold text-white">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-slate-300 text-lg mb-6">
                      {item.content}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {assessmentAreas.map((area, index) => (
                        <div
                          key={area}
                          className="flex items-center gap-2 p-3 rounded-lg bg-black/30 border border-amber-500/20"
                        >
                          <CheckCircle2 className="h-4 w-4 text-amber-400" />
                          <span className="text-sm text-slate-300">{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Therapy Assessment */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-rose-500/30 bg-rose-500/5 backdrop-blur-sm"
              >
                {therapyAssessmentPoints.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 rounded-xl bg-rose-500/20">
                        <div className="text-rose-400">
                          {item.icon}
                        </div>
                      </div>
                      <h4 className="text-2xl font-bold text-white">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-slate-300 text-lg mb-6">
                      {item.content}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {therapyTypes.map((therapy, index) => (
                        <div
                          key={therapy}
                          className="flex items-center gap-2 p-3 rounded-lg bg-black/30 border border-rose-500/20"
                        >
                          <CheckCircle2 className="h-4 w-4 text-rose-400" />
                          <span className="text-sm text-slate-300">{therapy}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Age Appropriate Therapy */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              {ageAppropriateTherapy.map((item) => (
                <div
                  key={item.id}
                  className={`p-8 rounded-2xl border border-${item.color}-500/30 bg-${item.color}-500/5 backdrop-blur-sm`}
                >
                  <div className="flex items-center gap-6 mb-4">
                    <div className={`p-4 rounded-xl bg-${item.color}-500/20`}>
                      <div className={`text-${item.color}-400`}>
                        {item.icon}
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-slate-300 text-xl leading-relaxed">
                    {item.content}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Therapy Implementation & Professional Team */}
            <div className="space-y-8">
              {therapyImplementation.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`p-8 rounded-2xl border border-${item.color}-500/30 bg-${item.color}-500/5 backdrop-blur-sm`}
                >
                  <div className="flex items-center gap-6 mb-4">
                    <div className={`p-4 rounded-xl bg-${item.color}-500/20`}>
                      <div className={`text-${item.color}-400`}>
                        {item.icon}
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-slate-300 text-xl leading-relaxed">
                    {item.content}
                  </p>
                </motion.div>
              ))}

              {professionalTeam.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className={`p-8 rounded-2xl border border-${item.color}-500/30 bg-${item.color}-500/5 backdrop-blur-sm`}
                >
                  <div className="flex items-center gap-6 mb-4">
                    <div className={`p-4 rounded-xl bg-${item.color}-500/20`}>
                      <div className={`text-${item.color}-400`}>
                        {item.icon}
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-slate-300 text-xl leading-relaxed">
                    {item.content}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Section - Adult Program */}
      <section ref={section3Ref} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Adult Fitness Program */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              {adultProgram.map((item) => (
                <div
                  key={item.id}
                  className={`p-8 rounded-2xl border border-${item.color}-500/30 bg-${item.color}-500/5 backdrop-blur-sm`}
                >
                  <div className="flex items-center gap-6 mb-6">
                    <div className={`p-4 rounded-xl bg-${item.color}-500/20`}>
                      <div className={`text-${item.color}-400`}>
                        {item.icon}
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-slate-300 text-xl leading-relaxed">
                    {item.content}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Equipment Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="p-6 rounded-2xl border border-purple-500/30 bg-purple-500/5 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">
                  Fitness Equipment
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {["Treadmill", "Static cycle", "Elliptical trainer", "Twister"].map((equipment, index) => (
                    <div
                      key={equipment}
                      className="flex flex-col items-center justify-center p-4 rounded-xl bg-black/30 border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                    >
                      <Activity className="h-8 w-8 text-purple-400 mb-2" />
                      <span className="text-slate-300 text-center">{equipment}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Skill Development Button */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.4 }}
  viewport={{ once: true }}
  className="text-center mb-8"
>
  <Button
    asChild
    size="lg"
    className="text-white group bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
  >
    <Link href="/skills">
      View Skill Development Programs
      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  </Button>
</motion.div>

            {/* Certification & CTA */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 backdrop-blur-sm"
              >
                <div className="text-center space-y-6">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <Award className="h-10 w-10 text-blue-400" />
                    <h3 className="text-3xl font-bold text-white">
                      Certified Institution
                    </h3>
                  </div>
                  <p className="text-lg text-slate-300">
                    Vruksh is a charitable trust certified under 80G and eligible for CSR (Corporate Social Responsibility) funding, ensuring transparency and credibility in all our initiatives.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <Button
                  asChild
                  size="lg"
                  className="text-white group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-6 text-lg"
                >
                  <a href="/donate">
                    Support Our Mission
                    <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .sticky {
          position: sticky;
        }
        .top-24 {
          top: 6rem;
        }
      `}</style>
    </div>
  );
}



// "use client";

// import { useRef, useState, useEffect } from "react";
// import { motion, useInView } from "framer-motion";
// import Image from "next/image";
// import {
//   ArrowRight,
//   Brain,
//   Heart,
//   Users,
//   Target,
//   BookOpen,
//   CheckCircle2,
//   ArrowLeft,
//   Sparkles,
//   GraduationCap,
//   Activity,
//   Briefcase,
//   Home,
//   Utensils,
//   Flower2,
//   Gem,
//   Package,
//   Award,
//   ClipboardCheck,
//   Target as TargetIcon,
//   Shield,
//   Zap,
//   School,
//   Map,
//   Lightbulb,
//   Star,
//   Scissors,
//   Folder,
//   Box,
//   Shirt,
//   ChefHat,
//   Coffee,
//   ShoppingBag,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { PageHeader } from "@/components/page-header";
// import Link from "next/link";
// import Img1 from "../../images/ChildrenDay/DSC_4134.jpg";
// import Img2 from "../../images/DSC06051.jpg";
// import Img3 from "../../images/DSC06052.jpg";

// export default function MissionClient() {
//   const missionIconRef = useRef(null);
//   const section1Ref = useRef(null);
//   const section2Ref = useRef(null);
//   const section3Ref = useRef(null);

//   const isMissionIconInView = useInView(missionIconRef, { once: true, margin: "-100px" });
//   const isSection1InView = useInView(section1Ref, { once: true, margin: "-100px" });
//   const isSection2InView = useInView(section2Ref, { once: true, margin: "-100px" });
//   const isSection3InView = useInView(section3Ref, { once: true, margin: "-100px" });

//   // Image Carousel State
//   const [currentImage, setCurrentImage] = useState(0);
//   const missionImages = [Img1, Img2, Img3];

//   // Auto-play carousel
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImage((prev) => (prev + 1) % missionImages.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   // Mission content organized into sections
//   const missionPoints = [
//     {
//       id: 1,
//       title: "Our Mission Statement",
//       icon: <TargetIcon className="h-8 w-8" />,
//       content: "Educating people with Special needs of different types of physical and mental challenges.",
//       color: "emerald"
//     },
//     {
//       id: 2,
//       title: "Early Intervention",
//       icon: <Brain className="h-8 w-8" />,
//       content: "Providing Early Intervention to the kids below 2 years of age to bring them out from Autism Spectrum Disorder (ASD) & from other intellectual challenges.",
//       color: "blue"
//     },
//     {
//       id: 3,
//       title: "Therapy Provision",
//       icon: <Heart className="h-8 w-8" />,
//       content: "Satisfying the therapy needs of various age groups.",
//       color: "purple"
//     },
//     {
//       id: 4,
//       title: "Vocational Development",
//       icon: <GraduationCap className="h-8 w-8" />,
//       content: "Making them independent / Self-reliant by developing them vocationally.",
//       color: "amber"
//     }
//   ];

//   const additionalMissionPoints = [
//     {
//       id: 5,
//       title: "Employment Rehabilitation",
//       icon: <Briefcase className="h-8 w-8" />,
//       content: "Rehabilitating them as a Self-sustained human being by providing them employment opportunities.",
//       color: "rose"
//     },
//     {
//       id: 6,
//       title: "Government Rights Guidance",
//       icon: <Shield className="h-8 w-8" />,
//       content: "Guiding them to get the benefits from the Government and making them to realize their rights in different aspects.",
//       color: "cyan"
//     },
//     {
//       id: 7,
//       title: "Parental Support",
//       icon: <Users className="h-8 w-8" />,
//       content: "Guiding the Parents psychologically, emotionally to bring change in their well-being.",
//       color: "emerald"
//     },
//     {
//       id: 8,
//       title: "Inclusive Facility",
//       icon: <School className="h-8 w-8" />,
//       content: "Providing facility to all age group of special needs people, irrespective of their degree of physical disability and intellectual level.",
//       color: "blue"
//     }
//   ];

//   const earlyInterventionPoints = [
//     {
//       id: 9,
//       title: "Early Intervention Program",
//       icon: <Zap className="h-8 w-8" />,
//       content: "For children below 3 years: Early intervention program will be given. It consists of Assessment of the Intellectual level, Assessment of the therapy needs.",
//       color: "purple"
//     }
//   ];

//   const intellectualAssessmentPoints = [
//     {
//       id: 10,
//       title: "Intellectual Level Assessment",
//       icon: <ClipboardCheck className="h-8 w-8" />,
//       content: "Assessment of Intellectual level is done in various phases like Gross Motor, Fine Motor, Cognition, Self-help, Speech & Communication, Social skills.",
//       color: "amber"
//     }
//   ];

//   const therapyAssessmentPoints = [
//     {
//       id: 11,
//       title: "Therapy Needs Assessment",
//       icon: <Activity className="h-8 w-8" />,
//       content: "Assessment of Therapy needs includes Physical therapy, Occupational therapy, Speech therapy, Play therapy, Sensory integration.",
//       color: "rose"
//     }
//   ];

//   const ageAppropriateTherapy = [
//     {
//       id: 12,
//       title: "Age Appropriate Therapy",
//       icon: <Star className="h-8 w-8" />,
//       content: "Need based therapy will be provided which will be appropriate to their age.",
//       color: "cyan"
//     }
//   ];

//   const therapyImplementation = [
//     {
//       id: 13,
//       title: "Therapy Implementation",
//       icon: <Sparkles className="h-8 w-8" />,
//       content: "Early intervention group kids will be provided therapy based on their Assessment finding to carry out their activities of daily living, through occupational therapy. To improve their social skills, play therapy and speech therapy will be provided. To improve their mobility physio therapy will be provided.",
//       color: "emerald"
//     }
//   ];

//   const professionalTeam = [
//     {
//       id: 14,
//       title: "Professional Team",
//       icon: <Users className="h-8 w-8" />,
//       content: "The above mentioned therapies will be provided by the experienced professionals of multidisciplinary team which consists of a Special Educator, Physiotherapist, Occupational therapist & a Speech Language Pathologist.",
//       color: "blue"
//     }
//   ];

//   const adultProgram = [
//     {
//       id: 15,
//       title: "Adult Fitness Program",
//       icon: <Activity className="h-8 w-8" />,
//       content: "For Adults to maintain their fitness and to reduce their obesity & to reduce their problem behavior, physical exertion will be provided by heavy physical exercises, and by using Treadmill, Static cycle, Elliptical trainer & Twister etc.",
//       color: "purple"
//     }
//   ];

//   // Therapy types for grid display
//   const therapyTypes = [
//     "Physical therapy",
//     "Occupational therapy",
//     "Speech therapy",
//     "Play therapy",
//     "Sensory integration"
//   ];

//   // Intellectual assessment areas
//   const assessmentAreas = [
//     "Gross Motor",
//     "Fine Motor",
//     "Cognition",
//     "Self-help",
//     "Speech & Communication",
//     "Social skills"
//   ];

//   // Skill Development Content
//   const vocationalSkills = [
//     "Counting", "Sorting", "Cutting and Pasting", "Stacking", 
//     "Filing", "Packing", "Shifting things", "Arranging in shelves"
//   ];

//   const housekeepingSkills = [
//     "Cloth folding", "Dishwashing", "Wiping", "Mopping", 
//     "Drying clothes", "Arranging things", "Ironing clothes", 
//     "Putting pillow covers", "Spreading bed cover", "Rolling mats"
//   ];

//   const cookerySkills = [
//     "Cutting vegetables", "Peeling", "Chopping", "Tea making", 
//     "Vazhapoo aydhal (Extracting weed)", "Peas/Kidney beans peeling", 
//     "Keerai aydhal", "Sprout making"
//   ];

//   const weeklyCookery = [
//     { day: "Monday", items: ["Sprout Bhelpuri", "Vegetable Soup"] },
//     { day: "Tuesday", items: ["Cucumber salad", "Fruit salad", "Sundal"] },
//     { day: "Wednesday", items: ["Salem Thattai Set"] },
//     { day: "Thursday", items: ["Chapathi & Thakkali Thokku making"] },
//     { day: "Friday", items: ["Vegetable Sandwich making"] }
//   ];

//   const otherActivities = [
//     { icon: <Flower2 className="h-6 w-6" />, title: "Handmade Flowers", desc: "Using cloth and Thamboolam flowers" },
//     { icon: <Gem className="h-6 w-6" />, title: "Jewellery Making", desc: "Necklaces, Anklets, Bracelets & more" },
//     { icon: <Package className="h-6 w-6" />, title: "Newspaper Products", desc: "Trash covers, packing covers of different sizes" }
//   ];

//   return (
//     <div className="min-h-screen overflow-hidden">
//       {/* Hero Section */}
//       <section className="relative pt-20 pb-12 md:py-24 lg:py-32 bg-slate-800/10">
//         <div className="container relative px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, ease: "easeOut" }}
//             className="flex justify-center mb-8"
//           >
//             <Link
//               href="/about"
//               className="
//                 group flex items-center gap-2 
//                 px-4 py-2 rounded-full 
//                 bg-white/5 backdrop-blur-md 
//                 border border-white/10 
//                 text-emerald-400 
//                 hover:text-emerald-300 
//                 transition-all duration-300
//                 hover:bg-white/10 hover:scale-[1.03]
//               "
//             >
//               <ArrowLeft
//                 className="
//                   h-4 w-4 
//                   transition-transform duration-300 
//                   group-hover:-translate-x-1
//                 "
//               />
//               <span className="font-medium">Back to About</span>
//             </Link>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <PageHeader
//   heading="Our Mission"
//   subheading="An 80G and CSR certified charitable trust dedicated to empowering individuals with special needs through comprehensive education, therapy, and vocational training."
//   gradient
// />
//           </motion.div>
//         </div>
//       </section>

//       {/* Image Carousel */}
//       <section className="py-8 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden"
//           >
//             {missionImages.map((src, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: currentImage === index ? 1 : 0 }}
//                 transition={{ duration: 0.8 }}
//                 className="absolute inset-0"
//               >
//                 <Image
//                   src={src}
//                   alt={`Mission activity ${index + 1}`}
//                   fill
//                   className="object-cover"
//                   priority={index === 0}
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
//               </motion.div>
//             ))}

//             {/* Dots Indicator */}
//             <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
//               {missionImages.map((_, index) => (
//                 <Button
//                   key={index}
//                   onClick={() => setCurrentImage(index)}
//                   className={`w-2 h-2 rounded-full transition-all ${
//                     currentImage === index
//                       ? "bg-emerald-400 w-6"
//                       : "bg-white/50 hover:bg-white/80"
//                   }`}
//                 />
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Mission Icon Section */}
//       <section ref={missionIconRef} className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.5 }}
//             animate={isMissionIconInView ? { opacity: 1, scale: 1 } : {}}
//             transition={{ duration: 0.8, type: "spring" }}
//             className="flex flex-col items-center justify-center text-center"
//           >
//             <div className="relative mb-8">
//               <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
//               <div className="relative p-8 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30">
//                 <TargetIcon className="h-24 w-24 text-blue-400" />
//               </div>
//             </div>
//             <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//               Our Mission Framework
//             </h2>
//             <p className="text-xl text-slate-300 max-w-3xl mx-auto">
//               A comprehensive approach to empowering individuals with special needs through education, therapy, and vocational development
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Section 1: Left Image + Right Content */}
//       <section ref={section1Ref} className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-8 lg:grid-cols-2">
//             {/* Left Column - Tall Image */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               animate={isSection1InView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.8 }}
//               className="relative"
//             >
//               <div className="sticky top-24">
//                 <div className="relative overflow-hidden rounded-2xl shadow-2xl">
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
//                   <Image
//                     src={Img2}
//                     alt="Mission in action - Education and therapy"
//                     width={600}
//                     height={800}
//                     className="w-full h-[800px] object-cover"
//                   />
//                   <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
//                     <h3 className="text-2xl font-bold text-white mb-2">
//                       Comprehensive Support System
//                     </h3>
//                     <p className="text-slate-200">
//                       Education, therapy, and vocational training under one roof
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Right Column - 4 Mission Points */}
//             <div className="space-y-8 mt-10">
//               {missionPoints.map((item, index) => {
//                 let borderColor = "";
//                 let bgColor = "";
//                 let iconBgColor = "";
                
//                 switch(item.color) {
//                   case 'emerald':
//                     borderColor = "border-emerald-500/30";
//                     bgColor = "bg-emerald-500/5";
//                     iconBgColor = "bg-emerald-500/20";
//                     break;
//                   case 'blue':
//                     borderColor = "border-blue-500/30";
//                     bgColor = "bg-blue-500/5";
//                     iconBgColor = "bg-blue-500/20";
//                     break;
//                   case 'purple':
//                     borderColor = "border-purple-500/30";
//                     bgColor = "bg-purple-500/5";
//                     iconBgColor = "bg-purple-500/20";
//                     break;
//                   case 'amber':
//                     borderColor = "border-amber-500/30";
//                     bgColor = "bg-amber-500/5";
//                     iconBgColor = "bg-amber-500/20";
//                     break;
//                 }

//                 return (
//                   <motion.div
//                     key={item.id}
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={isSection1InView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ duration: 0.6, delay: index * 0.2 }}
//                     className={`p-6 rounded-2xl border ${borderColor} ${bgColor} backdrop-blur-sm`}
//                   >
//                     <div className="flex items-start gap-6">
//                       <div className={`p-4 rounded-xl ${iconBgColor} flex-shrink-0`}>
//                         <div className={`text-${item.color}-400`}>
//                           {item.icon}
//                         </div>
//                       </div>
//                       <div>
//                         <h3 className="text-2xl font-bold text-white mb-3">
//                           {item.title}
//                         </h3>
//                         <p className="text-slate-300 text-lg leading-relaxed">
//                           {item.content}
//                         </p>
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Section 2: Left Content + Right Image */}
//       <section ref={section2Ref} className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-8 lg:grid-cols-2">
//             {/* Left Column - 4 Additional Mission Points */}
//             <div className="space-y-8 mt-10">
//               {additionalMissionPoints.map((item, index) => {
//                 let borderColor = "";
//                 let bgColor = "";
//                 let iconBgColor = "";
                
//                 switch(item.color) {
//                   case 'rose':
//                     borderColor = "border-rose-500/30";
//                     bgColor = "bg-rose-500/5";
//                     iconBgColor = "bg-rose-500/20";
//                     break;
//                   case 'cyan':
//                     borderColor = "border-cyan-500/30";
//                     bgColor = "bg-cyan-500/5";
//                     iconBgColor = "bg-cyan-500/20";
//                     break;
//                   case 'emerald':
//                     borderColor = "border-emerald-500/30";
//                     bgColor = "bg-emerald-500/5";
//                     iconBgColor = "bg-emerald-500/20";
//                     break;
//                   case 'blue':
//                     borderColor = "border-blue-500/30";
//                     bgColor = "bg-blue-500/5";
//                     iconBgColor = "bg-blue-500/20";
//                     break;
//                 }

//                 return (
//                   <motion.div
//                     key={item.id}
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={isSection2InView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ duration: 0.6, delay: index * 0.2 }}
//                     className={`p-6 rounded-2xl border ${borderColor} ${bgColor} backdrop-blur-sm`}
//                   >
//                     <div className="flex items-start gap-6">
//                       <div className={`p-4 rounded-xl ${iconBgColor} flex-shrink-0`}>
//                         <div className={`text-${item.color}-400`}>
//                           {item.icon}
//                         </div>
//                       </div>
//                       <div>
//                         <h3 className="text-2xl font-bold text-white mb-3">
//                           {item.title}
//                         </h3>
//                         <p className="text-slate-300 text-lg leading-relaxed">
//                           {item.content}
//                         </p>
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>

//             {/* Right Column - Tall Image */}
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               animate={isSection2InView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.8 }}
//               className="relative"
//             >
//               <div className="sticky top-24">
//                 <div className="relative overflow-hidden rounded-2xl shadow-2xl">
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
//                   <Image
//                     src={Img1}
//                     alt="Professional therapy sessions"
//                     width={600}
//                     height={800}
//                     className="w-full h-[800px] object-cover"
//                   />
//                   <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
//                     <h3 className="text-2xl font-bold text-white mb-2">
//                       Professional Therapy Services
//                     </h3>
//                     <p className="text-slate-200">
//                       Expert-led therapy sessions for all age groups
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Early Intervention Section */}
//       <section className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <div className="max-w-4xl mx-auto">
//             {/* Early Intervention Program */}
//             <motion.div
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="mb-12"
//             >
//               {earlyInterventionPoints.map((item) => (
//                 <div
//                   key={item.id}
//                   className={`p-8 rounded-2xl border border-${item.color}-500/30 bg-${item.color}-500/5 backdrop-blur-sm`}
//                 >
//                   <div className="flex items-center gap-6 mb-6">
//                     <div className={`p-4 rounded-xl bg-${item.color}-500/20`}>
//                       <div className={`text-${item.color}-400`}>
//                         {item.icon}
//                       </div>
//                     </div>
//                     <h3 className="text-3xl font-bold text-white">
//                       {item.title}
//                     </h3>
//                   </div>
//                   <p className="text-slate-300 text-xl leading-relaxed">
//                     {item.content}
//                   </p>
//                 </div>
//               ))}
//             </motion.div>

//             {/* Assessment Grids */}
//             <div className="grid gap-8 md:grid-cols-2 mb-12">
//               {/* Intellectual Assessment */}
//               <motion.div
//                 initial={{ opacity: 0, x: -50 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.6 }}
//                 viewport={{ once: true }}
//                 className="p-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 backdrop-blur-sm"
//               >
//                 {intellectualAssessmentPoints.map((item) => (
//                   <div key={item.id}>
//                     <div className="flex items-center gap-4 mb-6">
//                       <div className="p-3 rounded-xl bg-amber-500/20">
//                         <div className="text-amber-400">
//                           {item.icon}
//                         </div>
//                       </div>
//                       <h4 className="text-2xl font-bold text-white">
//                         {item.title}
//                       </h4>
//                     </div>
//                     <p className="text-slate-300 text-lg mb-6">
//                       {item.content}
//                     </p>
//                     <div className="grid grid-cols-2 gap-3">
//                       {assessmentAreas.map((area, index) => (
//                         <div
//                           key={area}
//                           className="flex items-center gap-2 p-3 rounded-lg bg-black/30 border border-amber-500/20"
//                         >
//                           <CheckCircle2 className="h-4 w-4 text-amber-400" />
//                           <span className="text-sm text-slate-300">{area}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </motion.div>

//               {/* Therapy Assessment */}
//               <motion.div
//                 initial={{ opacity: 0, x: 50 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.6 }}
//                 viewport={{ once: true }}
//                 className="p-6 rounded-2xl border border-rose-500/30 bg-rose-500/5 backdrop-blur-sm"
//               >
//                 {therapyAssessmentPoints.map((item) => (
//                   <div key={item.id}>
//                     <div className="flex items-center gap-4 mb-6">
//                       <div className="p-3 rounded-xl bg-rose-500/20">
//                         <div className="text-rose-400">
//                           {item.icon}
//                         </div>
//                       </div>
//                       <h4 className="text-2xl font-bold text-white">
//                         {item.title}
//                       </h4>
//                     </div>
//                     <p className="text-slate-300 text-lg mb-6">
//                       {item.content}
//                     </p>
//                     <div className="grid grid-cols-2 gap-3">
//                       {therapyTypes.map((therapy, index) => (
//                         <div
//                           key={therapy}
//                           className="flex items-center gap-2 p-3 rounded-lg bg-black/30 border border-rose-500/20"
//                         >
//                           <CheckCircle2 className="h-4 w-4 text-rose-400" />
//                           <span className="text-sm text-slate-300">{therapy}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </motion.div>
//             </div>

//             {/* Age Appropriate Therapy */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               viewport={{ once: true }}
//               className="mb-12"
//             >
//               {ageAppropriateTherapy.map((item) => (
//                 <div
//                   key={item.id}
//                   className={`p-8 rounded-2xl border border-${item.color}-500/30 bg-${item.color}-500/5 backdrop-blur-sm`}
//                 >
//                   <div className="flex items-center gap-6 mb-4">
//                     <div className={`p-4 rounded-xl bg-${item.color}-500/20`}>
//                       <div className={`text-${item.color}-400`}>
//                         {item.icon}
//                       </div>
//                     </div>
//                     <h3 className="text-3xl font-bold text-white">
//                       {item.title}
//                     </h3>
//                   </div>
//                   <p className="text-slate-300 text-xl leading-relaxed">
//                     {item.content}
//                   </p>
//                 </div>
//               ))}
//             </motion.div>

//             {/* Therapy Implementation & Professional Team */}
//             <div className="space-y-8">
//               {therapyImplementation.map((item) => (
//                 <motion.div
//                   key={item.id}
//                   initial={{ opacity: 0, y: 30 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.6 }}
//                   viewport={{ once: true }}
//                   className={`p-8 rounded-2xl border border-${item.color}-500/30 bg-${item.color}-500/5 backdrop-blur-sm`}
//                 >
//                   <div className="flex items-center gap-6 mb-4">
//                     <div className={`p-4 rounded-xl bg-${item.color}-500/20`}>
//                       <div className={`text-${item.color}-400`}>
//                         {item.icon}
//                       </div>
//                     </div>
//                     <h3 className="text-3xl font-bold text-white">
//                       {item.title}
//                     </h3>
//                   </div>
//                   <p className="text-slate-300 text-xl leading-relaxed">
//                     {item.content}
//                   </p>
//                 </motion.div>
//               ))}

//               {professionalTeam.map((item) => (
//                 <motion.div
//                   key={item.id}
//                   initial={{ opacity: 0, y: 30 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.6, delay: 0.2 }}
//                   viewport={{ once: true }}
//                   className={`p-8 rounded-2xl border border-${item.color}-500/30 bg-${item.color}-500/5 backdrop-blur-sm`}
//                 >
//                   <div className="flex items-center gap-6 mb-4">
//                     <div className={`p-4 rounded-xl bg-${item.color}-500/20`}>
//                       <div className={`text-${item.color}-400`}>
//                         {item.icon}
//                       </div>
//                     </div>
//                     <h3 className="text-3xl font-bold text-white">
//                       {item.title}
//                     </h3>
//                   </div>
//                   <p className="text-slate-300 text-xl leading-relaxed">
//                     {item.content}
//                   </p>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Final Section - Adult Program */}
//       <section ref={section3Ref} className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <div className="max-w-4xl mx-auto">
//             {/* Adult Fitness Program */}
//             <motion.div
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="mb-12"
//             >
//               {adultProgram.map((item) => (
//                 <div
//                   key={item.id}
//                   className={`p-8 rounded-2xl border border-${item.color}-500/30 bg-${item.color}-500/5 backdrop-blur-sm`}
//                 >
//                   <div className="flex items-center gap-6 mb-6">
//                     <div className={`p-4 rounded-xl bg-${item.color}-500/20`}>
//                       <div className={`text-${item.color}-400`}>
//                         {item.icon}
//                       </div>
//                     </div>
//                     <h3 className="text-3xl font-bold text-white">
//                       {item.title}
//                     </h3>
//                   </div>
//                   <p className="text-slate-300 text-xl leading-relaxed">
//                     {item.content}
//                   </p>
//                 </div>
//               ))}
//             </motion.div>

//             {/* Equipment Grid */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               viewport={{ once: true }}
//               className="mb-12"
//             >
//               <div className="p-6 rounded-2xl border border-purple-500/30 bg-purple-500/5 backdrop-blur-sm">
//                 <h3 className="text-2xl font-bold text-white mb-6 text-center">
//                   Fitness Equipment
//                 </h3>
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                   {["Treadmill", "Static cycle", "Elliptical trainer", "Twister"].map((equipment, index) => (
//                     <div
//                       key={equipment}
//                       className="flex flex-col items-center justify-center p-4 rounded-xl bg-black/30 border border-purple-500/20 hover:border-purple-500/40 transition-colors"
//                     >
//                       <Activity className="h-8 w-8 text-purple-400 mb-2" />
//                       <span className="text-slate-300 text-center">{equipment}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>

//             {/* Skill Development Navigation */}
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.4 }}
//               viewport={{ once: true }}
//               className="mb-12"
//             >
//               <div className="p-8 rounded-2xl bg-gradient-to-br from-amber-500/10 to-rose-500/10 border border-amber-500/30 backdrop-blur-sm">
//                 <div className="text-center mb-8">
//                   <div className="flex items-center justify-center gap-4 mb-4">
//                     <GraduationCap className="h-10 w-10 text-amber-400" />
//                     <h3 className="text-3xl font-bold text-white">
//                       Skill Development Programs
//                     </h3>
//                   </div>
//                   <p className="text-slate-300 text-lg">
//                     Comprehensive training for Pre-Vocational Group (16+ years) to develop essential life and vocational skills
//                   </p>
//                 </div>
                
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                   {[
//                     { 
//                       id: 'vocational', 
//                       label: 'Vocational Skills', 
//                       icon: <Briefcase className="h-6 w-6" />,
//                       color: 'emerald'
//                     },
//                     { 
//                       id: 'life-skills', 
//                       label: 'Life Skills', 
//                       icon: <Home className="h-6 w-6" />,
//                       color: 'blue'
//                     },
//                     { 
//                       id: 'cookery', 
//                       label: 'Cookery Skills', 
//                       icon: <ChefHat className="h-6 w-6" />,
//                       color: 'purple'
//                     },
//                     { 
//                       id: 'creative', 
//                       label: 'Creative Activities', 
//                       icon: <Flower2 className="h-6 w-6" />,
//                       color: 'amber'
//                     },
//                   ].map((item) => (
//                     <a
//                       key={item.id}
//                       href={`#${item.id}`}
//                       className={`
//                         group flex flex-col items-center justify-center p-6 rounded-xl 
//                         bg-${item.color}-500/10 border border-${item.color}-500/20 
//                         hover:border-${item.color}-500/40 hover:bg-${item.color}-500/20 
//                         transition-all duration-300 hover:scale-105 text-center
//                       `}
//                     >
//                       <div className={`p-3 rounded-full bg-${item.color}-500/20 mb-3 group-hover:scale-110 transition-transform`}>
//                         <div className={`text-${item.color}-400`}>
//                           {item.icon}
//                         </div>
//                       </div>
//                       <span className="text-white font-medium">{item.label}</span>
//                       <span className="text-xs text-slate-400 mt-1">Click to view</span>
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>

//             {/* Certification & CTA */}
//             <div className="space-y-8">
//               <motion.div
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.6 }}
//                 viewport={{ once: true }}
//                 className="p-8 rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 backdrop-blur-sm"
//               >
//                 <div className="text-center space-y-6">
//                   <div className="flex items-center justify-center gap-4 mb-4">
//                     <Award className="h-10 w-10 text-blue-400" />
//                     <h3 className="text-3xl font-bold text-white">
//                       Certified Institution
//                     </h3>
//                   </div>
//                   <p className="text-lg text-slate-300">
//                     Vruksh is a charitable trust certified under 80G and eligible for CSR (Corporate Social Responsibility) funding, ensuring transparency and credibility in all our initiatives.
//                   </p>
//                 </div>
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.8 }}
//                 viewport={{ once: true }}
//                 className="text-center"
//               >
//                 <Button
//                   asChild
//                   size="lg"
//                   className="text-white group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-6 text-lg"
//                 >
//                   <a href="/donate">
//                     Support Our Mission
//                     <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
//                   </a>
//                 </Button>
//               </motion.div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Skill Development Sections */}
      
//       {/* Vocational Training Section */}
//       <section id="vocational" className="scroll-mt-24 py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <div className="max-w-4xl mx-auto">
//             <motion.div
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="p-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-sm"
//             >
//               <div className="flex items-center gap-6 mb-8">
//                 <div className="p-4 rounded-xl bg-emerald-500/20">
//                   <Briefcase className="h-10 w-10 text-emerald-400" />
//                 </div>
//                 <div>
//                   <h3 className="text-3xl font-bold text-white">
//                     Vocational Skills Training
//                   </h3>
//                   <p className="text-slate-300 text-lg">
//                     Pre-requisites to fit them in a Vocation for adults above 16 years
//                   </p>
//                 </div>
//               </div>
              
//               <div className="mb-8">
//                 <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
//                   <Scissors className="h-6 w-6 text-emerald-400" />
//                   Essential Vocational Skills
//                 </h4>
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                   {vocationalSkills.map((skill, index) => (
//                     <div
//                       key={index}
//                       className="flex items-center gap-3 p-3 rounded-lg bg-black/30 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors"
//                     >
//                       <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
//                       <span className="text-sm text-slate-300">{skill}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Life Skills Section */}
//       <section id="life-skills" className="scroll-mt-24 py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <div className="max-w-4xl mx-auto">
//             <motion.div
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="p-8 rounded-2xl border border-blue-500/30 bg-blue-500/5 backdrop-blur-sm"
//             >
//               <div className="flex items-center gap-6 mb-8">
//                 <div className="p-4 rounded-xl bg-blue-500/20">
//                   <Home className="h-10 w-10 text-blue-400" />
//                 </div>
//                 <div>
//                   <h3 className="text-3xl font-bold text-white">
//                     Life Skills Development
//                   </h3>
//                   <p className="text-slate-300 text-lg">
//                     Comprehensive housekeeping skills training
//                   </p>
//                 </div>
//               </div>
              
//               <div className="mb-8">
//                 <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
//                   <Shirt className="h-6 w-6 text-blue-400" />
//                   Housekeeping Skills
//                 </h4>
//                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                   {housekeepingSkills.map((skill, index) => (
//                     <div
//                       key={index}
//                       className="flex items-center gap-3 p-3 rounded-lg bg-black/30 border border-blue-500/20 hover:border-blue-500/40 transition-colors"
//                     >
//                       <CheckCircle2 className="h-4 w-4 text-blue-400 flex-shrink-0" />
//                       <span className="text-sm text-slate-300">{skill}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Cookery Skills Section */}
//       <section id="cookery" className="scroll-mt-24 py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <div className="max-w-4xl mx-auto">
//             <motion.div
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="p-8 rounded-2xl border border-purple-500/30 bg-purple-500/5 backdrop-blur-sm"
//             >
//               <div className="flex items-center gap-6 mb-8">
//                 <div className="p-4 rounded-xl bg-purple-500/20">
//                   <ChefHat className="h-10 w-10 text-purple-400" />
//                 </div>
//                 <div>
//                   <h3 className="text-3xl font-bold text-white">
//                     Cookery Skills Training
//                   </h3>
//                   <p className="text-slate-300 text-lg">
//                     Comprehensive culinary skills development
//                   </p>
//                 </div>
//               </div>
              
//               <div className="mb-8">
//                 <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
//                   <Utensils className="h-6 w-6 text-purple-400" />
//                   Essential Cookery Skills
//                 </h4>
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                   {cookerySkills.map((skill, index) => (
//                     <div
//                       key={index}
//                       className="flex items-center gap-3 p-3 rounded-lg bg-black/30 border border-purple-500/20 hover:border-purple-500/40 transition-colors"
//                     >
//                       <CheckCircle2 className="h-4 w-4 text-purple-400 flex-shrink-0" />
//                       <span className="text-sm text-slate-300">{skill}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Weekly Cookery Schedule */}
//               <div className="mb-8">
//                 <h4 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
//                   <ClipboardCheck className="h-6 w-6 text-purple-400" />
//                   Weekly Cookery Schedule
//                 </h4>
//                 <div className="space-y-4">
//                   {weeklyCookery.map((day) => (
//                     <div
//                       key={day.day}
//                       className="p-4 rounded-lg bg-black/30 border border-purple-500/20"
//                     >
//                       <h5 className="font-medium text-white mb-2">{day.day}</h5>
//                       <p className="text-slate-300 text-sm">
//                         {day.items.join(" / ")}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Daily Tea Making */}
//               <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
//                 <div className="flex items-center gap-3">
//                   <Coffee className="h-5 w-5 text-purple-400" />
//                   <p className="text-slate-300">
//                     <span className="text-purple-300 font-medium">Daily:</span> 3 students were made to involve in Tea making activity for all the staff members.
//                   </p>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Creative Activities Section */}
//       <section id="creative" className="scroll-mt-24 py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <div className="max-w-4xl mx-auto">
//             <motion.div
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="p-8 rounded-2xl border border-amber-500/30 bg-amber-500/5 backdrop-blur-sm"
//             >
//               <div className="flex items-center gap-6 mb-8">
//                 <div className="p-4 rounded-xl bg-amber-500/20">
//                   <Flower2 className="h-10 w-10 text-amber-400" />
//                 </div>
//                 <div>
//                   <h3 className="text-3xl font-bold text-white">
//                     Creative Activities & Income Generation
//                   </h3>
//                   <p className="text-slate-300 text-lg">
//                     Beyond all activities mentioned above
//                   </p>
//                 </div>
//               </div>
              
//               <div className="grid gap-6 md:grid-cols-3 mb-8">
//                 {otherActivities.map((activity, index) => (
//                   <div
//                     key={index}
//                     className="p-6 rounded-xl bg-black/30 border border-amber-500/20 hover:border-amber-500/40 transition-colors"
//                   >
//                     <div className="flex items-center gap-4 mb-4">
//                       <div className="p-3 rounded-full bg-amber-500/20">
//                         <div className="text-amber-400">
//                           {activity.icon}
//                         </div>
//                       </div>
//                       <h4 className="text-xl font-semibold text-white">
//                         {activity.title}
//                       </h4>
//                     </div>
//                     <p className="text-slate-300 text-sm">
//                       {activity.desc}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               {/* Income Distribution */}
//               <div className="p-6 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30">
//                 <div className="flex items-center gap-4 mb-4">
//                   <ShoppingBag className="h-8 w-8 text-amber-400" />
//                   <h4 className="text-2xl font-bold text-white">
//                     Income Distribution
//                   </h4>
//                 </div>
//                 <p className="text-slate-300 text-lg">
//                   The income generated through the above mentioned activities is distributed as stipend to the students of Vocational group once in 6 months.
//                 </p>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       <style jsx global>{`
//         .sticky {
//           position: sticky;
//         }
//         .top-24 {
//           top: 6rem;
//         }
//         .scroll-mt-24 {
//           scroll-margin-top: 6rem;
//         }
//       `}</style>
//     </div>
//   );
// }