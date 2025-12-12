// "use client";

// import { useRef } from "react";
// import { motion, useInView } from "framer-motion";
// import Image from "next/image";
// import {
//   ArrowRight,
//   Users,
//   Target,
//   Heart,
//   Sparkles,
//   Building,
//   Smartphone,
//   Users2,
//   BookOpen,
//   ArrowLeft,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { PageHeader } from "@/components/page-header";
// import Link from "next/link";

// export default function VisionClient() {
//   const visionRef = useRef(null);
//   const needsRef = useRef(null);
//   const futureRef = useRef(null);

//   const isVisionInView = useInView(visionRef, { once: true, margin: "-100px" });
//   const isNeedsInView = useInView(needsRef, { once: true, margin: "-100px" });
//   const isFutureInView = useInView(futureRef, { once: true, margin: "-100px" });

//   const studentDemographics = [
//     {
//       icon: <Users className="h-6 w-6" />,
//       title: "Diverse Age Groups",
//       description:
//         "Serving students from 3 years old to 48 years old with varied needs and abilities.",
//     },
//     {
//       icon: <Heart className="h-6 w-6" />,
//       title: "Different Disabilities",
//       description:
//         "Supporting students with various degrees of physical and intellectual disabilities.",
//     },
//     {
//       icon: <Target className="h-6 w-6" />,
//       title: "Customized Approach",
//       description:
//         "Each student receives personalized teaching materials and therapy plans for visible progress.",
//     },
//     {
//       icon: <BookOpen className="h-6 w-6" />,
//       title: "Inclusive Environment",
//       description:
//         "A heterogeneous group learning together in a supportive, customized environment.",
//     },
//   ];

//   const therapyNeeds = [
//     "Physiotherapy",
//     "Occupational Therapy",
//     "Speech Language Therapy",
//     "Sensory Integration",
//     "Special Education",
//     "Play Therapy",
//     "Visual Motor Therapy",
//     "Music Therapy",
//   ];

//   const futureProjects = [
//     {
//       phase: "Infrastructure",
//       title: "Better Facilities",
//       description:
//         "Expand to better infrastructure with more space to provide all therapies under one roof effectively.",
//       icon: <Building className="h-6 w-6" />,
//     },
//     {
//       phase: "Employment",
//       title: "Vruksh Hypermart",
//       description:
//         "Create a hypermart with groceries and cafeteria where students can apply their skills and become earning members.",
//       icon: <Users2 className="h-6 w-6" />,
//     },
//     {
//       phase: "Technology",
//       title: "Custom Application",
//       description:
//         "Develop friendly application software for vocational group students who cannot read product names.",
//       icon: <Smartphone className="h-6 w-6" />,
//     },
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
//               heading="Our Vision"
//               subheading="Creating a future where every special needs individual, regardless of age or disability, receives customized support to become self-reliant and empowered."
//               gradient
//             />
//           </motion.div>
//         </div>
//       </section>

//       {/* Our Diverse Community */}
//       <section ref={visionRef} className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-12 lg:grid-cols-2 items-center">
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               animate={isVisionInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.8 }}
//             >
//               <h2 className="text-3xl font-bold mb-6 text-gradient">
//                 Our Diverse Community
//               </h2>
//               <p className="text-slate-300 text-lg leading-relaxed mb-6">
//                 Vruksh consists of all types of students who are different and
//                 unique in their degree of physical and intellectual
//                 disabilities. Moreover, it is a heterogeneous group with respect
//                 to age.
//               </p>
//               <p className="text-slate-400 leading-relaxed mb-6">
//                 Vruksh is right now serving from 3 years old child to 48 years
//                 old adult. As their needs are different, we need variety of
//                 material to teach them and also to provide therapy. Hence it
//                 must be customized as per their need to bring visible progress
//                 in them.
//               </p>
//             </motion.div>
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               animate={isVisionInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               className="relative"
//             >
//               <div className="absolute -inset-4 rounded-xl bg-emerald-500/10 animate-pulse -z-10"></div>
//               <Image
//                 src="/children-learning-together-in-classroom.jpg"
//                 alt="Vruksh's diverse student community"
//                 width={600}
//                 height={500}
//                 className="rounded-lg shadow-xl w-full h-auto object-cover"
//               />
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Student Demographics */}
//       <section className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isVisionInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl font-bold mb-6 text-gradient">
//               Our Student Community
//             </h2>
//             <p className="text-slate-400 max-w-2xl mx-auto text-lg">
//               Understanding and serving the unique needs of every individual
//             </p>
//           </motion.div>
//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
//             {studentDemographics.map((demo, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={isVisionInView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//               >
//                 <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full group">
//                   <CardHeader className="text-center">
//                     <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit group-hover:bg-emerald-500/30 transition-colors">
//                       <div className="text-emerald-400">{demo.icon}</div>
//                     </div>
//                     <CardTitle className="text-lg text-white mt-4">
//                       {demo.title}
//                     </CardTitle>
//                   </CardHeader>
//                   <CardContent className="text-center">
//                     <p className="text-slate-400 text-sm">{demo.description}</p>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Therapy Needs Section */}
//       <section ref={needsRef} className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isNeedsInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="grid gap-12 lg:grid-cols-2 items-center"
//           >
//             <div>
//               <h2 className="text-3xl font-bold mb-6 text-gradient">
//                 Comprehensive Therapy Needs
//               </h2>
//               <p className="text-slate-300 text-lg leading-relaxed mb-6">
//                 Children below 10 need intensive therapy, but the quantum of
//                 specific therapy depends upon their degree of disability and
//                 disorders.
//               </p>
//               <p className="text-slate-400 leading-relaxed mb-8">
//                 To provide the above mentioned therapies under one roof in an
//                 effective way we need more space. In very short future, we wish
//                 to have better infrastructure with the help of many good hearts.
//               </p>

