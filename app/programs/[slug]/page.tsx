import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/page-header";
import { programDetailsContent } from "../../../components/content/otherProgramContent.js";

export function generateMetadata({ params }: { params: { slug: string } }) {
  const program =
    programDetailsContent.programs[
      params.slug as keyof typeof programDetailsContent.programs
    ];

  if (!program) {
    return {
      title: "Program Not Found",
    };
  }

  return {
    title: program.title,
    description: program.description,
  };
}

export default function ProgramPage({ params }: { params: { slug: string } }) {
  const program =
    programDetailsContent.programs[
      params.slug as keyof typeof programDetailsContent.programs
    ];

  if (!program) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-8">
            <Link
              href="/programs"
              className="flex items-center text-primary mb-6 hover:underline"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {programDetailsContent.common.backButton}
            </Link>
            <Badge className="mb-4">{program.ageRange}</Badge>
            <PageHeader
              heading={program.title}
              subheading={program.longDescription}
              gradient
            />
          </div>

          <div className="relative mt-8 rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent z-10"></div>
            <Image
              src={program.image || "/placeholder.svg"}
              alt={program.title}
              width={1200}
              height={600}
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">
                    {programDetailsContent.common.tabs.overview}
                  </TabsTrigger>
                  <TabsTrigger value="curriculum">
                    {programDetailsContent.common.tabs.curriculum}
                  </TabsTrigger>
                  <TabsTrigger value="testimonials">
                    {programDetailsContent.common.tabs.testimonials}
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="mt-6 space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">
                      {programDetailsContent.common.programFeatures}
                    </h3>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {program.keyFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-4">
                      {programDetailsContent.common.schedule}
                    </h3>
                    <div className="space-y-3">
                      {program.schedule.map((item, index) => (
                        <Card key={index}>
                          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                            <div className="flex items-center gap-2 sm:w-1/3">
                              <Calendar className="h-5 w-5 text-primary" />
                              <span className="font-medium">{item.day}</span>
                            </div>
                            <div className="flex items-center gap-2 sm:w-1/3">
                              <Clock className="h-5 w-5 text-primary" />
                              <span>{item.time}</span>
                            </div>
                            <div className="flex items-center gap-2 sm:w-1/3">
                              <MapPin className="h-5 w-5 text-primary" />
                              <span>{item.location}</span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button asChild size="lg" className="w-full sm:w-auto">
                      <Link href="/contact">
                        {programDetailsContent.common.enrollButton}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="curriculum" className="mt-6 space-y-6">
                  <div className="grid gap-6">
                    {program.curriculum.map((item, index) => (
                      <Card
                        key={index}
                        className="overflow-hidden border-2 hover:border-primary/50 transition-all duration-300"
                      >
                        <CardContent className="p-6">
                          <h3 className="text-xl font-bold mb-2">
                            {item.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {item.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="pt-4">
                    <Button asChild size="lg" className="w-full sm:w-auto">
                      <Link href="/contact">
                        {programDetailsContent.common.requestButton}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="testimonials" className="mt-6 space-y-6">
                  <div className="grid gap-6">
                    {program.testimonials.map((testimonial, index) => (
                      <Card key={index} className="overflow-hidden">
                        <CardContent className="p-6">
                          <div className="flex flex-col space-y-4">
                            <div className="flex-1">
                              <svg
                                className="h-8 w-8 text-primary/40"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                stroke="none"
                              >
                                <path d="M11.0908 5.82916C7.46752 5.82916 4.52916 8.7675 4.52916 12.3908C4.52916 16.0142 7.46752 18.9525 11.0908 18.9525C14.7142 18.9525 17.6525 16.0142 17.6525 12.3908C17.6525 8.7675 14.7142 5.82916 11.0908 5.82916ZM11.0908 17.7858C8.11251 17.7858 5.69583 15.3692 5.69583 12.3908C5.69583 9.41251 8.11251 6.99583 11.0908 6.99583C14.0692 6.99583 16.4858 9.41251 16.4858 12.3908C16.4858 15.3692 14.0692 17.7858 11.0908 17.7858Z"></path>
                                <path d="M19.5975 5.62751C19.5975 6.48918 18.9 7.18668 18.0383 7.18668C17.1767 7.18668 16.4792 6.48918 16.4792 5.62751C16.4792 4.76584 17.1767 4.06834 18.0383 4.06834C18.9 4.06834 19.5975 4.76584 19.5975 5.62751Z"></path>
                                <path d="M22.9783 7.16751C22.8658 5.49001 22.4408 3.98001 21.2 2.74001C19.96 1.50001 18.45 1.07501 16.7725 0.962512C15.0358 0.831262 9.14998 0.831262 7.41331 0.962512C5.73581 1.07501 4.22581 1.50001 2.98581 2.74001C1.74581 3.98001 1.32081 5.49001 1.20831 7.16751C1.07706 8.90418 1.07706 14.79 1.20831 16.5267C1.32081 18.2042 1.74581 19.7142 2.98581 20.9542C4.22581 22.1942 5.73581 22.6192 7.41331 22.7317C9.14998 22.8629 15.0358 22.8629 16.7725 22.7317C18.45 22.6192 19.96 22.1942 21.2 20.9542C22.44 19.7142 22.865 18.2042 22.9783 16.5267C23.1096 14.79 23.1096 8.90418 22.9783 7.16751ZM20.6025 18.3942C20.1958 19.4025 19.4158 20.1825 18.4075 20.5892C16.8925 21.1892 13.4158 21.0475 11.0908 21.0475C8.76581 21.0475 5.28915 21.1892 3.77415 20.5892C2.76581 20.1825 1.98581 19.4025 1.57915 18.3942C0.979146 16.8792 1.12081 13.4025 1.12081 11.0775C1.12081 8.75251 0.979146 5.27584 1.57915 3.76084C1.98581 2.75251 2.76581 1.97251 3.77415 1.56584C5.28915 0.965845 8.76581 1.10751 11.0908 1.10751C13.4158 1.10751 16.8925 0.965845 18.4075 1.56584C19.4158 1.97251 20.1958 2.75251 20.6025 3.76084C21.2025 5.27584 21.0608 8.75251 21.0608 11.0775C21.0608 13.4025 21.2025 16.8792 20.6025 18.3942Z"></path>
                              </svg>
                              <p className="mt-4 text-lg italic">
                                {testimonial.quote}
                              </p>
                            </div>
                            <div>
                              <p className="font-semibold">
                                {testimonial.author}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-6">
              <Card className="overflow-hidden border-2 border-primary/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">
                    {programDetailsContent.common.interestCard.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {programDetailsContent.common.interestCard.description.replace(
                      "{programTitle}",
                      program.title
                    )}
                  </p>
                  <div className="space-y-3">
                    <Button asChild className="w-full">
                      <Link href="/contact">
                        {programDetailsContent.common.interestCard.visitButton}
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full">
                      <Link href="/contact">
                        {programDetailsContent.common.interestCard.infoButton}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">
                    {programDetailsContent.common.relatedPrograms}
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(programDetailsContent.programs)
                      .filter(([slug]) => slug !== params.slug)
                      .slice(0, 3)
                      .map(([slug, relatedProgram]) => (
                        <Link
                          key={slug}
                          href={`/programs/${slug}`}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                        >
                          <div className="p-2 rounded-full bg-primary/10 text-primary">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14"></path>
                              <path d="m12 5 7 7-7 7"></path>
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-medium">
                              {relatedProgram.title}
                            </h4>
                            <p className="text-xs text-muted-foreground">
                              {relatedProgram.ageRange}
                            </p>
                          </div>
                        </Link>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-subtle">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">
                    {programDetailsContent.common.resources.title}
                  </h3>
                  <div className="space-y-3">
                    {programDetailsContent.common.resources.items.map(
                      (item, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          className="w-full justify-start"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="mr-2"
                          >
                            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                          </svg>
                          {item.name}
                        </Button>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              {programDetailsContent.common.ctaSection.title}
            </h2>
            <p className="text-muted-foreground max-w-3xl mb-8">
              {programDetailsContent.common.ctaSection.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/contact">
                  {programDetailsContent.common.ctaSection.applyButton}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">
                  {programDetailsContent.common.ctaSection.visitButton}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
