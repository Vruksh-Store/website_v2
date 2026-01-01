"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle,
  Star,
  Download,
  Phone,
  Mail,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { programDetailsContent } from "../../../components/content/otherProgramContent";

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

interface ProgramDetailClientProps {
  slug: string;
}

interface TherapyModalProps {
  title: string;
  content: string[];
  isOpen: boolean;
  onClose: () => void;
}

const TherapyModal = ({
  title,
  content,
  isOpen,
  onClose,
}: TherapyModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="z-[9999] max-w-[95vw] sm:max-w-[525px] w-full mx-2 rounded-lg sm:rounded-xl shadow-xl"
        style={{
          backgroundColor: COLORS.pureWhite,
          borderColor: "#E5E7EB",
        }}
      >
        <DialogHeader className="relative">
          <DialogTitle
            className="text-xl sm:text-2xl pr-10"
            style={{ color: COLORS.deepLeafGreen }}
          >
            {title}
          </DialogTitle>
        </DialogHeader>

        <div className="max-h-[70vh] overflow-y-auto px-3 py-2 sm:px-4">
          <div className="space-y-4">
            {content.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: COLORS.mutedGray }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div
          className="flex justify-end pt-4 border-t"
          style={{ borderColor: `${COLORS.mutedGray}30` }}
        >
          <Button
            onClick={onClose}
            className="text-sm sm:text-base"
            style={{
              borderColor: COLORS.deepLeafGreen,
              color: COLORS.deepLeafGreen,
              backgroundColor: COLORS.pureWhite,
            }}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default function ProgramDetailClient({
  slug,
}: ProgramDetailClientProps) {
  const [openModal, setOpenModal] = useState<string | null>(null);

  const program =
    programDetailsContent.programs[
      slug as keyof typeof programDetailsContent.programs
    ];

  // Therapy content data
  const therapyDetails = {
    occupational: [
      "Children with special needs often face challenges in developing their daily living skills. Achieving independence in Activities of Daily Living (ADL) is essential for their overall growth. Occupational therapy plays a vital role in helping them reach these goals.",
      "At Vruksh, we implement personalized, periodic programs tailored to each student's unique needs.",
      "Key focus areas in Occupational Therapy include:",
      "- Fine Motor Skills",
      "- Writing Skills",
      "- Sensory Integration guided by trained occupational therapists",
      "- Body Awareness",
      "- Bilateral Coordination",
      "- Managing Bodily Dysregulation",
      "- Enhancing Proprioception",
      "Through consistent support and structured interventions, occupational therapy empowers children to gain independence and thrive in their daily lives.",
    ],
    speech: [
      "Speech is a fundamental form of communication. To support language development, speech-language pathologists focus on enhancing attention, concentration, and cognitive skills.",
      "Each child undergoes an assessment to determine their baseline communication abilities. Based on this, the speech therapy program is designed to meet their unique needs.",
      "Therapeutic strategies are continually adjusted based on the child's response to ensure effective progress toward their communication goals.",
      "Developing the ability to express basic needs is a crucial milestone—it forms the foundation for building social interaction and advancing to more complex communication skills.",
      "We are proud to share that Vruksh places significant emphasis on fostering these essential communication abilities through dedicated speech therapy services.",
    ],
    behavioral: [
      "The primary goal of behavioral therapy is to guide children toward adopting appropriate and constructive behaviors. This involves not only teaching desired behaviors but also identifying and transforming maladaptive behaviors into positive and functional ones.",
      "At the heart of this therapy lies the consistent effort to support each child in building emotional regulation, social skills, and adaptive responses that promote healthy development.",
    ],
    sensory: [
      "Sensory Integration plays a vital role in organizing and harmonizing the body's sensory systems. For children with sensory processing challenges—commonly seen in those with Autism Spectrum Disorder—it helps in understanding and responding appropriately to sensory input.",
      "This therapy supports the coordination of all senses, leading to improved body regulation and reduced sensory-seeking behaviors such as stimming. Over time, it enhances the child's ability to engage more effectively with their environment and daily activities.",
    ],
  };

  if (!program) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F4F7F5] overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative pt-20  pb-16 sm:pb-20 overflow-hidden"
        style={{ backgroundColor: COLORS.charcoal }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center mb-8"
          >
            <Link
              href="/programs"
              className="flex items-center mb-6 hover:underline transition-colors group"
              style={{ color: COLORS.pureWhite }}
            >
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              {programDetailsContent.common.backButton}
            </Link>

            <Badge
              className="mb-4"
              style={{
                backgroundColor: "transparent",
                color: COLORS.pureWhite,
                borderColor: `${COLORS.pureWhite}30`,
              }}
            >
              {program.ageRange}
            </Badge>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 sm:mb-6"
              style={{ color: COLORS.pureWhite }}
            >
              {program.title}
            </h1>

            <p
              className="text-lg sm:text-xl max-w-4xl mx-auto leading-relaxed"
              style={{ color: "rgba(255, 255, 255, 0.9)" }}
            >
              {program.longDescription}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-8 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl"
            style={{ border: `1px solid ${COLORS.mutedGray}20` }}
          >
            <div
              className="absolute inset-0"
              style={{ backgroundColor: `${COLORS.leafGreen}10` }}
            ></div>
            <Image
              src={program.image || "/placeholder.svg"}
              alt={program.title}
              width={1200}
              height={600}
              className="w-full h-[250px] sm:h-[300px] md:h-[500px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.softWhite }}
      >
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content Area */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList
                  className="grid w-full grid-cols-3 border"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <TabsTrigger
                    value="overview"
                    style={{
                      backgroundColor: "transparent",
                      color: COLORS.mutedGray,
                    }}
                    className="data-[state=active]:text-white"
                    data-state-active-background-color={COLORS.deepLeafGreen}
                    data-state-active-color={COLORS.pureWhite}
                  >
                    {programDetailsContent.common.tabs.overview}
                  </TabsTrigger>
                  <TabsTrigger
                    value="curriculum"
                    style={{
                      backgroundColor: "transparent",
                      color: COLORS.mutedGray,
                    }}
                    className="data-[state=active]:text-white"
                    data-state-active-background-color={COLORS.deepLeafGreen}
                    data-state-active-color={COLORS.pureWhite}
                  >
                    {programDetailsContent.common.tabs.curriculum}
                  </TabsTrigger>
                  <TabsTrigger
                    value="testimonials"
                    style={{
                      backgroundColor: "transparent",
                      color: COLORS.mutedGray,
                    }}
                    className="data-[state=active]:text-white"
                    data-state-active-background-color={COLORS.deepLeafGreen}
                    data-state-active-color={COLORS.pureWhite}
                  >
                    {programDetailsContent.common.tabs.testimonials}
                  </TabsTrigger>
                </TabsList>

                {/* Overview Tab */}
                <TabsContent value="overview" className="mt-8 space-y-8">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h3
                      className="text-2xl font-bold mb-6"
                      style={{ color: COLORS.deepLeafGreen }}
                    >
                      {programDetailsContent.common.programFeatures}
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {program.keyFeatures.map((feature, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-3 p-4 rounded-lg border"
                          style={{
                            backgroundColor: COLORS.pureWhite,
                            borderColor: "#E5E7EB",
                          }}
                        >
                          <CheckCircle
                            className="h-5 w-5 mt-0.5 flex-shrink-0"
                            style={{ color: COLORS.leafGreen }}
                          />
                          <span
                            className="leading-relaxed"
                            style={{ color: COLORS.mutedGray }}
                          >
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <h3
                      className="text-2xl font-bold mb-6"
                      style={{ color: COLORS.deepLeafGreen }}
                    >
                      {programDetailsContent.common.schedule}
                    </h3>
                    <div className="space-y-4">
                      {program.schedule.map((item, index) => (
                        <Card
                          key={index}
                          className="border shadow-lg"
                          style={{
                            backgroundColor: COLORS.pureWhite,
                            borderColor: "#E5E7EB",
                          }}
                        >
                          <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                            <div className="flex items-center gap-3 sm:w-1/3">
                              <div
                                className="p-2 rounded-full"
                                style={{
                                  backgroundColor: `${COLORS.leafGreen}20`,
                                }}
                              >
                                <Calendar
                                  className="h-5 w-5"
                                  style={{ color: COLORS.leafGreen }}
                                />
                              </div>
                              <span
                                className="font-medium"
                                style={{ color: COLORS.charcoal }}
                              >
                                {item.day}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 sm:w-1/3">
                              <div
                                className="p-2 rounded-full"
                                style={{
                                  backgroundColor: `${COLORS.leafGreen}20`,
                                }}
                              >
                                <Clock
                                  className="h-5 w-5"
                                  style={{ color: COLORS.leafGreen }}
                                />
                              </div>
                              <span style={{ color: COLORS.mutedGray }}>
                                {item.time}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 sm:w-1/3">
                              <div
                                className="p-2 rounded-full"
                                style={{
                                  backgroundColor: `${COLORS.leafGreen}20`,
                                }}
                              >
                                <MapPin
                                  className="h-5 w-5"
                                  style={{ color: COLORS.leafGreen }}
                                />
                              </div>
                              <span style={{ color: COLORS.mutedGray }}>
                                {item.location}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="pt-4"
                  >
                    <Button
                      asChild
                      className="text-lg px-8 py-6 group"
                      style={{
                        backgroundColor: COLORS.leafGreen,
                        color: COLORS.pureWhite,
                      }}
                    >
                      <Link href="/contact">
                        {programDetailsContent.common.enrollButton}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </motion.div>
                </TabsContent>

                {/* Curriculum Tab */}
                <TabsContent value="curriculum" className="mt-8 space-y-6">
                  <div className="grid gap-6">
                    {program.curriculum.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Card
                          className="border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg"
                          style={{
                            backgroundColor: COLORS.pureWhite,
                            borderColor: "#E5E7EB",
                          }}
                        >
                          <CardContent
                            className="p-6 cursor-pointer"
                            onClick={() => {
                              const therapyType = item.title
                                .toLowerCase()
                                .includes("occupational")
                                ? "occupational"
                                : item.title.toLowerCase().includes("speech")
                                ? "speech"
                                : item.title.toLowerCase().includes("behavior")
                                ? "behavioral"
                                : item.title.toLowerCase().includes("sensory")
                                ? "sensory"
                                : null;
                              if (therapyType) setOpenModal(therapyType);
                            }}
                          >
                            <div className="flex items-start gap-4">
                              <div
                                className="p-3 rounded-full"
                                style={{
                                  backgroundColor: `${COLORS.leafGreen}20`,
                                }}
                              >
                                <Star
                                  className="h-6 w-6"
                                  style={{ color: COLORS.leafGreen }}
                                />
                              </div>
                              <div className="flex-1">
                                <h3
                                  className="text-xl font-bold mb-3 hover:underline transition-colors"
                                  style={{ color: COLORS.deepLeafGreen }}
                                >
                                  {item.title}
                                </h3>
                                <p
                                  className="leading-relaxed"
                                  style={{ color: COLORS.mutedGray }}
                                >
                                  {item.description}
                                </p>
                                <button
                                  className="mt-3 text-sm font-medium flex items-center"
                                  style={{ color: COLORS.leafGreen }}
                                >
                                  Learn more{" "}
                                  <ArrowRight className="ml-1 h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="pt-4"
                  >
                    <Button
                      asChild
                      className="text-lg px-8 py-6 group"
                      style={{
                        backgroundColor: COLORS.leafGreen,
                        color: COLORS.pureWhite,
                      }}
                    >
                      <Link href="/contact">
                        {programDetailsContent.common.requestButton}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </motion.div>
                </TabsContent>

                {/* Testimonials Tab */}
                <TabsContent value="testimonials" className="mt-8 space-y-6">
                  <div className="grid gap-6">
                    {program.testimonials.map((testimonial, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: true }}
                      >
                        <Card
                          className="border shadow-lg"
                          style={{
                            backgroundColor: COLORS.pureWhite,
                            borderColor: "#E5E7EB",
                          }}
                        >
                          <CardContent className="p-6 sm:p-8">
                            <div className="flex flex-col space-y-6">
                              <div className="flex-1">
                                <div className="mb-4">
                                  <svg
                                    className="h-8 w-8"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    style={{ color: `${COLORS.leafGreen}60` }}
                                  >
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                                  </svg>
                                </div>
                                <p
                                  className="text-lg italic leading-relaxed mb-6"
                                  style={{ color: COLORS.mutedGray }}
                                >
                                  "{testimonial.quote}"
                                </p>
                              </div>
                              <div className="flex items-center gap-3">
                                <div
                                  className="w-12 h-12 rounded-full flex items-center justify-center"
                                  style={{
                                    background: `linear-gradient(to right, ${COLORS.leafGreen}, ${COLORS.deepLeafGreen})`,
                                  }}
                                >
                                  <Users className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                  <p
                                    className="font-semibold"
                                    style={{ color: COLORS.charcoal }}
                                  >
                                    {testimonial.author}
                                  </p>
                                  <p style={{ color: COLORS.leafGreen }}>
                                    Parent
                                  </p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Interest Card */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card
                  className="border-2 shadow-lg"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: COLORS.leafGreen,
                  }}
                >
                  <CardContent className="p-6">
                    <h3
                      className="text-xl font-bold mb-4"
                      style={{ color: COLORS.deepLeafGreen }}
                    >
                      {programDetailsContent.common.interestCard.title}
                    </h3>
                    <p
                      className="mb-6 leading-relaxed"
                      style={{ color: COLORS.mutedGray }}
                    >
                      {programDetailsContent.common.interestCard.description.replace(
                        "{programTitle}",
                        program.title
                      )}
                    </p>
                    <div className="space-y-3">
                      <Button
                        asChild
                        className="w-full"
                        style={{
                          backgroundColor: COLORS.leafGreen,
                          color: COLORS.pureWhite,
                        }}
                      >
                        <Link href="/contact">
                          <Calendar className="w-4 h-4 mr-2" />
                          {
                            programDetailsContent.common.interestCard
                              .visitButton
                          }
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="w-full"
                        style={{
                          borderColor: COLORS.deepLeafGreen,
                          color: COLORS.deepLeafGreen,
                          backgroundColor: COLORS.pureWhite,
                        }}
                      >
                        <Link href="/contact">
                          <Mail className="w-4 h-4 mr-2" />
                          {programDetailsContent.common.interestCard.infoButton}
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Related Programs */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  className="border shadow-lg"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <CardContent className="p-6">
                    <h3
                      className="text-xl font-bold mb-4"
                      style={{ color: COLORS.deepLeafGreen }}
                    >
                      {programDetailsContent.common.relatedPrograms}
                    </h3>
                    <div className="space-y-4">
                      {Object.entries(programDetailsContent.programs)
                        .filter(([programSlug]) => programSlug !== slug)
                        .slice(0, 3)
                        .map(([programSlug, relatedProgram]) => (
                          <Link
                            key={programSlug}
                            href={`/programs/${programSlug}`}
                            className="flex items-center gap-3 p-3 rounded-lg transition-colors group"
                            style={{
                              backgroundColor: "transparent",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = `${COLORS.leafGreen}10`;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor =
                                "transparent";
                            }}
                          >
                            <div
                              className="p-2 rounded-full"
                              style={{
                                backgroundColor: `${COLORS.leafGreen}20`,
                              }}
                            >
                              <ArrowRight
                                className="h-4 w-4"
                                style={{ color: COLORS.leafGreen }}
                              />
                            </div>
                            <div>
                              <h4
                                className="font-medium group-hover:underline transition-colors"
                                style={{ color: COLORS.deepLeafGreen }}
                              >
                                {relatedProgram.title}
                              </h4>
                              <p
                                className="text-xs"
                                style={{ color: COLORS.mutedGray }}
                              >
                                {relatedProgram.ageRange}
                              </p>
                            </div>
                          </Link>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Resources */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <Card
                  className="shadow-lg"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                  }}
                >
                  <CardContent className="p-6">
                    <h3
                      className="text-xl font-bold mb-4"
                      style={{ color: COLORS.deepLeafGreen }}
                    >
                      {programDetailsContent.common.resources.title}
                    </h3>
                    <div className="space-y-3">
                      {programDetailsContent.common.resources.items.map(
                        (item, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            className="w-full justify-start group"
                            style={{
                              borderColor: "#E5E7EB",
                              color: COLORS.mutedGray,
                              backgroundColor: COLORS.pureWhite,
                            }}
                          >
                            <Download
                              className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition-transform"
                              style={{ color: COLORS.leafGreen }}
                            />
                            {item.name}
                          </Button>
                        )
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: `${COLORS.charcoal}` }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
          >
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
              style={{ color: COLORS.pureWhite }}
            >
              {programDetailsContent.common.ctaSection.title}
            </h2>
            <p
              className="max-w-3xl mb-8 text-lg leading-relaxed"
              style={{ color: COLORS.softWhite }}
            >
              {programDetailsContent.common.ctaSection.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                className="text-lg px-8 py-6 group"
                style={{
                  backgroundColor: COLORS.leafGreen,
                  color: COLORS.pureWhite,
                }}
              >
                <Link href="/contact">
                  {programDetailsContent.common.ctaSection.applyButton}
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="text-lg px-8 py-6"
                style={{
                  borderColor: COLORS.deepLeafGreen,
                  color: COLORS.deepLeafGreen,
                  backgroundColor: COLORS.pureWhite,
                }}
              >
                <Link href="/contact">
                  <Phone className="w-5 h-5 mr-2" />
                  {programDetailsContent.common.ctaSection.visitButton}
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Therapy Modals */}
      <TherapyModal
        title="Occupational Therapy"
        content={therapyDetails.occupational}
        isOpen={openModal === "occupational"}
        onClose={() => setOpenModal(null)}
      />
      <TherapyModal
        title="Speech Therapy"
        content={therapyDetails.speech}
        isOpen={openModal === "speech"}
        onClose={() => setOpenModal(null)}
      />
      <TherapyModal
        title="Behavioral Therapy"
        content={therapyDetails.behavioral}
        isOpen={openModal === "behavioral"}
        onClose={() => setOpenModal(null)}
      />
      <TherapyModal
        title="Sensory Integration"
        content={therapyDetails.sensory}
        isOpen={openModal === "sensory"}
        onClose={() => setOpenModal(null)}
      />
    </div>
  );
}
