// import Image from "next/image"
// import { Quote } from "lucide-react"

// import { Card, CardContent } from "@/components/ui/card"
// import { PageHeader } from "@/components/page-header"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// export const metadata = {
//   title: "Testimonials",
//   description: "Hear from parents, students, and community members about their experiences with Vruksh Special School.",
// }

// export default function TestimonialsPage() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
//         <div className="container px-4 md:px-6">
//           <PageHeader
//             heading="Testimonials"
//             subheading="Hear from parents, students, and community members about their experiences with Vruksh Special School."
//             gradient
//           />

//           <div className="mt-12">
//             <Tabs defaultValue="parents" className="w-full">
//               <TabsList className="grid w-full grid-cols-3 mb-8">
//                 <TabsTrigger value="parents">Parents</TabsTrigger>
//                 <TabsTrigger value="students">Students</TabsTrigger>
//                 <TabsTrigger value="community">Community</TabsTrigger>
//               </TabsList>

//               <TabsContent value="parents" className="space-y-8">
//                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "Finding Vruksh Special School was a turning point for our family. The dedicated staff has
//                             helped our son develop communication skills we never thought possible. The individualized
//                             approach and constant support have made all the difference."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Priya Sharma"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Priya Sharma</p>
//                             <p className="text-sm text-muted-foreground">Parent of Arjun, Age 8</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "The vocational training program has been transformative for our son. He's learning
//                             practical skills and developing a sense of purpose. We're grateful for the supportive
//                             community at Vruksh and the opportunities they've created for his future."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Rajesh Patel"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Rajesh Patel</p>
//                             <p className="text-sm text-muted-foreground">Parent of Vikram, Age 16</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "The early intervention program has been a blessing for our daughter. The therapists work
//                             closely with us to ensure consistency at home, and we've seen remarkable progress in her
//                             development. The parent training component has been invaluable."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Anita Kumar"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Anita Kumar</p>
//                             <p className="text-sm text-muted-foreground">Parent of Meera, Age 4</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "The integrated therapy approach has been so beneficial. Instead of taking my child to
//                             multiple appointments across town, everything is coordinated at school with professionals
//                             who communicate with each other. It's made our lives so much easier."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Suresh Mehta"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Suresh Mehta</p>
//                             <p className="text-sm text-muted-foreground">Parent of Rahul, Age 10</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "The parent support group at Vruksh has been a lifeline for us. Connecting with other
//                             families who understand our journey has been incredibly valuable. The school truly cares
//                             about the whole family, not just the student."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Neha Gupta"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Neha Gupta</p>
//                             <p className="text-sm text-muted-foreground">Parent of Aditya, Age 7</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "The summer program keeps my daughter engaged and happy during the break. I've noticed that
//                             she returns to school in the fall without losing the progress she made during the year. The
//                             staff's dedication is evident in everything they do."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Lakshmi Rao"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Lakshmi Rao</p>
//                             <p className="text-sm text-muted-foreground">Parent of Divya, Age 12</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </TabsContent>

//               <TabsContent value="students" className="space-y-8">
//                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "I like making things in the craft room. My teachers help me learn new things. I have
//                             friends here and we play together. I like coming to school every day."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Ravi"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Ravi</p>
//                             <p className="text-sm text-muted-foreground">Student, Age 14</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "I work in the school store now. I learned how to make greeting cards and jewelry. People
//                             buy what I make. It makes me happy. My teachers are nice and help me."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Sonia"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Sonia</p>
//                             <p className="text-sm text-muted-foreground">Student, Age 17</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "I can read now. I couldn't before. I like the computer class and art class. My speech
//                             teacher helps me talk better. I have many friends at school."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Arjun"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Arjun</p>
//                             <p className="text-sm text-muted-foreground">Student, Age 9</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>

//                 <div className="relative overflow-hidden rounded-xl p-8 bg-muted">
//                   <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent"></div>
//                   <div className="relative z-10">
//                     <h3 className="text-2xl font-bold mb-4">Student Artwork & Expressions</h3>
//                     <p className="text-muted-foreground mb-6">
//                       Many of our students express their thoughts and feelings through art, music, and other creative
//                       outlets. Here are some examples of their work and expressions.
//                     </p>
//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                       {[1, 2, 3, 4].map((i) => (
//                         <div key={i} className="overflow-hidden rounded-lg">
//                           <Image
//                             src={`/placeholder.svg?height=200&width=200&text=Student+Artwork+${i}`}
//                             alt={`Student artwork ${i}`}
//                             width={200}
//                             height={200}
//                             className="w-full h-auto object-cover transition-transform hover:scale-105"
//                           />
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </TabsContent>

