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
  DollarSign,
  FileText,
  Banknote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import Link from "next/link";
import img1 from "../../images/ChildrenDay/DSC_4172.jpg";
import img2 from "../../images/ChildrenDay/DSC_4156.jpg";

export default function VisionClient() {
  const visionIconRef = useRef(null);
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);

  const isVisionIconInView = useInView(visionIconRef, {
    once: true,
    margin: "-100px",
  });
  const isSection1InView = useInView(section1Ref, {
    once: true,
    margin: "-100px",
  });
  const isSection2InView = useInView(section2Ref, {
    once: true,
    margin: "-100px",
  });

  const visionContent = [
    {
      id: 1,
      icon: <Users className="h-8 w-8" />,
      content:
        "Vruksh consists of all type of Students who are different and unique in their degree of physical and intellectual disabilities. Moreover it is an heterogeneous group with respect to age. Vruksh is right now serving from 3 years old child to 48 years old adult. As their needs are different, we need variety of material to teach them and also to provide therapy. Hence it is a must to incorporate customized program for each student as per their need to bring a visible progress in them.",
      color: "emerald",
    },
    {
      id: 2,
      icon: <Brain className="h-8 w-8" />,
      content:
        "Children below 10 need intensive Physiotherapy, Occupational Therapy, Speech Language Therapy, Sensory Integration, Special Education, Play Therapy, Visual Motor Therapy, Music Therapy, etc. But Quantum of specific therapy depends upon their degree of disability and disorders.",
      color: "blue",
    },
    {
      id: 3,
      icon: <Building className="h-8 w-8" />,
      content:
        "To provide the above mentioned therapies under one roof in an effective way we need more space. In very short future, we wish to have a better infrastructure with the help of many good hearts.",
      color: "purple",
    },
  ];

  const additionalContent = [
    {
      id: 4,
      icon: <Briefcase className="h-8 w-8" />,
      content:
        "For Adults, wish to provide them Employment by constructing a Hypermart where all groceries, cafeteria will be set. The skills developed in the school ambience will be applied in the work place, so that all will emerge as earning members, thus their self-esteem will be enhanced & will become self – reliant.",
      color: "amber",
    },
    {
      id: 5,
      icon: <Users2 className="h-8 w-8" />,
      content:
        "The ultimate point is if they are placed in some other Organization the understanding of the people around them may be inconsistent. Hence that problem will be resolved, since all are people with special needs. As a team they will be working under the supervision of us ( the so-called normal human being ).",
      color: "rose",
    },
    {
      id: 6,
      icon: <GraduationCap className="h-8 w-8" />,
      content:
        "Recently we have designed an application software exclusively for Vruksh Vocational group special needs adults, and started using it for on job training.",
      color: "cyan",
    },
    {
      id: 7,
      icon: <Smartphone className="h-8 w-8" />,
      content:
        "All the special needs adults cannot read the product name even after so many years of training. Hence we have planned to improvise the software further to make it very much friendly to all the students of vocational group.",
      color: "emerald",
    },
  ];

  const therapyTypes = [
    "Physiotherapy",
    "Occupational Therapy",
    "Speech Language Therapy",
    "Sensory Integration",
    "Special Education",
    "Play Therapy",
    "Visual Motor Therapy",
    "Music Therapy",
  ];

  return (
    <div className="min-h-screen overflow-hidden pt-10 md:pt-0">
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 md:py-24 lg:py-32 bg-black">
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
          {/* <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isVisionIconInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex flex-col items-center justify-center text-center"
          > */}
          {/* <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative p-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 border border-emerald-500/30">
                <Eye className="h-24 w-24 text-emerald-400" />
              </div>
            </div> */}
          {/* <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Our Vision for Inclusive Growth
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Building a comprehensive support system for special needs individuals of all ages
            </p> */}
          {/* </motion.div> */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <PageHeader
              heading="Our Vision"
              subheading="Creating a future where every special needs individual receives customized support to become self-reliant and empowered"
              gradient
            />
          </motion.div>
        </div>
      </section>

      {/* Vision Icon Section */}
      {/* <section ref={visionIconRef} className="py-12 md:py-16 bg-slate-800/20">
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
              Our Vision for Inclusive Growth
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Building a comprehensive support system for special needs individuals of all ages
            </p>
          </motion.div>
        </div>
      </section> */}

      {/* Section 1: Left Image + Right Content */}
      <section ref={section1Ref} className="py-12 md:py-16 bg-slate-800/20">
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
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Comprehensive Support System
                    </h3>
                    <p className="text-slate-200">
                      Serving students from 3 to 48 years with customized
                      programs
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

                switch (item.color) {
                  case "emerald":
                    borderColor = "border-emerald-500/30";
                    bgColor = "bg-emerald-500/5";
                    iconBgColor = "bg-emerald-500/20";
                    break;
                  case "blue":
                    borderColor = "border-blue-500/30";
                    bgColor = "bg-blue-500/5";
                    iconBgColor = "bg-blue-500/20";
                    break;
                  case "purple":
                    borderColor = "border-purple-500/30";
                    bgColor = "bg-purple-500/5";
                    iconBgColor = "bg-purple-500/20";
                    break;
                }

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isSection1InView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className={`p-6 rounded-2xl border bg-black/90 border-slate-700/50 hover:border-emerald-500/50 backdrop-blur-sm`}
                  >
                    <div className="flex items-start gap-6">
                      <div
                        className={`p-4 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex-shrink-0`}
                      >
                        <div className={`text-emerald-400`}>{item.icon}</div>
                      </div>
                      <div>
                        <p className="text-slate-300 text-md leading-relaxed">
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
      <section ref={section2Ref} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left Column - 3 Content Points */}
            <div className="space-y-8 ">
              {additionalContent.map((item, index) => {
                let borderColor = "";
                let bgColor = "";
                let iconBgColor = "";

                switch (item.color) {
                  case "amber":
                    borderColor = "border-amber-500/30";
                    bgColor = "bg-amber-500/5";
                    iconBgColor = "bg-amber-500/20";
                    break;
                  case "rose":
                    borderColor = "border-rose-500/30";
                    bgColor = "bg-rose-500/5";
                    iconBgColor = "bg-rose-500/20";
                    break;
                  case "cyan":
                    borderColor = "border-cyan-500/30";
                    bgColor = "bg-cyan-500/5";
                    iconBgColor = "bg-cyan-500/20";
                    break;
                  case "emerald":
                    borderColor = "border-emerald-500/30";
                    bgColor = "bg-emerald-500/5";
                    iconBgColor = "bg-emerald-500/20";
                    break;
                }

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isSection2InView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className={`p-6 rounded-2xl border bg-black/90 border-slate-700/50 hover:border-emerald-500/50 backdrop-blur-sm`}
                  >
                    <div className="flex items-start gap-6">
                      <div
                        className={`p-4 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex-shrink-0`}
                      >
                        <div className={`text-emerald-400`}>{item.icon}</div>
                      </div>
                      <div>
                        <p className="text-slate-300 text-md leading-relaxed">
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
              <div className="flex justify-center items-center sticky top-24">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
                  <Image
                    src={img2}
                    alt="Therapy and training sessions at Vruksh"
                    width={600}
                    height={800}
                    className="w-full h-[750px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Vocational Training & Employment
                    </h3>
                    <p className="text-slate-200">
                      Preparing adults for self-reliance through skill
                      development
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Financial Support Section */}
      <section className="py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            {/* Section Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="mb-10 text-center"
            >
              <h2 className="text-3xl font-bold text-white mb-3">
                Support Our Vision
              </h2>
              <p className="text-slate-400 text-lg">
                Your contribution helps turn our dreams into reality
              </p>
            </motion.div>

            {/* Main Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-black/90 border border-slate-700/60 shadow-xl">
                <CardContent className="p-10 space-y-8 text-slate-300 text-lg leading-relaxed">
                  {/* Content */}
                  <p>
                    To make the above mentioned Dream projects turn into
                    reality, we need financial support from many{" "}
                    <span className="text-white font-medium">Well–Wishers</span>
                    . The urge is there in our hearts to do more and more for
                    people with special needs, but how?
                  </p>

                  <p className="italic text-slate-400">
                    “Little drops of water make the mighty ocean.” To make this
                    project a successful one, we request likeminded people to
                    integrate with us."
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-slate-700/60" />

                  {/* Bank Details Card */}
                  <div className="rounded-xl border border-slate-700/60 bg-black/40 p-8">
                    <h3 className="text-2xl font-semibold text-white mb-6">
                      ANANDHA CHARITABLE TRUST
                    </h3>

                    <div className="grid md:grid-cols-2 gap-6 text-base">
                      <div>
                        <p className="text-slate-400 mb-1">Bank & Branch</p>
                        <p>
                          Indian Overseas Bank
                          <br />
                          Madambakkam Branch
                          <br />
                          Chennai – 600 126
                        </p>
                      </div>

                      <div>
                        <p className="text-slate-400 mb-1">SB Account No</p>
                        <p className="font-mono text-white">285201000003858</p>
                      </div>

                      <div>
                        <p className="text-slate-400 mb-1">IFSC Code</p>
                        <p className="font-mono text-white">IOBA0002852</p>
                      </div>

                      <div>
                        <p className="text-slate-400 mb-1">MICR Code</p>
                        <p className="font-mono text-white">600020202</p>
                      </div>
                    </div>
                  </div>

                  {/* Note */}
                  <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
                    <p>
                      <span className="text-amber-300 font-medium">Note:</span>{" "}
                      Currently we accept funds from Indian accounts in Indian
                      Rupees only. We request our donors to also provide their
                      basic details (Name, PAN No. & Address) for maintaining
                      proper accounts.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Final Section - Support Information */}
        {/* Final Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16 px-4 md:px-0"
        >
          <blockquote className="text-2xl italic text-slate-300 mb-4">
            "We are sure the almighty will guide us in the right direction and
            make everything fall in the right place at the right time."
          </blockquote>

          <div className="flex justify-center my-10">
            <Button
              asChild
              size="lg"
              className="text-white group bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 px-8 py-6 text-lg"
            >
              <a href="/donate">
                Support Our Vision
                <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </motion.div>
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
