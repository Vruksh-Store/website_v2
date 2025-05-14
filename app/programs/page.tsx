// import Link from "next/link"
// import Image from "next/image"
// import { ArrowRight, BookOpen, Brain, HeartHandshake, Lightbulb, Puzzle, Users } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import { PageHeader } from "@/components/page-header"
// import { Badge } from "@/components/ui/badge"

// export const metadata = {
//   title: "Programs",
//   description: "Explore our specialized educational programs designed to meet diverse learning needs.",
// }

// export default function ProgramsPage() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
//         <div className="container px-4 md:px-6">
//           <PageHeader
//             heading="Our Programs"
//             subheading="Explore our specialized educational programs designed to meet diverse learning needs."
//             gradient
//           />

//           <div className="grid gap-6 mt-12 md:grid-cols-2 lg:grid-cols-3">
//             <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
//               <div className="relative overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=600"
//                   alt="Early Intervention Program"
//                   width={600}
//                   height={300}
//                   className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//                 <div className="absolute top-4 right-4">
//                   <Badge className="bg-primary hover:bg-primary/90">Ages 2-6</Badge>
//                 </div>
//               </div>
//               <CardHeader>
//                 <div className="flex items-center gap-2">
//                   <div className="p-2 rounded-full bg-primary/10 text-primary">
//                     <Puzzle className="h-5 w-5" />
//                   </div>
//                   <CardTitle>Early Intervention</CardTitle>
//                 </div>
//                 <CardDescription>
//                   Developmental support through play-based learning and specialized therapies
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Sensory integration activities</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Pre-academic skills development</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Communication and social skills</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full group">
//                   <Link href="/programs/early-intervention">
//                     Learn More
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Link>
//                 </Button>
//               </CardFooter>
//             </Card>

//             <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
//               <div className="relative overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=600"
//                   alt="Primary Education Program"
//                   width={600}
//                   height={300}
//                   className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//                 <div className="absolute top-4 right-4">
//                   <Badge className="bg-primary hover:bg-primary/90">Ages 6-14</Badge>
//                 </div>
//               </div>
//               <CardHeader>
//                 <div className="flex items-center gap-2">
//                   <div className="p-2 rounded-full bg-primary/10 text-primary">
//                     <BookOpen className="h-5 w-5" />
//                   </div>
//                   <CardTitle>Primary Education</CardTitle>
//                 </div>
//                 <CardDescription>Structured curriculum adapted to meet individual learning needs</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Individualized Education Plans (IEPs)</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Functional academics</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Life skills training</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full group">
//                   <Link href="/programs/primary-education">
//                     Learn More
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Link>
//                 </Button>
//               </CardFooter>
//             </Card>

//             <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
//               <div className="relative overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=600"
//                   alt="Vocational Training Program"
//                   width={600}
//                   height={300}
//                   className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//                 <div className="absolute top-4 right-4">
//                   <Badge className="bg-primary hover:bg-primary/90">Ages 14+</Badge>
//                 </div>
//               </div>
//               <CardHeader>
//                 <div className="flex items-center gap-2">
//                   <div className="p-2 rounded-full bg-primary/10 text-primary">
//                     <Lightbulb className="h-5 w-5" />
//                   </div>
//                   <CardTitle>Vocational Training</CardTitle>
//                 </div>
//                 <CardDescription>
//                   Practical skills for greater independence and employment opportunities
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Crafts and handmade products</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Basic computer skills</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Cooking and home management</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full group">
//                   <Link href="/programs/vocational-training">
//                     Learn More
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Link>
//                 </Button>
//               </CardFooter>
//             </Card>

//             <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
//               <div className="relative overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=600"
//                   alt="Therapy Services"
//                   width={600}
//                   height={300}
//                   className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//                 <div className="absolute top-4 right-4">
//                   <Badge className="bg-primary hover:bg-primary/90">All Ages</Badge>
//                 </div>
//               </div>
//               <CardHeader>
//                 <div className="flex items-center gap-2">
//                   <div className="p-2 rounded-full bg-primary/10 text-primary">
//                     <Brain className="h-5 w-5" />
//                   </div>
//                   <CardTitle>Therapy Services</CardTitle>
//                 </div>
//                 <CardDescription>Comprehensive therapy services integrated into educational programs</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Speech and language therapy</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Occupational therapy</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Physical therapy</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full group">
//                   <Link href="/programs/therapy-services">
//                     Learn More
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Link>
//                 </Button>
//               </CardFooter>
//             </Card>

