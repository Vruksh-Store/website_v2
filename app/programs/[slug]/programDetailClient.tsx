// "use client";

// import { motion } from "framer-motion";
// import Link from "next/link";
// import Image from "next/image";
// import { notFound } from "next/navigation";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Calendar,
//   Clock,
//   MapPin,
//   Users,
//   CheckCircle,
//   Star,
//   Download,
//   Phone,
//   Mail,
//   Sparkles,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Badge } from "@/components/ui/badge";
// import { programDetailsContent } from "../../../components/content/otherProgramContent";

// interface ProgramDetailClientProps {
//   slug: string;
// }

// export default function ProgramDetailClient({
//   slug,
// }: ProgramDetailClientProps) {
//   const program =
//     programDetailsContent.programs[
//       slug as keyof typeof programDetailsContent.programs
//     ];

//   if (!program) {
//     notFound();
//   }

//   return (
//     <div className="flex flex-col min-h-screen bg-slate-900 overflow-hidden">
//       {/* Hero Section */}
//       <section className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.1),transparent_50%)] pointer-events-none"></div>

//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="flex flex-col items-center text-center mb-8"
//           >
//             <Link
//               href="/programs"
//               className="flex items-center text-emerald-400 mb-6 hover:text-emerald-300 transition-colors group"
//             >
//               <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
//               {programDetailsContent.common.backButton}
//             </Link>

//             <Badge className="mb-4 bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
//               {program.ageRange}
//             </Badge>

//             <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white mb-6">
//               {program.title}
//             </h1>

//             <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
//               {program.longDescription}
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="relative mt-8 rounded-3xl overflow-hidden border border-slate-700/50"
//           >
//             <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20"></div>
//             <Image
//               src={program.image || "/placeholder.svg"}
//               alt={program.title}
//               width={1200}
//               height={600}
//               className="w-full h-[300px] md:h-[500px] object-cover"
//             />
//           </motion.div>
//         </div>
//       </section>

//       {/* Main Content */}
//       <section className="w-full py-20 md:py-24 bg-slate-800/50">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-10 lg:grid-cols-3">
//             {/* Main Content Area */}
//             <div className="lg:col-span-2">
//               <Tabs defaultValue="overview" className="w-full">
//                 <TabsList className="grid w-full grid-cols-3 bg-slate-800/80 border border-slate-700/50">
//                   <TabsTrigger
//                     value="overview"
//                     className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white text-slate-300"
//                   >
//                     {programDetailsContent.common.tabs.overview}
//                   </TabsTrigger>
//                   <TabsTrigger
//                     value="curriculum"
//                     className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white text-slate-300"
//                   >
//                     {programDetailsContent.common.tabs.curriculum}
//                   </TabsTrigger>
//                   <TabsTrigger
//                     value="testimonials"
//                     className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white text-slate-300"
//                   >
//                     {programDetailsContent.common.tabs.testimonials}
//                   </TabsTrigger>
//                 </TabsList>

//                 {/* Overview Tab */}
//                 <TabsContent value="overview" className="mt-8 space-y-8">
//                   <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.6 }}
//                     viewport={{ once: true }}
//                   >
//                     <h3 className="text-2xl font-bold mb-6 text-white">
//                       {programDetailsContent.common.programFeatures}
//                     </h3>
//                     <div className="grid gap-4 sm:grid-cols-2">
//                       {program.keyFeatures.map((feature, index) => (
//                         <motion.div
//                           key={index}
//                           initial={{ opacity: 0, x: -20 }}
//                           whileInView={{ opacity: 1, x: 0 }}
//                           transition={{ duration: 0.5, delay: index * 0.1 }}
//                           viewport={{ once: true }}
//                           className="flex items-start gap-3 p-4 rounded-lg bg-slate-800/80 border border-slate-700/50 card-hover"
//                         >
//                           <CheckCircle className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
//                           <span className="text-slate-300 leading-relaxed">
//                             {feature}
//                           </span>
//                         </motion.div>
//                       ))}
//                     </div>
//                   </motion.div>