//               <TabsContent value="community" className="space-y-8">
//                 <div className="grid gap-6 md:grid-cols-2">
//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "As a local business owner, I've had the pleasure of providing internship opportunities to
//                             students from Vruksh Special School. Their vocational training program is exceptional,
//                             preparing students with practical skills and a strong work ethic. The students have been
//                             valuable additions to our team."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Vikram Singh"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Vikram Singh</p>
//                             <p className="text-sm text-muted-foreground">Owner, Green Gardens Nursery</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "Vruksh Special School has been an incredible partner in our community outreach programs.
//                             Their awareness initiatives have helped educate the public about the capabilities and
//                             potential of individuals with special needs. The school's commitment to inclusion extends
//                             beyond their walls."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Dr. Anjali Desai"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Dr. Anjali Desai</p>
//                             <p className="text-sm text-muted-foreground">Director, Community Health Foundation</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "As a volunteer at Vruksh, I've witnessed firsthand the dedication and expertise of the
//                             staff. The individualized attention each student receives is remarkable. The school creates
//                             a nurturing environment where students can develop at their own pace and celebrate their
//                             unique abilities."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Rahul Kapoor"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Rahul Kapoor</p>
//                             <p className="text-sm text-muted-foreground">Community Volunteer</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   <Card className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
//                     <CardContent className="p-6">
//                       <div className="flex flex-col space-y-4">
//                         <div className="flex-1">
//                           <Quote className="h-8 w-8 text-primary/40" />
//                           <p className="mt-4 text-lg italic">
//                             "The products created by students in the vocational program are of exceptional quality. We
//                             proudly display and sell these items in our store, and customers are always impressed by the
//                             craftsmanship. Vruksh is doing important work in building skills and confidence in these
//                             talented young people."
//                           </p>
//                         </div>
//                         <div className="flex items-center pt-4 border-t">
//                           <Image
//                             src="/placeholder.svg?height=60&width=60"
//                             alt="Meena Joshi"
//                             width={60}
//                             height={60}
//                             className="rounded-full mr-4"
//                           />
//                           <div>
//                             <p className="font-semibold">Meena Joshi</p>
//                             <p className="text-sm text-muted-foreground">Owner, Handcrafted Treasures Boutique</p>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>

//                 <div className="relative overflow-hidden rounded-xl p-8 bg-muted">
//                   <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent"></div>
//                   <div className="relative z-10">
//                     <h3 className="text-2xl font-bold mb-4">Community Events & Partnerships</h3>
//                     <p className="text-muted-foreground mb-6">
//                       Vruksh Special School actively engages with the community through various events, partnerships,
//                       and initiatives.
//                     </p>
//                     <div className="grid md:grid-cols-2 gap-6">
//                       <div className="flex items-start">
//                         <div className="p-2 rounded-full bg-primary/10 text-primary mr-4 mt-1">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="20"
//                             height="20"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                           >
//                             <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
//                           </svg>
//                         </div>
//                         <div>
//                           <h4 className="font-semibold">Annual Awareness Walk</h4>
//                           <p className="text-sm text-muted-foreground">
//                             Our annual awareness walk brings together hundreds of community members to promote
//                             understanding and acceptance of individuals with special needs.
//                           </p>
//                         </div>
//                       </div>

//                       <div className="flex items-start">
//                         <div className="p-2 rounded-full bg-primary/10 text-primary mr-4 mt-1">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="20"
//                             height="20"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                           >
//                             <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
//                           </svg>
//                         </div>
//                         <div>
//                           <h4 className="font-semibold">Business Partnerships</h4>
//                           <p className="text-sm text-muted-foreground">
//                             We partner with local businesses to provide internship and employment opportunities for our
//                             older students, creating pathways to independence.
//                           </p>
//                         </div>
//                       </div>

//                       <div className="flex items-start">
//                         <div className="p-2 rounded-full bg-primary/10 text-primary mr-4 mt-1">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="20"
//                             height="20"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                           >
//                             <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
//                           </svg>
//                         </div>
//                         <div>
//                           <h4 className="font-semibold">Community Workshops</h4>
//                           <p className="text-sm text-muted-foreground">
//                             We offer workshops for community members on topics related to special education, inclusion,
//                             and disability awareness.
//                           </p>
//                         </div>
//                       </div>

