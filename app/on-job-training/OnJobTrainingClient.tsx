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
  MessageSquare,
  Award,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import Image1 from "../../images/DSC06050.jpg";
import Image2 from "../../images/DSC06051.jpg";
import Image3 from "../../images/DSC06052.jpg";

// Color palette constants for consistency
const COLORS = {
  leafGreen: "#2FB344",
  deepLeafGreen: "#1F8A35",
  earthBlue: "#1F6FDB",
  oceanBlue: "#0B4FA8",
  woodBrown: "#7A4A1E",
  goldenStem: "#E3A008",
  charcoal: "#1C1C1C",
  mutedGray: "#6B7280",
  softWhite: "#F4F7F5",
  pureWhite: "#FFFFFF",
};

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
        className="absolute left-4 top-1/2 -translate-y-1/2 px-3 py-2 rounded-full text-white hover:bg-white/20 transition-colors"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.4)",
        }}
      >
        ‹
      </button>

      {/* Right */}
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 px-3 py-2 rounded-full text-white hover:bg-white/20 transition-colors"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.4)",
        }}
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
    },
    {
      icon: <Layers className="h-6 w-6" />,
      title: "Brand Identification",
      description:
        "Students are trained to identify the different brands of products.",
    },
    {
      icon: <ShoppingCart className="h-6 w-6" />,
      title: "Shelf Management",
      description:
        "Students are trained to pick the groceries off the shelf when a list is given.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Data Entry & Pricing",
      description:
        "Students are trained to enter the list in Excel along with their MRPs to find the total value.",
    },
    {
      icon: <DollarSign className="h-6 w-6" />,
      title: "Money Skills",
      description:
        "Students are trained to know the value of money to improve their knowledge in money skills.",
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: "Communication Skills",
      description:
        "Students are trained to role play to improve their communication ability.",
    },
  ];

  const successPoints = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Students Employed",
      value: "3",
      description: "Students were employed in this project",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Training Efficiency",
      value: "90%",
      description: "Completed training program with 90% efficiency",
    },
    {
      icon: <DollarSign className="h-6 w-6" />,
      title: "Monthly Remuneration",
      value: "100%",
      description:
        "Happy to share that they are receiving monthly remuneration",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7F5] overflow-hidden">
      {/* HERO SECTION */}
      <section
        className="relative pt-20 sm:pt-20 pb-16 sm:pb-20 overflow-hidden"
        style={{ backgroundColor: COLORS.charcoal }}
      >
        <div className="container mx-auto px-4 relative z-10">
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
                className="group flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderColor: "rgba(255, 255, 255, 0.2)",
                  color: COLORS.pureWhite,
                }}
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                <span>Back to About</span>
              </Link>
            </motion.div>

            {/* PAGE HEADER */}
            <PageHeader
              heading="On-Job Training Program"
              subheading="Transforming dreams into reality through practical vocational training for special needs individuals"
              gradient={false}
            />

            {/* IMAGE SECTION (CAROUSEL + MODAL) */}
            <div ref={imageSectionRef} className="mt-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <Card
                  className="overflow-hidden rounded-3xl shadow-2xl"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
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

      {/* Training Points Section */}
      <section
        ref={trainingPointsRef}
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.softWhite }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* OVERALL CARD */}
            <Card
              className="rounded-3xl shadow-2xl"
              style={{
                backgroundColor: COLORS.pureWhite,
                borderColor: "#E5E7EB",
              }}
            >
              <CardContent className="p-6 sm:p-8 md:p-12">
                {/* Section Heading */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={isTrainingPointsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8 }}
                  className="text-center mb-12 sm:mb-16 space-y-6"
                >
                  <h1
                    className="text-3xl md:text-4xl font-bold"
                    style={{ color: COLORS.deepLeafGreen }}
                  >
                    Our Dream Project
                  </h1>
                  <p
                    className="text-md leading-relaxed text-center"
                    style={{ color: COLORS.mutedGray }}
                  >
                    This is our dream project. We have kept our first step by
                    inaugurating a small training room. But we still have a long
                    way to go to achieve our whole dream to come true.
                  </p>
                </motion.div>

                {/* STACK */}
                <div className="space-y-12 sm:space-y-14">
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
                            className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-lg"
                            style={{
                              backgroundColor: `${COLORS.leafGreen}20`,
                              border: `1px solid ${COLORS.leafGreen}40`,
                              color: COLORS.leafGreen,
                            }}
                          >
                            <span className="text-lg md:text-xl font-bold">
                              {step}
                            </span>
                          </div>
                        </div>

                        {/* INNER CARD */}
                        <Card
                          className="w-full md:w-[85%] border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg"
                          style={{
                            backgroundColor: COLORS.pureWhite,
                            borderColor: "#E5E7EB",
                          }}
                        >
                          <CardContent className="p-6 sm:p-8 md:p-10 flex items-center gap-6 sm:gap-8">
                            {/* ICON */}
                            <div
                              className="shrink-0 p-4 sm:p-5 rounded-full"
                              style={{
                                backgroundColor: `${COLORS.leafGreen}20`,
                                color: COLORS.leafGreen,
                              }}
                            >
                              {point.icon}
                            </div>

                            {/* TEXT */}
                            <p
                              className="text-md leading-relaxed"
                              style={{ color: COLORS.mutedGray }}
                            >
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
      <section
        ref={successRef}
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: `${COLORS.charcoal}` }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isSuccessInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{ color: COLORS.pureWhite }}
              >
                Current Success Stories
              </h2>
              <p
                className="max-w-3xl mx-auto text-lg"
                style={{ color: COLORS.softWhite }}
              >
                Transforming training into tangible employment opportunities
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isSuccessInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <Card
                className="rounded-3xl shadow-2xl"
                style={{
                  backgroundColor: COLORS.pureWhite,
                  borderColor: "#E5E7EB",
                }}
              >
                <CardContent className="p-6 sm:p-8">
                  <p
                    className="text-lg leading-relaxed text-center mb-8"
                    style={{ color: COLORS.mutedGray }}
                  >
                    As on date 3 students were employed in this project who have
                    completed their training program with 90% efficiency. Happy
                    to share that they are receiving monthly remuneration.
                  </p>

                  <div className="grid gap-6 md:grid-cols-3">
                    {successPoints.map((point, index) => (
                      <Card
                        key={index}
                        className="border shadow-lg"
                        style={{
                          backgroundColor: COLORS.pureWhite,
                          borderColor: "#E5E7EB",
                        }}
                      >
                        <CardContent className="p-6 text-center">
                          <div
                            className="inline-flex p-4 rounded-full mb-4"
                            style={{
                              backgroundColor: `${COLORS.leafGreen}20`,
                            }}
                          >
                            <div style={{ color: COLORS.leafGreen }}>
                              {point.icon}
                            </div>
                          </div>
                          <div
                            className="text-3xl font-bold mb-2"
                            style={{ color: COLORS.deepLeafGreen }}
                          >
                            {point.value}
                          </div>
                          <h3
                            className="text-lg font-semibold mb-2"
                            style={{ color: COLORS.charcoal }}
                          >
                            {point.title}
                          </h3>
                          <p
                            className="text-sm"
                            style={{ color: COLORS.mutedGray }}
                          >
                            {point.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <CardTitle
                    className="text-3xl font-bold text-center mt-8 sm:mt-10"
                    style={{ color: COLORS.deepLeafGreen }}
                  >
                    Our Vision for Expansion
                  </CardTitle>
                  <CardContent className="mt-3">
                    <p
                      className="text-lg leading-relaxed text-center"
                      style={{ color: COLORS.mutedGray }}
                    >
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
    </div>
  );
}