//                   <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.6, delay: 0.2 }}
//                     viewport={{ once: true }}
//                   >
//                     <h3 className="text-2xl font-bold mb-6 text-white">
//                       {programDetailsContent.common.schedule}
//                     </h3>
//                     <div className="space-y-4">
//                       {program.schedule.map((item, index) => (
//                         <Card
//                           key={index}
//                           className="bg-slate-800/80 border-slate-700/50 card-hover"
//                         >
//                           <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center gap-4">
//                             <div className="flex items-center gap-3 sm:w-1/3">
//                               <div className="p-2 rounded-full bg-emerald-500/20">
//                                 <Calendar className="h-5 w-5 text-emerald-400" />
//                               </div>
//                               <span className="font-medium text-white">
//                                 {item.day}
//                               </span>
//                             </div>
//                             <div className="flex items-center gap-3 sm:w-1/3">
//                               <div className="p-2 rounded-full bg-emerald-500/20">
//                                 <Clock className="h-5 w-5 text-emerald-400" />
//                               </div>
//                               <span className="text-slate-300">
//                                 {item.time}
//                               </span>
//                             </div>
//                             <div className="flex items-center gap-3 sm:w-1/3">
//                               <div className="p-2 rounded-full bg-emerald-500/20">
//                                 <MapPin className="h-5 w-5 text-emerald-400" />
//                               </div>
//                               <span className="text-slate-300">
//                                 {item.location}
//                               </span>
//                             </div>
//                           </CardContent>
//                         </Card>
//                       ))}
//                     </div>
//                   </motion.div>

//                   <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.6, delay: 0.4 }}
//                     viewport={{ once: true }}
//                     className="pt-4"
//                   >
//                     <Button
//                       asChild
//                       className="btn-primary text-lg px-8 py-6 group"
//                     >
//                       <Link href="/contact">
//                         <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
//                         {programDetailsContent.common.enrollButton}
//                         <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                       </Link>
//                     </Button>
//                   </motion.div>
//                 </TabsContent>

//                 {/* Curriculum Tab */}
//                 <TabsContent value="curriculum" className="mt-8 space-y-6">
//                   <div className="grid gap-6">
//                     {program.curriculum.map((item, index) => (
//                       <motion.div
//                         key={index}
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.6, delay: index * 0.1 }}
//                         viewport={{ once: true }}
//                       >
//                         <Card className="bg-slate-800/80 border-slate-700/50 card-hover group">
//                           <CardContent className="p-6">
//                             <div className="flex items-start gap-4">
//                               <div className="p-3 rounded-full bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-colors">
//                                 <Star className="h-6 w-6 text-emerald-400" />
//                               </div>
//                               <div className="flex-1">
//                                 <h3 className="text-xl font-bold mb-3 text-white group-hover:text-emerald-400 transition-colors">
//                                   {item.title}
//                                 </h3>
//                                 <p className="text-slate-300 leading-relaxed">
//                                   {item.description}
//                                 </p>
//                               </div>
//                             </div>
//                           </CardContent>
//                         </Card>
//                       </motion.div>
//                     ))}
//                   </div>

//                   <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.6, delay: 0.4 }}
//                     viewport={{ once: true }}
//                     className="pt-4"
//                   >
//                     <Button
//                       asChild
//                       className="btn-primary text-lg px-8 py-6 group"
//                     >
//                       <Link href="/contact">
//                         {programDetailsContent.common.requestButton}
//                         <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                       </Link>
//                     </Button>
//                   </motion.div>
//                 </TabsContent>

//                 {/* Testimonials Tab */}
//                 <TabsContent value="testimonials" className="mt-8 space-y-6">
//                   <div className="grid gap-6">
//                     {program.testimonials.map((testimonial, index) => (
//                       <motion.div
//                         key={index}
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.6, delay: index * 0.2 }}
//                         viewport={{ once: true }}
//                       >
//                         <Card className="bg-slate-800/80 border-slate-700/50 card-hover">
//                           <CardContent className="p-8">
//                             <div className="flex flex-col space-y-6">
//                               <div className="flex-1">
//                                 <div className="mb-4">
//                                   <svg
//                                     className="h-8 w-8 text-emerald-400/60"
//                                     xmlns="http://www.w3.org/2000/svg"
//                                     viewBox="0 0 24 24"
//                                     fill="currentColor"
//                                   >
//                                     <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
//                                   </svg>
//                                 </div>
//                                 <p className="text-lg italic text-slate-300 leading-relaxed mb-6">
//                                   "{testimonial.quote}"
//                                 </p>
//                               </div>
//                               <div className="flex items-center gap-3">
//                                 <div className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 flex items-center justify-center">
//                                   <Users className="h-6 w-6 text-white" />
//                                 </div>
//                                 <div>
//                                   <p className="font-semibold text-white">
//                                     {testimonial.author}
//                                   </p>
//                                   <p className="text-sm text-emerald-400">
//                                     Parent
//                                   </p>
//                                 </div>
//                               </div>
//                             </div>
//                           </CardContent>
//                         </Card>
//                       </motion.div>
//                     ))}
//                   </div>
//                 </TabsContent>
//               </Tabs>
//             </div>