//                       <div className="flex items-start">
//                         <div className="p-2 rounded-full bg-primary/10 text-primary mr-4 mt-1">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="20"
//                             height="20"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                           >
//                             <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
//                           </svg>
//                         </div>
//                         <div>
//                           <h4 className="font-semibold">Inclusive Arts Festival</h4>
//                           <p className="text-sm text-muted-foreground">
//                             Our annual arts festival showcases the creative talents of our students alongside other
//                             artists in the community, celebrating diversity in expression.
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </TabsContent>
//             </Tabs>
//           </div>
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-24 bg-muted">
//         <div className="container px-4 md:px-6">
//           <div className="flex flex-col items-center text-center mb-12">
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Video Testimonials</h2>
//             <div className="w-20 h-1 bg-primary"></div>
//           </div>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//             {[1, 2, 3].map((i) => (
//               <div key={i} className="relative overflow-hidden rounded-lg shadow-lg">
//                 <div className="aspect-video bg-muted relative">
//                   <Image
//                     src={`/placeholder.svg?height=300&width=500&text=Video+Testimonial+${i}`}
//                     alt={`Video testimonial ${i}`}
//                     width={500}
//                     height={300}
//                     className="w-full h-full object-cover"
//                   />
//                   <div className="absolute inset-0 flex items-center justify-center">
//                     <div className="h-16 w-16 rounded-full bg-primary/90 flex items-center justify-center cursor-pointer hover:bg-primary transition-colors">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="24"
//                         height="24"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         className="text-white"
//                       >
//                         <polygon points="5 3 19 12 5 21 5 3"></polygon>
//                       </svg>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="p-4">
//                   <h3 className="font-semibold">{`A Journey of Growth and Discovery - Family ${i}`}</h3>
//                   <p className="text-sm text-muted-foreground">Duration: 3:45</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-24">
//         <div className="container px-4 md:px-6">
//           <div className="flex flex-col items-center text-center">
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Share Your Story</h2>
//             <p className="text-muted-foreground max-w-3xl mb-8">
//               We'd love to hear about your experience with Vruksh Special School. Your story can inspire others and help
//               us continue to improve our programs and services.
//             </p>
//             <div className="w-full max-w-md">
//               <Card>
//                 <CardContent className="p-6">
//                   <form className="space-y-4">
//                     <div className="space-y-2">
//                       <label htmlFor="name" className="text-sm font-medium">
//                         Name
//                       </label>
//                       <input
//                         id="name"
//                         placeholder="Your name"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="email" className="text-sm font-medium">
//                         Email
//                       </label>
//                       <input
//                         id="email"
//                         type="email"
//                         placeholder="Your email"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="relationship" className="text-sm font-medium">
//                         Relationship to Vruksh
//                       </label>
//                       <select id="relationship" className="w-full p-2 rounded-md border border-input bg-background">
//                         <option value="">Select your relationship</option>
//                         <option value="parent">Parent</option>
//                         <option value="student">Student</option>
//                         <option value="alumni">Alumni</option>
//                         <option value="staff">Staff</option>
//                         <option value="volunteer">Volunteer</option>
//                         <option value="community">Community Member</option>
//                         <option value="other">Other</option>
//                       </select>
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="testimonial" className="text-sm font-medium">
//                         Your Story
//                       </label>
//                       <textarea
//                         id="testimonial"
//                         placeholder="Share your experience with Vruksh Special School"
//                         rows={5}
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       ></textarea>
//                     </div>
//                     <div className="space-y-2">
//                       <label htmlFor="photo" className="text-sm font-medium">
//                         Upload Photo (Optional)
//                       </label>
//                       <input
//                         id="photo"
//                         type="file"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       />
//                     </div>
//                     <div className="flex items-center">
//                       <input id="permission" type="checkbox" className="mr-2" />
//                       <label htmlFor="permission" className="text-sm">
//                         I give permission for Vruksh Special School to share my story on their website and other
//                         materials.
//                       </label>
//                     </div>
//                     <button
//                       type="submit"
//                       className="w-full inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
//                     >
//                       Submit Your Story
//                     </button>
//                   </form>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }



import Image from "next/image"
import { Quote } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { testimonialsContent } from "../../components/Content/testimonialContent"

export const metadata = testimonialsContent.metadata