//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 {therapyNeeds.map((therapy, index) => (
//                   <motion.div
//                     key={therapy}
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={isNeedsInView ? { opacity: 1, scale: 1 } : {}}
//                     transition={{ delay: index * 0.1 }}
//                     className="flex items-center gap-2 p-3 rounded-lg bg-slate-800/50"
//                   >
//                     <Sparkles className="h-4 w-4 text-emerald-400 flex-shrink-0" />
//                     <span className="text-sm text-slate-300">{therapy}</span>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>

//             <div className="space-y-6">
//               <div className="border-l-4 border-emerald-500 pl-6 italic text-slate-400 bg-black/90 py-6 rounded-r-lg">
//                 "Little drops of water make the mighty ocean. To make this
//                 project successful, like-minded people should integrate with
//                 each other."
//               </div>

//               <div className="p-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
//                 <h3 className="text-lg font-semibold text-emerald-400 mb-3">
//                   Our Urgent Need
//                 </h3>
//                 <p className="text-slate-300 text-sm">
//                   Urge is there in our hearts to do more and more for people
//                   with special needs, but how? We need financial support from
//                   many well-wishers to make our dream projects a reality.
//                 </p>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Future Vision & Projects */}
//       <section ref={futureRef} className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isFutureInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl font-bold mb-6 text-gradient">
//               Our Dream Projects
//             </h2>
//             <p className="text-slate-400 max-w-3xl mx-auto text-lg">
//               Transforming dreams into reality for special needs adults
//             </p>
//           </motion.div>

//           <div className="grid gap-8 lg:grid-cols-3 mb-12">
//             {futureProjects.map((project, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={isFutureInView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ duration: 0.8, delay: index * 0.2 }}
//               >
//                 <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full">
//                   <CardHeader>
//                     <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-semibold mb-3">
//                       {project.phase}
//                     </div>
//                     <div className="flex items-center gap-3 mb-4">
//                       <div className="p-2 rounded-full bg-emerald-500/20">
//                         <div className="text-emerald-400">{project.icon}</div>
//                       </div>
//                       <CardTitle className="text-gradient">
//                         {project.title}
//                       </CardTitle>
//                     </div>
//                   </CardHeader>
//                   <CardContent>
//                     <p className="text-slate-400">{project.description}</p>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>

//           {/* Vruksh Hypermart Vision */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={isFutureInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ delay: 0.6 }}
//             className="max-w-4xl mx-auto p-8 rounded-xl bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-500/30 backdrop-blur-sm"
//           >
//             <div className="flex items-center justify-center gap-4 mb-6">
//               <Building className="h-10 w-10 text-emerald-400" />
//               <h3 className="text-2xl font-bold text-white">
//                 Vruksh Hypermart Vision
//               </h3>
//             </div>
//             <div className="space-y-4 text-center">
//               <p className="text-lg text-slate-300">
//                 For adults, we wish to provide employment by constructing a
//                 Hypermart where all groceries and cafeteria will be set. The
//                 skills developed in the school ambience will be applied in the
//                 workplace, so all will emerge as earning members, thus their
//                 self-esteem will be enhanced & they will become self-reliant.
//               </p>
//               <p className="text-slate-400">
//                 The ultimate point is if they are placed in some Organization,
//                 the understanding of the people around them may be inconsistent.
//                 Hence that problem will be resolved, since all are people with
//                 special needs. As a team they will be working under the
//                 supervision of us (the so-called normal human being).
//               </p>
//             </div>
//           </motion.div>

