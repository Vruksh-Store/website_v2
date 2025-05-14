// import Image from "next/image"
// import Link from "next/link"
// import { ArrowRight, Calendar, Clock, Heart, Lightbulb, Users, BookOpen } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import { PageHeader } from "@/components/page-header"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// export const metadata = {
//   title: "Volunteer",
//   description: "Join our volunteer program and make a difference in the lives of children with special needs.",
// }

// export default function VolunteerPage() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
//             <Image
//               src="/placeholder.svg?height=550&width=550"
//               width="550"
//               height="550"
//               alt="Volunteers working with students"
//               className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square animate-float"
//             />
//             <div className="flex flex-col justify-center space-y-4">
//               <PageHeader
//                 heading="Volunteer With Us"
//                 subheading="Make a meaningful difference in the lives of children with special needs by sharing your time and talents."
//                 gradient
//                 className="items-start text-left"
//               />
//               <p className="text-muted-foreground">
//                 Our volunteers play a vital role in supporting our mission and enhancing the educational experience of
//                 our students. Whether you have a few hours a week or can commit to a longer-term project, there are many
//                 ways to get involved.
//               </p>
//               <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
//                 <Button asChild size="lg" className="group">
//                   <Link href="#opportunities">
//                     Explore Opportunities
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Link>
//                 </Button>
//                 <Button asChild variant="outline" size="lg">
//                   <Link href="#apply">Apply Now</Link>
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section id="why-volunteer" className="w-full py-12 md:py-24 bg-muted">
//         <div className="container px-4 md:px-6">
//           <div className="flex flex-col items-center text-center mb-12">
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Why Volunteer With Us?</h2>
//             <div className="w-20 h-1 bg-primary"></div>
//           </div>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <Heart className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Make a Difference</CardTitle>
//                 <CardDescription>
//                   Your time and talents can have a profound impact on the lives of children with special needs, helping
//                   them develop skills and confidence.
//                 </CardDescription>
//               </CardHeader>
//             </Card>

//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <Lightbulb className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Gain Experience</CardTitle>
//                 <CardDescription>
//                   Develop valuable skills and insights in special education, therapy techniques, and working with
//                   diverse learning needs.
//                 </CardDescription>
//               </CardHeader>
//             </Card>

//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <Users className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Join a Community</CardTitle>
//                 <CardDescription>
//                   Become part of a supportive community dedicated to creating an inclusive environment where every child
//                   can thrive.
//                 </CardDescription>
//               </CardHeader>
//             </Card>

//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <Calendar className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Flexible Opportunities</CardTitle>
//                 <CardDescription>
//                   We offer a variety of volunteer roles with different time commitments to accommodate your schedule and
//                   interests.
//                 </CardDescription>
//               </CardHeader>
//             </Card>

//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <BookOpen className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Professional Development</CardTitle>
//                 <CardDescription>
//                   Receive training and mentorship from our experienced staff, enhancing your skills and knowledge in
//                   special education.
//                 </CardDescription>
//               </CardHeader>
//             </Card>

//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <Heart className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Personal Fulfillment</CardTitle>
//                 <CardDescription>
//                   Experience the joy and satisfaction that comes from making a meaningful contribution to the lives of
//                   others.
//                 </CardDescription>
//               </CardHeader>
//             </Card>
//           </div>
//         </div>
//       </section>

//       <section id="opportunities" className="w-full py-12 md:py-24">
//         <div className="container px-4 md:px-6">
//           <div className="flex flex-col items-center text-center mb-12">
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Volunteer Opportunities</h2>
//             <p className="text-muted-foreground max-w-3xl">
//               We offer a variety of volunteer roles to match your interests, skills, and availability. All volunteers
//               receive orientation and training.
//             </p>
//             <div className="mt-4 w-20 h-1 bg-primary"></div>
//           </div>

//           <Tabs defaultValue="classroom" className="w-full">
//             <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
//               <TabsTrigger value="classroom">Classroom Support</TabsTrigger>
//               <TabsTrigger value="events">Events & Activities</TabsTrigger>
//               <TabsTrigger value="administrative">Administrative</TabsTrigger>
//               <TabsTrigger value="specialized">Specialized Skills</TabsTrigger>
//             </TabsList>

//             <TabsContent value="classroom" className="mt-6">
//               <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Classroom Assistant"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Regular Commitment
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Classroom Assistant</CardTitle>
//                     <CardDescription>
//                       Support teachers in classroom activities, help students with assignments, and provide one-on-one
//                       attention.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>4-8 hours per week</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Minimum 3-month commitment</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>

//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Reading Buddy"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Flexible Schedule
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Reading Buddy</CardTitle>
//                     <CardDescription>
//                       Read with students one-on-one or in small groups to help develop literacy skills and foster a love
//                       of reading.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>2-4 hours per week</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Flexible commitment</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>

//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Playground Monitor"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Regular Commitment
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Playground Monitor</CardTitle>
//                     <CardDescription>
//                       Supervise and engage with students during recess and outdoor activities, ensuring safety and
//                       promoting social interaction.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>2-5 hours per week</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Minimum 2-month commitment</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>
//               </div>
//             </TabsContent>

//             <TabsContent value="events" className="mt-6">
//               <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Event Coordinator"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Project-Based
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Event Coordinator</CardTitle>
//                     <CardDescription>
//                       Help plan and organize school events, fundraisers, and community awareness activities.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Variable hours</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Project-based commitment</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>

//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Field Trip Chaperone"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Occasional
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Field Trip Chaperone</CardTitle>
//                     <CardDescription>
//                       Accompany students on educational outings and community integration activities, providing
//                       supervision and support.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>4-8 hours per trip</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>As needed throughout the year</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>

//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Special Events Volunteer"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Seasonal
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Special Events Volunteer</CardTitle>
//                     <CardDescription>
//                       Assist with annual events such as the school fair, sports day, cultural celebrations, and
//                       graduation ceremonies.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>4-12 hours per event</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Seasonal throughout the year</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>
//               </div>
//             </TabsContent>

//             <TabsContent value="administrative" className="mt-6">
//               <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Office Assistant"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Regular Commitment
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Office Assistant</CardTitle>
//                     <CardDescription>
//                       Help with administrative tasks such as filing, data entry, answering phones, and organizing
//                       materials.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>4-10 hours per week</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Minimum 3-month commitment</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>

//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Library Organizer"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Flexible Schedule
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Library Organizer</CardTitle>
//                     <CardDescription>
//                       Maintain and organize the school's resource library, catalog materials, and assist with book
//                       loans.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>2-6 hours per week</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Flexible commitment</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>

//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Newsletter Contributor"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Project-Based
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Newsletter Contributor</CardTitle>
//                     <CardDescription>
//                       Help create content for the school newsletter, including writing articles, taking photographs, and
//                       designing layouts.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>2-8 hours per month</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Quarterly publication schedule</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>
//               </div>
//             </TabsContent>

//             <TabsContent value="specialized" className="mt-6">
//               <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Art Workshop Leader"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Project-Based
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Art Workshop Leader</CardTitle>
//                     <CardDescription>
//                       Share your artistic skills by leading workshops in painting, drawing, crafts, or other creative
//                       activities.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>2-4 hours per session</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>One-time or recurring sessions</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>

//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Music Volunteer"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Flexible Schedule
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Music Volunteer</CardTitle>
//                     <CardDescription>
//                       Assist with music therapy sessions, teach basic instrument skills, or lead singing activities.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>2-4 hours per week</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Minimum 2-month commitment</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>

//                 <Card className="overflow-hidden">
//                   <div className="relative">
//                     <Image
//                       src="/placeholder.svg?height=200&width=400"
//                       alt="Technology Support"
//                       width={400}
//                       height={200}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
//                       Regular Commitment
//                     </div>
//                   </div>
//                   <CardHeader>
//                     <CardTitle>Technology Support</CardTitle>
//                     <CardDescription>
//                       Provide technical assistance with computers, assistive technology, and digital learning tools.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center">
//                         <Clock className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>4-8 hours per week</span>
//                       </div>
//                       <div className="flex items-center">
//                         <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
//                         <span>Minimum 3-month commitment</span>
//                       </div>
//                     </div>
//                   </CardContent>
//                   <CardFooter>
//                     <Button asChild className="w-full">
//                       <Link href="#apply">Apply for This Role</Link>
//                     </Button>
//                   </CardFooter>
//                 </Card>
//               </div>
//             </TabsContent>
//           </Tabs>
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-24 bg-muted">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-10 lg:grid-cols-2 items-center">
//             <div>
//               <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-gradient">Volunteer Stories</h2>
//               <p className="text-muted-foreground mb-6">
//                 Hear from some of our dedicated volunteers about their experiences at Vruksh Special School.
//               </p>

//               <div className="space-y-6">
//                 <Card className="bg-background/80 backdrop-blur">
//                   <CardContent className="p-6">
//                     <div className="flex flex-col space-y-4">
//                       <p className="italic">
//                         "Volunteering at Vruksh has been one of the most rewarding experiences of my life. Seeing the
//                         progress and joy in the students' faces week after week is incredibly fulfilling. I've learned
//                         so much about patience, communication, and the unique abilities of each child."
//                       </p>
//                       <div className="flex items-center">
//                         <Image
//                           src="/placeholder.svg?height=60&width=60"
//                           alt="Volunteer"
//                           width={60}
//                           height={60}
//                           className="rounded-full mr-4"
//                         />
//                         <div>
//                           <p className="font-semibold">Anita Desai</p>
//                           <p className="text-sm text-muted-foreground">Classroom Assistant Volunteer, 2 years</p>
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>

//                 <Card className="bg-background/80 backdrop-blur">
//                   <CardContent className="p-6">
//                     <div className="flex flex-col space-y-4">
//                       <p className="italic">
//                         "As a retired music teacher, I wanted to continue sharing my passion for music. The students at
//                         Vruksh respond so beautifully to music activities, and it's been wonderful to see how music can
//                         help them express themselves and develop new skills."
//                       </p>
//                       <div className="flex items-center">
//                         <Image
//                           src="/placeholder.svg?height=60&width=60"
//                           alt="Volunteer"
//                           width={60}
//                           height={60}
//                           className="rounded-full mr-4"
//                         />
//                         <div>
//                           <p className="font-semibold">Rajesh Kumar</p>
//                           <p className="text-sm text-muted-foreground">Music Volunteer, 3 years</p>
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </div>
//             </div>

//             <div className="relative">
//               <div className="absolute -inset-4 rounded-xl bg-primary/10 animate-pulse-slow -z-10"></div>
//               <Image
//                 src="/placeholder.svg?height=600&width=800"
//                 alt="Volunteers working with students"
//                 width={800}
//                 height={600}
//                 className="rounded-lg shadow-xl"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       <section id="apply" className="w-full py-12 md:py-24">
//         <div className="container px-4 md:px-6">
//           <div className="flex flex-col items-center text-center mb-12">
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Apply to Volunteer</h2>
//             <p className="text-muted-foreground max-w-3xl">
//               Ready to make a difference? Complete our volunteer application form to get started. Our volunteer
//               coordinator will contact you to discuss opportunities that match your interests and availability.
//             </p>
//             <div className="mt-4 w-20 h-1 bg-primary"></div>
//           </div>

//           <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
//             <Card>
//               <CardContent className="p-6">
//                 <form className="space-y-4">
//                   <div className="grid gap-4 md:grid-cols-2">
//                     <div className="space-y-2">
//                       <label htmlFor="first-name" className="text-sm font-medium">
//                         First Name
//                       </label>
//                       <input
//                         id="first-name"
//                         placeholder="Your first name"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="last-name" className="text-sm font-medium">
//                         Last Name
//                       </label>
//                       <input
//                         id="last-name"
//                         placeholder="Your last name"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid gap-4 md:grid-cols-2">
//                     <div className="space-y-2">
//                       <label htmlFor="email" className="text-sm font-medium">
//                         Email
//                       </label>
//                       <input
//                         id="email"
//                         type="email"
//                         placeholder="Your email address"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="phone" className="text-sm font-medium">
//                         Phone
//                       </label>
//                       <input
//                         id="phone"
//                         placeholder="Your phone number"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       />
//                     </div>
//                   </div>

//                   <div className="space-y-2">
//                     <label htmlFor="address" className="text-sm font-medium">
//                       Address
//                     </label>
//                     <input
//                       id="address"
//                       placeholder="Your address"
//                       className="w-full p-2 rounded-md border border-input bg-background"
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <label htmlFor="interests" className="text-sm font-medium">
//                       Areas of Interest (Select all that apply)
//                     </label>
//                     <div className="grid gap-2 md:grid-cols-2">
//                       <div className="flex items-center">
//                         <input id="classroom" type="checkbox" className="mr-2" />
//                         <label htmlFor="classroom">Classroom Support</label>
//                       </div>
//                       <div className="flex items-center">
//                         <input id="events" type="checkbox" className="mr-2" />
//                         <label htmlFor="events">Events & Activities</label>
//                       </div>
//                       <div className="flex items-center">
//                         <input id="administrative" type="checkbox" className="mr-2" />
//                         <label htmlFor="administrative">Administrative</label>
//                       </div>
//                       <div className="flex items-center">
//                         <input id="specialized" type="checkbox" className="mr-2" />
//                         <label htmlFor="specialized">Specialized Skills</label>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="space-y-2">
//                     <label htmlFor="availability" className="text-sm font-medium">
//                       Availability
//                     </label>
//                     <div className="grid gap-2 md:grid-cols-2">
//                       <div className="flex items-center">
//                         <input id="weekday-morning" type="checkbox" className="mr-2" />
//                         <label htmlFor="weekday-morning">Weekday Mornings</label>
//                       </div>
//                       <div className="flex items-center">
//                         <input id="weekday-afternoon" type="checkbox" className="mr-2" />
//                         <label htmlFor="weekday-afternoon">Weekday Afternoons</label>
//                       </div>
//                       <div className="flex items-center">
//                         <input id="weekend" type="checkbox" className="mr-2" />
//                         <label htmlFor="weekend">Weekends</label>
//                       </div>
//                       <div className="flex items-center">
//                         <input id="flexible" type="checkbox" className="mr-2" />
//                         <label htmlFor="flexible">Flexible</label>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="space-y-2">
//                     <label htmlFor="experience" className="text-sm font-medium">
//                       Relevant Experience
//                     </label>
//                     <textarea
//                       id="experience"
//                       placeholder="Please describe any relevant experience or skills you have"
//                       rows={4}
//                       className="w-full p-2 rounded-md border border-input bg-background"
//                     ></textarea>
//                   </div>

//                   <div className="space-y-2">
//                     <label htmlFor="motivation" className="text-sm font-medium">
//                       Motivation for Volunteering
//                     </label>
//                     <textarea
//                       id="motivation"
//                       placeholder="Please tell us why you are interested in volunteering with Vruksh Special School"
//                       rows={4}
//                       className="w-full p-2 rounded-md border border-input bg-background"
//                     ></textarea>
//                   </div>

//                   <div className="flex items-center">
//                     <input id="background-check" type="checkbox" className="mr-2" />
//                     <label htmlFor="background-check" className="text-sm">
//                       I understand that volunteering with children requires a background check, and I consent to this
//                       process.
//                     </label>
//                   </div>

//                   <Button type="submit" className="w-full">
//                     Submit Application
//                   </Button>
//                 </form>
//               </CardContent>
//             </Card>

//             <div className="space-y-6">
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Volunteer Process</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <ol className="space-y-4">
//                     <li className="flex items-start">
//                       <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                         1
//                       </div>
//                       <span>Submit your application</span>
//                     </li>
//                     <li className="flex items-start">
//                       <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                         2
//                       </div>
//                       <span>Interview with our volunteer coordinator</span>
//                     </li>
//                     <li className="flex items-start">
//                       <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                         3
//                       </div>
//                       <span>Complete background check</span>
//                     </li>
//                     <li className="flex items-start">
//                       <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                         4
//                       </div>
//                       <span>Attend orientation and training</span>
//                     </li>
//                     <li className="flex items-start">
//                       <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                         5
//                       </div>
//                       <span>Begin your volunteer journey!</span>
//                     </li>
//                   </ol>
//                 </CardContent>
//               </Card>

//               <Card>
//                 <CardHeader>
//                   <CardTitle>Contact Information</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="space-y-4">
//                     <div className="flex items-start">
//                       <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="16"
//                           height="16"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         >
//                           <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
//                         </svg>
//                       </div>
//                       <div>
//                         <p className="font-medium">Phone</p>
//                         <p className="text-sm text-muted-foreground">+91 22 1234 5678</p>
//                       </div>
//                     </div>
//                     <div className="flex items-start">
//                       <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="16"
//                           height="16"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         >
//                           <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
//                           <polyline points="22,6 12,13 2,6"></polyline>
//                         </svg>
//                       </div>
//                       <div>
//                         <p className="font-medium">Email</p>
//                         <p className="text-sm text-muted-foreground">volunteer@vrukshschool.org</p>
//                       </div>
//                     </div>
//                     <div className="flex items-start">
//                       <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="16"
//                           height="16"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         >
//                           <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"></path>
//                           <circle cx="12" cy="10" r="3"></circle>
//                         </svg>
//                       </div>
//                       <div>
//                         <p className="font-medium">Address</p>
//                         <p className="text-sm text-muted-foreground">
//                           123 Education Lane, Green Gardens
//                           <br />
//                           Mumbai, Maharashtra 400001
//                           <br />
//                           India
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }


// app/volunteer/page.js
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, Clock, Heart, Lightbulb, Users, BookOpen } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { volunteerContent } from "../../components/Content/volunteerContent"

const iconComponents = {
  Heart,
  Lightbulb,
  Users,
  Calendar,
  BookOpen,
};

export const metadata = volunteerContent.metadata;

export default function VolunteerPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <Image
              src={volunteerContent.heroSection.image.src}
              width="550"
              height="550"
              alt={volunteerContent.heroSection.image.alt}
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square animate-float"
            />
            <div className="flex flex-col justify-center space-y-4">
              <PageHeader
                heading={volunteerContent.heroSection.heading}
                subheading={volunteerContent.heroSection.subheading}
                gradient
                className="items-start text-left"
              />
              <p className="text-muted-foreground">
                {volunteerContent.heroSection.description}
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
                <Button asChild size="lg" className="group">
                  <Link href="#opportunities">
                    Explore Opportunities
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="#apply">Apply Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Volunteer Section */}
      <section id="why-volunteer" className="w-full py-12 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{volunteerContent.whyVolunteer.title}</h2>
            <div className="w-20 h-1 bg-primary"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {volunteerContent.whyVolunteer.cards.map((card, index) => {
              const IconComponent = iconComponents[card.icon as keyof typeof iconComponents];
              return (
                <Card key={index} className="bg-background/80 backdrop-blur">
                  <CardHeader>
                    <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{card.title}</CardTitle>
                    <CardDescription>
                      {card.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Opportunities Section */}
      <section id="opportunities" className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{volunteerContent.opportunities.title}</h2>
            <p className="text-muted-foreground max-w-3xl">
              {volunteerContent.opportunities.description}
            </p>
            <div className="mt-4 w-20 h-1 bg-primary"></div>
          </div>

          <Tabs defaultValue="classroom" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
              {volunteerContent.opportunities.tabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>{tab.label}</TabsTrigger>
              ))}
            </TabsList>

            {volunteerContent.opportunities.tabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="mt-6">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {tab.cards.map((card, index) => (
                    <Card key={index} className="overflow-hidden">
                      <div className="relative">
                        <Image
                          src={card.image.src}
                          alt={card.image.alt}
                          width={400}
                          height={200}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                          {card.tag}
                        </div>
                      </div>
                      <CardHeader>
                        <CardTitle>{card.title}</CardTitle>
                        <CardDescription>
                          {card.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 text-muted-foreground mr-2" />
                            <span>{card.time}</span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
                            <span>{card.commitment}</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button asChild className="w-full">
                          <Link href="#apply">Apply for This Role</Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Stories Section */}
      <section className="w-full py-12 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-gradient">{volunteerContent.stories.title}</h2>
              <p className="text-muted-foreground mb-6">
                {volunteerContent.stories.description}
              </p>

              <div className="space-y-6">
                {volunteerContent.stories.testimonials.map((testimonial, index) => (
                  <Card key={index} className="bg-background/80 backdrop-blur">
                    <CardContent className="p-6">
                      <div className="flex flex-col space-y-4">
                        <p className="italic">
                          {testimonial.quote}
                        </p>
                        <div className="flex items-center">
                          <Image
                            src={testimonial.image.src}
                            alt={testimonial.image.alt}
                            width={60}
                            height={60}
                            className="rounded-full mr-4"
                          />
                          <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-primary/10 animate-pulse-slow -z-10"></div>
              <Image
                src={volunteerContent.stories.image.src}
                alt={volunteerContent.stories.image.alt}
                width={800}
                height={600}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Apply Section */}
      <section id="apply" className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{volunteerContent.apply.title}</h2>
            <p className="text-muted-foreground max-w-3xl">
              {volunteerContent.apply.description}
            </p>
            <div className="mt-4 w-20 h-1 bg-primary"></div>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
            <Card>
              <CardContent className="p-6">
                <form className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="first-name" className="text-sm font-medium">
                        First Name
                      </label>
                      <input
                        id="first-name"
                        placeholder="Your first name"
                        className="w-full p-2 rounded-md border border-input bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="last-name" className="text-sm font-medium">
                        Last Name
                      </label>
                      <input
                        id="last-name"
                        placeholder="Your last name"
                        className="w-full p-2 rounded-md border border-input bg-background"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="Your email address"
                        className="w-full p-2 rounded-md border border-input bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        Phone
                      </label>
                      <input
                        id="phone"
                        placeholder="Your phone number"
                        className="w-full p-2 rounded-md border border-input bg-background"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="address" className="text-sm font-medium">
                      Address
                    </label>
                    <input
                      id="address"
                      placeholder="Your address"
                      className="w-full p-2 rounded-md border border-input bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="interests" className="text-sm font-medium">
                      Areas of Interest (Select all that apply)
                    </label>
                    <div className="grid gap-2 md:grid-cols-2">
                      <div className="flex items-center">
                        <input id="classroom" type="checkbox" className="mr-2" />
                        <label htmlFor="classroom">Classroom Support</label>
                      </div>
                      <div className="flex items-center">
                        <input id="events" type="checkbox" className="mr-2" />
                        <label htmlFor="events">Events & Activities</label>
                      </div>
                      <div className="flex items-center">
                        <input id="administrative" type="checkbox" className="mr-2" />
                        <label htmlFor="administrative">Administrative</label>
                      </div>
                      <div className="flex items-center">
                        <input id="specialized" type="checkbox" className="mr-2" />
                        <label htmlFor="specialized">Specialized Skills</label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="availability" className="text-sm font-medium">
                      Availability
                    </label>
                    <div className="grid gap-2 md:grid-cols-2">
                      <div className="flex items-center">
                        <input id="weekday-morning" type="checkbox" className="mr-2" />
                        <label htmlFor="weekday-morning">Weekday Mornings</label>
                      </div>
                      <div className="flex items-center">
                        <input id="weekday-afternoon" type="checkbox" className="mr-2" />
                        <label htmlFor="weekday-afternoon">Weekday Afternoons</label>
                      </div>
                      <div className="flex items-center">
                        <input id="weekend" type="checkbox" className="mr-2" />
                        <label htmlFor="weekend">Weekends</label>
                      </div>
                      <div className="flex items-center">
                        <input id="flexible" type="checkbox" className="mr-2" />
                        <label htmlFor="flexible">Flexible</label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="experience" className="text-sm font-medium">
                      Relevant Experience
                    </label>
                    <textarea
                      id="experience"
                      placeholder="Please describe any relevant experience or skills you have"
                      rows={4}
                      className="w-full p-2 rounded-md border border-input bg-background"
                    ></textarea>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="motivation" className="text-sm font-medium">
                      Motivation for Volunteering
                    </label>
                    <textarea
                      id="motivation"
                      placeholder="Please tell us why you are interested in volunteering with Vruksh Special School"
                      rows={4}
                      className="w-full p-2 rounded-md border border-input bg-background"
                    ></textarea>
                  </div>

                  <div className="flex items-center">
                    <input id="background-check" type="checkbox" className="mr-2" />
                    <label htmlFor="background-check" className="text-sm">
                      I understand that volunteering with children requires a background check, and I consent to this
                      process.
                    </label>
                  </div>

                  <Button type="submit" className="w-full">
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Volunteer Process</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-4">
                    {volunteerContent.apply.process.map((step, index) => (
                      <li key={index} className="flex items-start">
                        <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                          {index + 1}
                        </div>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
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
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-sm text-muted-foreground">{volunteerContent.apply.contact.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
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
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                          <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-muted-foreground">{volunteerContent.apply.contact.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="mr-2 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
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
                          <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"></path>
                          <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium">Address</p>
                        <p className="text-sm text-muted-foreground">
                          {volunteerContent.apply.contact.address}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}