//             {/* Sidebar */}
//             <div className="space-y-6">
//               {/* Interest Card */}
//               <motion.div
//                 initial={{ opacity: 0, x: 50 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.6 }}
//                 viewport={{ once: true }}
//               >
//                 <Card className="bg-slate-800/80 border-emerald-500/30 border-2 card-hover">
//                   <CardContent className="p-6">
//                     <h3 className="text-xl font-bold mb-4 text-white">
//                       {programDetailsContent.common.interestCard.title}
//                     </h3>
//                     <p className="text-slate-300 mb-6 leading-relaxed">
//                       {programDetailsContent.common.interestCard.description.replace(
//                         "{programTitle}",
//                         program.title
//                       )}
//                     </p>
//                     <div className="space-y-3">
//                       <Button asChild className="w-full btn-primary">
//                         <Link href="/contact">
//                           <Calendar className="w-4 h-4 mr-2" />
//                           {
//                             programDetailsContent.common.interestCard
//                               .visitButton
//                           }
//                         </Link>
//                       </Button>
//                       <Button
//                         asChild
//                         variant="outline"
//                         className="w-full btn-secondary"
//                       >
//                         <Link href="/contact">
//                           <Mail className="w-4 h-4 mr-2" />
//                           {programDetailsContent.common.interestCard.infoButton}
//                         </Link>
//                       </Button>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </motion.div>

//               {/* Related Programs */}
//               <motion.div
//                 initial={{ opacity: 0, x: 50 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.6, delay: 0.2 }}
//                 viewport={{ once: true }}
//               >
//                 <Card className="bg-slate-800/80 border-slate-700/50 card-hover">
//                   <CardContent className="p-6">
//                     <h3 className="text-xl font-bold mb-4 text-white">
//                       {programDetailsContent.common.relatedPrograms}
//                     </h3>
//                     <div className="space-y-4">
//                       {Object.entries(programDetailsContent.programs)
//                         .filter(([programSlug]) => programSlug !== slug)
//                         .slice(0, 3)
//                         .map(([programSlug, relatedProgram]) => (
//                           <Link
//                             key={programSlug}
//                             href={`/programs/${programSlug}`}
//                             className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700/50 transition-colors group"
//                           >
//                             <div className="p-2 rounded-full bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-colors">
//                               <ArrowRight className="h-4 w-4 text-emerald-400" />
//                             </div>
//                             <div>
//                               <h4 className="font-medium text-white group-hover:text-emerald-400 transition-colors">
//                                 {relatedProgram.title}
//                               </h4>
//                               <p className="text-xs text-slate-400">
//                                 {relatedProgram.ageRange}
//                               </p>
//                             </div>
//                           </Link>
//                         ))}
//                     </div>
//                   </CardContent>
//                 </Card>
//               </motion.div>

//               {/* Resources */}
//               <motion.div
//                 initial={{ opacity: 0, x: 50 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.6, delay: 0.4 }}
//                 viewport={{ once: true }}
//               >
//                 <Card className="bg-gradient-to-br from-slate-800/80 to-slate-700/50 border-slate-700/50 card-hover">
//                   <CardContent className="p-6">
//                     <h3 className="text-xl font-bold mb-4 text-white">
//                       {programDetailsContent.common.resources.title}
//                     </h3>
//                     <div className="space-y-3">
//                       {programDetailsContent.common.resources.items.map(
//                         (item, index) => (
//                           <Button
//                             key={index}
//                             variant="outline"
//                             className="w-full justify-start btn-secondary group"
//                           >
//                             <Download className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition-transform" />
//                             {item.name}
//                           </Button>
//                         )
//                       )}
//                     </div>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="w-full py-20 md:py-24 bg-gradient-to-br from-slate-900 to-slate-800">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="flex flex-col items-center text-center"
//           >
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-white">
//               {programDetailsContent.common.ctaSection.title}
//             </h2>
//             <p className="text-slate-300 max-w-3xl mb-8 text-lg leading-relaxed">
//               {programDetailsContent.common.ctaSection.description}
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4">
//               <Button asChild className="btn-primary text-lg px-8 py-6 group">
//                 <Link href="/contact">
//                   <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
//                   {programDetailsContent.common.ctaSection.applyButton}
//                 </Link>
//               </Button>
//               <Button
//                 asChild
//                 variant="outline"
//                 className="btn-secondary text-lg px-8 py-6"
//               >
//                 <Link href="/contact">
//                   <Phone className="w-5 h-5 mr-2" />
//                   {programDetailsContent.common.ctaSection.visitButton}
//                 </Link>
//               </Button>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// }