//             <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
//               <div className="relative overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=600"
//                   alt="Parent Training"
//                   width={600}
//                   height={300}
//                   className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//                 <div className="absolute top-4 right-4">
//                   <Badge className="bg-primary hover:bg-primary/90">For Parents</Badge>
//                 </div>
//               </div>
//               <CardHeader>
//                 <div className="flex items-center gap-2">
//                   <div className="p-2 rounded-full bg-primary/10 text-primary">
//                     <Users className="h-5 w-5" />
//                   </div>
//                   <CardTitle>Parent Training</CardTitle>
//                 </div>
//                 <CardDescription>
//                   Empowering parents with knowledge and strategies to support their children
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Behavior management techniques</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Home-based intervention strategies</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Support group sessions</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full group">
//                   <Link href="/programs/parent-training">
//                     Learn More
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Link>
//                 </Button>
//               </CardFooter>
//             </Card>

//             <Card className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
//               <div className="relative overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=600"
//                   alt="Summer Programs"
//                   width={600}
//                   height={300}
//                   className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//                 <div className="absolute top-4 right-4">
//                   <Badge className="bg-primary hover:bg-primary/90">Seasonal</Badge>
//                 </div>
//               </div>
//               <CardHeader>
//                 <div className="flex items-center gap-2">
//                   <div className="p-2 rounded-full bg-primary/10 text-primary">
//                     <HeartHandshake className="h-5 w-5" />
//                   </div>
//                   <CardTitle>Summer Programs</CardTitle>
//                 </div>
//                 <CardDescription>
//                   Engaging activities during school breaks to maintain skills and have fun
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Arts and crafts workshops</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Outdoor activities and field trips</span>
//                   </li>
//                   <li className="flex items-start">
//                     <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
//                     <span>Social skills development</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full group">
//                   <Link href="/programs/summer-programs">
//                     Learn More
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Link>
//                 </Button>
//               </CardFooter>
//             </Card>
//           </div>
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-24 bg-muted">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-10 lg:grid-cols-2 items-center">
//             <div className="space-y-4">
//               <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-gradient">
//                 Our Approach to Special Education
//               </h2>
//               <p className="text-muted-foreground md:text-lg">
//                 At Vruksh Special School, we believe in a holistic approach to education that addresses the unique needs
//                 of each child. Our programs are designed to:
//               </p>
//               <ul className="space-y-2">
//                 <li className="flex items-start">
//                   <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="18"
//                       height="18"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     >
//                       <polyline points="20 6 9 17 4 12"></polyline>
//                     </svg>
//                   </div>
//                   <span>Develop independence and self-confidence</span>
//                 </li>
//                 <li className="flex items-start">
//                   <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="18"
//                       height="18"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     >
//                       <polyline points="20 6 9 17 4 12"></polyline>
//                     </svg>
//                   </div>
//                   <span>Build communication and social skills</span>
//                 </li>
//                 <li className="flex items-start">
//                   <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="18"
//                       height="18"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     >
//                       <polyline points="20 6 9 17 4 12"></polyline>
//                     </svg>
//                   </div>
//                   <span>Enhance cognitive and motor skills</span>
//                 </li>
//                 <li className="flex items-start">
//                   <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="18"
//                       height="18"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     >
//                       <polyline points="20 6 9 17 4 12"></polyline>
//                     </svg>
//                   </div>
//                   <span>Foster emotional regulation and well-being</span>
//                 </li>
//                 <li className="flex items-start">
//                   <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="18"
//                       height="18"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     >
//                       <polyline points="20 6 9 17 4 12"></polyline>
//                     </svg>
//                   </div>
//                   <span>Prepare for meaningful community integration</span>
//                 </li>
//               </ul>
//               <div className="pt-4">
//                 <Button asChild>
//                   <Link href="/contact">Schedule a Consultation</Link>
//                 </Button>
//               </div>
//             </div>
//             <div className="relative">
//               <div className="absolute -inset-4 rounded-xl bg-primary/10 animate-pulse-slow -z-10"></div>
//               <Image
//                 src="/placeholder.svg?height=600&width=800"
//                 alt="Students engaged in learning activities"
//                 width={800}
//                 height={600}
//                 className="rounded-lg shadow-xl"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-24">
//         <div className="container px-4 md:px-6">
//           <div className="flex flex-col items-center text-center mb-12">
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
//             <div className="mt-4 w-20 h-1 bg-primary"></div>
//           </div>

//           <div className="grid gap-6 md:grid-cols-2 lg:gap-12">
//             <div className="space-y-4">
//               <div className="space-y-2">
//                 <h3 className="text-xl font-semibold">How do I know which program is right for my child?</h3>
//                 <p className="text-muted-foreground">
//                   Our admission process includes a comprehensive assessment to determine the most appropriate program
//                   for your child based on their age, abilities, and needs. Our team will guide you through this process
//                   and make recommendations.
//                 </p>
//               </div>