//           {/* Technology Innovation */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={isFutureInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ delay: 0.8 }}
//             className="max-w-4xl mx-auto mt-12 p-6 rounded-lg bg-black/50 border border-slate-700/50"
//           >
//             <div className="flex items-center gap-4 mb-4">
//               <Smartphone className="h-8 w-8 text-emerald-400" />
//               <h4 className="text-xl font-semibold text-white">
//                 Technology Innovation
//               </h4>
//             </div>
//             <p className="text-slate-300">
//               All the special needs adults cannot read the product name even
//               after so many years of training. Hence we have planned to design
//               an application software which is very much friendly to all the
//               students of vocational group. Recently we have designed an
//               application software exclusively for Vruksh Vocational group
//               special needs adults, and started training them too.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <div className="text-center space-y-6">
//             <h2 className="text-3xl font-bold text-gradient">
//               Help Us Build This Vision
//             </h2>
//             <p className="text-slate-400 max-w-3xl mx-auto text-lg">
//               To make these dream projects a reality, we need financial support
//               from many well-wishers. We trust that He will take care of this to
//               make everything fall at the right place at the right time.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Button
//                 asChild
//                 size="lg"
//                 className="text-white group bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700"
//               >
//                 <a href="/donate">
//                   Support Our Vision
//                   <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                 </a>
//               </Button>
//               <Button
//                 asChild
//                 size="lg"
//                 className="bg-transparent text-white border-2 hover:bg-white/10"
//               >
//                 <a href="/contact">Become a Well-Wisher</a>
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }




"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  Users,
  Target,
  Heart,
  Sparkles,
  Building,
  Smartphone,
  Users2,
  BookOpen,
  ArrowLeft,
  Eye,
  Brain,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import Link from "next/link";
import img1 from "../../images/ChildrenDay/DSC_4172.jpg";
import img2 from "../../images/ChildrenDay/DSC_4156.jpg"

