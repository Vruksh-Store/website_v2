"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  Briefcase,
  Home,
  ChefHat,
  Scissors,
  Folder,
  Box,
  Shirt,
  Utensils,
  Coffee,
  Flower2,
  Gem,
  Package,
  Award,
  Users,
  CheckCircle2,
  Calendar,
  TrendingUp,
  Shield,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import Link from "next/link";

export default function SkillDevelopmentPage() {
  const iconRef = useRef(null);
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);

  const isIconInView = useInView(iconRef, { once: true, margin: "-100px" });
  const isSection1InView = useInView(section1Ref, { once: true, margin: "-100px" });
  const isSection2InView = useInView(section2Ref, { once: true, margin: "-100px" });
  const isSection3InView = useInView(section3Ref, { once: true, margin: "-100px" });

  const mainPoints = [
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: "Skill Development Training Program",
      content: "Training program for the Pre-Vocational Group",
      description: "Adults of above 16 years age group are trained in various skills as follows:",
      color: "emerald"
    },
    {
      icon: <Briefcase className="h-8 w-8" />,
      title: "Pre-requisites for Vocation",
      content: "Essential skills to fit them in a Vocation",
      description: "Counting, Sorting, Cutting and Pasting, Stacking, Filing, Packing, Shifting things from one place to other, Arranging things in shelves & so on.",
      color: "blue"
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: "Life Skills Development",
      content: "Comprehensive life skills training",
      description: "Housekeeping skills and cooking skills for independent living.",
      color: "purple"
    }
  ];

  const housekeepingSkills = [
    { icon: <Shirt className="h-6 w-6" />, skill: "Cloth folding" },
    { icon: <Utensils className="h-6 w-6" />, skill: "Dishwashing" },
    { icon: <Home className="h-6 w-6" />, skill: "Wiping" },
    { icon: <Home className="h-6 w-6" />, skill: "Moping" },
    { icon: <Shirt className="h-6 w-6" />, skill: "Drying clothes" },
    { icon: <Box className="h-6 w-6" />, skill: "Arranging things in right place" },
    { icon: <Shirt className="h-6 w-6" />, skill: "Ironing clothes" },
    { icon: <Home className="h-6 w-6" />, skill: "Putting pillow covers" },
    { icon: <Home className="h-6 w-6" />, skill: "Spreading bed cover on the bed" },
    { icon: <Home className="h-6 w-6" />, skill: "Rolling mats" },
  ];

  const cookerySkills = [
    { icon: <ChefHat className="h-6 w-6" />, skill: "Cutting vegetables" },
    { icon: <ChefHat className="h-6 w-6" />, skill: "Peeling" },
    { icon: <ChefHat className="h-6 w-6" />, skill: "Chopping" },
    { icon: <Coffee className="h-6 w-6" />, skill: "Tea making" },
    { icon: <ChefHat className="h-6 w-6" />, skill: "Vazhapoo aydhal (Extracting weed)" },
    { icon: <ChefHat className="h-6 w-6" />, skill: "Peas/Kidney beans peeling" },
    { icon: <ChefHat className="h-6 w-6" />, skill: "Keerai aydhal" },
    { icon: <ChefHat className="h-6 w-6" />, skill: "Sprout making" },
  ];

  const weeklyCookery = [
    { day: "Monday", items: ["Sprout Bhelpuri", "Vegetable Soup"] },
    { day: "Tuesday", items: ["Cucumber salad", "Fruit salad", "Sundal"] },
    { day: "Wednesday", items: ["Salem Thattai Set"] },
    { day: "Thursday", items: ["Chapathi & Thakkali Thokku making"] },
    { day: "Friday", items: ["Vegetable Sandwich making"] }
  ];

  const otherActivities = [
    {
      icon: <Flower2 className="h-8 w-8" />,
      title: "Handmade Flowers",
      description: "Using cloth and Thamboolam flowers were done by the students with the assistance of our staff members.",
      color: "rose"
    },
    {
      icon: <Gem className="h-8 w-8" />,
      title: "Jewellery Making",
      description: "Done with the guidance of our staff members. They are trained to make Necklaces, Anklets, Bracelets & so on.",
      color: "amber"
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: "Newspaper Products",
      description: "Out of News Paper, students are trained to make Trash covers, packing covers of different sizes.",
      color: "cyan"
    }
  ];

  const vocationalSkills = [
    "Counting",
    "Sorting", 
    "Cutting and Pasting",
    "Stacking",
    "Filing",
    "Packing",
    "Shifting things from one place to other",
    "Arranging things in shelves & so on"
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
              href="/mission"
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
              <span className="font-medium">Back to Mission</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <PageHeader
              heading="Skill Development Program"
              subheading="Comprehensive vocational and life skills training for adults above 16 years in our Pre-Vocational Group"
              gradient
            />
          </motion.div>
        </div>
      </section>

      {/* Skill Development Icon */}
      <section ref={iconRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isIconInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative p-8 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30">
                <GraduationCap className="h-24 w-24 text-amber-400" />
              </div>
            </div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Empowering Through Skills
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Transforming adults with special needs into self-reliant individuals through comprehensive skill development
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Program Overview */}
      <section ref={section1Ref} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {mainPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isSection1InView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className={`bg-black/90 border-${point.color}-500/30 hover:border-${point.color}-500/50 transition-all duration-300 h-full`}>
                  <CardHeader className="text-center">
                    <div className={`mx-auto p-4 rounded-full bg-${point.color}-500/20 w-fit mb-4`}>
                      <div className={`text-${point.color}-400`}>{point.icon}</div>
                    </div>
                    <CardTitle className="text-lg text-white mb-2">
                      {point.title}
                    </CardTitle>
                    <p className="text-emerald-300 font-medium text-sm">
                      {point.content}
                    </p>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {point.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vocational Skills Section */}
      <section ref={section2Ref} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isSection2InView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <div className="p-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-sm">
                <div className="flex items-center gap-6 mb-8">
                  <div className="p-4 rounded-xl bg-emerald-500/20">
                    <Briefcase className="h-10 w-10 text-emerald-400" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">
                      Pre-requisites for Vocational Training
                    </h2>
                    <p className="text-slate-300">
                      Essential skills developed to prepare adults for vocational opportunities
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {vocationalSkills.map((skill, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isSection2InView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3 p-4 rounded-lg bg-black/30 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors"
                    >
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                      <span className="text-sm text-slate-300">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Life Skills Grid */}
            <div className="grid gap-8 md:grid-cols-2">
              {/* Housekeeping Skills */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-black/90 border-blue-500/30">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-full bg-blue-500/20">
                        <Home className="h-6 w-6 text-blue-400" />
                      </div>
                      <CardTitle className="text-gradient text-blue-400">
                        Housekeeping Skills
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {housekeepingSkills.map((item, index) => (
                        <div key={index} className="flex items-center gap-3 p-2 rounded bg-slate-800/30">
                          <div className="text-blue-400">{item.icon}</div>
                          <span className="text-slate-300 text-sm">{item.skill}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Cookery Skills */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-black/90 border-purple-500/30">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-full bg-purple-500/20">
                        <ChefHat className="h-6 w-6 text-purple-400" />
                      </div>
                      <CardTitle className="text-gradient text-purple-400">
                        Cookery Skills
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {cookerySkills.map((item, index) => (
                        <div key={index} className="flex items-center gap-3 p-2 rounded bg-slate-800/30">
                          <div className="text-purple-400">{item.icon}</div>
                          <span className="text-slate-300 text-sm">{item.skill}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Daily Tea Making */}
                    <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                      <div className="flex items-center gap-2">
                        <Coffee className="h-4 w-4 text-purple-400" />
                        <p className="text-sm text-slate-300">
                          <span className="text-purple-300 font-medium">Daily:</span> 3 students involve in Tea making for all staff members
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Cookery Schedule */}
      <section className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="p-8 rounded-2xl border border-amber-500/30 bg-amber-500/5 backdrop-blur-sm">
                <div className="flex items-center gap-6 mb-8">
                  <div className="p-4 rounded-xl bg-amber-500/20">
                    <Calendar className="h-10 w-10 text-amber-400" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">
                      Weekly Cookery Schedule
                    </h2>
                    <p className="text-slate-300">
                      To encourage them, every day a dish is made as following:
                    </p>
                  </div>
                </div>

                <div className="grid gap-4">
                  {weeklyCookery.map((day, index) => (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="p-4 rounded-lg bg-black/30 border border-amber-500/20 hover:border-amber-500/40 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-white">{day.day}</h3>
                        <span className="text-sm text-amber-300 font-medium">Daily Activity</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {day.items.map((item, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-sm"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other Activities Section */}
      <section ref={section3Ref} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isSection3InView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="mb-12 text-center"
            >
              <h2 className="text-3xl font-bold mb-6 text-gradient">
                Other Creative Activities
              </h2>
              <p className="text-slate-400 max-w-3xl mx-auto text-lg">
                Beyond all activities mentioned above
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-3 mb-12">
              {otherActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isSection3InView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card className={`bg-black/90 border-${activity.color}-500/30 hover:border-${activity.color}-500/50 transition-all duration-300 h-full`}>
                    <CardHeader className="text-center">
                      <div className={`mx-auto p-4 rounded-full bg-${activity.color}-500/20 w-fit mb-4`}>
                        <div className={`text-${activity.color}-400`}>
                          {activity.icon}
                        </div>
                      </div>
                      <CardTitle className="text-lg text-white">
                        {activity.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {activity.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Income Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isSection3InView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <div className="p-8 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 backdrop-blur-sm">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <TrendingUp className="h-10 w-10 text-emerald-400" />
                  <h3 className="text-2xl font-bold text-white">
                    Income Distribution System
                  </h3>
                </div>
                <div className="space-y-4 text-center">
                  <p className="text-lg text-slate-300">
                    The income generated through the above mentioned activities is distributed as stipend to the students of Vocational group once in 6 months.
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <Heart className="h-5 w-5 text-emerald-400" />
                    <span className="text-emerald-300 font-medium">
                      Promoting financial independence and recognition
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gradient">
              Support Skill Development
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Help us provide more training materials and expand our skill development programs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="text-white group bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
              >
                <a href="/donate">
                  Support Skill Programs
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-transparent text-white border-2 hover:bg-white/10"
              >
                <Link href="/mission">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Mission
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .text-gradient {
          background: linear-gradient(to right, #fbbf24, #fb923c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
    </div>
  );
}