//               <div className="space-y-2">
//                 <h3 className="text-xl font-semibold">What is the student-to-teacher ratio in your programs?</h3>
//                 <p className="text-muted-foreground">
//                   We maintain small class sizes with a low student-to-teacher ratio, typically 4:1 or 5:1, depending on
//                   the program and the specific needs of the students. Some programs may have additional teaching
//                   assistants.
//                 </p>
//               </div>

//               <div className="space-y-2">
//                 <h3 className="text-xl font-semibold">Do you offer transportation services?</h3>
//                 <p className="text-muted-foreground">
//                   Yes, we offer transportation services within a certain radius of the school. Please contact our
//                   administrative office for details about routes and availability.
//                 </p>
//               </div>
//             </div>

//             <div className="space-y-4">
//               <div className="space-y-2">
//                 <h3 className="text-xl font-semibold">How often will I receive updates on my child's progress?</h3>
//                 <p className="text-muted-foreground">
//                   We provide quarterly progress reports and conduct parent-teacher meetings twice a year. Additionally,
//                   we maintain regular communication through a communication book and are available for individual
//                   meetings as needed.
//                 </p>
//               </div>

//               <div className="space-y-2">
//                 <h3 className="text-xl font-semibold">
//                   Are your programs year-round or do you follow a traditional school calendar?
//                 </h3>
//                 <p className="text-muted-foreground">
//                   Our core educational programs follow a traditional school calendar with breaks. However, we offer
//                   summer programs during the longer breaks to provide continuity and prevent regression of skills.
//                 </p>
//               </div>

//               <div className="space-y-2">
//                 <h3 className="text-xl font-semibold">What qualifications do your teachers and therapists have?</h3>
//                 <p className="text-muted-foreground">
//                   All our teachers have specialized training in special education, and our therapists are licensed
//                   professionals in their respective fields. Many staff members have advanced degrees and certifications
//                   in areas such as autism spectrum disorders, behavior analysis, and sensory integration.
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="mt-12 text-center">
//             <p className="text-muted-foreground mb-4">Still have questions about our programs?</p>
//             <Button asChild>
//               <Link href="/contact">Contact Us</Link>
//             </Button>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }



import Link from "next/link"
import Image from "next/image"
import { ArrowRight, BookOpen, Brain, HeartHandshake, Lightbulb, Puzzle, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { programContent } from "../../components/Content/programContent"

export const metadata = programContent.metadata

export default function ProgramsPage() {
  const iconComponents = {
    Puzzle,
    BookOpen,
    Lightbulb,
    Brain,
    Users,
    HeartHandshake
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <PageHeader
            heading={programContent.header.heading}
            subheading={programContent.header.subheading}
            gradient
          />

          <div className="grid gap-6 mt-12 md:grid-cols-2 lg:grid-cols-3">
            {programContent.programs.map((program, index) => {
              const IconComponent = iconComponents[program.icon as keyof typeof iconComponents];
              return (
                <Card key={index} className="group overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <Image
                      src={program.image}
                      alt={program.title}
                      width={600}
                      height={300}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-primary hover:bg-primary/90">{program.ageRange}</Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-full bg-primary/10 text-primary">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <CardTitle>{program.title}</CardTitle>
                    </div>
                    <CardDescription>{program.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      {program.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                          <ArrowRight className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full group">
                      <Link href={program.link}>
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-gradient">
                {programContent.approach.title}
              </h2>
              <p className="text-muted-foreground md:text-lg">
                {programContent.approach.description}
              </p>
              <ul className="space-y-2">
                {programContent.approach.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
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
              <div className="pt-4">
                <Button asChild>
                  <Link href={programContent.approach.cta.link}>
                    {programContent.approach.cta.text}
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-primary/10 animate-pulse-slow -z-10"></div>
              <Image
                src={programContent.approach.image.src}
                alt={programContent.approach.image.alt}
                width={800}
                height={600}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {programContent.faqs.title}
            </h2>
            <div className="mt-4 w-20 h-1 bg-primary"></div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:gap-12">
            {programContent.faqs.items.slice(0, 3).map((faq, index) => (
              <div key={index} className="space-y-2">
                <h3 className="text-xl font-semibold">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
            {programContent.faqs.items.slice(3).map((faq, index) => (
              <div key={index + 3} className="space-y-2">
                <h3 className="text-xl font-semibold">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">{programContent.faqs.cta.text}</p>
            <Button asChild>
              <Link href={programContent.faqs.cta.link}>
                {programContent.faqs.cta.buttonText}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}