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

import Skills from "../skills/page";

export default function MissionClient() {
  const missionIconRef = useRef(null);
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);

  const isMissionIconInView = useInView(missionIconRef, {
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
  const isSection3InView = useInView(section3Ref, {
    once: true,
    margin: "-100px",
  });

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
      content:
        "Educating people with Special needs of different types of physical and mental challenges",
      color: "emerald",
    },
    {
      id: 2,
      title: "Providing Early Intervention",
      icon: <Brain className="h-8 w-8" />,
      content:
        "Providing Early Intervention to the kids below 5 years of age to bring them out from Autism Spectrum Disorder ( ASD ) & strive to merge all individuals with special needs (including those with intellectual challenges) into our society. [integrating them into the community.] ",
      color: "blue",
    },
    {
      id: 3,
      title: "Therapy Provision",
      icon: <Heart className="h-8 w-8" />,
      content: "Satisfying the therapy needs of various age groups.",
      color: "purple",
    },
    {
      id: 4,
      title: "Vocational Development",
      icon: <GraduationCap className="h-8 w-8" />,
      content:
        "Making them independent / self-reliant by developing them vocationally. [their vocational skills]",
      color: "amber",
    },
  ];

  const additionalMissionPoints = [
    {
      id: 5,
      title: "Employment Rehabilitation",
      icon: <Briefcase className="h-8 w-8" />,
      content:
        "Rehabilitating them as a Self – sustained human being by providing them employment opportunities.",
      color: "rose",
    },
    {
      id: 6,
      title: "Government Rights Guidance",
      icon: <Shield className="h-8 w-8" />,
      content:
        "Guiding them to get the benefits the Government and making them to realize their rights in different aspects.",
      color: "cyan",
    },
    {
      id: 7,
      title: "Parental Support",
      icon: <Users className="h-8 w-8" />,
      content:
        "Guiding the Parents psychologically, emotionally to bring change in their well-being.",
      color: "emerald",
    },
    {
      id: 8,
      title: "Inclusive Facility",
      icon: <School className="h-8 w-8" />,
      content:
        "Providing facility to all age group of special needs people, irrespective of their degree of physical disability and intellectual level.",
      color: "blue",
    },
  ];

  const earlyInterventionPoints = [
    {
      id: 9,
      title: "For children below 3 years",
      icon: <Zap className="h-8 w-8" />,
      content:
        "Early intervention program will be given. It consists of Assessment of the Intellectual level, Assessment of the therapy needs.",
      color: "purple",
    },
  ];

  const intellectualAssessmentPoints = [
    {
      id: 10,
      title: "Assessment of Intellectual level",
      icon: <ClipboardCheck className="h-8 w-8" />,
      content:
        "It is done in various phases like Gross Motor, Fine Motor, Cognition, Self-help, Speech & Communication, Social skills.",
      color: "amber",
    },
  ];

  const therapyAssessmentPoints = [
    {
      id: 11,
      title: "Assessment of Therapy needs",
      icon: <Activity className="h-8 w-8" />,
      content:
        "Assessment of Therapy needs includes Physical therapy, Occupational therapy, Speech therapy, Play therapy, Sensory integration.",
      color: "rose",
    },
  ];

  // const ageAppropriateTherapy = [
  //   {
  //     id: 12,
  //     title: "Age Appropriate Therapy",
  //     icon: <Star className="h-8 w-8" />,
  //     content: "Need based therapy will be provided which will be appropriate to their age.",
  //     color: "cyan"
  //   }
  // ];

  // const therapyImplementation = [
  //   {
  //     id: 13,
  //     title: "Therapy Implementation",
  //     icon: <Sparkles className="h-8 w-8" />,
  //     content: "Early intervention group kids will be provided therapy based on their Assessment finding to carry out their activities of daily living, through occupational therapy. To improve their social skills, play therapy and speech therapy will be provided. To improve their mobility physio therapy will be provided.",
  //     color: "emerald"
  //   }
  // ];

  // const professionalTeam = [
  //   {
  //     id: 14,
  //     title: "Professional Team",
  //     icon: <Users className="h-8 w-8" />,
  //     content: "The above mentioned therapies will be provided by the experienced professionals of multidisciplinary team which consists of a Special Educator, Physiotherapist, Occupational therapist & a Speech Language Pathologist.",
  //     color: "blue"
  //   }
  // ];

  // const adultProgram = [
  //   {
  //     id: 15,
  //     title: "Adult Fitness Program",
  //     icon: <Activity className="h-8 w-8" />,
  //     content: "For Adults to maintain their fitness and to reduce their obesity & to reduce their problem behavior, physical exertion will be provided by heavy physical exercises, and by using Treadmill, Static cycle, Elliptical trainer & Twister etc.",
  //     color: "purple"
  //   }
  // ];

  const ageBasedTherapyProgram = [
    {
      id: 12,
      title: "Age Appropriate Therapy",
      icon: <Star className="h-8 w-8" />,
      color: "cyan",
      points: [
        "Need based therapy will be provided which will be appropriate to the age of the individual.",
        "Early intervention group children will be provided therapy based on their assessment findings to carry out activities of daily living through Occupational Therapy. To improve their social skills, Play Therapy and Speech Therapy will be provided. Physiotherapy will be given to improve their mobility.",
        "The above mentioned therapies will be provided by experienced professionals from a multidisciplinary team consisting of a Special Educator, Physiotherapist, Occupational Therapist, and Speech Language Pathologist.",
        "For adults, to maintain their fitness, reduce obesity, and reduce problem behavior, physical exertion will be provided through heavy physical exercises and by using Treadmill, Static Cycle, Elliptical Trainer, and Twister, etc.",
      ],
    },
  ];

  // Therapy types for grid display
  const therapyTypes = [
    "Physical therapy",
    "Occupational therapy",
    "Speech therapy",
    "Play therapy",
    "Sensory integration",
  ];

  // Intellectual assessment areas
  const assessmentAreas = [
    "Gross Motor",
    "Fine Motor",
    "Cognition",
    "Self-help",
    "Speech & Communication",
    "Social skills",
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
      <section className="py-8 bg-black/10">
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
      {/* <section ref={missionIconRef} className="py-12 md:py-16 bg-slate-800/20">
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
                    src={Img2}
                    alt="Mission in action - Education and therapy"
                    width={600}
                    height={800}
                    className="w-full h-[650px] object-cover"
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
                  case "amber":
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
                    className={`p-6 rounded-2xl border bg-black/90 border-slate-700/50 hover:border-emerald-500/50 backdrop-blur-sm`}
                  >
                    <div className="flex items-center gap-6">
                      <div
                        className={`p-4 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex-shrink-0`}
                      >
                        <div className={`text-emerald-400`}>{item.icon}</div>
                      </div>
                      <div>
                        {/* <h3 className="text-lg font-bold text-white mb-3">
                          {item.title}
                        </h3> */}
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
            {/* Left Column - 4 Additional Mission Points */}
            <div className="space-y-8 mt-10">
              {additionalMissionPoints.map((item, index) => {
                let borderColor = "";
                let bgColor = "";
                let iconBgColor = "";

                switch (item.color) {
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
                  case "blue":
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
                    className={`p-6 rounded-2xl border bg-black/90 border-slate-700/50 hover:border-emerald-500/50 backdrop-blur-sm`}
                  >
                    <div className="flex items-center gap-6">
                      <div
                        className={`p-4 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex-shrink-0`}
                      >
                        <div className={`text-emerald-400`}>{item.icon}</div>
                      </div>
                      <div>
                        {/* <h3 className="text-lg font-bold text-white mb-3">
                          {item.title}
                        </h3> */}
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
              <div className="sticky top-24">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
                  <Image
                    src={Img1}
                    alt="Professional therapy sessions"
                    width={600}
                    height={800}
                    className="w-full h-[600px] object-cover"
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
      <section className="py-12 md:py-16 bg-slate-800/20">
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
                  className={`p-8 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 bg-black/90 backdrop-blur-sm`}
                >
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-slate-300 text-md leading-relaxed text-center">
                    {item.content}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Assessment Grids */}
            <div className="grid gap-8 md:grid-cols-2">
              {/* Intellectual Assessment */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 bg-black/90 backdrop-blur-sm"
              >
                {intellectualAssessmentPoints.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-center gap-4 mb-6">
                      {/* <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20">
                        <div className="text-emerald-400">{item.icon}</div>
                      </div> */}
                      <h4 className="text-xl font-bold text-white">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-slate-300 text-md mb-6">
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
                className="p-6 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 bg-black/90 backdrop-blur-sm"
              >
                {therapyAssessmentPoints.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-center gap-4 mb-6">
                      {/* <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20">
                        <div className="text-emerald-400">{item.icon}</div>
                      </div> */}
                      <h4 className="text-xl font-bold text-white">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-slate-300 text-md mb-6">
                      {item.content}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {therapyTypes.map((therapy, index) => (
                        <div
                          key={therapy}
                          className="flex items-center gap-2 p-3 rounded-lg bg-black/30 border border-rose-500/20"
                        >
                          <CheckCircle2 className="h-4 w-4 text-rose-400" />
                          <span className="text-sm text-slate-300">
                            {therapy}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Age Appropriate Therapy */}

            {/* Therapy Implementation & Professional Team */}
          </div>
        </div>
      </section>

      {/* Final Section - Adult Program */}
      <section ref={section3Ref} className="py-12 md:py-6 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Adult Fitness Program */}
            {/* Age Based Therapy Program */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {ageBasedTherapyProgram.map((item) => (
                <div
                  key={item.id}
                  className={`p-8 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 bg-black/90 backdrop-blur-sm`}
                >
                  {/* Card Header */}
                  <div className="text-center gap-6 mb-6">
                    {/* <div
                      className={`p-4 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20`}
                    >
                      <div className={`text-emerald-400`}>{item.icon}</div>
                    </div> */}
                    <h3 className="text-xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>

                  {/* Four Points */}
                  <ul className="space-y-4">
                    {item.points.map((point, index) => (
                      <li
                        key={index}
                        className="flex gap-4 text-slate-300 text-md leading-relaxed"
                      >
                        <CheckCircle2 className="h-5 w-5 text-cyan-400 mt-1 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>

            {/* Equipment Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-12 mt-8"
            >
              <div className="p-6 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 bg-black/90 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-6 text-center">
                  Fitness Equipment
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    "Treadmill",
                    "Static cycle",
                    "Elliptical trainer",
                    "Twister",
                  ].map((equipment, index) => (
                    <div
                      key={equipment}
                      className="flex flex-col items-center justify-center p-4 rounded-xl bg-black/30 border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                    >
                      <Activity className="h-8 w-8 text-purple-400 mb-2" />
                      <span className="text-slate-300 text-center text-sm">
                        {equipment}
                      </span>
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
                className="text-white group bg-gradient-to-r from-transparent to-transparent hover:from-transparent hover:to-transparent border-2 border-slate-700/50 hover:border-emerald-500/50 px-8 py-6 text-lg"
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
                className="p-8 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 bg-black/90 backdrop-blur-sm"
              >
                <div className="text-center space-y-6">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <Award className="h-10 w-10 text-blue-400" />
                    <h3 className="text-xl font-bold text-white">
                      Certified Institution
                    </h3>
                  </div>
                  <p className="text-md text-slate-300">
                    Vruksh is a charitable trust certified under 80G and
                    eligible for CSR (Corporate Social Responsibility) funding,
                    ensuring transparency and credibility in all our
                    initiatives.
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
                  className="text-white group btn-primary px-8 py-6 text-lg mb-10"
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
