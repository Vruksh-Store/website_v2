"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Award, Brain, Zap, BookOpen, CheckCircle2, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import Link from "next/link"

export default function MissionClient() {
  const missionRef = useRef(null)
  const approachRef = useRef(null)
  const commitmentRef = useRef(null)

  const isMissionInView = useInView(missionRef, { once: true, margin: "-100px" })
  const isApproachInView = useInView(approachRef, { once: true, margin: "-100px" })
  const isCommitmentInView = useInView(commitmentRef, { once: true, margin: "-100px" })

  const missionPillars = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Quality Education",
      description:
        "Providing specialized education tailored to each special child's unique learning abilities and needs.",
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "Practical Skills",
      description: "Developing real-world skills that enable independence and prepare students for employment.",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Career Development",
      description: "Creating pathways to meaningful employment and financial independence for our students.",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Empowerment",
      description: "Building confidence and self-worth so special children believe in their potential.",
    },
  ]

  const missionFeatures = [
    {
      title: "Individualized Approach",
      description: "Each student receives personalized education plans based on their strengths and learning style.",
      benefits: ["Customized curriculum", "One-on-one mentoring", "Progress tracking"],
    },
    {
      title: "Vocational Excellence",
      description:
        "Hands-on training in practical skills including retail, data entry, communication, and money management.",
      benefits: ["Real workplace experience", "Industry partnerships", "Job placement support"],
    },
    {
      title: "Holistic Development",
      description: "Beyond academics - developing life skills, communication abilities, and social confidence.",
      benefits: ["Communication training", "Life skills workshops", "Social integration"],
    },
  ]

  const commitments = [
    "Unwavering commitment to special children's education and development",
    "Compassionate care grounded in personal experience and understanding",
    "Innovation in vocational training and employment placement",
    "Building an inclusive society through education",
    "Transparency and accountability in all our endeavors",
    "Continuous improvement and expansion of our services",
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
              heading="Our Mission"
              subheading="To provide viable, quality education to special children that makes them self-reliant and ensures they can earn a livelihood, making their lives equal to other children."
              gradient
            />
          </motion.div>
        </div>
      </section>

      {/* Main Mission Section */}
      <section ref={missionRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative order-2 lg:order-1"
            >
              <div className="absolute -inset-4 rounded-xl bg-emerald-500/10 animate-pulse -z-10"></div>
              <Image
                src="/vocational-training-classroom-setup.jpg"
                alt="Mission of vocational training"
                width={600}
                height={500}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl font-bold mb-6 text-gradient">Making Dreams Reality</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Our mission is rooted in a simple yet powerful belief: every special child deserves the opportunity to
                be self-reliant, to earn a livelihood, and to live a life of dignity and purpose.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                We are committed to breaking barriers and creating pathways where special children can access quality
                education, develop practical skills, and secure meaningful employment that provides financial
                independence.
              </p>
              <Button asChild className="group">
                <a href="/on-job-training">
                  Explore Our Training Program
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Pillars */}
      <section className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">Four Pillars of Our Mission</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              These core areas guide our work in transforming lives through education and opportunity.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {missionPillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full group">
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit group-hover:bg-emerald-500/30 transition-colors">
                      <div className="text-emerald-400">{pillar.icon}</div>
                    </div>
                    <CardTitle className="text-lg text-white mt-4">{pillar.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-400 text-sm">{pillar.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Approach */}
      <section ref={approachRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isApproachInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">How We Execute Our Mission</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Our proven approach to education and vocational training that delivers real results.
            </p>
          </motion.div>
          <div className="grid gap-8 lg:grid-cols-3">
            {missionFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isApproachInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full">
                  <CardHeader>
                    <CardTitle className="text-gradient">{feature.title}</CardTitle>
                    <p className="text-slate-400 mt-2 text-sm">{feature.description}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, i) => (
                        <li className="flex items-start gap-2" key={i}>
                          <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-300 text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitments */}
      <section ref={commitmentRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isCommitmentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">Our Commitments</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              The promises we make to special children, families, and our community.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
            {commitments.map((commitment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isCommitmentInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="p-2 rounded-full bg-emerald-500/20 w-fit flex-shrink-0 mt-1">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                </div>
                <p className="text-slate-300 pt-1">{commitment}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gradient">Help Us Fulfill Our Mission</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Your support helps us continue our work of empowering special children through education and employment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-primary group">
                <a href="/donate">
                  Donate Today
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" className="btn-secondary">
                <a href="/contact">Collaborate With Us</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