export default function TestimonialsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <PageHeader
            heading={testimonialsContent.header.heading}
            subheading={testimonialsContent.header.subheading}
            gradient
          />

          <div className="mt-12">
            <Tabs defaultValue="parents" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="parents">{testimonialsContent.tabs.parents}</TabsTrigger>
                <TabsTrigger value="students">{testimonialsContent.tabs.students}</TabsTrigger>
                <TabsTrigger value="community">{testimonialsContent.tabs.community}</TabsTrigger>
              </TabsList>

              <TabsContent value="parents" className="space-y-8">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {testimonialsContent.parentTestimonials.map((testimonial, index) => (
                    <Card key={index} className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex flex-col space-y-4">
                          <div className="flex-1">
                            <Quote className="h-8 w-8 text-primary/40" />
                            <p className="mt-4 text-lg italic">"{testimonial.quote}"</p>
                          </div>
                          <div className="flex items-center pt-4 border-t">
                            <Image
                              src={testimonial.image}
                              alt={testimonial.name}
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
              </TabsContent>

              <TabsContent value="students" className="space-y-8">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {testimonialsContent.studentTestimonials.map((testimonial, index) => (
                    <Card key={index} className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex flex-col space-y-4">
                          <div className="flex-1">
                            <Quote className="h-8 w-8 text-primary/40" />
                            <p className="mt-4 text-lg italic">"{testimonial.quote}"</p>
                          </div>
                          <div className="flex items-center pt-4 border-t">
                            <Image
                              src={testimonial.image}
                              alt={testimonial.name}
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

                <div className="relative overflow-hidden rounded-xl p-8 bg-muted">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent"></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4">{testimonialsContent.studentArtwork.title}</h3>
                    <p className="text-muted-foreground mb-6">
                      {testimonialsContent.studentArtwork.description}
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {Array.from({ length: testimonialsContent.studentArtwork.items }).map((_, i) => (
                        <div key={i} className="overflow-hidden rounded-lg">
                          <Image
                            src={`/placeholder.svg?height=200&width=200&text=Student+Artwork+${i + 1}`}
                            alt={`Student artwork ${i + 1}`}
                            width={200}
                            height={200}
                            className="w-full h-auto object-cover transition-transform hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="community" className="space-y-8">
                <div className="grid gap-6 md:grid-cols-2">
                  {testimonialsContent.communityTestimonials.map((testimonial, index) => (
                    <Card key={index} className="overflow-hidden bg-background/60 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex flex-col space-y-4">
                          <div className="flex-1">
                            <Quote className="h-8 w-8 text-primary/40" />
                            <p className="mt-4 text-lg italic">"{testimonial.quote}"</p>
                          </div>
                          <div className="flex items-center pt-4 border-t">
                            <Image
                              src={testimonial.image}
                              alt={testimonial.name}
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

                <div className="relative overflow-hidden rounded-xl p-8 bg-muted">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent"></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4">{testimonialsContent.communityEvents.title}</h3>
                    <p className="text-muted-foreground mb-6">
                      {testimonialsContent.communityEvents.description}
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                      {testimonialsContent.communityEvents.items.map((item, index) => (
                        <div key={index} className="flex items-start">
                          <div className="p-2 rounded-full bg-primary/10 text-primary mr-4 mt-1">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"></path>
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold">{item.title}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              {testimonialsContent.videoTestimonials.title}
            </h2>
            <div className="w-20 h-1 bg-primary"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonialsContent.videoTestimonials.items.map((video, index) => (
              <div key={index} className="relative overflow-hidden rounded-lg shadow-lg">
                <div className="aspect-video bg-muted relative">
                  <Image
                    src={`/placeholder.svg?height=300&width=500&text=Video+Testimonial+${index + 1}`}
                    alt={`Video testimonial ${index + 1}`}
                    width={500}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-16 w-16 rounded-full bg-primary/90 flex items-center justify-center cursor-pointer hover:bg-primary transition-colors">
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
                        className="text-white"
                      >
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{video.title}</h3>
                  <p className="text-sm text-muted-foreground">Duration: {video.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              {testimonialsContent.shareStory.title}
            </h2>
            <p className="text-muted-foreground max-w-3xl mb-8">
              {testimonialsContent.shareStory.description}
            </p>
            <div className="w-full max-w-md">
              <Card>
                <CardContent className="p-6">
                  <form className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        {testimonialsContent.shareStory.form.name}
                      </label>
                      <input
                        id="name"
                        placeholder="Your name"
                        className="w-full p-2 rounded-md border border-input bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        {testimonialsContent.shareStory.form.email}
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="Your email"
                        className="w-full p-2 rounded-md border border-input bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="relationship" className="text-sm font-medium">
                        {testimonialsContent.shareStory.form.relationship}
                      </label>
                      <select id="relationship" className="w-full p-2 rounded-md border border-input bg-background">
                        {testimonialsContent.shareStory.form.relationshipOptions.map((option, index) => (
                          <option key={index} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="testimonial" className="text-sm font-medium">
                        {testimonialsContent.shareStory.form.testimonial}
                      </label>
                      <textarea
                        id="testimonial"
                        placeholder="Share your experience with Vruksh Special School"
                        rows={5}
                        className="w-full p-2 rounded-md border border-input bg-background"
                      ></textarea>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="photo" className="text-sm font-medium">
                        {testimonialsContent.shareStory.form.photo}
                      </label>
                      <input
                        id="photo"
                        type="file"
                        className="w-full p-2 rounded-md border border-input bg-background"
                      />
                    </div>
                    <div className="flex items-center">
                      <input id="permission" type="checkbox" className="mr-2" />
                      <label htmlFor="permission" className="text-sm">
                        {testimonialsContent.shareStory.form.permission}
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                    >
                      {testimonialsContent.shareStory.form.submit}
                    </button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}