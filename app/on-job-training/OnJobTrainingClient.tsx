"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  Package,
  Layers,
  ShoppingCart,
  BarChart3,
  DollarSign,
  Users,
  CheckCircle2,
  Target,
  GraduationCap,
  Search,
  Calculator,
  MessageSquare,
  Award,
  TrendingUp,
  Heart,
  Building,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import Image1 from "../../images/DSC06050.jpg";
import Image2 from "../../images/DSC06051.jpg";
import Image3 from "../../images/DSC06052.jpg";

/* --------------------------- FULLSCREEN MODAL --------------------------- */
function ImageModal({
  src,
  onClose,
}: {
  src: string | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[999] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.img
            src={src}
            className="max-w-[90%] max-h-[90%] rounded-2xl shadow-2xl"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------- CAROUSEL -------------------------------- */
function ImageCarousel({
  images,
  onImageClick,
  isModalOpen = false,
}: {
  images: string[];
  onImageClick: (src: string) => void;
  isModalOpen?: boolean;
}) {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  // 🔥 AUTOPLAY — switches every 3 seconds
  useEffect(() => {
    if (isModalOpen) return; // pause autoplay when modal open

    const timer = setInterval(() => {
      next();
    }, 3000);

    return () => clearInterval(timer);
  }, [index, isModalOpen]);

  return (
    <div className="relative w-full h-[350px] md:h-[420px] overflow-hidden rounded-3xl">
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={images[index]}
          onClick={() => onImageClick(images[index])}
          className="w-full h-full object-cover cursor-pointer"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6 }}
        />
      </AnimatePresence>

      {/* Left */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 px-3 py-2 rounded-full text-white hover:bg-black/60"
      >
        ‹
      </button>

      {/* Right */}
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 px-3 py-2 rounded-full text-white hover:bg-black/60"
      >
        ›
      </button>
    </div>
  );
}

/* ----------------------------- MAIN COMPONENT ----------------------------- */
export default function OnJobTrainingClient() {
  const dreamProjectRef = useRef<HTMLDivElement>(null);
  const trainingPointsRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);

  const imageSectionRef = useRef<HTMLDivElement>(null);
  const [modalImage, setModalImage] = useState<string | null>(null);

  const isDreamProjectInView = useInView(dreamProjectRef, {
    once: true,
    margin: "-100px",
  });
  const isTrainingPointsInView = useInView(trainingPointsRef, {
    once: true,
    margin: "-100px",
  });
  const isSuccessInView = useInView(successRef, {
    once: true,
    margin: "-100px",
  });
  const isVisionInView = useInView(visionRef, { once: true, margin: "-100px" });

  const trainingPoints = [
    {
      icon: <Package className="h-6 w-6" />,
      title: "Weighing & Packing",
      description:
        "Pre-vocational students are trained to do weighing and packing of groceries (Example – Rice, Toor dhal, Urad Dhal) in Retail packs (1Kg pack).",
      color: "emerald",
    },
    {
      icon: <Layers className="h-6 w-6" />,
      title: "Brand Identification",
      description:
        "Students are trained to identify the different brands of products.",
      color: "blue",
    },
    {
      icon: <ShoppingCart className="h-6 w-6" />,
      title: "Shelf Management",
      description:
        "Students are trained to pick the groceries off the shelf when a list is given.",
      color: "purple",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Data Entry & Pricing",
      description:
        "Students are trained to enter the list in Excel along with their MRPs to find the total value.",
      color: "amber",
    },
    {
      icon: <DollarSign className="h-6 w-6" />,
      title: "Money Skills",
      description:
        "Students are trained to know the value of money to improve their knowledge in money skills.",
      color: "cyan",
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: "Communication Skills",
      description:
        "Students are trained to role play to improve their communication ability.",
      color: "rose",
    },
  ];

  const successPoints = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Students Employed",
      value: "3",
      description: "Students were employed in this project",
      color: "emerald",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Training Efficiency",
      value: "90%",
      description: "Completed training program with 90% efficiency",
      color: "blue",
    },
    {
      icon: <DollarSign className="h-6 w-6" />,
      title: "Monthly Remuneration",
      value: "100%",
      description:
        "Happy to share that they are receiving monthly remuneration",
      color: "amber",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden pt-10 md:pt-0">
      {/* HERO SECTION */}
      <section className="relative pt-20 pb-12 md:py-24 lg:py-32 bg-black">
        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* BACK BUTTON */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex justify-center mb-8"
            >
              <Link
                href="/about"
                className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-emerald-400 hover:text-emerald-300 transition-all hover:bg-white/10 hover:scale-[1.03]"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                <span className="font-medium">Back to About</span>
              </Link>
            </motion.div>

            {/* PAGE HEADER */}
            <PageHeader
              heading="On-Job Training Program"
              subheading="Transforming dreams into reality through practical vocational training for special needs individuals"
              gradient
            />

            {/* IMAGE SECTION (CAROUSEL + MODAL) */}
            <div ref={imageSectionRef} className="mt-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <Card className="overflow-hidden rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
                  <CardContent className="p-0">
                    <ImageCarousel
                      images={[Image1.src, Image2.src, Image3.src]}
                      onImageClick={(src) => setModalImage(src)}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <ImageModal src={modalImage} onClose={() => setModalImage(null)} />
          </motion.div>
        </div>
      </section>

      {/* Dream Project Section */}
      {/* <section ref={dreamProjectRef} className="pb-12 md:py-16 bg-black/90">
        <div className="container px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isDreamProjectInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/30 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="p-3 rounded-full bg-gradient-to-r from-emerald-500/20 to-blue-500/20">
                      <Target className="h-8 w-8 text-emerald-400" />
                    </div>
                    <CardTitle className="text-3xl font-bold text-white text-center">
                      Our Dream Project
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-slate-300 text-lg leading-relaxed text-center">
                    This is our dream project. We have kept our first step by
                    inaugurating a small training room. But we still have a long
                    way to go to achieve our whole dream to come true.
                  </p> */}

      {/* <div className="p-6 rounded-xl bg-black/30 border border-emerald-500/20">
                    <div className="flex items-center gap-3 mb-4">
                      <GraduationCap className="h-6 w-6 text-emerald-400" />
                      <h3 className="text-xl font-bold text-white">Concept of the Project</h3>
                    </div>
                    <p className="text-slate-300">
                      Empowering pre-vocational students with practical skills for retail operations and financial independence.
                    </p>
                  </div> */}
      {/* </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section> */}

      {/* Training Points Section */}
      <section
        ref={trainingPointsRef}
        className="py-14 md:py-20 bg-slate-800/20"
      >
        <div className="container px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            {/* OVERALL CARD */}
            <Card className="bg-black/90 border border-slate-700/40 backdrop-blur-xl rounded-3xl shadow-2xl">
              <CardContent className="p-8 md:p-12">
                {/* Section Heading */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={isTrainingPointsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8 }}
                  className="text-center mb-16 space-y-6"
                >
                  <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                    Our Dream Project
                  </h1>
                  <p className="text-slate-300 text-md leading-relaxed text-center">
                    This is our dream project. We have kept our first step by
                    inaugurating a small training room. But we still have a long
                    way to go to achieve our whole dream to come true.
                  </p>
                  {/* <h2 className="text-3xl font-bold ">
                    Concept of the Project
                  </h2> */}
                </motion.div>

                {/* STACK */}
                <div className="space-y-14">
                  {trainingPoints.map((point, index) => {
                    const isLeft = index % 2 === 0;
                    const step = String(index + 1).padStart(2, "0");

                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        animate={
                          isTrainingPointsInView ? { opacity: 1, y: 0 } : {}
                        }
                        transition={{ duration: 0.6, delay: index * 0.08 }}
                        className={`relative flex ${
                          isLeft ? "justify-start" : "justify-end"
                        }`}
                      >
                        {/* STEP NUMBER OUTSIDE */}
                        <div
                          className={`absolute top-1/2 -translate-y-1/2 ${
                            isLeft
                              ? "-left-6 md:-left-10"
                              : "-right-6 md:-right-10"
                          }`}
                        >
                          <div
                            className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center
                      bg-${point.color}-500/20 border border-${point.color}-500/40
                      text-${point.color}-400 text-lg md:text-xl font-bold shadow-lg`}
                          >
                            {step}
                          </div>
                        </div>

                        {/* INNER CARD */}
                        <Card
                          className={`w-full md:w-[85%] bg-black/90 border border-${point.color}-500/30 hover:border-${point.color}-500/50 transition-all duration-300 backdrop-blur-md`}
                        >
                          <CardContent className="p-8 md:p-10 flex items-center gap-8">
                            {/* ICON */}
                            <div
                              className={`shrink-0 p-5 rounded-full bg-${point.color}-500/20 text-${point.color}-400`}
                            >
                              {point.icon}
                            </div>

                            {/* TEXT */}
                            <p className="text-slate-200 text-md leading-relaxed">
                              {point.description}
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Current Success Section */}
      <section ref={successRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isSuccessInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold mb-4">
                Current Success Stories
              </h2>
              <p className="text-slate-400 max-w-3xl mx-auto text-lg">
                Transforming training into tangible employment opportunities
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isSuccessInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <Card className="bg-black/90 border border-slate-700/40 backdrop-blur-xl rounded-3xl shadow-2xl">
                <CardContent className="p-8">
                  <p className="text-slate-300 text-lg leading-relaxed text-center mb-8">
                    As on date 3 students were employed in this project who have
                    completed their training program with 90% efficiency. Happy
                    to share that they are receiving monthly remuneration.
                  </p>

                  <div className="grid gap-6 md:grid-cols-3">
                    {successPoints.map((point, index) => (
                      <Card
                        key={index}
                        className={`bg-black/50 border-${point.color}-500/30`}
                      >
                        <CardContent className="p-6 text-center">
                          <div
                            className={`inline-flex p-4 rounded-full bg-${point.color}-500/20 mb-4`}
                          >
                            <div className={`text-${point.color}-400`}>
                              {point.icon}
                            </div>
                          </div>
                          <div className="text-3xl font-bold text-white mb-2">
                            {point.value}
                          </div>
                          <h3 className="text-lg font-semibold text-white mb-2">
                            {point.title}
                          </h3>
                          <p className="text-slate-300 text-sm">
                            {point.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <CardTitle className="text-3xl font-bold text-white text-center mt-10">
                    Our Vision for Expansion
                  </CardTitle>
                  <CardContent className="mt-3">
                    <p className="text-slate-300 text-lg leading-relaxed text-center">
                      We desire to employ more students in the same project and
                      have a broad vision to expand it in a big way.
                    </p>
                  </CardContent>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Future Vision Section */}
      {/* <section ref={visionRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isVisionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/30 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="p-3 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20">
                      <TrendingUp className="h-8 w-8 text-purple-400" />
                    </div>
                    <CardTitle className="text-3xl font-bold text-white text-center">
                      Our Vision for Expansion
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-slate-300 text-lg leading-relaxed text-center">
                    We desire to employ more students in the same project and
                    have a broad vision to expand it in a big way.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section> */}
    </div>
  );
}
