"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Brain,
  HeartHandshake,
  Lightbulb,
  Puzzle,
  Users,
  CheckCircle,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { programContent } from "../../components/content/programContent";
import { PageHeader } from "@/components/page-header";
import Image1 from "../../images/SENSORY-WALK.jpg";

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

export default function ProgramsPage() {
  const iconComponents = {
    Puzzle,
    BookOpen,
    Lightbulb,
    Brain,
    Users,
    HeartHandshake,
  };

  // Map program titles to slugs for proper routing
  const programSlugs: { [key: string]: string } = {
    "Early Intervention": "early-intervention",
    "Primary Education": "primary-education",
    "Vocational Training": "vocational-training",
    "Therapy Services": "therapy-services",
    "Parent Training": "parent-training",
    "Summer Programs": "summer-programs",
  };

  return (
    <div className="min-h-screen bg-[#F4F7F5] overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative pt-20  pb-16 sm:pb-20 overflow-hidden"
        style={{ backgroundColor: COLORS.charcoal }}
      >
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center text-center space-y-8"
          >
            <PageHeader
              heading="Empowering Every Child's Journey"
              subheading={programContent.header.subheading}
              gradient={false}
            />

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                className="text-lg px-8 py-6 group"
                style={{
                  backgroundColor: COLORS.leafGreen,
                  color: COLORS.pureWhite,
                }}
              >
                Explore Programs
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                className="text-lg px-8 py-6"
                style={{
                  borderColor: COLORS.pureWhite,
                  color: COLORS.pureWhite,
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                }}
              >
                Schedule Visit
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.softWhite }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 sm:mb-6"
              style={{ color: COLORS.deepLeafGreen }}
            >
              Our Specialized Programs
            </h2>
            <p
              className="text-lg sm:text-xl max-w-4xl mx-auto"
              style={{ color: COLORS.mutedGray }}
            >
              Each program is carefully designed to meet the unique needs of
              children at different stages of development
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programContent.programs.map((program, index) => {
              const IconComponent =
                iconComponents[program.icon as keyof typeof iconComponents];
              const slug =
                programSlugs[program.title] ||
                program.title.toLowerCase().replace(/\s+/g, "-");

              return (
                <ProgramCard
                  key={index}
                  program={program}
                  IconComponent={IconComponent}
                  index={index}
                  slug={slug}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: `${COLORS.earthBlue}10` }}
      >
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <h2
                  className="text-3xl font-bold tracking-tight sm:text-4xl"
                  style={{ color: COLORS.deepLeafGreen }}
                >
                  Holistic Approach
                  <br />
                  to Special Education
                </h2>
                <p
                  className="text-lg leading-relaxed"
                  style={{ color: COLORS.mutedGray }}
                >
                  {programContent.approach.description}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {programContent.approach.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3 p-4 rounded-lg border"
                    style={{
                      backgroundColor: COLORS.pureWhite,
                      borderColor: "#E5E7EB",
                    }}
                  >
                    <div
                      className="p-2 rounded-full"
                      style={{
                        backgroundColor: `${COLORS.leafGreen}20`,
                      }}
                    >
                      <Star
                        className="h-4 w-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                    </div>
                    <span
                      className="text-sm font-medium leading-relaxed"
                      style={{ color: COLORS.mutedGray }}
                    >
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>

              <Button
                asChild
                className="text-lg px-8 py-6 group"
                style={{
                  backgroundColor: COLORS.leafGreen,
                  color: COLORS.pureWhite,
                }}
              >
                <Link href={programContent.approach.cta.link}>
                  {programContent.approach.cta.text}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div
                className="relative rounded-3xl overflow-hidden shadow-xl"
                style={{ border: `1px solid ${COLORS.mutedGray}20` }}
              >
                <Image
                  src={Image1 || "/placeholder.svg"}
                  alt={programContent.approach.image.alt}
                  width={800}
                  height={900}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.charcoal }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
              style={{ color: COLORS.pureWhite }}
            >
              {programContent.faqs.title}
            </h2>
            <p
              className="text-lg max-w-3xl mx-auto"
              style={{ color: COLORS.softWhite }}
            >
              Find answers to the most frequently asked questions about our
              programs
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 max-w-6xl mx-auto">
            {programContent.faqs.items.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className="p-6 border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <h3
                    className="text-lg font-semibold mb-3"
                    style={{ color: COLORS.leafGreen }}
                  >
                    {faq.question}
                  </h3>
                  <p
                    className="leading-relaxed"
                    style={{ color: COLORS.mutedGray }}
                  >
                    {faq.answer}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-lg mb-6" style={{ color: COLORS.softWhite }}>
              {programContent.faqs.cta.text}
            </p>
            <Button
              asChild
              className="text-lg px-8 py-6 group"
              style={{
                backgroundColor: COLORS.leafGreen,
                color: COLORS.pureWhite,
              }}
            >
              <Link href={programContent.faqs.cta.link}>
                {programContent.faqs.cta.buttonText}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// Program Card Component
function ProgramCard({
  program,
  IconComponent,
  index,
  slug,
}: {
  program: any;
  IconComponent: any;
  index: number;
  slug: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
    >
      <Card
        className="group overflow-hidden h-full border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg"
        style={{
          backgroundColor: COLORS.pureWhite,
          borderColor: "#E5E7EB",
        }}
      >
        <div className="relative overflow-hidden">
          <Image
            src={program.image || "/placeholder.svg"}
            alt={program.title}
            width={600}
            height={300}
            className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
          <div className="absolute top-4 right-4">
            <Badge
              className="border-0"
              style={{
                backgroundColor: COLORS.leafGreen,
                color: COLORS.pureWhite,
              }}
            >
              {program.ageRange}
            </Badge>
          </div>
          <div className="absolute bottom-4 left-4">
            <div
              className="p-3 rounded-full backdrop-blur-sm border"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                borderColor: `${COLORS.mutedGray}20`,
              }}
            >
              <IconComponent
                className="h-6 w-6"
                style={{ color: COLORS.leafGreen }}
              />
            </div>
          </div>
        </div>

        <CardHeader className="pb-4">
          <CardTitle
            className="text-xl font-bold group-hover:underline transition-colors duration-300"
            style={{ color: COLORS.deepLeafGreen }}
          >
            {program.title}
          </CardTitle>
          <CardDescription
            className="leading-relaxed"
            style={{ color: COLORS.mutedGray }}
          >
            {program.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-3">
            {program.features.slice(0, 3).map((feature: string, i: number) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle
                  className="h-5 w-5 mt-0.5 flex-shrink-0"
                  style={{ color: COLORS.leafGreen }}
                />
                <span
                  className="text-sm leading-relaxed"
                  style={{ color: COLORS.mutedGray }}
                >
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </CardContent>

        <CardFooter className="pt-6">
          <Button
            asChild
            className="w-full group/btn"
            style={{
              backgroundColor: COLORS.leafGreen,
              color: COLORS.pureWhite,
            }}
          >
            <Link href={`/programs/${slug}`}>
              Learn More
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
