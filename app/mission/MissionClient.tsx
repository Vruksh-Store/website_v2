// "use client"

// import { useRef } from "react"
// import { motion, useInView } from "framer-motion"
// import Image from "next/image"
// import { ArrowRight, Award, Brain, Zap, BookOpen, CheckCircle2, ArrowLeft } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { PageHeader } from "@/components/page-header"
// import Link from "next/link"

// export default function MissionClient() {
//   const missionRef = useRef(null)
//   const approachRef = useRef(null)
//   const commitmentRef = useRef(null)

//   const isMissionInView = useInView(missionRef, { once: true, margin: "-100px" })
//   const isApproachInView = useInView(approachRef, { once: true, margin: "-100px" })
//   const isCommitmentInView = useInView(commitmentRef, { once: true, margin: "-100px" })

//   const missionPillars = [
//     {
//       icon: <BookOpen className="h-6 w-6" />,
//       title: "Quality Education",
//       description:
//         "Providing specialized education tailored to each special child's unique learning abilities and needs.",
//     },
//     {
//       icon: <Brain className="h-6 w-6" />,
//       title: "Practical Skills",
//       description: "Developing real-world skills that enable independence and prepare students for employment.",
//     },
//     {
//       icon: <Award className="h-6 w-6" />,
//       title: "Career Development",
//       description: "Creating pathways to meaningful employment and financial independence for our students.",
//     },
//     {
//       icon: <Zap className="h-6 w-6" />,
//       title: "Empowerment",
//       description: "Building confidence and self-worth so special children believe in their potential.",
//     },
//   ]

//   const missionFeatures = [
//     {
//       title: "Individualized Approach",
//       description: "Each student receives personalized education plans based on their strengths and learning style.",
//       benefits: ["Customized curriculum", "One-on-one mentoring", "Progress tracking"],
//     },
//     {
//       title: "Vocational Excellence",
//       description:
//         "Hands-on training in practical skills including retail, data entry, communication, and money management.",
//       benefits: ["Real workplace experience", "Industry partnerships", "Job placement support"],
//     },
//     {
//       title: "Holistic Development",
//       description: "Beyond academics - developing life skills, communication abilities, and social confidence.",
//       benefits: ["Communication training", "Life skills workshops", "Social integration"],
//     },
//   ]

//   const commitments = [
//     "Unwavering commitment to special children's education and development",
//     "Compassionate care grounded in personal experience and understanding",
//     "Innovation in vocational training and employment placement",
//     "Building an inclusive society through education",
//     "Transparency and accountability in all our endeavors",
//     "Continuous improvement and expansion of our services",
//   ]

//   return (
//     <div className="min-h-screen overflow-hidden">
//       {/* Hero Section */}
//       <section className="relative pt-20 pb-12 md:py-24 lg:py-32 bg-slate-800/10">
//         <div className="container relative px-4 md:px-6">
//            <motion.div
//   initial={{ opacity: 0, y: 10 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ duration: 0.6, ease: "easeOut" }}
//   className="flex justify-center mb-8"
// >
//   <Link
//     href="/about"
//     className="
//       group flex items-center gap-2 
//       px-4 py-2 rounded-full 
//       bg-white/5 backdrop-blur-md 
//       border border-white/10 
//       text-emerald-400 
//       hover:text-emerald-300 
//       transition-all duration-300
//       hover:bg-white/10 hover:scale-[1.03]
//     "
//   >
//     <ArrowLeft
//       className="
//         h-4 w-4 
//         transition-transform duration-300 
//         group-hover:-translate-x-1
//       "
//     />
//     <span className="font-medium">Back to About</span>
//   </Link>
// </motion.div>

//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
//             <PageHeader
//               heading="Our Mission"
//               subheading="To provide viable, quality education to special children that makes them self-reliant and ensures they can earn a livelihood, making their lives equal to other children."
//               gradient
//             />
//           </motion.div>
//         </div>
//       </section>

