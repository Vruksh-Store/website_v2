"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Play,
  Heart,
  Sparkles,
  ChevronRight,
  Star,
  Quote,
  Award,
  Users,
  BookOpen,
  Target,
  Calendar,
  MapPin,
  Clock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import homeContent from "@/components/content/homeContent";
import Carousal from "@/components/carousal";
import SpecialImage from "../images/DSC06050.jpg";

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

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "200%"]);

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      {/* Hero Section with Parallax */}
      <section
        className="relative min-h-screen flex items-center justify-center pt-10 sm:pt-0"
        style={{ backgroundColor: COLORS.charcoal }}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            {/* LEFT SIDE CONTENT */}
            <div className="flex-1">
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 text-center"
                style={{ color: COLORS.pureWhite }}
              >
                {homeContent.hero.title.part1}
                <br />
                <span className="text-center">
                  {homeContent.hero.title.part2}
                </span>
              </h1>

              <p
                className="text-lg sm:text-xl mb-6 sm:mb-8 max-w-xl mx-auto text-center"
                style={{ color: "rgba(255, 255, 255, 0.9)" }}
              >
                {homeContent.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8 sm:mb-12 justify-center">
                <Button
                  className="text-lg px-6 sm:px-8 py-4 group"
                  style={{
                    backgroundColor: COLORS.leafGreen,
                    color: COLORS.pureWhite,
                  }}
                >
                  {homeContent.hero.primaryButton.text}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  variant="outline"
                  className="text-lg px-6 sm:px-8 py-4 group"
                  onClick={() =>
                    window.open(
                      "https://www.youtube.com/@vrukshspecialschool",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                  style={{
                    borderColor: COLORS.pureWhite,
                    color: COLORS.pureWhite,
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  {homeContent.hero.secondaryButton.text}
                </Button>
              </div>
            </div>
            <div className="flex-1 w-full mt-8 md:mt-0">
              {/* RIGHT SIDE - 5 IMAGE CAROUSEL */}
              <Carousal />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* Programs Section with Horizontal Scroll */}
      <ProgramsSection />

      {/* Impact Section */}
      <ImpactSection />

      {/* Achievements Section */}
      {/* <AchievementsSection /> */}

      {/* Testimonials Carousel */}
      <TestimonialsSection />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}

// About Section Component
function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: COLORS.softWhite }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6"
            style={{ color: COLORS.deepLeafGreen }}
          >
            {homeContent.about.title}
          </h2>
          <p
            className="text-lg sm:text-xl max-w-4xl mx-auto leading-relaxed px-4"
            style={{ color: COLORS.mutedGray }}
          >
            {homeContent.about.description}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {homeContent.about.features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card
                className="border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg group h-full"
                style={{
                  backgroundColor: COLORS.pureWhite,
                  borderColor: "#E5E7EB",
                }}
              >
                <CardContent className="p-6 sm:p-8 text-center">
                  <div
                    className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-4 sm:mb-6 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{
                      backgroundColor: `${COLORS.leafGreen}20`,
                      color: COLORS.leafGreen,
                    }}
                  >
                    <feature.icon className="w-6 sm:w-8 h-6 sm:h-8" />
                  </div>
                  <h3
                    className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4"
                    style={{ color: COLORS.deepLeafGreen }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="leading-relaxed text-sm sm:text-base"
                    style={{ color: COLORS.mutedGray }}
                  >
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// New Features Section
function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: `${COLORS.charcoal}` }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6"
            style={{ color: COLORS.pureWhite }}
          >
            What Makes Us Special
          </h2>
          <p
            className="text-lg sm:text-xl max-w-4xl mx-auto px-4"
            style={{ color: COLORS.softWhite }}
          >
            Discover the unique features that set Vruksh apart in special
            education
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            {homeContent.features.map((feature, index) => (
              <div key={index} className="flex gap-4 sm:gap-6">
                <div
                  className="w-12 sm:w-16 h-12 sm:h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: `${COLORS.pureWhite}`,
                    color: COLORS.leafGreen,
                  }}
                >
                  <feature.icon className="w-6 sm:w-8 h-6 sm:h-8" />
                </div>
                <div>
                  <h3
                    className="text-lg sm:text-xl font-semibold mb-2"
                    style={{ color: COLORS.pureWhite }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="leading-relaxed text-sm sm:text-base"
                    style={{ color: COLORS.softWhite }}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div
              className="absolute inset-0 rounded-3xl blur-xl"
              style={{ backgroundColor: `${COLORS.leafGreen}20` }}
            ></div>
            <div
              className="relative rounded-3xl overflow-hidden shadow-xl"
              style={{ border: `1px solid ${COLORS.mutedGray}20` }}
            >
              <Image
                src={SpecialImage}
                alt="Special education features"
                width={600}
                height={500}
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Programs Section with Better Responsiveness
function ProgramsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: COLORS.softWhite }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6"
            style={{ color: COLORS.deepLeafGreen }}
          >
            {homeContent.programs.title}
          </h2>
          <p
            className="text-lg sm:text-xl max-w-4xl mx-auto px-4"
            style={{ color: COLORS.mutedGray }}
          >
            {homeContent.programs.description}
          </p>
        </motion.div>

        {/* Mobile: Stack vertically, Desktop: Horizontal scroll */}
        <div className="block lg:hidden">
          <div className="grid gap-6 sm:gap-8">
            {homeContent.programs.items.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <ProgramCard program={program} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Desktop: Horizontal scroll */}
        <div className="hidden lg:block">
          <div className="horizontal-scroll gap-8 pb-4">
            {homeContent.programs.items.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 100 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="horizontal-scroll-item w-80 flex-shrink-0"
              >
                <ProgramCard program={program} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Program Card Component
function ProgramCard({ program }: { program: any }) {
  return (
    <Card
      className="border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg group h-full"
      style={{
        backgroundColor: COLORS.pureWhite,
        borderColor: "#E5E7EB",
      }}
    >
      <div className="relative overflow-hidden rounded-t-lg">
        <Image
          src={program.image.src || "/placeholder.svg"}
          alt={program.image.alt}
          width={320}
          height={200}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4">
          <div
            className="w-10 sm:w-12 h-10 sm:h-12 rounded-full flex items-center justify-center"
            style={{
              background: `linear-gradient(to right, ${COLORS.leafGreen}, ${COLORS.deepLeafGreen})`,
            }}
          >
            <program.icon className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
          </div>
        </div>
      </div>

      <CardContent className="p-4 sm:p-6">
        <h3
          className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3"
          style={{ color: COLORS.deepLeafGreen }}
        >
          {program.title}
        </h3>
        <p
          className="mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base"
          style={{ color: COLORS.mutedGray }}
        >
          {program.description}
        </p>
        <ul className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
          {program.features.map((feature: string, idx: number) => (
            <li
              key={idx}
              className="flex items-center text-xs sm:text-sm"
              style={{ color: COLORS.mutedGray }}
            >
              <ChevronRight
                className="w-3 sm:w-4 h-3 sm:h-4 mr-2"
                style={{ color: COLORS.leafGreen }}
              />
              {feature}
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          className="w-full text-sm sm:text-base"
          style={{
            borderColor: COLORS.deepLeafGreen,
            color: COLORS.deepLeafGreen,
            backgroundColor: COLORS.pureWhite,
          }}
        >
          Learn More
        </Button>
      </CardContent>
    </Card>
  );
}

// Impact Section
function ImpactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: `${COLORS.charcoal}` }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6"
            style={{ color: COLORS.pureWhite }}
          >
            {homeContent.impact.title}
          </h2>
          <p
            className="text-lg sm:text-xl max-w-4xl mx-auto px-4"
            style={{ color: COLORS.softWhite }}
          >
            {homeContent.impact.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {homeContent.impact.metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center"
            >
              <div
                className="w-16 sm:w-20 h-16 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: `${COLORS.pureWhite}`,
                }}
              >
                <metric.icon
                  className="w-8 sm:w-10 h-8 sm:h-10"
                  style={{ color: COLORS.leafGreen }}
                />
              </div>
              <div
                className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2"
                style={{ color: COLORS.pureWhite }}
              >
                {metric.value}
              </div>
              <div
                className="text-sm sm:text-base"
                style={{ color: COLORS.softWhite }}
              >
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// New Achievements Section
function AchievementsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: COLORS.softWhite }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6"
            style={{ color: COLORS.deepLeafGreen }}
          >
            Our Achievements
          </h2>
          <p
            className="text-lg sm:text-xl max-w-4xl mx-auto px-4"
            style={{ color: COLORS.mutedGray }}
          >
            Recognition and milestones that reflect our commitment to excellence
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {homeContent.achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card
                className="border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg text-center group h-full"
                style={{
                  backgroundColor: COLORS.pureWhite,
                  borderColor: "#E5E7EB",
                }}
              >
                <CardContent className="p-6 sm:p-8">
                  <div
                    className="w-16 sm:w-20 h-16 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: `${COLORS.leafGreen}20`,
                    }}
                  >
                    <Award
                      className="w-8 sm:w-10 h-8 sm:h-10"
                      style={{ color: COLORS.leafGreen }}
                    />
                  </div>
                  <h3
                    className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3"
                    style={{ color: COLORS.deepLeafGreen }}
                  >
                    {achievement.title}
                  </h3>
                  <p
                    className="text-sm sm:text-base leading-relaxed"
                    style={{ color: COLORS.mutedGray }}
                  >
                    {achievement.description}
                  </p>
                  <div
                    className="font-semibold mt-3 sm:mt-4 text-sm sm:text-base"
                    style={{ color: COLORS.leafGreen }}
                  >
                    {achievement.year}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Carousel Section
function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: `${COLORS.softWhite}` }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6"
            style={{ color: COLORS.leafGreen }}
          >
            {homeContent.testimonials.title}
          </h2>
          <p
            className="text-lg sm:text-xl max-w-4xl mx-auto px-4"
            style={{ color: COLORS.mutedGray }}
          >
            {homeContent.testimonials.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          <Carousel
            className="w-full"
            opts={{
              align: "start",
              loop: true,
              dragFree: true,
              containScroll: "trimSnaps",
            }}
          >
            <CarouselContent className="-ml-1 md:-ml-4">
              {homeContent.testimonials.items.map((testimonial, index) => (
                <CarouselItem
                  key={index}
                  className="pl-1 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <Card
                    className="border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg group h-full"
                    style={{
                      backgroundColor: COLORS.pureWhite,
                      borderColor: "#E5E7EB",
                    }}
                  >
                    <CardContent className="p-6 sm:p-8">
                      <Quote
                        className="w-6 sm:w-8 h-6 sm:h-8 mb-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                      <p
                        className="mb-4 sm:mb-6 leading-relaxed italic text-sm sm:text-base"
                        style={{ color: COLORS.mutedGray }}
                      >
                        "{testimonial.quote}"
                      </p>

                      <div className="flex items-center gap-3 sm:gap-4">
                        <div
                          className="w-10 sm:w-12 h-10 sm:h-12 rounded-full flex items-center justify-center"
                          style={{
                            backgroundColor: `${COLORS.leafGreen}20`,
                          }}
                        >
                          <span
                            className="font-semibold text-sm sm:text-base"
                            style={{ color: COLORS.leafGreen }}
                          >
                            {testimonial.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div
                            className="font-semibold text-sm sm:text-base"
                            style={{ color: COLORS.charcoal }}
                          >
                            {testimonial.name}
                          </div>
                          <div
                            className="text-xs sm:text-sm"
                            style={{ color: COLORS.mutedGray }}
                          >
                            {testimonial.role}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-1 mt-3 sm:mt-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3 sm:w-4 h-3 sm:h-4"
                            style={{
                              color: COLORS.goldenStem,
                              fill: COLORS.goldenStem,
                            }}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Mobile Navigation Buttons */}
            <div className="sm:hidden flex justify-center gap-4 mt-6">
              <CarouselPrevious
                className="relative left-0 transform-none"
                style={{
                  backgroundColor: COLORS.pureWhite,
                  borderColor: "#E5E7EB",
                  color: COLORS.mutedGray,
                }}
              />
              <CarouselNext
                className="relative right-0 transform-none"
                style={{
                  backgroundColor: COLORS.pureWhite,
                  borderColor: "#E5E7EB",
                  color: COLORS.mutedGray,
                }}
              />
            </div>

            {/* Desktop Navigation Buttons */}
            <CarouselPrevious
              className="hidden sm:flex -left-12"
              style={{
                backgroundColor: COLORS.pureWhite,
                borderColor: "#E5E7EB",
                color: COLORS.mutedGray,
              }}
            />
            <CarouselNext
              className="hidden sm:flex -right-12"
              style={{
                backgroundColor: COLORS.pureWhite,
                borderColor: "#E5E7EB",
                color: COLORS.mutedGray,
              }}
            />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: COLORS.charcoal }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6"
            style={{ color: COLORS.pureWhite }}
          >
            {homeContent.cta.title}
          </h2>
          <p
            className="text-lg sm:text-xl mb-6 sm:mb-8 leading-relaxed px-4"
            style={{ color: COLORS.softWhite }}
          >
            {homeContent.cta.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
            <Button
              className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 group w-full sm:w-auto"
              style={{
                backgroundColor: COLORS.pureWhite,
                color: COLORS.leafGreen,
              }}
            >
              {homeContent.cta.primaryButton.text}
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              variant="outline"
              className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto"
              style={{
                borderColor: COLORS.earthBlue,
                color: COLORS.pureWhite,
                backgroundColor: COLORS.earthBlue,
              }}
            >
              {homeContent.cta.secondaryButton.text}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Particle Background Component
export function ParticleBackground() {
  const [particles, setParticles] = useState<
    Array<{ id: number; left: string; delay: string }>
  >([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 20}s`,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="particles">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: particle.left,
            animationDelay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}
