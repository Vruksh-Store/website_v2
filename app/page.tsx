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
      {/* Particle Background */}
      <ParticleBackground />

      {/* Hero Section with Parallax */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/80 to-slate-900/90 z-10" />
          <Image
            src={homeContent.hero.backgroundImage.src || "/placeholder.svg"}
            alt={homeContent.hero.backgroundImage.alt}
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          style={{ y: textY }}
          className="relative z-20 container mx-auto px-4 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-5xl mx-auto"
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <span className="text-white">{homeContent.hero.title.part1}</span>
              <br />
              <span className="text-gradient">
                {homeContent.hero.title.part2}
              </span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              {homeContent.hero.subtitle}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12 px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <Button className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 group w-full sm:w-auto">
                <Sparkles className="w-4 sm:w-5 h-4 sm:h-5 mr-2 group-hover:rotate-12 transition-transform" />
                {homeContent.hero.primaryButton.text}
                <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                className="btn-secondary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 group w-full sm:w-auto"
              >
                <Play className="w-4 sm:w-5 h-4 sm:h-5 mr-2 group-hover:scale-110 transition-transform" />
                {homeContent.hero.secondaryButton.text}
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 max-w-4xl mx-auto px-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
            >
              {homeContent.hero.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-400 text-xs sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <div className="w-6 h-10 border-2 border-emerald-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-emerald-400 rounded-full mt-2 animate-pulse" />
          </div>
        </motion.div>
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
      <AchievementsSection />

      {/* Testimonials Carousel */}
      <TestimonialsSection />

      {/* News & Events Section */}
      {/* <NewsEventsSection /> */}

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
      className="py-16 sm:py-20 lg:py-24 bg-slate-800/50 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-blue-500/5" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            {homeContent.about.title}
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed px-4">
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
              <Card className="bg-slate-800/80 border-slate-700/50 card-hover group h-full">
                <CardContent className="p-6 sm:p-8 text-center">
                  <div className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-4 sm:mb-6 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 sm:w-8 h-6 sm:h-8" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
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
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            What Makes Us Special
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-4xl mx-auto px-4">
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
                <div className="w-12 sm:w-16 h-12 sm:h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <feature.icon className="w-6 sm:w-8 h-6 sm:h-8" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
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
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-3xl blur-xl"></div>
            <div className="relative rounded-3xl overflow-hidden border border-slate-700/50">
              <Image
                src="/placeholder.svg?height=500&width=600"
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
      className="py-16 sm:py-20 lg:py-24 bg-slate-800/50 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            {homeContent.programs.title}
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-4xl mx-auto px-4">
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
    <Card className="bg-slate-800/80 border-slate-700/50 card-hover group h-full">
      <div className="relative overflow-hidden rounded-t-lg">
        <Image
          src={program.image.src || "/placeholder.svg"}
          alt={program.image.alt}
          width={320}
          height={200}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        <div className="absolute top-4 right-4">
          <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
            <program.icon className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
          </div>
        </div>
      </div>

      <CardContent className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">
          {program.title}
        </h3>
        <p className="text-slate-300 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">
          {program.description}
        </p>
        <ul className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
          {program.features.map((feature: string, idx: number) => (
            <li
              key={idx}
              className="flex items-center text-slate-400 text-xs sm:text-sm"
            >
              <ChevronRight className="w-3 sm:w-4 h-3 sm:h-4 text-emerald-400 mr-2" />
              {feature}
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          className="w-full btn-secondary text-sm sm:text-base"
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
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            {homeContent.impact.title}
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-4xl mx-auto px-4">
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
              <div className="w-16 sm:w-20 h-16 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
                <metric.icon className="w-8 sm:w-10 h-8 sm:h-10 text-emerald-400" />
              </div>
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient mb-2">
                {metric.value}
              </div>
              <div className="text-slate-400 text-sm sm:text-base">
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
      className="py-16 sm:py-20 lg:py-24 bg-slate-800/50 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Our Achievements
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-4xl mx-auto px-4">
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
              <Card className="bg-slate-800/80 border-slate-700/50 card-hover group text-center">
                <CardContent className="p-6 sm:p-8">
                  <div className="w-16 sm:w-20 h-16 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
                    <Award className="w-8 sm:w-10 h-8 sm:h-10 text-yellow-400" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">
                    {achievement.title}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {achievement.description}
                  </p>
                  <div className="text-emerald-400 font-semibold mt-3 sm:mt-4 text-sm sm:text-base">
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
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            {homeContent.testimonials.title}
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-4xl mx-auto px-4">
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
                  <Card className="bg-slate-800/80 border-slate-700/50 card-hover group h-full">
                    <CardContent className="p-6 sm:p-8">
                      <Quote className="w-6 sm:w-8 h-6 sm:h-8 text-emerald-400 mb-4" />
                      <p className="text-slate-300 mb-4 sm:mb-6 leading-relaxed italic text-sm sm:text-base">
                        "{testimonial.quote}"
                      </p>

                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
                          <span className="text-emerald-400 font-semibold text-sm sm:text-base">
                            {testimonial.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-white text-sm sm:text-base">
                            {testimonial.name}
                          </div>
                          <div className="text-slate-400 text-xs sm:text-sm">
                            {testimonial.role}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-1 mt-3 sm:mt-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3 sm:w-4 h-3 sm:h-4 text-yellow-400 fill-current"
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
              <CarouselPrevious className="relative left-0 transform-none bg-slate-800/80 border-slate-700/50 text-white hover:bg-slate-700/80" />
              <CarouselNext className="relative right-0 transform-none bg-slate-800/80 border-slate-700/50 text-white hover:bg-slate-700/80" />
            </div>

            {/* Desktop Navigation Buttons */}
            <CarouselPrevious className="hidden sm:flex -left-12 bg-slate-800/80 border-slate-700/50 text-white hover:bg-slate-700/80" />
            <CarouselNext className="hidden sm:flex -right-12 bg-slate-800/80 border-slate-700/50 text-white hover:bg-slate-700/80" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}

// New News & Events Section
function NewsEventsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 lg:py-24 bg-slate-800/50 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Latest News & Events
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-4xl mx-auto px-4">
            Stay updated with our latest activities and upcoming events
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {homeContent.newsEvents.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="bg-slate-800/80 border-slate-700/50 card-hover group h-full">
                <div className="relative overflow-hidden rounded-t-lg">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="bg-emerald-500 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                      {item.type}
                    </div>
                  </div>
                </div>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-4 mb-3 sm:mb-4 text-slate-400 text-xs sm:text-sm">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 sm:w-4 h-3 sm:h-4" />
                      {item.date}
                    </div>
                    {item.location && (
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 sm:w-4 h-3 sm:h-4" />
                        {item.location}
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <Button variant="outline" className="btn-secondary text-sm">
                    Read More
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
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
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            {homeContent.cta.title}
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 mb-6 sm:mb-8 leading-relaxed px-4">
            {homeContent.cta.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
            <Button className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 group w-full sm:w-auto">
              <Heart className="w-4 sm:w-5 h-4 sm:h-5 mr-2 group-hover:scale-110 transition-transform" />
              {homeContent.cta.primaryButton.text}
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              variant="outline"
              className="btn-secondary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto"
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
function ParticleBackground() {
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
