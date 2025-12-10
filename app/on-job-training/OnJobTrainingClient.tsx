"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Package, Layers, ShoppingCart, BarChart3, DollarSign, Users, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"

export default function OnJobTrainingClient() {
  const conceptRef = useRef(null)
  const trainingRef = useRef(null)
  const successRef = useRef(null)
  const expansionRef = useRef(null)

  const isConceptInView = useInView(conceptRef, {
    once: true,
    margin: "-100px",
  })
  const isTrainingInView = useInView(trainingRef, {
    once: true,
    margin: "-100px",
  })
  const isSuccessInView = useInView(successRef, {
    once: true,
    margin: "-100px",
  })
  const isExpansionInView = useInView(expansionRef, {
    once: true,
    margin: "-100px",
  })

  const trainingAreas = [
    {
      icon: <Package className="h-6 w-6" />,
      title: "Weighing & Packing",
      description: "Training to weigh and pack groceries (rice, toor dhal, urad dhal) into retail 1kg packs.",
    },
    {
      icon: <Layers className="h-6 w-6" />,
      title: "Brand Identification",
      description: "Learn to identify different brands of products for retail management.",
    },
    {
      icon: <ShoppingCart className="h-6 w-6" />,
      title: "Shelf Picking",
      description: "Training to pick groceries off the shelf according to provided lists.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Data Entry & MRP",
      description: "Learn to enter product lists in Excel along with MRPs to calculate total values.",
    },
    {
      icon: <DollarSign className="h-6 w-6" />,
      title: "Money Skills",
      description: "Develop knowledge of money value to improve financial awareness.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Communication Skills",
      description: "Role-play activities to improve communication and interaction abilities.",
    },
  ]

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 md:py-24 lg:py-32 bg-slate-800/10">
        <div className="container relative px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Link
              href="/about"
              className="flex items-center text-emerald-400 mb-6 hover:text-emerald-300 transition-colors group"
            >
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to About
            </Link>

            <PageHeader
              heading="On-Job Training Program"
              subheading="Empowering pre-vocational students through practical training in retail grocery management, building real-world skills for employment and financial independence."
              gradient
            />
          </motion.div>
        </div>
      </section>

      {/* Program Concept
      <section ref={conceptRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isConceptInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-gradient">Our Dream & Initiative</h2>
              <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                <p>
                  We have kept our first step by inaugurating a small training room. But we have a long way to go to
                  achieve our whole dream to come true.
                </p>
                <p>
                  <span className="text-emerald-400 font-semibold">Our Concept:</span> Pre-vocational students are
                  trained to develop practical retail and vocational skills that prepare them for meaningful employment
                  and financial independence.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section> */}

      {/* Program Concept */}
<section ref={conceptRef} className="py-12 md:py-16 bg-slate-800/20">
  <div className="container px-4 md:px-6">
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isConceptInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-gradient text-center">
          Our Dream & Initiative
        </h2>

        <Card className="bg-black/60 border border-emerald-500/20 shadow-xl backdrop-blur-md rounded-2xl">
          <CardContent className="p-8 space-y-6 text-slate-300 text-lg leading-relaxed">

            <p className="text-slate-200">
              On – Job Training. This is our dream project. We have taken our first step by inaugurating a small
              training room, but we still have a long way to go to make our entire dream come true.
            </p>

            <p>
              <span className="text-emerald-400 font-semibold">Our Concept:</span> 
                  Pre-vocational students are
                  trained to develop practical retail and vocational skills that prepare them for meaningful employment
                  and financial independence.
                </p>

          </CardContent>
        </Card>
      </div>
    </motion.div>
  </div>
</section>


      {/* Training Areas */}
      <section ref={trainingRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isTrainingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4 text-gradient">Training Areas</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Comprehensive skill development across six key areas of retail grocery management
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trainingAreas.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isTrainingInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full group">
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit group-hover:bg-emerald-500/30 transition-colors mb-4">
                      <div className="text-emerald-400">{item.icon}</div>
                    </div>
                    <CardTitle className="text-lg text-white">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-400 text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section ref={successRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isSuccessInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4 text-gradient">Current Success</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              3 students have completed their training with 90% efficiency and are now employed with monthly
              remuneration
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isSuccessInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <Card className="bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-emerald-500/30">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center gap-3">
                  <div className="p-3 rounded-full bg-emerald-500/20">
                    <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                  </div>
                  Employment Achievement
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3 text-center">
                  <div className="p-4 bg-black/50 rounded-lg border border-slate-700/50">
                    <div className="text-3xl font-bold text-emerald-400 mb-2">3</div>
                    <p className="text-slate-300">Students Employed</p>
                  </div>
                  <div className="p-4 bg-black/50 rounded-lg border border-slate-700/50">
                    <div className="text-3xl font-bold text-emerald-400 mb-2">90%</div>
                    <p className="text-slate-300">Training Efficiency</p>
                  </div>
                  <div className="p-4 bg-black/50 rounded-lg border border-slate-700/50">
                    <div className="text-3xl font-bold text-emerald-400 mb-2">100%</div>
                    <p className="text-slate-300">Monthly Remuneration</p>
                  </div>
                </div>
                <p className="text-slate-300 text-center pt-4 border-t border-slate-700/50">
                  All 3 graduates have completed their training program with 90% efficiency and are receiving monthly
                  remuneration for their work.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Future Expansion */}
      <section ref={expansionRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isExpansionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-8 text-gradient">Our Vision for Expansion</h2>

            <div className="max-w-3xl mx-auto space-y-6 text-slate-300 text-lg leading-relaxed mb-12">
              <p>
                We desire to employ more students in the same project and are having a broad vision to expand it in a
                big way.
              </p>
              <p>
                Our goal is to create a sustainable training and employment ecosystem where more pre-vocational students
                can develop valuable skills, secure meaningful work, and achieve financial independence.
              </p>
            </div>

            <Card className="bg-gradient-to-r from-blue-500/10 to-emerald-500/10 border-blue-500/30 max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-white text-xl">Long-Term Goals</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-left">
                  <li className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-1 flex-shrink-0" />
                    <span>Expand training capacity to accommodate more students</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-1 flex-shrink-0" />
                    <span>Establish partnerships with more retail organizations for employment</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-1 flex-shrink-0" />
                    <span>Scale the program to benefit dozens of pre-vocational students</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-1 flex-shrink-0" />
                    <span>Create a model for inclusive employment in the retail sector</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
