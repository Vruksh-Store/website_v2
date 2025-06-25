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
  Sparkles,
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
    <div className="flex flex-col min-h-screen bg-slate-900 overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 lg:py-40 overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] bg-cover bg-center opacity-5"></div>

        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center text-center space-y-8"
          >
            <div className="space-y-6 max-w-5xl">
              <Badge className="px-4 py-2 text-sm font-medium bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                Specialized Education Programs
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="text-white">Empowering Every</span>
                <br />
                <span className="text-gradient">Child's Journey</span>
              </h1>
              <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
                {programContent.header.subheading}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="btn-primary text-lg px-8 py-6 group">
                <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Explore Programs
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                className="btn-secondary text-lg px-8 py-6"
              >
                Schedule Visit
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="w-full py-20 md:py-24 bg-slate-800/50">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white mb-6">
              Our Specialized Programs
            </h2>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto">
              Each program is carefully designed to meet the unique needs of
              children at different stages of development
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
      <section className="w-full py-20 md:py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <Badge className="px-4 py-2 bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                  Our Philosophy
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white">
                  <span className="text-gradient">Holistic Approach</span>
                  <br />
                  to Special Education
                </h2>
                <p className="text-lg text-slate-300 leading-relaxed">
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
                    className="flex items-start gap-3 p-4 rounded-lg bg-slate-800/50 border border-slate-700/50"
                  >
                    <div className="p-2 rounded-full bg-emerald-500/20">
                      <Star className="h-4 w-4 text-emerald-400" />
                    </div>
                    <span className="text-sm font-medium text-slate-300 leading-relaxed">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>

              <Button asChild className="btn-primary text-lg px-8 py-6">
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
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-3xl blur-xl"></div>
              <div className="relative rounded-3xl overflow-hidden border border-slate-700/50">
                <Image
                  src={programContent.approach.image.src || "/placeholder.svg"}
                  alt={programContent.approach.image.alt}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-20 md:py-24 bg-slate-800/50">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="px-4 py-2 bg-emerald-500/10 text-emerald-400 border-emerald-500/20 mb-4">
              Common Questions
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white mb-4">
              {programContent.faqs.title}
            </h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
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
                <Card className="p-6 bg-slate-800/80 border-slate-700/50 card-hover group h-full">
                  <h3 className="text-lg font-semibold mb-3 text-emerald-400">
                    {faq.question}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">{faq.answer}</p>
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
            <p className="text-lg text-slate-300 mb-6">
              {programContent.faqs.cta.text}
            </p>
            <Button asChild className="btn-primary text-lg px-8 py-6">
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
      <Card className="group overflow-hidden bg-slate-800/80 border-slate-700/50 card-hover h-full">
        <div className="relative overflow-hidden">
          <Image
            src={program.image || "/placeholder.svg"}
            alt={program.title}
            width={600}
            height={300}
            className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
          <div className="absolute top-4 right-4">
            <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-0">
              {program.ageRange}
            </Badge>
          </div>
          <div className="absolute bottom-4 left-4">
            <div className="p-3 rounded-full bg-slate-800/90 backdrop-blur-sm border border-slate-700/50">
              <IconComponent className="h-6 w-6 text-emerald-400" />
            </div>
          </div>
        </div>

        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
            {program.title}
          </CardTitle>
          <CardDescription className="text-slate-300 leading-relaxed">
            {program.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-3">
            {program.features.slice(0, 3).map((feature: string, i: number) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-300 leading-relaxed">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </CardContent>

        <CardFooter className="pt-6">
          <Button asChild className="w-full btn-primary group/btn">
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
