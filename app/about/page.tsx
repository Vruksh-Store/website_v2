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
      number: "5+",
      label: "Years of Service",
      icon: <Star className="h-6 w-6" />,
    },
    { number: "20+", label: "Volunteers", icon: <Heart className="h-6 w-6" /> },
    {
      number: "100%",
      label: "Dedication",
      icon: <Award className="h-6 w-6" />,
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden pt-10 md:pt-0">
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 md:py-24 lg:py-32 bg-slate-800/10">
        <div className="container relative px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <PageHeader
              heading="About Vruksh Special School"
              subheading="Empowering special children through quality education, compassionate care, and practical skill development for a self-reliant future."
              gradient
            />
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      {/* <section ref={missionRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gradient">
                Our Mission
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                To provide viable, quality education to special children that
                makes them self-reliant and ensures they can earn a livelihood,
                making their lives on par with other children.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                In a world where education is increasingly commercialized and
                focused on typical children, we stand as advocates for those
                with special needs who are often left behind.
              </p>
              <div className="border-l-4 border-emerald-500 pl-6 italic text-slate-400 mb-8 bg-black/90 py-4 rounded-r-lg">
                "Education is the most powerful weapon which you can use to
                change the world - especially for special children."
              </div>
              <Button asChild className="group">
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
              <div className="absolute -inset-4 rounded-xl bg-emerald-500/10 animate-pulse -z-10"></div>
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
      </section> */}

      {/* About Vruksh - Basic Info Section */}
      <section className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-4 text-gradient">
                About Vruksh Special School
              </h2>
              <p className="text-slate-400 max-w-3xl mx-auto">
                A beacon of hope and support for people with special needs since
                2011
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Left Column: About and Trust Info */}
              <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/30 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-full bg-emerald-500/20">
                      <BookOpen className="h-5 w-5 text-emerald-400" />
                    </div>
                    <CardTitle className="text-gradient">
                      Our Foundation
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-300 leading-relaxed">
                    VRUKSH A SCHOOL FOR SPECIAL CHILDREN is functioning under
                    Anandha Charitable Trust. Vruksh is a Special School
                    rendering services successfully since 2011 to the people
                    with special needs in various aspects.
                  </p>

                  <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="h-5 w-5 text-emerald-400" />
                      <h4 className="font-medium text-emerald-300">
                        Certifications
                      </h4>
                    </div>
                    <p className="text-slate-300 text-sm">
                      Anandha Charitable Trust is an 80G and CSR certified
                      institution
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Right Column: Contact Information */}
              <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/30 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-full bg-emerald-500/20">
                      <MapPin className="h-5 w-5 text-emerald-400" />
                    </div>
                    <CardTitle className="text-gradient">
                      Contact & Location
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 mt-0.5 text-emerald-400 flex-shrink-0" />
                      <span className="text-slate-400 text-sm">
                        Plot No.12, 3rd Street, Shanthinikethan Colony,
                        <br />
                        Madambakkam, Chennai – 600126
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-emerald-400" />
                      <span className="text-slate-400 text-sm">
                        9444487829 / 9445326187
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-emerald-400" />
                      <span className="text-slate-400 text-sm">
                        vrukshspecialschool@gmail.com / shannesh@gmail.com
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800/50 space-y-3">
                    <div className="flex items-center gap-3">
                      <Globe className="h-5 w-5 text-emerald-400" />
                      <a
                        href="https://vrukshspecialschool.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 text-sm hover:text-emerald-400 transition-colors"
                      >
                        vrukshspecialschool.org
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Youtube className="h-5 w-5 text-emerald-400" />
                      <a
                        href="https://www.youtube.com/@vrukshspecialschool"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 text-sm hover:text-emerald-400 transition-colors"
                      >
                        youtube.com/@vrukshspecialschool
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6"
            >
              <div className="text-center p-4 rounded-lg bg-slate-800/30">
                <div className="text-2xl font-bold text-emerald-400">2011</div>
                <div className="text-sm text-slate-400 mt-1">Year Founded</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-slate-800/30">
                <div className="text-2xl font-bold text-emerald-400">80G</div>
                <div className="text-sm text-slate-400 mt-1">
                  Certified Trust
                </div>
              </div>
              <div className="text-center p-4 rounded-lg bg-slate-800/30">
                <div className="text-2xl font-bold text-emerald-400">CSR</div>
                <div className="text-sm text-slate-400 mt-1">Approved</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-slate-800/30">
                <div className="text-2xl font-bold text-emerald-400">13+</div>
                <div className="text-sm text-slate-400 mt-1">
                  Years of Service
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
      {/* Mission Section */}
      <section ref={missionRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gradient">
                Our Mission
              </h2>

              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                To provide viable, quality education to special children that
                makes them self-reliant and ensures they can earn a livelihood,
                making their lives on par with other children.
              </p>

              <p className="text-slate-400 leading-relaxed mb-6">
                In a world where education is increasingly commercialized and
                focused on typical children, we stand as advocates for those
                with special needs who are often left behind.
              </p>

              {/* READ MORE → redirects to mission page */}
              <a
                href="/mission"
                className="text-emerald-400 hover:text-emerald-300 font-medium underline mb-8 inline-block"
              >
                Read More
              </a>

              <div className="border-l-4 border-emerald-500 pl-6 italic text-slate-400 mb-8 bg-black/90 py-4 rounded-r-lg">
                "Education is the most powerful weapon which you can use to
                change the world - especially for special children."
              </div>

              <Button asChild className="group">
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
              <div className="absolute -inset-4 rounded-xl bg-emerald-500/10 animate-pulse -z-10"></div>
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
      <section ref={visionRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isVisionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <div className="absolute -inset-4 rounded-xl bg-emerald-500/10 animate-pulse -z-10"></div>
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
              <h2 className="text-3xl font-bold mb-6 text-gradient">
                Our Vision
              </h2>

              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                To build a world where every special child receives equal
                opportunities for education, growth, and self-reliance,
                empowering them to lead dignified and fulfilling lives as valued
                members of society.
              </p>

              <p className="text-slate-400 leading-relaxed mb-6">
                We envision a future where special children are not just
                integrated but celebrated for their unique abilities,
                contributing meaningfully to their communities through acquired
                skills and talents.
              </p>

              {/* READ MORE → redirects to vision page */}
              <a
                href="/vision"
                className="text-emerald-400 hover:text-emerald-300 font-medium underline mb-8 inline-block"
              >
                Read More
              </a>

              <div className="border-l-4 border-emerald-500 pl-6 italic text-slate-400 mb-8 bg-black/90 py-4 rounded-r-lg">
                "The only limit to our realization of tomorrow will be our
                doubts of today. Let us move forward with strong and active
                faith in every child's potential."
              </div>

              <Button asChild className="group">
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
      <section ref={impactRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isImpactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">
              Our Impact
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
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
                <Card className="text-center bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit mb-4">
                      <div className="text-emerald-400">{stat.icon}</div>
                    </div>
                    <div className="text-3xl font-bold text-gradient mb-2">
                      {stat.number}
                    </div>
                    <div className="text-slate-400">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">
              Our Core Values
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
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
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full group">
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 rounded-full bg-emerald-500/20 w-fit group-hover:bg-emerald-500/30 transition-colors">
                      <div className="text-emerald-400">{value.icon}</div>
                    </div>
                    <CardTitle className="text-xl text-white">
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-slate-400">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section ref={approachRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isApproachInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">
              Our Unique Approach
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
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
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-full bg-emerald-500/20">
                        <div className="text-emerald-400">{approach.icon}</div>
                      </div>
                      <CardTitle className="text-gradient">
                        {approach.title}
                      </CardTitle>
                    </div>
                    <p className="text-slate-400">{approach.description}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {approach.features.map((feature, i) => (
                        <li className="flex items-start gap-2" key={i}>
                          <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Special School Section */}
      <section className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-emerald-500/10 animate-pulse -z-10"></div>
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Vruksh Special School environment"
                width={600}
                height={500}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gradient">
                Why Vruksh Special School?
              </h2>
              <div className="space-y-4 mb-6">
                <p className="text-slate-300 leading-relaxed">
                  In a generation where education commercialization has taken
                  enormous proportions, typical children get priority while
                  special children are often left behind.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  We exist to ensure special children aren't left behind in the
                  race for success, with uncompromising commitment as our
                  hallmark.
                </p>
              </div>
              <Card className="bg-black/90 hover:border-emerald-500/50 transition-all duration-300 border-slate-700/50">
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className="p-2 rounded-full bg-emerald-500/20 w-fit">
                    <Heart className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <CardTitle className="text-gradient">
                      Our Founding Story
                    </CardTitle>
                    <p className="text-slate-400 mt-2">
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
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isTeamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gradient">
              Our Dedicated Team
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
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
                <Card className="bg-black/90 border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 overflow-hidden">
                  <div className="relative h-64">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl text-white">
                      {member.name}
                    </CardTitle>
                    <p className="text-emerald-400 font-medium">
                      {member.role}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-slate-800/20">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gradient">
              Join Our Mission
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Together, we can create educational opportunities that transform
              lives and promote an equality-based society.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-primary group">
                <a href="/donate">
                  Support Our Cause
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" className="btn-secondary">
                <a href="/contact">Get Involved</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