//       {/* Main Mission Section */}
//       <section ref={missionRef} className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-12 lg:grid-cols-2 items-center">
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               className="relative order-2 lg:order-1"
//             >
//               <div className="absolute -inset-4 rounded-xl bg-emerald-500/10 animate-pulse -z-10"></div>
//               <Image
//                 src="/vocational-training-classroom-setup.jpg"
//                 alt="Mission of vocational training"
//                 width={600}
//                 height={500}
//                 className="rounded-lg shadow-xl w-full h-auto object-cover"
//               />
//             </motion.div>
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
//               transition={{ duration: 0.8 }}
//               className="order-1 lg:order-2"
//             >
//               <h2 className="text-3xl font-bold mb-6 text-gradient">Making Dreams Reality</h2>
//               <p className="text-slate-300 text-lg leading-relaxed mb-6">
//                 Our mission is rooted in a simple yet powerful belief: every special child deserves the opportunity to
//                 be self-reliant, to earn a livelihood, and to live a life of dignity and purpose.
//               </p>
//               <p className="text-slate-400 leading-relaxed mb-6">
//                 We are committed to breaking barriers and creating pathways where special children can access quality
//                 education, develop practical skills, and secure meaningful employment that provides financial
//                 independence.
//               </p>
//               <Button asChild className="group">
//                 <a href="/on-job-training">
//                   Explore Our Training Program
//                   <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                 </a>
//               </Button>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Mission Pillars */}
//       <section className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl font-bold mb-6 text-gradient">Four Pillars of Our Mission</h2>
//             <p className="text-slate-400 max-w-2xl mx-auto text-lg">
//               These core areas guide our work in transforming lives through education and opportunity.
//             </p>
//           </motion.div>
//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
//             {missionPillars.map((pillar, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//               >
//                 <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full group">
//                   <CardHeader className="text-center">
//                     <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit group-hover:bg-emerald-500/30 transition-colors">
//                       <div className="text-emerald-400">{pillar.icon}</div>
//                     </div>
//                     <CardTitle className="text-lg text-white mt-4">{pillar.title}</CardTitle>
//                   </CardHeader>
//                   <CardContent className="text-center">
//                     <p className="text-slate-400 text-sm">{pillar.description}</p>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Mission Approach */}
//       <section ref={approachRef} className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isApproachInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl font-bold mb-6 text-gradient">How We Execute Our Mission</h2>
//             <p className="text-slate-400 max-w-2xl mx-auto text-lg">
//               Our proven approach to education and vocational training that delivers real results.
//             </p>
//           </motion.div>
//           <div className="grid gap-8 lg:grid-cols-3">
//             {missionFeatures.map((feature, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={isApproachInView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ duration: 0.8, delay: index * 0.2 }}
//               >
//                 <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full">
//                   <CardHeader>
//                     <CardTitle className="text-gradient">{feature.title}</CardTitle>
//                     <p className="text-slate-400 mt-2 text-sm">{feature.description}</p>
//                   </CardHeader>
//                   <CardContent>
//                     <ul className="space-y-2">
//                       {feature.benefits.map((benefit, i) => (
//                         <li className="flex items-start gap-2" key={i}>
//                           <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
//                           <span className="text-slate-300 text-sm">{benefit}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Our Commitments */}
//       <section ref={commitmentRef} className="py-12 md:py-16 bg-slate-800/30">
//         <div className="container px-4 md:px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={isCommitmentInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl font-bold mb-6 text-gradient">Our Commitments</h2>
//             <p className="text-slate-400 max-w-2xl mx-auto text-lg">
//               The promises we make to special children, families, and our community.
//             </p>
//           </motion.div>
//           <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
//             {commitments.map((commitment, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
//                 animate={isCommitmentInView ? { opacity: 1, x: 0 } : {}}
//                 transition={{ duration: 0.8, delay: index * 0.1 }}
//                 className="flex items-start gap-3"
//               >
//                 <div className="p-2 rounded-full bg-emerald-500/20 w-fit flex-shrink-0 mt-1">
//                   <CheckCircle2 className="h-5 w-5 text-emerald-400" />
//                 </div>
//                 <p className="text-slate-300 pt-1">{commitment}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-12 md:py-16 bg-slate-800/20">
//         <div className="container px-4 md:px-6">
//           <div className="text-center space-y-6">
//             <h2 className="text-3xl font-bold text-gradient">Help Us Fulfill Our Mission</h2>
//             <p className="text-slate-400 max-w-2xl mx-auto text-lg">
//               Your support helps us continue our work of empowering special children through education and employment.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Button asChild size="lg" className="btn-primary group">
//                 <a href="/donate">
//                   Donate Today
//                   <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                 </a>
//               </Button>
//               <Button asChild size="lg" className="btn-secondary">
//                 <a href="/contact">Collaborate With Us</a>
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }


"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Brain, Heart, Users, Target, BookOpen, CheckCircle2, ArrowLeft, Sparkles, GraduationCap, Activity, Briefcase, Home, Utensils, Flower2, Gem, Package, Award, ClipboardCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import Link from "next/link"
import Img1 from "../../images/ChildrenDay/DSC_4134.jpg"
import Img2 from "../../images/DSC06051.jpg"
import Img3 from "../../images/DSC06052.jpg"

