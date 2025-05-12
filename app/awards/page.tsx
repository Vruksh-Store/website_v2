import Image from "next/image"
import { Trophy, Award, Medal, Star } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "Awards & Recognition",
  description: "Celebrating our achievements and recognition in special education.",
}

export default function AwardsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <PageHeader
            heading="Awards & Recognition"
            subheading="Celebrating our achievements and commitment to excellence in special education."
            gradient
          />

          <div className="grid gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
            <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 animate-glow">
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent z-10"></div>
                <Image
                  src="/placeholder.svg?height=300&width=600"
                  alt="Excellence in Special Education Award"
                  width={600}
                  height={300}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary hover:bg-primary/90">2023</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Trophy className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-bold">Excellence in Special Education</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Awarded by the National Association for Special Education for our innovative teaching methodologies
                  and inclusive practices.
                </p>
                <div className="flex items-center text-sm text-muted-foreground">
                  <span className="font-medium">Presented by:</span>
                  <span className="ml-2">National Association for Special Education</span>
                </div>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 animate-glow">
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent z-10"></div>
                <Image
                  src="/placeholder.svg?height=300&width=600"
                  alt="Inclusive Education Champion Award"
                  width={600}
                  height={300}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary hover:bg-primary/90">2022</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-bold">Inclusive Education Champion</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Recognized for our commitment to creating an inclusive learning environment that celebrates diversity
                  and promotes equal opportunities.
                </p>
                <div className="flex items-center text-sm text-muted-foreground">
                  <span className="font-medium">Presented by:</span>
                  <span className="ml-2">Inclusive Education Foundation</span>
                </div>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 animate-glow">
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent z-10"></div>
                <Image
                  src="/placeholder.svg?height=300&width=600"
                  alt="Community Impact Award"
                  width={600}
                  height={300}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary hover:bg-primary/90">2021</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Medal className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-bold">Community Impact Award</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Honored for our significant contribution to the community through awareness programs, parent support
                  initiatives, and advocacy for children with special needs.
                </p>
                <div className="flex items-center text-sm text-muted-foreground">
                  <span className="font-medium">Presented by:</span>
                  <span className="ml-2">City Council of Mumbai</span>
                </div>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 animate-glow">
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent z-10"></div>
                <Image
                  src="/placeholder.svg?height=300&width=600"
                  alt="Innovation in Therapy Services Award"
                  width={600}
                  height={300}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary hover:bg-primary/90">2020</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-bold">Innovation in Therapy Services</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Recognized for our integrated therapy approach and innovative techniques that have shown remarkable
                  results in supporting children's development.
                </p>
                <div className="flex items-center text-sm text-muted-foreground">
                  <span className="font-medium">Presented by:</span>
                  <span className="ml-2">Association of Therapy Professionals</span>
                </div>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 animate-glow">
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent z-10"></div>
                <Image
                  src="/placeholder.svg?height=300&width=600"
                  alt="Educational Leadership Award"
                  width={600}
                  height={300}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary hover:bg-primary/90">2019</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Trophy className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-bold">Educational Leadership Award</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Awarded to our principal, Dr. Meera Patel, for her visionary leadership and dedication to advancing
                  special education practices.
                </p>
                <div className="flex items-center text-sm text-muted-foreground">
                  <span className="font-medium">Presented by:</span>
                  <span className="ml-2">Education Excellence Forum</span>
                </div>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 animate-glow">
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent z-10"></div>
                <Image
                  src="/placeholder.svg?height=300&width=600"
                  alt="Best Vocational Training Program Award"
                  width={600}
                  height={300}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary hover:bg-primary/90">2018</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-bold">Best Vocational Training Program</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Honored for our exceptional vocational training program that has successfully prepared students for
                  meaningful employment and independence.
                </p>
                <div className="flex items-center text-sm text-muted-foreground">
                  <span className="font-medium">Presented by:</span>
                  <span className="ml-2">Vocational Education Society</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Certifications & Accreditations</h2>
            <div className="w-20 h-1 bg-primary"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-center p-6 bg-background rounded-lg shadow-sm border">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">National Accreditation for Special Education Institutions</h3>
              <p className="text-muted-foreground text-center">
                Accredited for meeting the highest standards in special education curriculum, facilities, and staff
                qualifications.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-background rounded-lg shadow-sm border">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">ISO 9001:2015 Certification</h3>
              <p className="text-muted-foreground text-center">
                Certified for implementing quality management systems that consistently provide services meeting student
                and regulatory requirements.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-background rounded-lg shadow-sm border">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Rehabilitation Council of India Recognition</h3>
              <p className="text-muted-foreground text-center">
                Recognized by the Rehabilitation Council of India for maintaining high standards in special education
                and rehabilitation services.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Staff Achievements</h2>
            <div className="w-20 h-1 bg-primary"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-3">
                <div className="md:col-span-1">
                  <Image
                    src="/placeholder.svg?height=300&width=300"
                    alt="Dr. Meera Patel"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 md:col-span-2">
                  <h3 className="text-xl font-bold mb-2">Dr. Meera Patel</h3>
                  <p className="text-sm text-muted-foreground mb-4">Principal</p>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">National Teacher Award 2022</span> - For outstanding contribution
                        to special education
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Published Research</span> - "Innovative Approaches in Teaching
                        Children with Autism" in the International Journal of Special Education
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Speaker</span> - Keynote speaker at the National Conference on
                        Inclusive Education 2023
                      </p>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-3">
                <div className="md:col-span-1">
                  <Image
                    src="/placeholder.svg?height=300&width=300"
                    alt="Rajesh Kumar"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 md:col-span-2">
                  <h3 className="text-xl font-bold mb-2">Rajesh Kumar</h3>
                  <p className="text-sm text-muted-foreground mb-4">Head of Vocational Training</p>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Innovation in Vocational Training Award 2021</span> - For
                        developing the school's successful vocational program
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Community Partnership Award</span> - For establishing partnerships
                        with local businesses for student internships
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Certification</span> - Advanced certification in Vocational
                        Rehabilitation for Special Needs
                      </p>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-3">
                <div className="md:col-span-1">
                  <Image
                    src="/placeholder.svg?height=300&width=300"
                    alt="Priya Sharma"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 md:col-span-2">
                  <h3 className="text-xl font-bold mb-2">Priya Sharma</h3>
                  <p className="text-sm text-muted-foreground mb-4">Lead Speech Therapist</p>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Excellence in Therapy Award 2023</span> - From the Association of
                        Speech and Language Therapists
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Research Grant</span> - Received grant for research on
                        augmentative communication techniques
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Workshop Facilitator</span> - Conducts national workshops on
                        communication strategies for non-verbal children
                      </p>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-3">
                <div className="md:col-span-1">
                  <Image
                    src="/placeholder.svg?height=300&width=300"
                    alt="Anand Desai"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 md:col-span-2">
                  <h3 className="text-xl font-bold mb-2">Anand Desai</h3>
                  <p className="text-sm text-muted-foreground mb-4">Special Education Coordinator</p>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Innovative Teaching Award 2022</span> - For developing adaptive
                        teaching methodologies
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Published Author</span> - Co-authored a book on inclusive
                        classroom strategies
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Medal className="h-5 w-5 text-primary mr-2 shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Advanced Certification</span> - In assistive technology
                        implementation for special education
                      </p>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Our Commitment to Excellence</h2>
            <p className="text-muted-foreground max-w-3xl mb-8">
              At Vruksh Special School, we are dedicated to maintaining the highest standards in special education. Our
              awards and recognitions reflect our ongoing commitment to providing exceptional services and support to
              our students and their families.
            </p>
            <div className="grid gap-8 md:grid-cols-3 w-full max-w-4xl">
              <div className="flex flex-col items-center p-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M20 7h-9"></path>
                    <path d="M14 17H5"></path>
                    <circle cx="17" cy="17" r="3"></circle>
                    <circle cx="7" cy="7" r="3"></circle>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Continuous Improvement</h3>
                <p className="text-sm text-muted-foreground text-center">
                  We constantly evaluate and enhance our programs and services to provide the best possible education.
                </p>
              </div>

              <div className="flex flex-col items-center p-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Professional Development</h3>
                <p className="text-sm text-muted-foreground text-center">
                  We invest in ongoing training and education for our staff to stay at the forefront of special
                  education practices.
                </p>
              </div>

              <div className="flex flex-col items-center p-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Innovation</h3>
                <p className="text-sm text-muted-foreground text-center">
                  We embrace new methodologies, technologies, and approaches to enhance learning outcomes for our
                  students.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