"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle,
  Star,
  Download,
  Phone,
  Mail,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose
} from "@/components/ui/dialog";
import { programDetailsContent } from "../../../components/content/otherProgramContent";

interface ProgramDetailClientProps {
  slug: string;
}

interface TherapyModalProps {
  title: string;
  content: string[];
  isOpen: boolean;
  onClose: () => void;
}
const TherapyModal = ({ title, content, isOpen, onClose }: TherapyModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="z-[9999] max-w-[95vw] sm:max-w-[525px] w-full mx-2 bg-slate-800 border border-slate-700 rounded-lg sm:rounded-xl shadow-lg"
      >
        <DialogHeader className="relative">
          <DialogTitle className="text-xl sm:text-2xl text-white pr-10">
            {title}
          </DialogTitle>
          {/* <DialogClose asChild>
            <button
              className="absolute right-2 top-2 rounded-sm p-1 text-slate-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </DialogClose> */}
        </DialogHeader>

        <div className="max-h-[70vh] overflow-y-auto px-3 py-2 sm:px-4">
          <div className="space-y-4">
            {content.map((paragraph, index) => (
              <p key={index} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-700">
          <Button onClick={onClose} className="btn-secondary text-sm sm:text-base">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};



export default function ProgramDetailClient({
  slug,
}: ProgramDetailClientProps) {
  const [openModal, setOpenModal] = useState<string | null>(null);
  
  const program =
    programDetailsContent.programs[
      slug as keyof typeof programDetailsContent.programs
    ];

  // Therapy content data
  const therapyDetails = {
    occupational: [
      "Children with special needs often face challenges in developing their daily living skills. Achieving independence in Activities of Daily Living (ADL) is essential for their overall growth. Occupational therapy plays a vital role in helping them reach these goals.",
      "At Vruksh, we implement personalized, periodic programs tailored to each student's unique needs.",
      "Key focus areas in Occupational Therapy include:",
      "- Fine Motor Skills",
      "- Writing Skills",
      "- Sensory Integration guided by trained occupational therapists",
      "- Body Awareness",
      "- Bilateral Coordination",
      "- Managing Bodily Dysregulation",
      "- Enhancing Proprioception",
      "Through consistent support and structured interventions, occupational therapy empowers children to gain independence and thrive in their daily lives."
    ],
    speech: [
      "Speech is a fundamental form of communication. To support language development, speech-language pathologists focus on enhancing attention, concentration, and cognitive skills.",
      "Each child undergoes an assessment to determine their baseline communication abilities. Based on this, the speech therapy program is designed to meet their unique needs.",
      "Therapeutic strategies are continually adjusted based on the child's response to ensure effective progress toward their communication goals.",
      "Developing the ability to express basic needs is a crucial milestone—it forms the foundation for building social interaction and advancing to more complex communication skills.",
      "We are proud to share that Vruksh places significant emphasis on fostering these essential communication abilities through dedicated speech therapy services."
    ],
    behavioral: [
      "The primary goal of behavioral therapy is to guide children toward adopting appropriate and constructive behaviors. This involves not only teaching desired behaviors but also identifying and transforming maladaptive behaviors into positive and functional ones.",
      "At the heart of this therapy lies the consistent effort to support each child in building emotional regulation, social skills, and adaptive responses that promote healthy development."
    ],
    sensory: [
      "Sensory Integration plays a vital role in organizing and harmonizing the body's sensory systems. For children with sensory processing challenges—commonly seen in those with Autism Spectrum Disorder—it helps in understanding and responding appropriately to sensory input.",
      "This therapy supports the coordination of all senses, leading to improved body regulation and reduced sensory-seeking behaviors such as stimming. Over time, it enhances the child's ability to engage more effectively with their environment and daily activities."
    ]
  };

  if (!program) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.1),transparent_50%)] pointer-events-none"></div>

        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center mb-8"
          >
            <Link
              href="/programs"
              className="flex items-center text-emerald-400 mb-6 hover:text-emerald-300 transition-colors group"
            >
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              {programDetailsContent.common.backButton}
            </Link>

            <Badge className="mb-4 bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              {program.ageRange}
            </Badge>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white mb-6">
              {program.title}
            </h1>

            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              {program.longDescription}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-8 rounded-3xl overflow-hidden border border-slate-700/50"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20"></div>
            <Image
              src={program.image || "/placeholder.svg"}
              alt={program.title}
              width={1200}
              height={600}
              className="w-full h-[300px] md:h-[500px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full py-20 md:py-24 bg-slate-800/50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Main Content Area */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-slate-800/80 border border-slate-700/50">
                  <TabsTrigger
                    value="overview"
                    className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white text-slate-300"
                  >
                    {programDetailsContent.common.tabs.overview}
                  </TabsTrigger>
                  <TabsTrigger
                    value="curriculum"
                    className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white text-slate-300"
                  >
                    {programDetailsContent.common.tabs.curriculum}
                  </TabsTrigger>
                  <TabsTrigger
                    value="testimonials"
                    className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white text-slate-300"
                  >
                    {programDetailsContent.common.tabs.testimonials}
                  </TabsTrigger>
                </TabsList>

                {/* Overview Tab */}
                <TabsContent value="overview" className="mt-8 space-y-8">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-2xl font-bold mb-6 text-white">
                      {programDetailsContent.common.programFeatures}
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {program.keyFeatures.map((feature, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-3 p-4 rounded-lg bg-slate-800/80 border border-slate-700/50 card-hover"
                        >
                          <CheckCircle className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-300 leading-relaxed">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-2xl font-bold mb-6 text-white">
                      {programDetailsContent.common.schedule}
                    </h3>
                    <div className="space-y-4">
                      {program.schedule.map((item, index) => (
                        <Card
                          key={index}
                          className="bg-slate-800/80 border-slate-700/50 card-hover"
                        >
                          <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                            <div className="flex items-center gap-3 sm:w-1/3">
                              <div className="p-2 rounded-full bg-emerald-500/20">
                                <Calendar className="h-5 w-5 text-emerald-400" />
                              </div>
                              <span className="font-medium text-white">
                                {item.day}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 sm:w-1/3">
                              <div className="p-2 rounded-full bg-emerald-500/20">
                                <Clock className="h-5 w-5 text-emerald-400" />
                              </div>
                              <span className="text-slate-300">
                                {item.time}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 sm:w-1/3">
                              <div className="p-2 rounded-full bg-emerald-500/20">
                                <MapPin className="h-5 w-5 text-emerald-400" />
                              </div>
                              <span className="text-slate-300">
                                {item.location}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="pt-4"
                  >
                    <Button
                      asChild
                      className="btn-primary text-lg px-8 py-6 group"
                    >
                      <Link href="/contact">
                        <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                        {programDetailsContent.common.enrollButton}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </motion.div>
                </TabsContent>

                {/* Curriculum Tab */}
                <TabsContent value="curriculum" className="mt-8 space-y-6">
                  <div className="grid gap-6">
                    {program.curriculum.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Card className="bg-slate-800/80 border-slate-700/50 card-hover group">
                          <CardContent 
                            className="p-6 cursor-pointer" 
                            onClick={() => {
                              const therapyType = item.title.toLowerCase().includes('occupational') ? 'occupational' :
                                item.title.toLowerCase().includes('speech') ? 'speech' :
                                item.title.toLowerCase().includes('behavior') ? 'behavioral' :
                                item.title.toLowerCase().includes('sensory') ? 'sensory' : null;
                              if (therapyType) setOpenModal(therapyType);
                            }}
                          >
                            <div className="flex items-start gap-4">
                              <div className="p-3 rounded-full bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-colors">
                                <Star className="h-6 w-6 text-emerald-400" />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-emerald-400 transition-colors">
                                  {item.title}
                                </h3>
                                <p className="text-slate-300 leading-relaxed">
                                  {item.description}
                                </p>
                                <button className="mt-3 text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center">
                                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="pt-4"
                  >
                    <Button
                      asChild
                      className="btn-primary text-lg px-8 py-6 group"
                    >
                      <Link href="/contact">
                        {programDetailsContent.common.requestButton}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </motion.div>
                </TabsContent>

                {/* Testimonials Tab */}
                <TabsContent value="testimonials" className="mt-8 space-y-6">
                  <div className="grid gap-6">
                    {program.testimonials.map((testimonial, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: true }}
                      >
                        <Card className="bg-slate-800/80 border-slate-700/50 card-hover">
                          <CardContent className="p-8">
                            <div className="flex flex-col space-y-6">
                              <div className="flex-1">
                                <div className="mb-4">
                                  <svg
                                    className="h-8 w-8 text-emerald-400/60"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                  >
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                                  </svg>
                                </div>
                                <p className="text-lg italic text-slate-300 leading-relaxed mb-6">
                                  "{testimonial.quote}"
                                </p>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 flex items-center justify-center">
                                  <Users className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                  <p className="font-semibold text-white">
                                    {testimonial.author}
                                  </p>
                                  <p className="text-sm text-emerald-400">
                                    Parent
                                  </p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Interest Card */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-800/80 border-emerald-500/30 border-2 card-hover">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 text-white">
                      {programDetailsContent.common.interestCard.title}
                    </h3>
                    <p className="text-slate-300 mb-6 leading-relaxed">
                      {programDetailsContent.common.interestCard.description.replace(
                        "{programTitle}",
                        program.title
                      )}
                    </p>
                    <div className="space-y-3">
                      <Button asChild className="w-full btn-primary">
                        <Link href="/contact">
                          <Calendar className="w-4 h-4 mr-2" />
                          {
                            programDetailsContent.common.interestCard
                              .visitButton
                          }
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="w-full btn-secondary"
                      >
                        <Link href="/contact">
                          <Mail className="w-4 h-4 mr-2" />
                          {programDetailsContent.common.interestCard.infoButton}
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Related Programs */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-800/80 border-slate-700/50 card-hover">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 text-white">
                      {programDetailsContent.common.relatedPrograms}
                    </h3>
                    <div className="space-y-4">
                      {Object.entries(programDetailsContent.programs)
                        .filter(([programSlug]) => programSlug !== slug)
                        .slice(0, 3)
                        .map(([programSlug, relatedProgram]) => (
                          <Link
                            key={programSlug}
                            href={`/programs/${programSlug}`}
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700/50 transition-colors group"
                          >
                            <div className="p-2 rounded-full bg-emerald-500/20 group-hover:bg-emerald-500/30 transition-colors">
                              <ArrowRight className="h-4 w-4 text-emerald-400" />
                            </div>
                            <div>
                              <h4 className="font-medium text-white group-hover:text-emerald-400 transition-colors">
                                {relatedProgram.title}
                              </h4>
                              <p className="text-xs text-slate-400">
                                {relatedProgram.ageRange}
                              </p>
                            </div>
                          </Link>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Resources */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gradient-to-br from-slate-800/80 to-slate-700/50 border-slate-700/50 card-hover">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 text-white">
                      {programDetailsContent.common.resources.title}
                    </h3>
                    <div className="space-y-3">
                      {programDetailsContent.common.resources.items.map(
                        (item, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            className="w-full justify-start btn-secondary group"
                          >
                            <Download className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition-transform" />
                            {item.name}
                          </Button>
                        )
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 md:py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-white">
              {programDetailsContent.common.ctaSection.title}
            </h2>
            <p className="text-slate-300 max-w-3xl mb-8 text-lg leading-relaxed">
              {programDetailsContent.common.ctaSection.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="btn-primary text-lg px-8 py-6 group">
                <Link href="/contact">
                  <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                  {programDetailsContent.common.ctaSection.applyButton}
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="btn-secondary text-lg px-8 py-6"
              >
                <Link href="/contact">
                  <Phone className="w-5 h-5 mr-2" />
                  {programDetailsContent.common.ctaSection.visitButton}
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Therapy Modals */}
      <TherapyModal
        title="Occupational Therapy"
        content={therapyDetails.occupational}
        isOpen={openModal === 'occupational'}
        onClose={() => setOpenModal(null)}
      />
      <TherapyModal
        title="Speech Therapy"
        content={therapyDetails.speech}
        isOpen={openModal === 'speech'}
        onClose={() => setOpenModal(null)}
      />
      <TherapyModal
        title="Behavioral Therapy"
        content={therapyDetails.behavioral}
        isOpen={openModal === 'behavioral'}
        onClose={() => setOpenModal(null)}
      />
      <TherapyModal
        title="Sensory Integration"
        content={therapyDetails.sensory}
        isOpen={openModal === 'sensory'}
        onClose={() => setOpenModal(null)}
      />
    </div>
  );
}