export default function VisionClient() {
  const visionIconRef = useRef(null);
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);

  const isVisionIconInView = useInView(visionIconRef, { once: true, margin: "-100px" });
  const isSection1InView = useInView(section1Ref, { once: true, margin: "-100px" });
  const isSection2InView = useInView(section2Ref, { once: true, margin: "-100px" });

  const visionContent = [
    {
      id: 1,
      title: "Diverse Student Community",
      icon: <Users className="h-8 w-8" />,
      content: "Vruksh consists of all type of Students who are different and unique in their degree of physical and intellectual disabilities. Moreover it is an heterogeneous group with respect to age.",
      color: "emerald"
    },
    {
      id: 2,
      title: "Wide Age Range Service",
      icon: <Heart className="h-8 w-8" />,
      content: "Vruksh is right now serving from 3 years old child to 48 years old adult. As their needs are different, we need variety of material to teach them and also to provide therapy.",
      color: "blue"
    },
    {
      id: 3,
      title: "Customized Approach",
      icon: <Target className="h-8 w-8" />,
      content: "Hence it is must to be customized as per their need to bring a visible progress in them.",
      color: "purple"
    },
    {
      id: 4,
      title: "Intensive Therapy Needs",
      icon: <Brain className="h-8 w-8" />,
      content: "Children below 10 need intensive Physiotherapy, Occupational Therapy, Speech Language Therapy, Sensory Integration, Special Education, Play Therapy, Visual Motor Therapy, Music Therapy, etc.",
      color: "amber"
    }
  ];

  const additionalContent = [
    {
      id: 5,
      title: "Space & Infrastructure",
      icon: <Building className="h-8 w-8" />,
      content: "But Quantum of specific therapy depends upon their degree of disability and disorders. To provide the above mentioned therapies under one roof in an effective way we need more space. In very short future, we wish to have a better infrastructure with the help of many good hearts.",
      color: "rose"
    },
    {
      id: 6,
      title: "Employment through Hypermart",
      icon: <Briefcase className="h-8 w-8" />,
      content: "For Adults, wish to provide them Employment by constructing a Hypermart where all groceries, cafeteria will be set. The skills developed in the school ambience will be applied in the work place, so that all will emerge as earning members, thus their self-esteem will be enhanced & will become self – reliant.",
      color: "cyan"
    },
    {
      id: 7,
      title: "Inclusive Work Environment",
      icon: <Users2 className="h-8 w-8" />,
      content: "The ultimate point is if they are placed in some Organization the understanding of the people around them may be inconsistent. Hence that problem will be resolved, since all are people with special needs. As a team they will be working under the supervision of us ( the so-called normal human being ).",
      color: "emerald"
    },
    {
      id: 8,
      title: "Technology Solution",
      icon: <Smartphone className="h-8 w-8" />,
      content: "All the special needs adults cannot read the product name even after so many years of training. Hence we have planned to design an application software which is very much friendly to all the students of vocational group.",
      color: "blue"
    }
  ];

  const finalContent = [
    {
      id: 9,
      title: "Current Progress",
      icon: <GraduationCap className="h-8 w-8" />,
      content: "Recently we have designed an application software exclusively for Vruksh Vocational group special needs adults, and started training them too.",
      color: "purple"
    }
  ];

  const therapyTypes = [
    "Physiotherapy",
    "Occupational Therapy",
    "Speech Language Therapy",
    "Sensory Integration",
    "Special Education",
    "Play Therapy",
    "Visual Motor Therapy",
    "Music Therapy"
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
              heading="Our Vision"
              subheading="Creating a future where every special needs individual, regardless of age or disability, receives customized support to become self-reliant and empowered."
              gradient
            />
          </motion.div>
        </div>
      </section>

      {/* Vision Icon Section */}
      <section ref={visionIconRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isVisionIconInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative p-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 border border-emerald-500/30">
                <Eye className="h-24 w-24 text-emerald-400" />
              </div>
            </div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Our Vision for Inclusive Education
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Creating a world where every individual with special needs receives 
              personalized support to reach their full potential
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
                    src={img1}
                    alt="Vruksh's diverse student community learning together"
                    width={600}
                    height={800}
                    className="w-full h-[800px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Diverse Learning Environment
                    </h3>
                    <p className="text-slate-200">
                      Serving students from 3 to 48 years with customized support
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - 4 Content Points */}
            <div className="space-y-8">
              {visionContent.map((item, index) => {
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

              {/* Therapy Types Grid */}
              {/* <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isSection1InView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8 }}
                className="p-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 backdrop-blur-sm"
              >
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <Sparkles className="h-8 w-8 text-amber-400" />
                  Comprehensive Therapy Services
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {therapyTypes.map((therapy, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-black/40 border border-amber-500/20 hover:border-amber-500/40 transition-colors"
                    >
                      <div className="h-3 w-3 rounded-full bg-amber-400"></div>
                      <span className="text-sm text-slate-300">{therapy}</span>
                    </div>
                  ))}
                </div>
              </motion.div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Left Content + Right Image */}
      <section ref={section2Ref} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left Column - 4 Content Points */}
            <div className="space-y-8">
              {additionalContent.map((item, index) => {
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
                    src={img2}
                    alt="Therapy and training sessions at Vruksh"
                    width={600}
                    height={800}
                    className="w-full h-[1000px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Therapy & Training
                    </h3>
                    <p className="text-slate-200">
                      Professional therapy sessions and vocational training programs
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final Section - General Content */}
      <section className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Current Progress */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              {finalContent.map((item) => (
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

            {/* Call to Action & Quote */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-500/30 backdrop-blur-sm"
              >
                <div className="text-center space-y-6">
                  <h3 className="text-3xl font-bold text-white">
                    Support Our Vision
                  </h3>
                  <p className="text-slate-300 text-lg">
                    To make the above mentioned Dream projects in to reality, we need financial 
                    support from many Well – Wishers. Urge is there in our hearts to do more and 
                    more to the people with special needs, but how?
                  </p>
                  <div className="pt-4">
                    <Button
                      asChild
                      size="lg"
                      className="text-white group bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 px-8 py-6 text-lg"
                    >
                      <a href="/donate">
                        Become a Well-Wisher
                        <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-center p-8"
              >
                <blockquote className="text-2xl italic text-slate-300 mb-4">
                  "Little drops of water, make the mighty ocean. To make this project a successful 
                  one, Likeminded people should integrate with each other."
                </blockquote>
                <p className="text-xl text-slate-400">
                  HE will take care of this to make everything to fall at the right place at the right time.
                </p>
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