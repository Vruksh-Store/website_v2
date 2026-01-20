"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  Users,
  BookOpen,
  Heart,
  Award,
  Target,
  Lightbulb,
  Star,
  Youtube,
  Globe,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";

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

export default function AboutPageClient() {
  const missionRef = useRef(null);
  const visionRef = useRef(null);
  const valuesRef = useRef(null);
  const approachRef = useRef(null);
  const teamRef = useRef(null);
  const impactRef = useRef(null);

  const isMissionInView = useInView(missionRef, {
    once: true,
    margin: "-100px",
  });
  const isValuesInView = useInView(valuesRef, { once: true, margin: "-100px" });
  const isApproachInView = useInView(approachRef, {
    once: true,
    margin: "-100px",
  });
  const isTeamInView = useInView(teamRef, { once: true, margin: "-100px" });
  const isImpactInView = useInView(impactRef, { once: true, margin: "-100px" });
  const isVisionInView = useInView(visionRef, { once: true, margin: "-100px" });

  const values = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Inclusive Environment",
      description:
        "Creating a welcoming space where every special child feels valued and accepted in our society.",
    },
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Personalized Learning",
      description:
        "Implementing Individualized Educational Plans tailored to each student's unique abilities.",
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Compassionate Care",
      description:
        "Nurturing special children with genuine understanding from personal experience.",
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Self-Reliance Focus",
      description:
        "Developing practical skills that enable true independence and self-sufficiency.",
    },
  ];

  const approaches = [
    {
      icon: <Target className="h-6 w-6" />,
      title: "Individual Assessment",
      description:
        "Comprehensive evaluation of each child's strengths and areas for development.",
      features: [
        "Skill-level assessment",
        "Learning style analysis",
        "Progress tracking",
      ],
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Practical Skills Training",
      description:
        "Focus on real-world skills that promote independence and future employment.",
      features: [
        "Computer skills",
        "Vocational training",
        "Life skills development",
      ],
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Family Partnership",
      description:
        "Collaborative approach involving parents and caregivers in the learning process.",
      features: [
        "Parent consultation",
        "Home reinforcement",
        "Regular communication",
      ],
    },
  ];

  const team = [
    {
      name: "Mrs. Shanthi Ramesh",
      role: "Founder & Director",
      image: "/placeholder.svg?height=300&width=300",
      bio: "A dedicated educator and parent of a special child, bringing deep understanding and compassion to our mission.",
    },
    {
      name: "Our Volunteer Team",
      role: "Educators & Supporters",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Passionate volunteers who contribute their time and skills to uplift special children in our community.",
    },
  ];

  const impactStats = [
    {
      number: "50+",
      label: "Students Supported",
      icon: <Users className="h-6 w-6" />,
    },
    {
      number: "14+",
      label: "Years of Service",
      icon: <Star className="h-6 w-6" />,
    },
    { number: "20+", label: "Staff Members", icon: <Heart className="h-6 w-6" /> },
    {
      number: "100%",
      label: "Percentage of income generating members in vocational category",
      icon: <Award className="h-6 w-6" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7F5] overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative pt-20 pb-16 sm:pb-20 overflow-hidden"
        style={{ backgroundColor: COLORS.charcoal }}
      >
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <PageHeader
              heading="About Vruksh Special School"
              subheading="Empowering special children through quality education, compassionate care, and practical skill development for a self-reliant future."
              gradient={false}
            />
          </motion.div>
        </div>
      </section>

      {/* About Vruksh - Basic Info Section */}
      <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.softWhite }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="text-center mb-10">
              <h2
                className="text-3xl font-bold mb-4"
                style={{ color: COLORS.deepLeafGreen }}
              >
                About Vruksh Special School
              </h2>
              <p
                className="max-w-3xl mx-auto text-lg"
                style={{ color: COLORS.mutedGray }}
              >
                VRUKSH is a beacon of hope and support for people with special needs since 2011
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Left Column: About and Trust Info */}
              <Card
                className="border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg"
                style={{
                  backgroundColor: COLORS.pureWhite,
                  borderColor: "#E5E7EB",
                }}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="p-2 rounded-full"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <BookOpen
                        className="h-5 w-5"
                        style={{ color: COLORS.leafGreen }}
                      />
                    </div>
                    <CardTitle style={{ color: COLORS.deepLeafGreen }}>
                      Our Foundation
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p
                    className="leading-relaxed"
                    style={{ color: COLORS.mutedGray }}
                  >
                    VRUKSH A SCHOOL FOR SPECIAL CHILDREN is functioning under
                    Anandha Charitable Trust. Vruksh is a Special School
                    rendering services successfully since 2011 to the people
                    with special needs in various aspects.
                  </p>

                  <div
                    className="p-4 rounded-lg border"
                    style={{
                      backgroundColor: `${COLORS.leafGreen}10`,
                      borderColor: `${COLORS.leafGreen}20`,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Award
                        className="h-5 w-5"
                        style={{ color: COLORS.leafGreen }}
                      />
                      <h4
                        className="font-medium"
                        style={{ color: COLORS.deepLeafGreen }}
                      >
                        Certifications
                      </h4>
                    </div>
                    <p className="text-sm" style={{ color: COLORS.mutedGray }}>
                      Anandha Charitable Trust is an 80G and CSR certified
                      institution
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Right Column: Contact Information */}
              <Card
                className="border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg"
                style={{
                  // backgroundColor: COLORS.pureWhite,
                  backgroundColor: COLORS.goldenStem,
                  borderColor: "#E5E7EB",
                }}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="p-2 rounded-full"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      {/* <MapPin
                        className="h-5 w-5"
                        style={{ color: COLORS.leafGreen }}
                      /> */}
                    </div>
                    {/* <CardTitle style={{ color: COLORS.deepLeafGreen }}>
                      Contact & Location
                    </CardTitle> */}
                  </div>
                </CardHeader>
                {/* <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="h-5 w-5 mt-0.5 flex-shrink-0"
                        style={{ color: COLORS.leafGreen }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: COLORS.mutedGray }}
                      >
                        Plot No.12, 3rd Street, Shanthinikethan Colony,
                        <br />
                        Madambakkam, Chennai – 600126
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone
                        className="h-5 w-5"
                        style={{ color: COLORS.leafGreen }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: COLORS.mutedGray }}
                      >
                        9444487829 / 9445326187
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail
                        className="h-5 w-5"
                        style={{ color: COLORS.leafGreen }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: COLORS.mutedGray }}
                      >
                        vrukshspecialschool@gmail.com / shannesh@gmail.com
                      </span>
                    </div>
                  </div>

                  <div
                    className="pt-4 border-t"
                    style={{ borderColor: `${COLORS.mutedGray}20` }}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Globe
                          className="h-5 w-5"
                          style={{ color: COLORS.leafGreen }}
                        />
                        <a
                          href="https://vrukshspecialschool.org"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm hover:underline"
                          style={{ color: COLORS.mutedGray }}
                        >
                          vrukshspecialschool.org
                        </a>
                      </div>
                      <div className="flex items-center gap-3">
                        <Youtube
                          className="h-5 w-5"
                          style={{ color: COLORS.leafGreen }}
                        />
                        <a
                          href="https://www.youtube.com/@vrukshspecialschool"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm hover:underline"
                          style={{ color: COLORS.mutedGray }}
                        >
                          youtube.com/@vrukshspecialschool
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent> */}
              </Card>
            </div>

            {/* Quick Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6"
            >
              {[
                { value: "2011", label: "Year Founded" },
                { value: "80G", label: "Certified Trust" },
                { value: "CSR", label: "Approved" },
                { value: "14+", label: "Years of Service" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 rounded-lg border"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <div
                    className="text-2xl font-bold"
                    style={{ color: COLORS.deepLeafGreen }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-sm mt-1"
                    style={{ color: COLORS.mutedGray }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section
        ref={missionRef}
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: `${COLORS.earthBlue}10` }}
      >
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2
                className="text-3xl font-bold mb-6"
                style={{ color: COLORS.deepLeafGreen }}
              >
                Our Mission
              </h2>

              <p
                className="text-lg leading-relaxed mb-6"
                style={{ color: COLORS.mutedGray }}
              >
                {/* To provide viable, quality education to special children that
                makes them self-reliant and ensures they can earn a livelihood,
                making their lives on par with other children. */}
                Vruksh consists of all type of Students who are different and unique in their degree of physical and intellectual capabilities and neurodiversity. Moreover it is an heterogeneous group with respect to age. Vruksh is right now serving from 3 years old child to 48 years old adult. As their needs are different, we need variety of material to teach them and also to provide therapy. Hence it is a must to incorporate customized program for each student as per their need to bring a visible progress in them.
              </p>

              <p
                className="leading-relaxed mb-6"
                style={{ color: COLORS.mutedGray }}
              >
                {/* In a world where education is increasingly commercialized and
                focused on typical children, we stand as advocates for those
                with special needs who are often left behind. */}
                Children below 10 need intensive Physiotherapy, Occupational Therapy, Speech Language Therapy, Sensory Integration, Special Education, Play Therapy, Visual Motor Therapy, Music Therapy, etc. But Quantum of specific therapy depends upon their degree of disability and disorders. 
              </p>

              <p className="leading-relaxed mb-6" style={{ color: COLORS.mutedGray }}>
                To provide the above mentioned therapies under one roof in an effective way we need more space. In very short future, we wish to have a better infrastructure with the help of many good hearts.</p>

              <a
                href="/mission"
                className="font-medium underline mb-8 inline-block"
                style={{ color: COLORS.leafGreen }}
              >
                Read More
              </a>

              <div
                className="border-l-4 pl-6 italic mb-8 py-4 rounded-r-lg"
                style={{
                  borderColor: COLORS.leafGreen,
                  backgroundColor: `${COLORS.leafGreen}10`,
                  color: COLORS.mutedGray,
                }}
              >
                "Education is the most powerful weapon which you can use to
                change the world - especially for special children."
              </div>

              <Button
                asChild
                className="group"
                style={{
                  backgroundColor: COLORS.leafGreen,
                  color: COLORS.pureWhite,
                }}
              >
                <a href="/programs">
                  Explore Our Programs
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div
                className="absolute -inset-4 rounded-xl -z-10"
                style={{ backgroundColor: `${COLORS.leafGreen}10` }}
              ></div>
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Special children learning at our school"
                width={600}
                height={500}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section
        ref={visionRef}
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.softWhite }}
      >
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isVisionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <div
                className="absolute -inset-4 rounded-xl -z-10"
                style={{ backgroundColor: `${COLORS.leafGreen}10` }}
              ></div>
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Vision for special children's future"
                width={600}
                height={500}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isVisionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <h2
                className="text-3xl font-bold mb-6"
                style={{ color: COLORS.deepLeafGreen }}
              >
                Our Vision
              </h2>

              <p
                className="text-lg leading-relaxed mb-6"
                style={{ color: COLORS.mutedGray }}
              >
                {/* To build a world where every special child receives equal
                opportunities for education, growth, and self-reliance,
                empowering them to lead dignified and fulfilling lives as valued
                members of society. */}

                As the saying “Every child is unique” goes , here at VRUKSH, we have a heterogenous population in terms of their age, physical and intellectual capabilities and neurodiversity.  
              </p>

              <p
                className="leading-relaxed mb-6"
                style={{ color: COLORS.mutedGray }}
              >
                We envision a future where every child with special needs achieves their full potential, finds joy and contributes meaningfully to the society. And we at Vruksh strive to widen our horizons to provide them with the resources and opportunities that they need.
              </p>

              <a
                href="/vision"
                className="font-medium underline mb-8 inline-block"
                style={{ color: COLORS.leafGreen }}
              >
                Read More
              </a>

              <div
                className="border-l-4 pl-6 italic mb-8 py-4 rounded-r-lg"
                style={{
                  borderColor: COLORS.leafGreen,
                  backgroundColor: `${COLORS.leafGreen}10`,
                  color: COLORS.mutedGray,
                }}
              >
                "The only limit to our realization of tomorrow will be our
                doubts of today. Let us move forward with strong and active
                faith in every child's potential."
              </div>

              <Button
                asChild
                className="group"
                style={{
                  backgroundColor: COLORS.leafGreen,
                  color: COLORS.pureWhite,
                }}
              >
                <a href="/programs">
                  Discover Our Approach
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section
        ref={impactRef}
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: `${COLORS.earthBlue}10` }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isImpactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl font-bold mb-6"
              style={{ color: COLORS.deepLeafGreen }}
            >
              Our Impact
            </h2>
            <p
              className="max-w-2xl mx-auto text-lg"
              style={{ color: COLORS.mutedGray }}
            >
              Making a meaningful difference in the lives of special children
              and their families.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {impactStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isImpactInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card
                  className="text-center border hover:border-[#1F6FDB] transition-all duration-300"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <CardContent className="p-6">
                    <div
                      className="mx-auto p-3 rounded-full w-fit mb-4"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <div style={{ color: COLORS.leafGreen }}>{stat.icon}</div>
                    </div>
                    <div
                      className="text-3xl font-bold mb-2"
                      style={{ color: COLORS.deepLeafGreen }}
                    >
                      {stat.number}
                    </div>
                    <div style={{ color: COLORS.mutedGray }}>{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      {/* <section
        ref={valuesRef}
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.softWhite }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl font-bold mb-6"
              style={{ color: COLORS.deepLeafGreen }}
            >
              Our Core Values
            </h2>
            <p
              className="max-w-2xl mx-auto text-lg"
              style={{ color: COLORS.mutedGray }}
            >
              These principles guide our every action in serving special
              children and creating a more inclusive society.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card
                  className="border hover:border-[#1F6FDB] transition-all duration-300 h-full group shadow-lg"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <CardHeader className="text-center">
                    <div
                      className="mx-auto p-3 rounded-full w-fit group-hover:bg-opacity-40 transition-colors"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <div style={{ color: COLORS.leafGreen }}>
                        {value.icon}
                      </div>
                    </div>
                    <CardTitle
                      className="text-xl"
                      style={{ color: COLORS.charcoal }}
                    >
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p style={{ color: COLORS.mutedGray }}>
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Approach Section */}
      {/* <section
        ref={approachRef}
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: `${COLORS.earthBlue}10` }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isApproachInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl font-bold mb-6"
              style={{ color: COLORS.deepLeafGreen }}
            >
              Our Unique Approach
            </h2>
            <p
              className="max-w-2xl mx-auto text-lg"
              style={{ color: COLORS.mutedGray }}
            >
              We employ a practical, results-oriented approach focused on
              developing real-world skills for independent living.
            </p>
          </motion.div>
          <div className="grid gap-8 lg:grid-cols-3">
            {approaches.map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isApproachInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Card
                  className="border hover:border-[#1F6FDB] transition-all duration-300 h-full shadow-lg"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="p-2 rounded-full"
                        style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                      >
                        <div style={{ color: COLORS.leafGreen }}>
                          {approach.icon}
                        </div>
                      </div>
                      <CardTitle style={{ color: COLORS.deepLeafGreen }}>
                        {approach.title}
                      </CardTitle>
                    </div>
                    <p style={{ color: COLORS.mutedGray }}>
                      {approach.description}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {approach.features.map((feature, i) => (
                        <li className="flex items-start gap-2" key={i}>
                          <CheckCircle2
                            className="h-5 w-5 mt-0.5 flex-shrink-0"
                            style={{ color: COLORS.leafGreen }}
                          />
                          <span style={{ color: COLORS.mutedGray }}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Why Special School Section */}
      {/* <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.softWhite }}
      >
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-xl -z-10"
                style={{ backgroundColor: `${COLORS.leafGreen}10` }}
              ></div>
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Vruksh Special School environment"
                width={600}
                height={500}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2
                className="text-3xl font-bold mb-6"
                style={{ color: COLORS.deepLeafGreen }}
              >
                Why Vruksh Special School?
              </h2>
              <div className="space-y-4 mb-6">
                <p
                  className="leading-relaxed"
                  style={{ color: COLORS.mutedGray }}
                >
                  In a generation where education commercialization has taken
                  enormous proportions, typical children get priority while
                  special children are often left behind.
                </p>
                <p
                  className="leading-relaxed"
                  style={{ color: COLORS.mutedGray }}
                >
                  We exist to ensure special children aren't left behind in the
                  race for success, with uncompromising commitment as our
                  hallmark.
                </p>
              </div>
              <Card
                className="border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg"
                style={{
                  backgroundColor: COLORS.pureWhite,
                  borderColor: "#E5E7EB",
                }}
              >
                <CardHeader className="flex flex-row items-start gap-4">
                  <div
                    className="p-2 rounded-full w-fit"
                    style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                  >
                    <Heart
                      className="h-5 w-5"
                      style={{ color: COLORS.leafGreen }}
                    />
                  </div>
                  <div>
                    <CardTitle style={{ color: COLORS.deepLeafGreen }}>
                      Our Founding Story
                    </CardTitle>
                    <p className="mt-2" style={{ color: COLORS.mutedGray }}>
                      Our school was born from Mrs. Shanthi Ramesh's personal
                      experience as a parent of a special child and her desire
                      to create meaningful change. This gives her unique insight
                      into both the children's and caregivers' challenges.
                    </p>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section> */}

      {/* Team Section */}
      <section
        ref={teamRef}
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: `${COLORS.earthBlue}10` }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl font-bold mb-6"
              style={{ color: COLORS.deepLeafGreen }}
            >
              Our Dedicated Team
            </h2>
            <p
              className="max-w-2xl mx-auto text-lg"
              style={{ color: COLORS.mutedGray }}
            >
              Meet the compassionate individuals committed to making a
              difference in the lives of special children.
            </p>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Card
                  className="border hover:border-[#1F6FDB] transition-all duration-300 overflow-hidden shadow-lg"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <div className="relative h-64">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle
                      className="text-xl"
                      style={{ color: COLORS.charcoal }}
                    >
                      {member.name}
                    </CardTitle>
                    <p
                      className="font-medium"
                      style={{ color: COLORS.leafGreen }}
                    >
                      {member.role}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p style={{ color: COLORS.mutedGray }}>{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.charcoal }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6">
            <h2
              className="text-3xl font-bold"
              style={{ color: COLORS.pureWhite }}
            >
              Join Our Mission
            </h2>
            <p
              className="max-w-2xl mx-auto text-lg"
              style={{ color: COLORS.softWhite }}
            >
              Together, we can create educational opportunities that transform
              lives and promote an equality-based society.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="group"
                style={{
                  backgroundColor: COLORS.leafGreen,
                  color: COLORS.pureWhite,
                }}
              >
                <a href="/donate">
                  Support Our Cause
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                style={{
                  borderColor: COLORS.deepLeafGreen,
                  color: COLORS.deepLeafGreen,
                  backgroundColor: COLORS.pureWhite,
                }}
              >
                <a href="/contact">Get Involved</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