export default function MissionClient() {
  const missionRef = useRef(null)
  const approachRef = useRef(null)
  const commitmentRef = useRef(null)
  const therapyRef = useRef(null)
  const adultRef = useRef(null)
  const activitiesRef = useRef(null)

  const isMissionInView = useInView(missionRef, { once: true, margin: "-100px" })
  const isApproachInView = useInView(approachRef, { once: true, margin: "-100px" })
  const isCommitmentInView = useInView(commitmentRef, { once: true, margin: "-100px" })
  const isTherapyInView = useInView(therapyRef, { once: true, margin: "-100px" })
  const isAdultInView = useInView(adultRef, { once: true, margin: "-100px" })
  const isActivitiesInView = useInView(activitiesRef, { once: true, margin: "-100px" })

  // Image Carousel State
  const [currentImage, setCurrentImage] = useState(0)
  const missionImages = [
    Img1,
    Img2,
    Img3,
  ]

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % missionImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const missionPillars = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "Early Intervention",
      description: "Providing Early Intervention to kids below 2 years to bring them out from Autism Spectrum Disorder (ASD) & other intellectual challenges.",
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Comprehensive Therapy",
      description: "Satisfying the therapy needs of various age groups with our multidisciplinary team of professionals.",
    },
    {
      icon: <Briefcase className="h-6 w-6" />,
      title: "Vocational Development",
      description: "Making them independent / Self-reliant by developing them vocationally.",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Self-Sustained Living",
      description: "Rehabilitating them as Self-sustained human beings by providing employment opportunities.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Parental Guidance",
      description: "Guiding Parents psychologically, emotionally to bring change in their well-being.",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Inclusive Facility",
      description: "Providing facility to all age groups of special needs people, irrespective of their degree of disability.",
    },
  ]

  const intellectualAssessments = [
    "Gross Motor Skills",
    "Fine Motor Skills",
    "Cognition Development",
    "Self-help Abilities",
    "Speech & Communication",
    "Social Skills",
  ]

  const therapyTypes = [
    { icon: <Activity className="h-5 w-5" />, name: "Physical Therapy" },
    { icon: <ClipboardCheck className="h-5 w-5" />, name: "Occupational Therapy" },
    { icon: <Sparkles className="h-5 w-5" />, name: "Speech Therapy" },
    { icon: <BookOpen className="h-5 w-5" />, name: "Play Therapy" },
    { icon: <Brain className="h-5 w-5" />, name: "Sensory Integration" },
  ]

  const preVocationalSkills = [
    "Counting & Sorting",
    "Cutting and Pasting",
    "Stacking & Filing",
    "Packing & Arranging",
    "Shifting & Organizing",
  ]

  const housekeepingSkills = [
    "Cloth folding",
    "Dishwashing",
    "Wiping & Mopping",
    "Drying clothes",
    "Arranging things",
    "Ironing clothes",
    "Bed making",
  ]

  const cookerySchedule = [
    { day: "Monday", items: ["Sprout Bhelpuri", "Vegetable Soup"] },
    { day: "Tuesday", items: ["Cucumber Salad", "Fruit Salad", "Sundal"] },
    { day: "Wednesday", items: ["Salem Thattai Set"] },
    { day: "Thursday", items: ["Chapathi & Thakkali Thokku"] },
    { day: "Friday", items: ["Vegetable Sandwich"] },
  ]

  const creativeActivities = [
    { icon: <Flower2 className="h-5 w-5" />, name: "Handmade Flowers" },
    { icon: <Gem className="h-5 w-5" />, name: "Jewellery Making" },
    { icon: <Package className="h-5 w-5" />, name: "Newspaper Products" },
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
              className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-emerald-400 hover:text-emerald-300 transition-all duration-300 hover:bg-white/10 hover:scale-[1.03]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              <span className="font-medium">Back to About</span>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <PageHeader
              heading="Our Comprehensive Mission"
              subheading="Providing quality education, therapy, and vocational training to special needs individuals across all age groups, creating pathways to independence and self-sustained living."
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

      {/* Our Mission Pillars */}
      <section ref={missionRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">Our Mission Framework</h2>
            <p className="text-slate-400 max-w-3xl mx-auto text-lg">
              A comprehensive approach to special needs education and development
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {missionPillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full group hover:scale-[1.02]">
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit group-hover:bg-emerald-500/30 transition-colors group-hover:scale-110">
                      <div className="text-emerald-400">{pillar.icon}</div>
                    </div>
                    <CardTitle className="text-lg text-white mt-4">{pillar.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-300 text-sm leading-relaxed">{pillar.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Early Intervention Section */}
      <section ref={approachRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isApproachInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid gap-12 lg:grid-cols-2 items-center"
          >
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gradient">Early Intervention Program</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                For children below 3 years, we provide comprehensive early intervention programs consisting of detailed assessments and targeted therapies.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-emerald-400 mb-4">Assessment of Intellectual Level</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {intellectualAssessments.map((skill, index) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isApproachInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-2 p-3 rounded-lg bg-slate-800/50"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                        <span className="text-sm text-slate-300">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-emerald-400">Assessment of Therapy Needs</h3>
              <p className="text-slate-400 mb-6">Need-based therapy provided by our experienced multidisciplinary team:</p>
              
              <div className="space-y-4">
                {therapyTypes.map((therapy, index) => (
                  <motion.div
                    key={therapy.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isApproachInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-lg bg-slate-800/30 border border-slate-700/50 hover:border-emerald-500/30 transition-colors"
                  >
                    <div className="p-2 rounded-full bg-emerald-500/20">
                      <div className="text-emerald-400">{therapy.icon}</div>
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{therapy.name}</h4>
                      <p className="text-sm text-slate-400">
                        Provided by experienced professionals including Special Educators, Physiotherapists, Occupational Therapists & Speech Language Pathologists
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Adult Training & Fitness */}
      <section ref={adultRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isAdultInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient text-center">Adult Development Program</h2>
            <p className="text-slate-400 text-center max-w-3xl mx-auto mb-12 text-lg">
              Comprehensive fitness and skill development for adults above 16 years
            </p>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Fitness Section */}
              <Card className="bg-black/90 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-gradient">Fitness & Well-being</CardTitle>
                  <p className="text-slate-400">Maintaining fitness and reducing obesity through:</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <Activity className="h-5 w-5 text-emerald-400" />
                      <span className="text-slate-300">Heavy Physical Exercises</span>
                    </li>
                    {["Treadmill", "Static Cycle", "Elliptical Trainer", "Twister"].map((equipment, index) => (
                      <li key={equipment} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                        <span className="text-slate-300">{equipment}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Pre-Vocational Skills */}
              <Card className="bg-black/90 border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-gradient">Pre-Vocational Training</CardTitle>
                  <p className="text-slate-400">Essential skills for vocational readiness:</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-white mb-2">Pre-requisite Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {preVocationalSkills.map((skill) => (
                          <span key={skill} className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Life Skills Section */}
      <section ref={commitmentRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isCommitmentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-gradient text-center">Life Skills Development</h2>
            
            <div className="grid gap-8 lg:grid-cols-2 mb-12">
              {/* Housekeeping Skills */}
              <Card className="bg-black/90 border-slate-700/50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Home className="h-6 w-6 text-emerald-400" />
                    <CardTitle className="text-gradient">Housekeeping Skills</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {housekeepingSkills.map((skill) => (
                      <div key={skill} className="flex items-center gap-2 p-2 rounded bg-slate-800/30">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        <span className="text-sm text-slate-300">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Cookery Schedule */}
              <Card className="bg-black/90 border-slate-700/50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Utensils className="h-6 w-6 text-emerald-400" />
                    <CardTitle className="text-gradient">Weekly Cookery Schedule</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {cookerySchedule.map((day) => (
                      <div key={day.day} className="p-3 rounded-lg bg-slate-800/30">
                        <h4 className="font-medium text-white mb-1">{day.day}</h4>
                        <p className="text-sm text-slate-300">
                          {day.items.join(" / ")}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <p className="text-sm text-emerald-300">
                      Daily: 3 students involved in tea making activity for all staff members
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Creative Activities & Income Generation */}
      <section ref={activitiesRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isActivitiesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">Creative Enterprises & Income Generation</h2>
            <p className="text-slate-400 max-w-3xl mx-auto mb-12 text-lg">
              Students create beautiful products and generate income that is distributed as stipends every 6 months
            </p>

            <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto mb-12">
              {creativeActivities.map((activity, index) => (
                <motion.div
                  key={activity.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isActivitiesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.2 }}
                >
                  <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full text-center">
                    <CardHeader>
                      <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit">
                        <div className="text-emerald-400">{activity.icon}</div>
                      </div>
                      <CardTitle className="text-white mt-4">{activity.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-300 text-sm">
                        {activity.name === "Handmade Flowers" && "Using cloth and Thamboolam flowers"}
                        {activity.name === "Jewellery Making" && "Necklaces, Anklets, Bracelets & more"}
                        {activity.name === "Newspaper Products" && "Trash covers, packing covers of different sizes"}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Income Distribution Highlight */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isActivitiesInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="max-w-2xl mx-auto p-6 rounded-xl bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-500/30 backdrop-blur-sm"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Award className="h-8 w-8 text-emerald-400" />
                <h3 className="text-2xl font-bold text-white">Income Distribution</h3>
              </div>
              <p className="text-lg text-slate-300">
                All income generated through these activities is distributed as <span className="text-emerald-300 font-semibold">stipends to Vocational Group students once every 6 months</span>, providing financial independence and recognition for their hard work.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gradient">Support Our Mission</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Join us in creating pathways to independence and dignity for special needs individuals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="group bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700">
                <a href="/donate">
                  Support Our Programs
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" className="bg-transparent text-white border-2 hover:bg-white/10">
                <a href="/contact">Visit Our Facility</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}