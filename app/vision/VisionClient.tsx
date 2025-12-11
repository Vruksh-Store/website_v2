

"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Users, Target, Heart, Sparkles, Building, Smartphone, Users2, BookOpen, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import Link from "next/link"

export default function VisionClient() {
  const visionRef = useRef(null)
  const needsRef = useRef(null)
  const futureRef = useRef(null)

  const isVisionInView = useInView(visionRef, { once: true, margin: "-100px" })
  const isNeedsInView = useInView(needsRef, { once: true, margin: "-100px" })
  const isFutureInView = useInView(futureRef, { once: true, margin: "-100px" })

  const studentDemographics = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Diverse Age Groups",
      description: "Serving students from 3 years old to 48 years old with varied needs and abilities.",
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Different Disabilities",
      description: "Supporting students with various degrees of physical and intellectual disabilities.",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Customized Approach",
      description: "Each student receives personalized teaching materials and therapy plans for visible progress.",
    },
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Inclusive Environment",
      description: "A heterogeneous group learning together in a supportive, customized environment.",
    },
  ]

  const therapyNeeds = [
    "Physiotherapy",
    "Occupational Therapy", 
    "Speech Language Therapy",
    "Sensory Integration",
    "Special Education",
    "Play Therapy",
    "Visual Motor Therapy",
    "Music Therapy",
  ]

  const futureProjects = [
    {
      phase: "Infrastructure",
      title: "Better Facilities",
      description: "Expand to better infrastructure with more space to provide all therapies under one roof effectively.",
      icon: <Building className="h-6 w-6" />,
    },
    {
      phase: "Employment",
      title: "Vruksh Hypermart",
      description: "Create a hypermart with groceries and cafeteria where students can apply their skills and become earning members.",
      icon: <Users2 className="h-6 w-6" />,
    },
    {
      phase: "Technology",
      title: "Custom Application",
      description: "Develop friendly application software for vocational group students who cannot read product names.",
      icon: <Smartphone className="h-6 w-6" />,
    },
  ]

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

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <PageHeader
              heading="Our Vision"
              subheading="Creating a future where every special needs individual, regardless of age or disability, receives customized support to become self-reliant and empowered."
              gradient
            />
          </motion.div>
        </div>
      </section>

      {/* Our Diverse Community */}
      <section ref={visionRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isVisionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gradient">Our Diverse Community</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Vruksh consists of all types of students who are different and unique in their degree of physical and intellectual disabilities. Moreover, it is a heterogeneous group with respect to age.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                Vruksh is right now serving from 3 years old child to 48 years old adult. As their needs are different, we need variety of material to teach them and also to provide therapy. Hence it must be customized as per their need to bring visible progress in them.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isVisionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-xl bg-emerald-500/10 animate-pulse -z-10"></div>
              <Image
                src="/children-learning-together-in-classroom.jpg"
                alt="Vruksh's diverse student community"
                width={600}
                height={500}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Student Demographics */}
      <section className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isVisionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">Our Student Community</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Understanding and serving the unique needs of every individual
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {studentDemographics.map((demo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full group">
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit group-hover:bg-emerald-500/30 transition-colors">
                      <div className="text-emerald-400">{demo.icon}</div>
                    </div>
                    <CardTitle className="text-lg text-white mt-4">{demo.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-400 text-sm">{demo.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Therapy Needs Section */}
      <section ref={needsRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isNeedsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid gap-12 lg:grid-cols-2 items-center"
          >
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gradient">Comprehensive Therapy Needs</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Children below 10 need intensive therapy, but the quantum of specific therapy depends upon their degree of disability and disorders.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                To provide the above mentioned therapies under one roof in an effective way we need more space. In very short future, we wish to have better infrastructure with the help of many good hearts.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {therapyNeeds.map((therapy, index) => (
                  <motion.div
                    key={therapy}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isNeedsInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2 p-3 rounded-lg bg-slate-800/50"
                  >
                    <Sparkles className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                    <span className="text-sm text-slate-300">{therapy}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="border-l-4 border-emerald-500 pl-6 italic text-slate-400 bg-black/90 py-6 rounded-r-lg">
                "Little drops of water make the mighty ocean. To make this project successful, like-minded people should integrate with each other."
              </div>
              
              <div className="p-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <h3 className="text-lg font-semibold text-emerald-400 mb-3">Our Urgent Need</h3>
                <p className="text-slate-300 text-sm">
                  Urge is there in our hearts to do more and more for people with special needs, but how? We need financial support from many well-wishers to make our dream projects a reality.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Future Vision & Projects */}
      <section ref={futureRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isFutureInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">Our Dream Projects</h2>
            <p className="text-slate-400 max-w-3xl mx-auto text-lg">
              Transforming dreams into reality for special needs adults
            </p>
          </motion.div>
          
          <div className="grid gap-8 lg:grid-cols-3 mb-12">
            {futureProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isFutureInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-semibold mb-3">
                      {project.phase}
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-full bg-emerald-500/20">
                        <div className="text-emerald-400">{project.icon}</div>
                      </div>
                      <CardTitle className="text-gradient">{project.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400">{project.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Vruksh Hypermart Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isFutureInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="max-w-4xl mx-auto p-8 rounded-xl bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-500/30 backdrop-blur-sm"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <Building className="h-10 w-10 text-emerald-400" />
              <h3 className="text-2xl font-bold text-white">Vruksh Hypermart Vision</h3>
            </div>
            <div className="space-y-4 text-center">
              <p className="text-lg text-slate-300">
                For adults, we wish to provide employment by constructing a Hypermart where all groceries and cafeteria will be set. The skills developed in the school ambience will be applied in the workplace, so all will emerge as earning members, thus their self-esteem will be enhanced & they will become self-reliant.
              </p>
              <p className="text-slate-400">
                The ultimate point is if they are placed in some Organization, the understanding of the people around them may be inconsistent. Hence that problem will be resolved, since all are people with special needs. As a team they will be working under the supervision of us (the so-called normal human being).
              </p>
            </div>
          </motion.div>

          {/* Technology Innovation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isFutureInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="max-w-4xl mx-auto mt-12 p-6 rounded-lg bg-black/50 border border-slate-700/50"
          >
            <div className="flex items-center gap-4 mb-4">
              <Smartphone className="h-8 w-8 text-emerald-400" />
              <h4 className="text-xl font-semibold text-white">Technology Innovation</h4>
            </div>
            <p className="text-slate-300">
              All the special needs adults cannot read the product name even after so many years of training. Hence we have planned to design an application software which is very much friendly to all the students of vocational group. Recently we have designed an application software exclusively for Vruksh Vocational group special needs adults, and started training them too.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gradient">Help Us Build This Vision</h2>
            <p className="text-slate-400 max-w-3xl mx-auto text-lg">
              To make these dream projects a reality, we need financial support from many well-wishers. We trust that He will take care of this to make everything fall at the right place at the right time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="group bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700">
                <a href="/donate">
                  Support Our Vision
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" className="bg-transparent text-white border-2 hover:bg-white/10">
                <a href="/contact">Become a Well-Wisher</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


// "use client"

// import { useRef } from "react"
// import { motion, useInView } from "framer-motion"
// import Image from "next/image"
// import { ArrowRight, ArrowLeft } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { PageHeader } from "@/components/page-header"
// import Link from "next/link"

// export default function VisionClient() {
//   const visionRef = useRef(null)
//   const needsRef = useRef(null)
//   const futureRef = useRef(null)

//   const isVisionInView = useInView(visionRef, { once: true, margin: "-100px" })
//   const isNeedsInView = useInView(needsRef, { once: true, margin: "-100px" })
//   const isFutureInView = useInView(futureRef, { once: true, margin: "-100px" })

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

//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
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
//               <h2 className="text-3xl font-bold mb-6 text-gradient">Our Vision for Vruksh</h2>
//               <div className="space-y-6 text-slate-300 leading-relaxed">
//                 <p className="text-lg">
//                   Vruksh consists of all type of Students who are different and unique in their degree of physical and intellectual disabilities. Moreover it is an heterogeneous group with respect to age. Vruksh is right now serving from 3 years old child to 48 years old adult.
//                 </p>
//                 <p className="text-slate-400">
//                   As their needs are different, we need variety of material to teach them and also to provide therapy. Hence it is must to be customized as per their need to bring a visible progress in them.
//                 </p>
//               </div>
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

//       {/* Therapy Needs Section */}
//       <section ref={needsRef} className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isNeedsInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//           >
//             <h2 className="text-3xl font-bold mb-8 text-gradient text-center">Comprehensive Therapy & Infrastructure Needs</h2>
            
//             <div className="max-w-4xl mx-auto space-y-8">
//               <div className="space-y-6 text-slate-300 leading-relaxed">
//                 <p className="text-lg">
//                   Children below 10 need intensive Physiotherapy, Occupational Therapy, Speech Language Therapy, Sensory Integration, Special Education, Play Therapy, Visual Motor Therapy, Music Therapy, etc., But Quantum of specific therapy depends upon their degree of disability and disorders.
//                 </p>
                
//                 <div className="p-6 rounded-lg bg-slate-800/50 border border-slate-700/50">
//                   <p className="text-slate-300 italic">
//                     To provide the above mentioned therapies under one roof in an effective way we need more space. In very short future, we wish to have a better infrastructure with the help of many good hearts.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Vruksh Hypermart Vision */}
//       <section ref={futureRef} className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isFutureInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//           >
//             <h2 className="text-3xl font-bold mb-8 text-gradient text-center">Vruksh Hypermart & Technology Vision</h2>
            
//             <div className="max-w-4xl mx-auto space-y-10">
//               <div className="space-y-6 text-slate-300 leading-relaxed">
//                 <p className="text-lg">
//                   For Adults, wish to provide them Employment by constructing a Hypermart where all groceries, cafeteria will be set. The skills developed in the school ambience will be applied in the work place, so that all will emerge as earning members, thus their self-esteem will be enhanced & will become self – reliant.
//                 </p>
                
//                 <p className="text-slate-400">
//                   The ultimate point is if they are placed in some Organization the understanding of the people around them may be inconsistent. Hence that problem will be resolved, since all are people with special needs. As a team they will be working under the supervision of us (the so-called normal human being).
//                 </p>
//               </div>
              
//               <div className="p-8 rounded-xl bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-500/30 backdrop-blur-sm">
//                 <h3 className="text-2xl font-bold text-white mb-6 text-center">Technology Innovation</h3>
//                 <div className="space-y-6 text-slate-300 leading-relaxed">
//                   <p className="text-lg">
//                     All the special needs adults cannot read the product name even after so many years of training. Hence we have planned to design an application software which is very much friendly to all the students of vocational group.
//                   </p>
//                   <p className="text-slate-400">
//                     Recently we have designed an application software exclusively for Vruksh Vocational group special needs adults, and started training them too.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Call to Action & Support */}
//       <section className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <div className="max-w-4xl mx-auto text-center space-y-8">
//             <div className="space-y-6 text-slate-300 leading-relaxed">
//               <h2 className="text-3xl font-bold text-gradient">Join Us in Making This Vision a Reality</h2>
              
//               <p className="text-lg">
//                 To make the above mentioned Dream projects into reality, we need financial support from many Well – Wishers. Urge is there in our hearts to do more and more to the people with special needs, but how?
//               </p>
              
//               <div className="p-6 rounded-lg bg-black/50 border border-slate-700/50">
//                 <p className="text-slate-300 italic text-lg">
//                   "Little drops of water, make the mighty ocean. To make this project a successful one, Likeminded people should integrate with each other. HE will take care of this to make everything to fall at the right place at the right time."
//                 </p>
//               </div>
//             </div>
            
//             <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
//               <Button asChild size="lg" className="group bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700">
//                 <a href="/donate">
//                   Support Our Vision
//                   <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                 </a>
//               </Button>
//               <Button asChild size="lg" className="bg-transparent text-white border-2 hover:bg-white/10">
//                 <a href="/contact">Become a Well-Wisher</a>
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }