// import Image from "next/image";
// import Link from "next/link";
// import {
//   ArrowRight,
//   Calendar,
//   Clock,
//   MapPin,
//   Phone,
//   Mail,
//   ChevronRight,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen flex-col">
//       {/* <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
//         <div className="container flex h-16 items-center justify-between">
//           <div className="flex items-center gap-2">
//             <Image
//               src="/placeholder.svg?height=40&width=40"
//               alt="Vruksh Special School Logo"
//               width={40}
//               height={40}
//               className="rounded-md"
//             />
//             <span className="text-xl font-bold tracking-tight">Vruksh Special School</span>
//           </div>
//           <nav className="hidden md:flex gap-6">
//             <Link href="#" className="text-sm font-medium transition-colors hover:text-primary">
//               Home
//             </Link>
//             <Link
//               href="#about"
//               className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
//             >
//               About
//             </Link>
//             <Link
//               href="#programs"
//               className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
//             >
//               Programs
//             </Link>
//             <Link
//               href="#facilities"
//               className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
//             >
//               Facilities
//             </Link>
//             <Link
//               href="#gallery"
//               className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
//             >
//               Gallery
//             </Link>
//             <Link
//               href="#contact"
//               className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
//             >
//               Contact
//             </Link>
//           </nav>
//           <div className="flex items-center gap-4">
//             <Button variant="outline" size="sm" className="hidden md:flex">
//               Login
//             </Button>
//             <Button size="sm">Enroll Now</Button>
//             <Button variant="ghost" size="icon" className="md:hidden">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="24"
//                 height="24"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="h-6 w-6"
//               >
//                 <line x1="4" x2="20" y1="12" y2="12" />
//                 <line x1="4" x2="20" y1="6" y2="6" />
//                 <line x1="4" x2="20" y1="18" y2="18" />
//               </svg>
//               <span className="sr-only">Toggle menu</span>
//             </Button>
//           </div>
//         </div>
//       </header> */}
//       <main className="flex-1">
//         <section className="relative">
//           <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 z-0" />
//           <div className="container relative z-10 py-24 md:py-32">
//             <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
//               <div className="space-y-4">
//                 <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
//                   Nurturing Special Abilities with Care and Compassion
//                 </h1>
//                 <p className="max-w-[600px] text-muted-foreground md:text-xl">
//                   Vruksh Special School provides specialized education and
//                   therapy services for children with diverse learning needs in a
//                   supportive environment.
//                 </p>
//                 <div className="flex flex-col sm:flex-row gap-3 pt-4">
//                   <Button size="lg">
//                     Schedule a Visit
//                     <ArrowRight className="ml-2 h-4 w-4" />
//                   </Button>
//                   <Button variant="outline" size="lg">
//                     Learn More
//                   </Button>
//                 </div>
//               </div>
//               <div className="rounded-lg overflow-hidden shadow-xl">
//                 <Image
//                   src="/placeholder.svg?height=600&width=800"
//                   alt="Students engaged in learning activities"
//                   width={800}
//                   height={600}
//                   className="aspect-video object-cover"
//                 />
//               </div>
//             </div>
//           </div>
//         </section>

//         <section id="about" className="py-16 md:py-24 bg-muted/50">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 About Our School
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 Founded in 2005, Vruksh Special School has been dedicated to
//                 providing quality education and therapeutic services to children
//                 with special needs.
//               </p>
//             </div>
//             <div className="grid md:grid-cols-3 gap-8">
//               <Card>
//                 <CardContent className="pt-6">
//                   <div className="rounded-full bg-teal-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="24"
//                       height="24"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       className="text-teal-700"
//                     >
//                       <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
//                       <path d="M13.73 21a2 2 0 0 1-3.46 0" />
//                     </svg>
//                   </div>
//                   <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
//                   <p className="text-muted-foreground">
//                     To provide individualized education and therapy services
//                     that help each child reach their full potential.
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card>
//                 <CardContent className="pt-6">
//                   <div className="rounded-full bg-teal-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="24"
//                       height="24"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       className="text-teal-700"
//                     >
//                       <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
//                       <circle cx="12" cy="12" r="3" />
//                     </svg>
//                   </div>
//                   <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
//                   <p className="text-muted-foreground">
//                     To create an inclusive society where every individual with
//                     special needs is accepted, respected, and valued.
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card>
//                 <CardContent className="pt-6">
//                   <div className="rounded-full bg-teal-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="24"
//                       height="24"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       className="text-teal-700"
//                     >
//                       <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
//                       <circle cx="9" cy="7" r="4" />
//                       <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
//                       <path d="M16 3.13a4 4 0 0 1 0 7.75" />
//                     </svg>
//                   </div>
//                   <h3 className="text-xl font-semibold mb-2">Our Team</h3>
//                   <p className="text-muted-foreground">
//                     Our dedicated team of special educators, therapists, and
//                     support staff work collaboratively to support each child's
//                     development.
//                   </p>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </section>

//         <section id="programs" className="py-16 md:py-24">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 Our Programs
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 We offer a range of specialized programs designed to meet the
//                 diverse needs of our students.
//               </p>
//             </div>

//             <Tabs defaultValue="early-intervention" className="w-full">
//               <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
//                 <TabsTrigger value="early-intervention">
//                   Early Intervention
//                 </TabsTrigger>
//                 <TabsTrigger value="primary-education">
//                   Primary Education
//                 </TabsTrigger>
//                 <TabsTrigger value="vocational-training">
//                   Vocational Training
//                 </TabsTrigger>
//                 <TabsTrigger value="therapy-services">
//                   Therapy Services
//                 </TabsTrigger>
//               </TabsList>
//               <TabsContent value="early-intervention" className="mt-6">
//                 <div className="grid md:grid-cols-2 gap-8 items-center">
//                   <div>
//                     <h3 className="text-2xl font-semibold mb-4">
//                       Early Intervention Program
//                     </h3>
//                     <p className="text-muted-foreground mb-4">
//                       Our early intervention program focuses on children aged
//                       2-6 years, providing developmental support through
//                       play-based learning and specialized therapies.
//                     </p>
//                     <ul className="space-y-2">
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Sensory integration activities</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Pre-academic skills development</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Communication and social skills</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Parent training and support</span>
//                       </li>
//                     </ul>
//                     <Button className="mt-6">Learn More</Button>
//                   </div>
//                   <div className="rounded-lg overflow-hidden">
//                     <Image
//                       src="/placeholder.svg?height=400&width=600"
//                       alt="Early intervention classroom"
//                       width={600}
//                       height={400}
//                       className="object-cover"
//                     />
//                   </div>
//                 </div>
//               </TabsContent>
//               <TabsContent value="primary-education" className="mt-6">
//                 <div className="grid md:grid-cols-2 gap-8 items-center">
//                   <div>
//                     <h3 className="text-2xl font-semibold mb-4">
//                       Primary Education Program
//                     </h3>
//                     <p className="text-muted-foreground mb-4">
//                       Our primary education program provides a structured
//                       curriculum adapted to meet the individual learning needs
//                       of each student.
//                     </p>
//                     <ul className="space-y-2">
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Individualized Education Plans (IEPs)</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Functional academics</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Life skills training</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Arts and physical education</span>
//                       </li>
//                     </ul>
//                     <Button className="mt-6">Learn More</Button>
//                   </div>
//                   <div className="rounded-lg overflow-hidden">
//                     <Image
//                       src="/placeholder.svg?height=400&width=600"
//                       alt="Primary education classroom"
//                       width={600}
//                       height={400}
//                       className="object-cover"
//                     />
//                   </div>
//                 </div>
//               </TabsContent>
//               <TabsContent value="vocational-training" className="mt-6">
//                 <div className="grid md:grid-cols-2 gap-8 items-center">
//                   <div>
//                     <h3 className="text-2xl font-semibold mb-4">
//                       Vocational Training Program
//                     </h3>
//                     <p className="text-muted-foreground mb-4">
//                       Our vocational training program equips older students with
//                       practical skills for greater independence and potential
//                       employment opportunities.
//                     </p>
//                     <ul className="space-y-2">
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Crafts and handmade products</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Basic computer skills</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Cooking and home management</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Gardening and plant care</span>
//                       </li>
//                     </ul>
//                     <Button className="mt-6">Learn More</Button>
//                   </div>
//                   <div className="rounded-lg overflow-hidden">
//                     <Image
//                       src="/placeholder.svg?height=400&width=600"
//                       alt="Vocational training workshop"
//                       width={600}
//                       height={400}
//                       className="object-cover"
//                     />
//                   </div>
//                 </div>
//               </TabsContent>
//               <TabsContent value="therapy-services" className="mt-6">
//                 <div className="grid md:grid-cols-2 gap-8 items-center">
//                   <div>
//                     <h3 className="text-2xl font-semibold mb-4">
//                       Therapy Services
//                     </h3>
//                     <p className="text-muted-foreground mb-4">
//                       We offer a comprehensive range of therapy services
//                       integrated into our educational programs to support
//                       holistic development.
//                     </p>
//                     <ul className="space-y-2">
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Speech and language therapy</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Occupational therapy</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Physical therapy</span>
//                       </li>
//                       <li className="flex items-start">
//                         <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                         <span>Behavior therapy</span>
//                       </li>
//                     </ul>
//                     <Button className="mt-6">Learn More</Button>
//                   </div>
//                   <div className="rounded-lg overflow-hidden">
//                     <Image
//                       src="/placeholder.svg?height=400&width=600"
//                       alt="Therapy session"
//                       width={600}
//                       height={400}
//                       className="object-cover"
//                     />
//                   </div>
//                 </div>
//               </TabsContent>
//             </Tabs>
//           </div>
//         </section>

//         <section id="facilities" className="py-16 md:py-24 bg-muted/50">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 Our Facilities
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 Our school is equipped with specialized facilities designed to
//                 create an optimal learning environment.
//               </p>
//             </div>
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//               <Card className="overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=500"
//                   alt="Sensory room"
//                   width={500}
//                   height={300}
//                   className="w-full object-cover h-48"
//                 />
//                 <CardContent className="p-6">
//                   <h3 className="text-xl font-semibold mb-2">Sensory Room</h3>
//                   <p className="text-muted-foreground">
//                     A specially designed space with equipment to stimulate or
//                     calm the senses through light, sound, touch, and movement.
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card className="overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=500"
//                   alt="Therapy center"
//                   width={500}
//                   height={300}
//                   className="w-full object-cover h-48"
//                 />
//                 <CardContent className="p-6">
//                   <h3 className="text-xl font-semibold mb-2">Therapy Center</h3>
//                   <p className="text-muted-foreground">
//                     Fully equipped spaces for speech, occupational, and physical
//                     therapy sessions with specialized equipment.
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card className="overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=500"
//                   alt="Adaptive playground"
//                   width={500}
//                   height={300}
//                   className="w-full object-cover h-48"
//                 />
//                 <CardContent className="p-6">
//                   <h3 className="text-xl font-semibold mb-2">
//                     Adaptive Playground
//                   </h3>
//                   <p className="text-muted-foreground">
//                     An inclusive playground designed to be accessible for
//                     children of all abilities to play and develop motor skills.
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card className="overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=500"
//                   alt="Computer lab"
//                   width={500}
//                   height={300}
//                   className="w-full object-cover h-48"
//                 />
//                 <CardContent className="p-6">
//                   <h3 className="text-xl font-semibold mb-2">Computer Lab</h3>
//                   <p className="text-muted-foreground">
//                     Equipped with adaptive technology and specialized software
//                     to support learning and communication.
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card className="overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=500"
//                   alt="Art studio"
//                   width={500}
//                   height={300}
//                   className="w-full object-cover h-48"
//                 />
//                 <CardContent className="p-6">
//                   <h3 className="text-xl font-semibold mb-2">Art Studio</h3>
//                   <p className="text-muted-foreground">
//                     A creative space for art therapy and expression, with
//                     adaptive tools to accommodate different abilities.
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card className="overflow-hidden">
//                 <Image
//                   src="/placeholder.svg?height=300&width=500"
//                   alt="Cafeteria"
//                   width={500}
//                   height={300}
//                   className="w-full object-cover h-48"
//                 />
//                 <CardContent className="p-6">
//                   <h3 className="text-xl font-semibold mb-2">Cafeteria</h3>
//                   <p className="text-muted-foreground">
//                     A welcoming space serving nutritious meals with
//                     accommodations for various dietary needs and eating
//                     challenges.
//                   </p>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </section>

//         <section id="gallery" className="py-16 md:py-24">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 Gallery
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 Glimpses of life at Vruksh Special School.
//               </p>
//             </div>
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//               {[...Array(8)].map((_, i) => (
//                 <div key={i} className="overflow-hidden rounded-lg">
//                   <Image
//                     src={`/placeholder.svg?height=300&width=300&text=Gallery+Image+${
//                       i + 1
//                     }`}
//                     alt={`Gallery image ${i + 1}`}
//                     width={300}
//                     height={300}
//                     className="w-full h-full object-cover transition-transform hover:scale-105"
//                   />
//                 </div>
//               ))}
//             </div>
//             <div className="flex justify-center mt-8">
//               <Button variant="outline">View More Photos</Button>
//             </div>
//           </div>
//         </section>

//         <section id="events" className="py-16 md:py-24 bg-muted/50">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 Upcoming Events
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 Join us for these special events and activities.
//               </p>
//             </div>
//             <div className="grid md:grid-cols-3 gap-8">
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className="flex flex-col items-center justify-center bg-teal-100 text-teal-700 rounded-lg p-3 w-16 h-16">
//                       <span className="text-xl font-bold">15</span>
//                       <span className="text-sm">May</span>
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold">
//                         Annual Day Celebration
//                       </h3>
//                       <div className="flex items-center text-muted-foreground text-sm mt-1">
//                         <Clock className="h-4 w-4 mr-1" />
//                         <span>3:00 PM - 6:00 PM</span>
//                       </div>
//                     </div>
//                   </div>
//                   <p className="text-muted-foreground mb-4">
//                     Join us for performances by our students showcasing their
//                     talents and achievements.
//                   </p>
//                   <div className="flex items-center text-sm text-muted-foreground">
//                     <MapPin className="h-4 w-4 mr-1" />
//                     <span>School Auditorium</span>
//                   </div>
//                 </CardContent>
//               </Card>
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className="flex flex-col items-center justify-center bg-teal-100 text-teal-700 rounded-lg p-3 w-16 h-16">
//                       <span className="text-xl font-bold">22</span>
//                       <span className="text-sm">May</span>
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold">Parent Workshop</h3>
//                       <div className="flex items-center text-muted-foreground text-sm mt-1">
//                         <Clock className="h-4 w-4 mr-1" />
//                         <span>10:00 AM - 12:00 PM</span>
//                       </div>
//                     </div>
//                   </div>
//                   <p className="text-muted-foreground mb-4">
//                     A workshop on supporting children with sensory processing
//                     challenges at home.
//                   </p>
//                   <div className="flex items-center text-sm text-muted-foreground">
//                     <MapPin className="h-4 w-4 mr-1" />
//                     <span>Conference Room</span>
//                   </div>
//                 </CardContent>
//               </Card>
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className="flex flex-col items-center justify-center bg-teal-100 text-teal-700 rounded-lg p-3 w-16 h-16">
//                       <span className="text-xl font-bold">5</span>
//                       <span className="text-sm">Jun</span>
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold">Art Exhibition</h3>
//                       <div className="flex items-center text-muted-foreground text-sm mt-1">
//                         <Clock className="h-4 w-4 mr-1" />
//                         <span>11:00 AM - 4:00 PM</span>
//                       </div>
//                     </div>
//                   </div>
//                   <p className="text-muted-foreground mb-4">
//                     An exhibition showcasing artwork created by our students
//                     throughout the academic year.
//                   </p>
//                   <div className="flex items-center text-sm text-muted-foreground">
//                     <MapPin className="h-4 w-4 mr-1" />
//                     <span>Art Studio</span>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//             <div className="flex justify-center mt-8">
//               <Button variant="outline">View All Events</Button>
//             </div>
//           </div>
//         </section>

//         <section
//           id="testimonials"
//           className="py-16 md:py-24 bg-gradient-to-r from-teal-500/10 to-emerald-500/10"
//         >
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 Parent Testimonials
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 Hear from parents about their experience with Vruksh Special
//                 School.
//               </p>
//             </div>
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//               <Card className="bg-background/80 backdrop-blur">
//                 <CardContent className="p-6">
//                   <div className="flex flex-col items-center mb-4">
//                     <div className="relative w-16 h-16 mb-4">
//                       <Image
//                         src="/placeholder.svg?height=64&width=64"
//                         alt="Parent"
//                         width={64}
//                         height={64}
//                         className="rounded-full"
//                       />
//                       <div className="absolute -bottom-2 -right-2 bg-teal-100 rounded-full p-1">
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
//                           className="text-teal-700"
//                         >
//                           <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
//                           <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
//                         </svg>
//                       </div>
//                     </div>
//                     <h3 className="text-lg font-semibold">Priya Sharma</h3>
//                     <p className="text-sm text-muted-foreground">
//                       Parent of Arjun, Age 8
//                     </p>
//                   </div>
//                   <p className="text-muted-foreground italic">
//                     "The dedicated staff at Vruksh has made such a difference in
//                     my son's life. His communication skills have improved
//                     tremendously, and he looks forward to going to school every
//                     day."
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card className="bg-background/80 backdrop-blur">
//                 <CardContent className="p-6">
//                   <div className="flex flex-col items-center mb-4">
//                     <div className="relative w-16 h-16 mb-4">
//                       <Image
//                         src="/placeholder.svg?height=64&width=64"
//                         alt="Parent"
//                         width={64}
//                         height={64}
//                         className="rounded-full"
//                       />
//                       <div className="absolute -bottom-2 -right-2 bg-teal-100 rounded-full p-1">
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
//                           className="text-teal-700"
//                         >
//                           <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
//                           <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
//                         </svg>
//                       </div>
//                     </div>
//                     <h3 className="text-lg font-semibold">Rajesh Patel</h3>
//                     <p className="text-sm text-muted-foreground">
//                       Parent of Meera, Age 10
//                     </p>
//                   </div>
//                   <p className="text-muted-foreground italic">
//                     "Finding Vruksh was a blessing for our family. The
//                     individualized approach has helped my daughter gain
//                     confidence and independence. The therapists work closely
//                     with us to ensure consistency at home."
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card className="bg-background/80 backdrop-blur">
//                 <CardContent className="p-6">
//                   <div className="flex flex-col items-center mb-4">
//                     <div className="relative w-16 h-16 mb-4">
//                       <Image
//                         src="/placeholder.svg?height=64&width=64"
//                         alt="Parent"
//                         width={64}
//                         height={64}
//                         className="rounded-full"
//                       />
//                       <div className="absolute -bottom-2 -right-2 bg-teal-100 rounded-full p-1">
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
//                           className="text-teal-700"
//                         >
//                           <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
//                           <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
//                         </svg>
//                       </div>
//                     </div>
//                     <h3 className="text-lg font-semibold">
//                       Anita and Suresh Kumar
//                     </h3>
//                     <p className="text-sm text-muted-foreground">
//                       Parents of Vikram, Age 12
//                     </p>
//                   </div>
//                   <p className="text-muted-foreground italic">
//                     "The vocational training program has been transformative for
//                     our son. He's learning practical skills and developing a
//                     sense of purpose. We're grateful for the supportive
//                     community at Vruksh."
//                   </p>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </section>

//         <section id="contact" className="py-16 md:py-24">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 Contact Us
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 We're here to answer your questions and provide information
//                 about our programs and services.
//               </p>
//             </div>
//             <div className="grid md:grid-cols-2 gap-8 items-start">
//               <div>
//                 <div className="grid gap-6">
//                   <Card>
//                     <CardContent className="p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="rounded-full bg-teal-100 p-3 mt-1">
//                           <MapPin className="h-5 w-5 text-teal-700" />
//                         </div>
//                         <div>
//                           <h3 className="text-lg font-semibold mb-1">
//                             Our Location
//                           </h3>
//                           <p className="text-muted-foreground">
//                             123 Education Lane, Green Gardens
//                             <br />
//                             Mumbai, Maharashtra 400001
//                             <br />
//                             India
//                           </p>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                   <Card>
//                     <CardContent className="p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="rounded-full bg-teal-100 p-3 mt-1">
//                           <Phone className="h-5 w-5 text-teal-700" />
//                         </div>
//                         <div>
//                           <h3 className="text-lg font-semibold mb-1">Phone</h3>
//                           <p className="text-muted-foreground">
//                             Main Office: +91 22 1234 5678
//                             <br />
//                             Admissions: +91 22 8765 4321
//                           </p>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                   <Card>
//                     <CardContent className="p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="rounded-full bg-teal-100 p-3 mt-1">
//                           <Mail className="h-5 w-5 text-teal-700" />
//                         </div>
//                         <div>
//                           <h3 className="text-lg font-semibold mb-1">Email</h3>
//                           <p className="text-muted-foreground">
//                             General Inquiries: info@vrukshschool.org
//                             <br />
//                             Admissions: admissions@vrukshschool.org
//                           </p>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                   <Card>
//                     <CardContent className="p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="rounded-full bg-teal-100 p-3 mt-1">
//                           <Calendar className="h-5 w-5 text-teal-700" />
//                         </div>
//                         <div>
//                           <h3 className="text-lg font-semibold mb-1">Hours</h3>
//                           <p className="text-muted-foreground">
//                             Monday - Friday: 8:00 AM - 3:30 PM
//                             <br />
//                             Saturday: 9:00 AM - 12:00 PM (Administrative Office
//                             only)
//                             <br />
//                             Sunday: Closed
//                           </p>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </div>
//               <Card>
//                 <CardContent className="p-6">
//                   <h3 className="text-xl font-semibold mb-4">
//                     Send Us a Message
//                   </h3>
//                   <form className="space-y-4">
//                     <div className="grid md:grid-cols-2 gap-4">
//                       <div className="space-y-2">
//                         <label htmlFor="name" className="text-sm font-medium">
//                           Name
//                         </label>
//                         <input
//                           id="name"
//                           placeholder="Your name"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="email" className="text-sm font-medium">
//                           Email
//                         </label>
//                         <input
//                           id="email"
//                           type="email"
//                           placeholder="Your email"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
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
//                     <div className="space-y-2">
//                       <label htmlFor="subject" className="text-sm font-medium">
//                         Subject
//                       </label>
//                       <select
//                         id="subject"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       >
//                         <option value="">Select a subject</option>
//                         <option value="admission">Admission Inquiry</option>
//                         <option value="program">Program Information</option>
//                         <option value="visit">Schedule a Visit</option>
//                         <option value="other">Other</option>
//                       </select>
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="message" className="text-sm font-medium">
//                         Message
//                       </label>
//                       <textarea
//                         id="message"
//                         placeholder="Your message"
//                         rows={4}
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       ></textarea>
//                     </div>
//                     <Button className="w-full">Send Message</Button>
//                   </form>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </section>
//       </main>
      
//     </div>
//   );
// }


// import Image from "next/image";
// import Link from "next/link";
// import {
//   ArrowRight,
//   Calendar,
//   Clock,
//   MapPin,
//   Phone,
//   Mail,
//   ChevronRight,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// import { mission, values, programs, facilities } from "../components/Content/homeContent"

// export default function Home() {
//   return (
//     <div className="flex min-h-screen flex-col">
//       <main className="flex-1">
//         <section className="relative">
//           <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 z-0" />
//           <div className="container relative z-10 py-24 md:py-32">
//             <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
//               <div className="space-y-4">
//                 <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
//                   Nurturing Special Abilities with Care and Compassion
//                 </h1>
//                 <p className="max-w-[600px] text-muted-foreground md:text-xl">
//                   Vruksh Special School provides specialized education and
//                   therapy services for children with diverse learning needs in a
//                   supportive environment.
//                 </p>
//                 <div className="flex flex-col sm:flex-row gap-3 pt-4">
//                   <Button size="lg">
//                     Schedule a Visit
//                     <ArrowRight className="ml-2 h-4 w-4" />
//                   </Button>
//                   <Button variant="outline" size="lg">
//                     Learn More
//                   </Button>
//                 </div>
//               </div>
//               <div className="rounded-lg overflow-hidden shadow-xl">
//                 <Image
//                   src="/placeholder.svg?height=600&width=800"
//                   alt="Students engaged in learning activities"
//                   width={800}
//                   height={600}
//                   className="aspect-video object-cover"
//                 />
//               </div>
//             </div>
//           </div>
//         </section>

//         <section id="about" className="py-16 md:py-24 bg-muted/50">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 {mission.heading}
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 {mission.paragraphs[0]}
//               </p>
//             </div>
//             <div className="grid md:grid-cols-3 gap-8">
//               {values.map((value, index) => (
//                 <Card key={index}>
//                   <CardContent className="pt-6">
//                     <div className="rounded-full bg-teal-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
//                       {value.icon}
//                     </div>
//                     <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
//                     <p className="text-muted-foreground">
//                       {value.description}
//                     </p>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           </div>
//         </section>

//         <section id="programs" className="py-16 md:py-24">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 {programs.heading}
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 {programs.description}
//               </p>
//             </div>

//             <Tabs defaultValue={programs.tabs[0].value} className="w-full">
//               <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
//                 {programs.tabs.map((tab) => (
//                   <TabsTrigger key={tab.value} value={tab.value}>
//                     {tab.label}
//                   </TabsTrigger>
//                 ))}
//               </TabsList>
//               {programs.tabs.map((tab) => (
//                 <TabsContent key={tab.value} value={tab.value} className="mt-6">
//                   <div className="grid md:grid-cols-2 gap-8 items-center">
//                     <div>
//                       <h3 className="text-2xl font-semibold mb-4">
//                         {tab.title}
//                       </h3>
//                       <p className="text-muted-foreground mb-4">
//                         {tab.description}
//                       </p>
//                       <ul className="space-y-2">
//                         {tab.points.map((point, index) => (
//                           <li key={index} className="flex items-start">
//                             <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
//                             <span>{point}</span>
//                           </li>
//                         ))}
//                       </ul>
//                       <Button className="mt-6">Learn More</Button>
//                     </div>
//                     <div className="rounded-lg overflow-hidden">
//                       <Image
//                         src={tab.image.src}
//                         alt={tab.image.alt}
//                         width={tab.image.width}
//                         height={tab.image.height}
//                         className="object-cover"
//                       />
//                     </div>
//                   </div>
//                 </TabsContent>
//               ))}
//             </Tabs>
//           </div>
//         </section>

//         <section id="facilities" className="py-16 md:py-24 bg-muted/50">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 {facilities.heading}
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 {facilities.description}
//               </p>
//             </div>
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {facilities.items.map((facility, index) => (
//                 <Card key={index} className="overflow-hidden">
//                   <Image
//                     src={facility.image.src}
//                     alt={facility.image.alt}
//                     width={facility.image.width}
//                     height={facility.image.height}
//                     className="w-full object-cover h-48"
//                   />
//                   <CardContent className="p-6">
//                     <h3 className="text-xl font-semibold mb-2">{facility.title}</h3>
//                     <p className="text-muted-foreground">
//                       {facility.description}
//                     </p>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Rest of your sections (Gallery, Events, Testimonials, Contact) remain unchanged */}
//         <section id="gallery" className="py-16 md:py-24">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 Gallery
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 Glimpses of life at Vruksh Special School.
//               </p>
//             </div>
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//               {[...Array(8)].map((_, i) => (
//                 <div key={i} className="overflow-hidden rounded-lg">
//                   <Image
//                     src={`/placeholder.svg?height=300&width=300&text=Gallery+Image+${
//                       i + 1
//                     }`}
//                     alt={`Gallery image ${i + 1}`}
//                     width={300}
//                     height={300}
//                     className="w-full h-full object-cover transition-transform hover:scale-105"
//                   />
//                 </div>
//               ))}
//             </div>
//             <div className="flex justify-center mt-8">
//               <Button variant="outline">View More Photos</Button>
//             </div>
//           </div>
//         </section>

//         <section id="events" className="py-16 md:py-24 bg-muted/50">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 Upcoming Events
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 Join us for these special events and activities.
//               </p>
//             </div>
//             <div className="grid md:grid-cols-3 gap-8">
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className="flex flex-col items-center justify-center bg-teal-100 text-teal-700 rounded-lg p-3 w-16 h-16">
//                       <span className="text-xl font-bold">15</span>
//                       <span className="text-sm">May</span>
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold">
//                         Annual Day Celebration
//                       </h3>
//                       <div className="flex items-center text-muted-foreground text-sm mt-1">
//                         <Clock className="h-4 w-4 mr-1" />
//                         <span>3:00 PM - 6:00 PM</span>
//                       </div>
//                     </div>
//                   </div>
//                   <p className="text-muted-foreground mb-4">
//                     Join us for performances by our students showcasing their
//                     talents and achievements.
//                   </p>
//                   <div className="flex items-center text-sm text-muted-foreground">
//                     <MapPin className="h-4 w-4 mr-1" />
//                     <span>School Auditorium</span>
//                   </div>
//                 </CardContent>
//               </Card>
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className="flex flex-col items-center justify-center bg-teal-100 text-teal-700 rounded-lg p-3 w-16 h-16">
//                       <span className="text-xl font-bold">22</span>
//                       <span className="text-sm">May</span>
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold">Parent Workshop</h3>
//                       <div className="flex items-center text-muted-foreground text-sm mt-1">
//                         <Clock className="h-4 w-4 mr-1" />
//                         <span>10:00 AM - 12:00 PM</span>
//                       </div>
//                     </div>
//                   </div>
//                   <p className="text-muted-foreground mb-4">
//                     A workshop on supporting children with sensory processing
//                     challenges at home.
//                   </p>
//                   <div className="flex items-center text-sm text-muted-foreground">
//                     <MapPin className="h-4 w-4 mr-1" />
//                     <span>Conference Room</span>
//                   </div>
//                 </CardContent>
//               </Card>
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className="flex flex-col items-center justify-center bg-teal-100 text-teal-700 rounded-lg p-3 w-16 h-16">
//                       <span className="text-xl font-bold">5</span>
//                       <span className="text-sm">Jun</span>
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold">Art Exhibition</h3>
//                       <div className="flex items-center text-muted-foreground text-sm mt-1">
//                         <Clock className="h-4 w-4 mr-1" />
//                         <span>11:00 AM - 4:00 PM</span>
//                       </div>
//                     </div>
//                   </div>
//                   <p className="text-muted-foreground mb-4">
//                     An exhibition showcasing artwork created by our students
//                     throughout the academic year.
//                   </p>
//                   <div className="flex items-center text-sm text-muted-foreground">
//                     <MapPin className="h-4 w-4 mr-1" />
//                     <span>Art Studio</span>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//             <div className="flex justify-center mt-8">
//               <Button variant="outline">View All Events</Button>
//             </div>
//           </div>
//         </section>

//         <section
//           id="testimonials"
//           className="py-16 md:py-24 bg-gradient-to-r from-teal-500/10 to-emerald-500/10"
//         >
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 Parent Testimonials
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 Hear from parents about their experience with Vruksh Special
//                 School.
//               </p>
//             </div>
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//               <Card className="bg-background/80 backdrop-blur">
//                 <CardContent className="p-6">
//                   <div className="flex flex-col items-center mb-4">
//                     <div className="relative w-16 h-16 mb-4">
//                       <Image
//                         src="/placeholder.svg?height=64&width=64"
//                         alt="Parent"
//                         width={64}
//                         height={64}
//                         className="rounded-full"
//                       />
//                       <div className="absolute -bottom-2 -right-2 bg-teal-100 rounded-full p-1">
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
//                           className="text-teal-700"
//                         >
//                           <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
//                           <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
//                         </svg>
//                       </div>
//                     </div>
//                     <h3 className="text-lg font-semibold">Priya Sharma</h3>
//                     <p className="text-sm text-muted-foreground">
//                       Parent of Arjun, Age 8
//                     </p>
//                   </div>
//                   <p className="text-muted-foreground italic">
//                     "The dedicated staff at Vruksh has made such a difference in
//                     my son's life. His communication skills have improved
//                     tremendously, and he looks forward to going to school every
//                     day."
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card className="bg-background/80 backdrop-blur">
//                 <CardContent className="p-6">
//                   <div className="flex flex-col items-center mb-4">
//                     <div className="relative w-16 h-16 mb-4">
//                       <Image
//                         src="/placeholder.svg?height=64&width=64"
//                         alt="Parent"
//                         width={64}
//                         height={64}
//                         className="rounded-full"
//                       />
//                       <div className="absolute -bottom-2 -right-2 bg-teal-100 rounded-full p-1">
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
//                           className="text-teal-700"
//                         >
//                           <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
//                           <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
//                         </svg>
//                       </div>
//                     </div>
//                     <h3 className="text-lg font-semibold">Rajesh Patel</h3>
//                     <p className="text-sm text-muted-foreground">
//                       Parent of Meera, Age 10
//                     </p>
//                   </div>
//                   <p className="text-muted-foreground italic">
//                     "Finding Vruksh was a blessing for our family. The
//                     individualized approach has helped my daughter gain
//                     confidence and independence. The therapists work closely
//                     with us to ensure consistency at home."
//                   </p>
//                 </CardContent>
//               </Card>
//               <Card className="bg-background/80 backdrop-blur">
//                 <CardContent className="p-6">
//                   <div className="flex flex-col items-center mb-4">
//                     <div className="relative w-16 h-16 mb-4">
//                       <Image
//                         src="/placeholder.svg?height=64&width=64"
//                         alt="Parent"
//                         width={64}
//                         height={64}
//                         className="rounded-full"
//                       />
//                       <div className="absolute -bottom-2 -right-2 bg-teal-100 rounded-full p-1">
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
//                           className="text-teal-700"
//                         >
//                           <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
//                           <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
//                         </svg>
//                       </div>
//                     </div>
//                     <h3 className="text-lg font-semibold">
//                       Anita and Suresh Kumar
//                     </h3>
//                     <p className="text-sm text-muted-foreground">
//                       Parents of Vikram, Age 12
//                     </p>
//                   </div>
//                   <p className="text-muted-foreground italic">
//                     "The vocational training program has been transformative for
//                     our son. He's learning practical skills and developing a
//                     sense of purpose. We're grateful for the supportive
//                     community at Vruksh."
//                   </p>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </section>

//         <section id="contact" className="py-16 md:py-24">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 Contact Us
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 We're here to answer your questions and provide information
//                 about our programs and services.
//               </p>
//             </div>
//             <div className="grid md:grid-cols-2 gap-8 items-start">
//               <div>
//                 <div className="grid gap-6">
//                   <Card>
//                     <CardContent className="p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="rounded-full bg-teal-100 p-3 mt-1">
//                           <MapPin className="h-5 w-5 text-teal-700" />
//                         </div>
//                         <div>
//                           <h3 className="text-lg font-semibold mb-1">
//                             Our Location
//                           </h3>
//                           <p className="text-muted-foreground">
//                             123 Education Lane, Green Gardens
//                             <br />
//                             Mumbai, Maharashtra 400001
//                             <br />
//                             India
//                           </p>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                   <Card>
//                     <CardContent className="p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="rounded-full bg-teal-100 p-3 mt-1">
//                           <Phone className="h-5 w-5 text-teal-700" />
//                         </div>
//                         <div>
//                           <h3 className="text-lg font-semibold mb-1">Phone</h3>
//                           <p className="text-muted-foreground">
//                             Main Office: +91 22 1234 5678
//                             <br />
//                             Admissions: +91 22 8765 4321
//                           </p>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                   <Card>
//                     <CardContent className="p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="rounded-full bg-teal-100 p-3 mt-1">
//                           <Mail className="h-5 w-5 text-teal-700" />
//                         </div>
//                         <div>
//                           <h3 className="text-lg font-semibold mb-1">Email</h3>
//                           <p className="text-muted-foreground">
//                             General Inquiries: info@vrukshschool.org
//                             <br />
//                             Admissions: admissions@vrukshschool.org
//                           </p>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                   <Card>
//                     <CardContent className="p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="rounded-full bg-teal-100 p-3 mt-1">
//                           <Calendar className="h-5 w-5 text-teal-700" />
//                         </div>
//                         <div>
//                           <h3 className="text-lg font-semibold mb-1">Hours</h3>
//                           <p className="text-muted-foreground">
//                             Monday - Friday: 8:00 AM - 3:30 PM
//                             <br />
//                             Saturday: 9:00 AM - 12:00 PM (Administrative Office
//                             only)
//                             <br />
//                             Sunday: Closed
//                           </p>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </div>
//               <Card>
//                 <CardContent className="p-6">
//                   <h3 className="text-xl font-semibold mb-4">
//                     Send Us a Message
//                   </h3>
//                   <form className="space-y-4">
//                     <div className="grid md:grid-cols-2 gap-4">
//                       <div className="space-y-2">
//                         <label htmlFor="name" className="text-sm font-medium">
//                           Name
//                         </label>
//                         <input
//                           id="name"
//                           placeholder="Your name"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="email" className="text-sm font-medium">
//                           Email
//                         </label>
//                         <input
//                           id="email"
//                           type="email"
//                           placeholder="Your email"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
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
//                     <div className="space-y-2">
//                       <label htmlFor="subject" className="text-sm font-medium">
//                         Subject
//                       </label>
//                       <select
//                         id="subject"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       >
//                         <option value="">Select a subject</option>
//                         <option value="admission">Admission Inquiry</option>
//                         <option value="program">Program Information</option>
//                         <option value="visit">Schedule a Visit</option>
//                         <option value="other">Other</option>
//                       </select>
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="message" className="text-sm font-medium">
//                         Message
//                       </label>
//                       <textarea
//                         id="message"
//                         placeholder="Your message"
//                         rows={4}
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       ></textarea>
//                     </div>
//                     <Button className="w-full">Send Message</Button>
//                   </form>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }



import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  hero,
  about,
  programs,
  facilities,
  gallery,
  events,
  testimonials,
  contact
} from "../components/Content/homeContent";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 z-0" />
          <div className="container relative z-10 py-24 md:py-32">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
  {hero.title}
</h1>
<p className="text-2xl font-bold tracking-tight sm:text-lg md:text-xl">
  {hero.subtitle}
</p>

                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  {hero.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  {hero.buttons.map((button, index) => (
                    <Button
                      key={index}
                      size="lg"
                      variant={button.variant as
                        | "default"
                        | "outline"
                        | "link"
                        | "destructive"
                        | "secondary"
                        | "ghost"
                        | undefined}
                    >
                      {button.text}
                      {button.icon && <button.icon className="ml-2 h-4 w-4" />}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="rounded-lg overflow-hidden shadow-xl">
               <Image
  src={hero.image.src}
  alt={hero.image.alt}
  width={hero.image.width}
  height={hero.image.height}
  className="aspect-video object-cover w-full rounded-xl transition-transform hover:scale-105 hover:shadow-lg border border-black border-2"
  priority
/>

              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24 bg-muted/50">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {about.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {about.description}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {about.values.map((value, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="rounded-full bg-teal-100 p-3 w-12 h-12 flex items-center justify-center mb-4 text-black">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
           {/* Detailed Description Section */}
    <div className="mt-12 max-w-4xl mx-auto text-center 
    ">
      {about.detailedDescription.map((paragraph, idx) => (
        <p key={idx} className="mb-4 text-muted-foreground text-white">
          {paragraph}
        </p>
      ))}
    </div>
  </div>
</section>

        {/* Programs Section */}
        <section id="programs" className="py-16 md:py-24">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {programs.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {programs.description}
              </p>
            </div>
            <Tabs defaultValue={programs.tabs[0].value} className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                {programs.tabs.map((tab) => (
                  <TabsTrigger key={tab.value} value={tab.value}>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {programs.tabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value} className="mt-6">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-semibold mb-4">{tab.title}</h3>
                      <p className="text-muted-foreground mb-4">{tab.description}</p>
                      <ul className="space-y-2">
                        {tab.points.map((point, index) => (
                          <li key={index} className="flex items-start">
                            <ChevronRight className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className="mt-6">Learn More</Button>
                    </div>
                   <div className="relative rounded-2xl overflow-visible shadow-md">
  <Image
    src={tab.image.src}
    alt={tab.image.alt}
    width={tab.image.width}
    height={tab.image.height}
    className="object-cover rounded-2xl"
  />
</div>

                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Facilities Section */}
        <section id="facilities" className="py-16 md:py-24 bg-muted/50">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {facilities.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {facilities.description}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {facilities.items.map((facility, index) => (
                <Card key={index} className="overflow-hidden">
                  <Image
                    src={facility.image.src}
                    alt={facility.image.alt}
                    width={facility.image.width}
                    height={facility.image.height}
                    className="w-full object-cover h-48"
                  />
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{facility.title}</h3>
                    <p className="text-muted-foreground">
                      {facility.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-16 md:py-24">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {gallery.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {gallery.description}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {gallery.images.map((image, index) => (
                <div key={index} className="overflow-hidden rounded-lg">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="w-full h-full object-cover transition-transform hover:scale-105"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <Button variant="outline">View More Photos</Button>
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section id="events" className="py-16 md:py-24 bg-muted/50">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {events.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {events.description}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {events.items.map((event, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex flex-col items-center justify-center bg-teal-100 text-teal-700 rounded-lg p-3 w-16 h-16">
                        <span className="text-xl font-bold">{event.date.day}</span>
                        <span className="text-sm">{event.date.month}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{event.title}</h3>
                        <div className="flex items-center text-muted-foreground text-sm mt-1">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{event.time}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      {event.description}
                    </p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{event.location}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <Button variant="outline">View All Events</Button>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-16 md:py-24 bg-gradient-to-r from-teal-500/10 to-emerald-500/10">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {testimonials.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {testimonials.description}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.items.map((testimonial, index) => (
                <Card key={index} className="bg-background/80 backdrop-blur">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center mb-4">
                      <div className="relative w-16 h-16 mb-4">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={64}
                          height={64}
                          className="rounded-full"
                        />
                        <div className="absolute -bottom-2 -right-2 bg-teal-100 rounded-full p-1">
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
                            className="text-teal-700"
                          >
                            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                            <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                          </svg>
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                    <p className="text-muted-foreground italic">
                      "{testimonial.quote}"
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24">
          <div className="container">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                {contact.heading}
              </h2>
              <div className="w-20 h-1 bg-teal-500 mb-6"></div>
              <p className="max-w-3xl text-muted-foreground">
                {contact.description}
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <div className="grid gap-6">
                  {contact.info.map((info, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="rounded-full bg-teal-100 p-3 mt-1">
                            {info.icon}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold mb-1">
                              {info.title}
                            </h3>
                            <p className="text-muted-foreground whitespace-pre-line">
                              {info.content}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">
                    Send Us a Message
                  </h3>
                  <form className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      {contact.form.fields.slice(0, 2).map((field) => (
                        <div key={field.id} className="space-y-2">
                          <label htmlFor={field.id} className="text-sm font-medium">
                            {field.label}
                          </label>
                          <input
                            id={field.id}
                            type={field.type}
                            placeholder={field.placeholder}
                            className="w-full p-2 rounded-md border border-input bg-background"
                          />
                        </div>
                      ))}
                    </div>
                    {contact.form.fields.slice(2).map((field) => (
                      <div key={field.id} className="space-y-2">
                        <label htmlFor={field.id} className="text-sm font-medium">
                          {field.label}
                        </label>
                        <input
                          id={field.id}
                          type={field.type}
                          placeholder={field.placeholder}
                          className="w-full p-2 rounded-md border border-input bg-background"
                        />
                      </div>
                    ))}
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium">
                        Subject
                      </label>
                      <select
                        id="subject"
                        className="w-full p-2 rounded-md border border-input bg-background"
                      >
                        {contact.form.options.map((option, index) => (
                          <option key={index} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Message
                      </label>
                      <textarea
                        id="message"
                        placeholder="Your message"
                        rows={4}
                        className="w-full p-2 rounded-md border border-input bg-background"
                      ></textarea>
                    </div>
                    <Button className="w-full">Send Message</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}