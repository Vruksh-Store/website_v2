"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Target, Heart, Users, Sparkles, BookOpen,ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import Link from "next/link"

export default function VisionClient() {
  const visionRef = useRef(null)
  const goalsRef = useRef(null)
  const impactRef = useRef(null)

  const isVisionInView = useInView(visionRef, { once: true, margin: "-100px" })
  const isGoalsInView = useInView(goalsRef, { once: true, margin: "-100px" })
  const isImpactInView = useInView(impactRef, { once: true, margin: "-100px" })

  const visionGoals = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Inclusive Society",
      description:
        "Create a society where special children are valued, respected, and integrated into all aspects of community life.",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Equal Opportunities",
      description:
        "Provide equal educational and employment opportunities that enable special children to pursue their dreams.",
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Dignity & Respect",
      description:
        "Ensure every special child grows up with dignity, self-worth, and the confidence to achieve their potential.",
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "Community Recognition",
      description: "Transform societal attitudes and challenge stereotypes surrounding special children.",
    },
  ]

  const futureExpansion = [
    {
      phase: "Phase 1",
      title: "Expand Training Rooms",
      description:
        "Scale up from our current single training room to multiple vocational training centers across the region.",
      icon: <BookOpen className="h-6 w-6" />,
    },
    {
      phase: "Phase 2",
      title: "Employment Network",
      description:
        "Build partnerships with retail and corporate organizations to create more employment opportunities.",
      icon: <Users className="h-6 w-6" />,
    },
    {
      phase: "Phase 3",
      title: "National Model",
      description: "Establish Vruksh as a nationwide model for special education and vocational training.",
      icon: <Target className="h-6 w-6" />,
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
              subheading="A world where special children thrive with dignity, independence, and equal opportunities to pursue their dreams."
              gradient
            />
          </motion.div>
        </div>
      </section>

      {/* Main Vision Section */}
      <section ref={visionRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isVisionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gradient">Our Dream for Tomorrow</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                We envision a world where special children are not seen as a burden or challenge, but as valuable
                members of society with unique strengths and contributions to offer.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                Vruksh Special School aims to be a beacon of hope, demonstrating that with proper education, training,
                and support, special children can lead independent, dignified, and fulfilling lives.
              </p>
              <div className="border-l-4 border-emerald-500 pl-6 italic text-slate-400 mb-8 bg-black/90 py-4 rounded-r-lg">
                "Every special child has unlimited potential waiting to be discovered and nurtured."
              </div>
              <Button asChild className="group">
                <a href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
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
                alt="Vision of inclusive education"
                width={600}
                height={500}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Goals */}
      <section ref={goalsRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isGoalsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">What We Aim to Achieve</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Our strategic goals that drive us towards our vision of an inclusive society.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {visionGoals.map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isGoalsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full group">
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit group-hover:bg-emerald-500/30 transition-colors">
                      <div className="text-emerald-400">{goal.icon}</div>
                    </div>
                    <CardTitle className="text-lg text-white mt-4">{goal.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-400 text-sm">{goal.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Expansion */}
      <section ref={impactRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isImpactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">Our Expansion Plan</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              We have a broad vision to expand our impact and create a nationwide model for special education and
              vocational training.
            </p>
          </motion.div>
          <div className="grid gap-8 lg:grid-cols-3">
            {futureExpansion.map((expansion, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isImpactInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-semibold mb-3">
                      {expansion.phase}
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-full bg-emerald-500/20">
                        <div className="text-emerald-400">{expansion.icon}</div>
                      </div>
                      <CardTitle className="text-gradient">{expansion.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400">{expansion.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gradient">Be Part of Our Vision</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Together, we can transform lives and create a more inclusive society where special children thrive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-primary group">
                <a href="/donate">
                  Support Our Mission
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" className="btn-secondary">
                <a href="/contact">Get Involved</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
