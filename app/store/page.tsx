"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Briefcase,
  Users,
  Award,
  CheckCircle2,
  Calendar,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function StorePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const slides = [
    {
      image: "/placeholder.svg?height=600&width=1200",
      title: "Culinary Arts Training",
      description:
        "Students learning essential cooking and food preparation skills",
    },
    {
      image: "/placeholder.svg?height=600&width=1200",
      title: "Craft Workshop",
      description:
        "Creating handmade products in our specialized craft workshop",
    },
    {
      image: "/placeholder.svg?height=600&width=1200",
      title: "Retail Experience",
      description:
        "Students gaining valuable retail and customer service experience",
    },
    {
      image: "/placeholder.svg?height=600&width=1200",
      title: "Digital Skills Training",
      description:
        "Learning computer skills and digital literacy for the modern workplace",
    },
  ];

  const programs = [
    {
      id: "culinary",
      title: "Culinary Arts",
      description:
        "Students learn food preparation, cooking techniques, kitchen safety, and customer service in our school café.",
      duration: "6 months",
      schedule: "Tuesdays and Thursdays, 10:00 AM - 1:00 PM",
      skills: [
        "Food preparation",
        "Kitchen safety",
        "Basic cooking",
        "Customer service",
        "Hygiene standards",
      ],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: "crafts",
      title: "Arts & Crafts",
      description:
        "Our craft program teaches students to create handmade products like greeting cards, decorative items, and simple jewelry.",
      duration: "4 months",
      schedule: "Mondays and Wednesdays, 2:00 PM - 4:00 PM",
      skills: [
        "Fine motor skills",
        "Creative design",
        "Material handling",
        "Quality control",
        "Basic sales",
      ],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: "retail",
      title: "Retail Training",
      description:
        "Students learn retail operations, inventory management, and customer interaction in our school store.",
      duration: "5 months",
      schedule: "Fridays, 9:00 AM - 3:00 PM",
      skills: [
        "Customer interaction",
        "Cash handling",
        "Inventory management",
        "Store organization",
        "Sales basics",
      ],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: "digital",
      title: "Digital Skills",
      description:
        "This program focuses on basic computer skills, data entry, and digital communication essential for modern workplaces.",
      duration: "3 months",
      schedule: "Tuesdays and Thursdays, 2:00 PM - 4:00 PM",
      skills: [
        "Computer basics",
        "Data entry",
        "Email communication",
        "Document creation",
        "Internet research",
      ],
      image: "/placeholder.svg?height=400&width=600",
    },
  ];

  const benefits = [
    {
      icon: <GraduationCap className="h-10 w-10 text-teal-500" />,
      title: "Practical Skills Development",
      description:
        "Students acquire real-world skills that can be applied in various work environments.",
    },
    {
      icon: <Briefcase className="h-10 w-10 text-teal-500" />,
      title: "Work Experience",
      description:
        "Gain valuable work experience in a supportive environment before entering the job market.",
    },
    {
      icon: <Users className="h-10 w-10 text-teal-500" />,
      title: "Social Skills Enhancement",
      description:
        "Develop crucial social and communication skills through interaction with customers and team members.",
    },
    {
      icon: <Award className="h-10 w-10 text-teal-500" />,
      title: "Confidence Building",
      description:
        "Build self-confidence and independence through mastering new skills and responsibilities.",
    },
  ];

  const testimonials = [
    {
      quote:
        "The culinary program gave my son practical skills and confidence. He now helps prepare meals at home and is proud of his abilities.",
      author: "Priya M., Parent",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      quote:
        "I love working in the school store. I've learned how to talk to customers and use the cash register. It makes me feel grown-up.",
      author: "Arjun K., Student",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      quote:
        "The craft program has significantly improved my daughter's fine motor skills and attention to detail. The products they create are beautiful.",
      author: "Lakshmi R., Parent",
      image: "/placeholder.svg?height=100&width=100",
    },
  ];

  useEffect(() => {
    let interval;
    if (autoplay) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [autoplay, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setAutoplay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setAutoplay(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setAutoplay(false);
  };

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-[#0a1923] to-[#0f2936] dark:from-[#0a1923]/90 dark:to-[#0f2936]/90 py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Vruksh Store & Training
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Our on-the-job training programs provide students with practical
            skills and real-world experience.
          </p>
        </div>
      </div>

      {/* Hero Slider */}
      <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-900">
        <div
          className="flex transition-transform duration-500 ease-in-out h-[400px] md:h-[500px]"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="min-w-full relative">
              <Image
                src={
                  slide.image ||
                  `/placeholder.svg?text=${encodeURIComponent(
                    slide.title
                  )}&width=1200&height=600`
                }
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
                onError={(e) => {
                  // Fallback to placeholder if image fails to load
                  e.currentTarget.src = `/placeholder.svg?text=${encodeURIComponent(
                    slide.title
                  )}&width=1200&height=600`;
                }}
              />
              <div className="absolute inset-0 bg-black/40 flex items-end">
                <div className="container p-8 md:p-12 text-white">
                  <h2 className="text-2xl md:text-3xl font-bold mb-2">
                    {slide.title}
                  </h2>
                  <p className="text-white/80 max-w-lg">{slide.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentSlide === index ? "bg-white" : "bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="container py-12 md:py-16">
        <div className="max-w-3xl mx-auto mb-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            On-The-Job Training Programs
          </h2>
          <div className="h-1 w-20 bg-teal-500 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-300">
            Our vocational training programs are designed to provide students
            with practical skills and real-world experience in a supportive
            environment. These programs help students develop independence,
            confidence, and employability skills.
          </p>
        </div>

        <Tabs defaultValue="culinary" className="w-full mb-16">
          <div className="flex justify-center mb-8 overflow-x-auto pb-2">
            <TabsList className="bg-gray-100 dark:bg-gray-800">
              {programs.map((program) => (
                <TabsTrigger
                  key={program.id}
                  value={program.id}
                  className="px-4 py-2"
                >
                  {program.title}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {programs.map((program) => (
            <TabsContent key={program.id} value={program.id} className="mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <Image
                    src={program.image || "/placeholder.svg"}
                    alt={program.title}
                    width={600}
                    height={400}
                    className="rounded-lg shadow-lg w-full h-auto object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4">{program.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {program.description}
                  </p>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-2">
                      <Calendar className="h-5 w-5 text-teal-500 mt-0.5" />
                      <div>
                        <span className="font-medium">Duration:</span>{" "}
                        {program.duration}
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="h-5 w-5 text-teal-500 mt-0.5" />
                      <div>
                        <span className="font-medium">Schedule:</span>{" "}
                        {program.schedule}
                      </div>
                    </div>
                  </div>

                  <h4 className="font-medium text-lg mb-3">
                    Skills Developed:
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {program.skills.map((skill, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <Button className="bg-teal-500 hover:bg-teal-600">
                    Enroll in Program
                  </Button>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Benefits of Our Training Programs
            </h2>
            <div className="h-1 w-20 bg-teal-500 mx-auto mb-6"></div>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our training programs offer numerous advantages that help students
              develop essential life and work skills.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-none shadow-lg">
                <CardHeader className="pb-2">
                  <div className="mb-2">{benefit.icon}</div>
                  <CardTitle>{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-16 bg-gray-50 dark:bg-gray-800/50 rounded-xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Program Outcomes</h2>
            <div className="h-1 w-20 bg-teal-500 mx-auto mb-6"></div>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our training programs have demonstrated significant positive
              outcomes for our students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl font-bold text-teal-500 mb-2">85%</div>
              <p className="text-gray-600 dark:text-gray-300">
                of students show improved social skills
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl font-bold text-teal-500 mb-2">90%</div>
              <p className="text-gray-600 dark:text-gray-300">
                report increased confidence and independence
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl font-bold text-teal-500 mb-2">70%</div>
              <p className="text-gray-600 dark:text-gray-300">
                gain employment or further vocational training
              </p>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6 text-center">
              Success Stories
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-none shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <div className="relative w-16 h-16 rounded-full overflow-hidden">
                        <Image
                          src={testimonial.image || "/placeholder.svg"}
                          alt={testimonial.author}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 italic mb-4 text-center">
                      "{testimonial.quote}"
                    </p>
                    <p className="text-center font-medium">
                      {testimonial.author}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#0a1923] dark:bg-[#0a1923]/80 text-white rounded-lg shadow-lg p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Support Our Mission
              </h2>
              <p className="text-white/70 mb-6">
                When you purchase products from our store, you directly support
                our training programs and help our students develop valuable
                skills for their future.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-teal-400 mt-0.5" />
                  <span>Handcrafted products made by our students</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-teal-400 mt-0.5" />
                  <span>Fresh baked goods from our culinary program</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-teal-400 mt-0.5" />
                  <span>Seasonal items and gift packages</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-teal-400 mt-0.5" />
                  <span>Custom orders available for special occasions</span>
                </li>
              </ul>
              <Button className="bg-teal-500 hover:bg-teal-600">
                Visit Our Store
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square relative rounded-lg overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=300"
                  alt="Handcrafted products"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square relative rounded-lg overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=300"
                  alt="Baked goods"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square relative rounded-lg overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=300"
                  alt="Seasonal items"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square relative rounded-lg overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=300"
                  alt="Custom orders"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
