"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  Users,
  Building,
  Smartphone,
  Users2,
  ArrowLeft,
  Brain,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import Link from "next/link";
import img1 from "../../images/ChildrenDay/DSC_4172.jpg";
import img2 from "../../images/ChildrenDay/DSC_4156.jpg";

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
    },
    {
      id: 2,
      icon: <Brain className="h-8 w-8" />,
      content:
        "Children below 10 need intensive Physiotherapy, Occupational Therapy, Speech Language Therapy, Sensory Integration, Special Education, Play Therapy, Visual Motor Therapy, Music Therapy, etc. But Quantum of specific therapy depends upon their degree of disability and disorders.",
    },
    {
      id: 3,
      icon: <Building className="h-8 w-8" />,
      content:
        "To provide the above mentioned therapies under one roof in an effective way we need more space. In very short future, we wish to have a better infrastructure with the help of many good hearts.",
    },
  ];

  const additionalContent = [
    {
      id: 4,
      icon: <Briefcase className="h-8 w-8" />,
      content:
        "For Adults, wish to provide them Employment by constructing a Hypermart where all groceries, cafeteria will be set. The skills developed in the school ambience will be applied in the work place, so that all will emerge as earning members, thus their self-esteem will be enhanced & will become self – reliant.",
    },
    {
      id: 5,
      icon: <Users2 className="h-8 w-8" />,
      content:
        "The ultimate point is if they are placed in some other Organization the understanding of the people around them may be inconsistent. Hence that problem will be resolved, since all are people with special needs. As a team they will be working under the supervision of us ( the so-called normal human being ).",
    },
    {
      id: 6,
      icon: <GraduationCap className="h-8 w-8" />,
      content:
        "Recently we have designed an application software exclusively for Vruksh Vocational group special needs adults, and started using it for on job training.",
    },
    {
      id: 7,
      icon: <Smartphone className="h-8 w-8" />,
      content:
        "All the special needs adults cannot read the product name even after so many years of training. Hence we have planned to improvise the software further to make it very much friendly to all the students of vocational group.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7F5] overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative pt-20 sm:pt-20 pb-16 sm:pb-20 overflow-hidden"
        style={{ backgroundColor: COLORS.charcoal }}
      >
        <div className="container mx-auto px-4 relative z-10">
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
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>Back to About</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <PageHeader
              heading="Our Vision"
              subheading="Creating a future where every special needs individual receives customized support to become self-reliant and empowered"
              gradient={false}
            />
          </motion.div>
        </div>
      </section>

      {/* Section 1: Left Image + Right Content */}
      <section
        ref={section1Ref}
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.softWhite }}
      >
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left Column - Tall Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isSection1InView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="sticky top-24">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
                  <Image
                    src={img1}
                    alt="Vruksh's diverse student community learning together"
                    width={600}
                    height={800}
                    className="w-full h-[600px] object-cover"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 p-6 z-20"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                    }}
                  >
                    <h3
                      className="text-2xl font-bold mb-2"
                      style={{ color: COLORS.pureWhite }}
                    >
                      Comprehensive Support System
                    </h3>
                    <p style={{ color: "rgba(255, 255, 255, 0.9)" }}>
                      Serving students from 3 to 48 years with customized
                      programs
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - 4 Content Points */}
            <div className="space-y-8">
              {visionContent.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isSection1InView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="p-6 rounded-2xl border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <div className="flex items-start gap-6">
                    <div
                      className="p-4 rounded-xl flex-shrink-0"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <div style={{ color: COLORS.leafGreen }}>{item.icon}</div>
                    </div>
                    <div>
                      <p
                        className="text-md leading-relaxed"
                        style={{ color: COLORS.mutedGray }}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Left Content + Right Image */}
      <section
        ref={section2Ref}
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: `${COLORS.earthBlue}10` }}
      >
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left Column - 3 Content Points */}
            <div className="space-y-8">
              {additionalContent.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isSection2InView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="p-6 rounded-2xl border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <div className="flex items-start gap-6">
                    <div
                      className="p-4 rounded-xl flex-shrink-0"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <div style={{ color: COLORS.leafGreen }}>{item.icon}</div>
                    </div>
                    <div>
                      <p
                        className="text-md leading-relaxed"
                        style={{ color: COLORS.mutedGray }}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Column - Tall Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isSection2InView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="flex justify-center items-center sticky top-24">
                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
                  <Image
                    src={img2}
                    alt="Therapy and training sessions at Vruksh"
                    width={600}
                    height={800}
                    className="w-full h-[750px] object-cover"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 p-6 z-20"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                    }}
                  >
                    <h3
                      className="text-2xl font-bold mb-2"
                      style={{ color: COLORS.pureWhite }}
                    >
                      Vocational Training & Employment
                    </h3>
                    <p style={{ color: "rgba(255, 255, 255, 0.9)" }}>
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
      <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.charcoal }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Section Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="mb-10 text-center"
            >
              <h2
                className="text-3xl font-bold mb-3"
                style={{ color: COLORS.pureWhite }}
              >
                Support Our Vision
              </h2>
              <p className="text-lg" style={{ color: COLORS.softWhite }}>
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
              <Card
                className="border hover:border-[#1F6FDB] transition-all duration-300 shadow-xl"
                style={{
                  backgroundColor: COLORS.pureWhite,
                  borderColor: "#E5E7EB",
                }}
              >
                <CardContent className="p-6 sm:p-10 space-y-8">
                  {/* Content */}
                  <p
                    className="text-lg leading-relaxed"
                    style={{ color: COLORS.mutedGray }}
                  >
                    To make the above mentioned Dream projects turn into
                    reality, we need financial support from many{" "}
                    <span style={{ color: COLORS.charcoal, fontWeight: "500" }}>
                      Well–Wishers
                    </span>
                    . The urge is there in our hearts to do more and more for
                    people with special needs, but how?
                  </p>

                  <p
                    className="italic text-lg leading-relaxed"
                    style={{
                      color: COLORS.mutedGray,
                      backgroundColor: `${COLORS.leafGreen}10`,
                      padding: "1.5rem",
                      borderRadius: "0.75rem",
                      borderLeft: `4px solid ${COLORS.leafGreen}`,
                    }}
                  >
                    "Little drops of water make the mighty ocean." To make this
                    project a successful one, we request likeminded people to
                    integrate with us.
                  </p>

                  {/* Divider */}
                  <div
                    className="h-px"
                    style={{ backgroundColor: `${COLORS.mutedGray}30` }}
                  />

                  {/* Bank Details Card */}
                  <div
                    className="rounded-xl border p-6 sm:p-8"
                    style={{
                      backgroundColor: `${COLORS.leafGreen}5`,
                      borderColor: `${COLORS.leafGreen}20`,
                    }}
                  >
                    <h3
                      className="text-2xl font-semibold mb-6"
                      style={{ color: COLORS.deepLeafGreen }}
                    >
                      ANANDHA CHARITABLE TRUST
                    </h3>

                    <div className="grid md:grid-cols-2 gap-6 text-base">
                      <div>
                        <p className="mb-1" style={{ color: COLORS.mutedGray }}>
                          Bank & Branch
                        </p>
                        <p style={{ color: COLORS.charcoal }}>
                          Indian Overseas Bank
                          <br />
                          Madambakkam Branch
                          <br />
                          Chennai – 600 126
                        </p>
                      </div>

                      <div>
                        <p className="mb-1" style={{ color: COLORS.mutedGray }}>
                          SB Account No
                        </p>
                        <p
                          className="font-mono"
                          style={{ color: COLORS.charcoal }}
                        >
                          285201000003858
                        </p>
                      </div>

                      <div>
                        <p className="mb-1" style={{ color: COLORS.mutedGray }}>
                          IFSC Code
                        </p>
                        <p
                          className="font-mono"
                          style={{ color: COLORS.charcoal }}
                        >
                          IOBA0002852
                        </p>
                      </div>

                      <div>
                        <p className="mb-1" style={{ color: COLORS.mutedGray }}>
                          MICR Code
                        </p>
                        <p
                          className="font-mono"
                          style={{ color: COLORS.charcoal }}
                        >
                          600020202
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Note */}
                  <div
                    className="rounded-lg border p-4 text-sm"
                    style={{
                      borderColor: `${COLORS.goldenStem}30`,
                      backgroundColor: `${COLORS.goldenStem}10`,
                    }}
                  >
                    <p style={{ color: COLORS.mutedGray }}>
                      <span
                        style={{ color: COLORS.goldenStem, fontWeight: "500" }}
                      >
                        Note:
                      </span>{" "}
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

        {/* Final Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16 px-4"
        >
          <blockquote
            className="text-xl italic mb-4"
            style={{ color: COLORS.softWhite }}
          >
            "We are sure the almighty will guide us in the right direction and
            make everything fall in the right place at the right time."
          </blockquote>

          <div className="flex justify-center my-10">
            <Button
              asChild
              size="lg"
              className="group px-8 py-6 text-lg"
              style={{
                backgroundColor: COLORS.leafGreen,
                color: COLORS.pureWhite,
              }}
            >
              <a href="/donate">
                Support Our Vision
                <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
