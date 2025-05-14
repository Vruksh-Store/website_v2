// import Image from "next/image"
// import Link from "next/link"
// import { ArrowRight, Heart, Gift, School, Users, Lightbulb, BookOpen } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import { PageHeader } from "@/components/page-header"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Badge } from "@/components/ui/badge"

// export const metadata = {
//   title: "Donate",
//   description: "Support our mission to provide quality education and therapy services for children with special needs.",
// }

// export default function DonatePage() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
//         <div className="container px-4 md:px-6">
//           <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
//             <div className="flex flex-col justify-center space-y-4">
//               <PageHeader
//                 heading="Make a Difference"
//                 subheading="Your generous support helps us provide quality education and therapy services for children with special needs."
//                 gradient
//                 className="items-start text-left"
//               />
//               <p className="text-muted-foreground">
//                 At Vruksh Special School, we believe that every child deserves the opportunity to reach their full
//                 potential. Your donation, no matter the size, helps us continue our mission of nurturing special
//                 abilities with care and compassion.
//               </p>
//               <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
//                 <Button asChild size="lg" className="group">
//                   <Link href="#donate-now">
//                     Donate Now
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Link>
//                 </Button>
//                 <Button asChild variant="outline" size="lg">
//                   <Link href="#other-ways">Other Ways to Give</Link>
//                 </Button>
//               </div>
//             </div>
//             <div className="relative">
//               <div className="absolute -inset-4 rounded-xl bg-primary/10 animate-pulse-slow -z-10"></div>
//               <Image
//                 src="/placeholder.svg?height=600&width=800"
//                 alt="Children engaged in learning activities"
//                 width={800}
//                 height={600}
//                 className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:aspect-square animate-float"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-24 bg-muted">
//         <div className="container px-4 md:px-6">
//           <div className="flex flex-col items-center text-center mb-12">
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Your Impact</h2>
//             <p className="text-muted-foreground max-w-3xl">
//               Your donation directly supports our programs and services, making a meaningful difference in the lives of
//               children with special needs and their families.
//             </p>
//             <div className="mt-4 w-20 h-1 bg-primary"></div>
//           </div>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <School className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Educational Programs</CardTitle>
//                 <CardDescription>
//                   Fund specialized curriculum materials, adaptive equipment, and educational resources that support
//                   individualized learning.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-2">
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹5,000</span>
//                     <span className="text-sm">Educational materials for one student for a year</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹25,000</span>
//                     <span className="text-sm">Adaptive technology for a classroom</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹50,000</span>
//                     <span className="text-sm">Curriculum development for a program</span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <BookOpen className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Therapy Services</CardTitle>
//                 <CardDescription>
//                   Support speech, occupational, physical, and behavioral therapy services that help children develop
//                   essential skills.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-2">
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹10,000</span>
//                     <span className="text-sm">Therapy equipment and supplies</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹30,000</span>
//                     <span className="text-sm">Therapy sessions for one child for six months</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹75,000</span>
//                     <span className="text-sm">Specialized therapy room setup</span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <Users className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Scholarship Fund</CardTitle>
//                 <CardDescription>
//                   Help make our programs accessible to all families by contributing to our scholarship fund for those
//                   with financial need.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-2">
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹20,000</span>
//                     <span className="text-sm">Partial scholarship for one student</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹60,000</span>
//                     <span className="text-sm">Full scholarship for one student for a term</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹120,000</span>
//                     <span className="text-sm">Full scholarship for one student for a year</span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <Lightbulb className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Vocational Training</CardTitle>
//                 <CardDescription>
//                   Support our vocational training program that equips older students with practical skills for greater
//                   independence.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-2">
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹15,000</span>
//                     <span className="text-sm">Vocational training materials</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹40,000</span>
//                     <span className="text-sm">Equipment for vocational workshops</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹100,000</span>
//                     <span className="text-sm">Development of a new vocational program</span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <Heart className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Parent Support</CardTitle>
//                 <CardDescription>
//                   Fund parent training workshops, support groups, and resources that help families support their
//                   children at home.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-2">
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹8,000</span>
//                     <span className="text-sm">Parent workshop materials</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹25,000</span>
//                     <span className="text-sm">Parent resource library</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹50,000</span>
//                     <span className="text-sm">Parent support program for a year</span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="bg-background/80 backdrop-blur">
//               <CardHeader>
//                 <div className="p-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <Gift className="h-6 w-6 text-primary" />
//                 </div>
//                 <CardTitle>Infrastructure</CardTitle>
//                 <CardDescription>
//                   Contribute to facility improvements, sensory equipment, and creating an optimal learning environment.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-2">
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹30,000</span>
//                     <span className="text-sm">Sensory equipment for one room</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹100,000</span>
//                     <span className="text-sm">Classroom renovation</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">₹500,000</span>
//                     <span className="text-sm">Major facility improvement project</span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </section>

//       <section id="donate-now" className="w-full py-12 md:py-24">
//         <div className="container px-4 md:px-6">
//           <div className="flex flex-col items-center text-center mb-12">
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Donate Now</h2>
//             <p className="text-muted-foreground max-w-3xl">
//               Choose the donation option that works best for you. All donations are tax-deductible under Section 80G of
//               the Income Tax Act.
//             </p>
//             <div className="mt-4 w-20 h-1 bg-primary"></div>
//           </div>

//           <Tabs defaultValue="one-time" className="w-full max-w-3xl mx-auto">
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="one-time">One-Time Donation</TabsTrigger>
//               <TabsTrigger value="monthly">Monthly Giving</TabsTrigger>
//             </TabsList>

//             <TabsContent value="one-time" className="mt-6">
//               <Card>
//                 <CardContent className="p-6">
//                   <form className="space-y-6">
//                     <div className="space-y-2">
//                       <label className="text-sm font-medium">Select Amount</label>
//                       <div className="grid grid-cols-3 gap-4">
//                         <Button variant="outline" className="h-12">
//                           ₹1,000
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           ₹5,000
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           ₹10,000
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           ₹25,000
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           ₹50,000
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           Other
//                         </Button>
//                       </div>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-sm font-medium">Designation (Optional)</label>
//                       <select className="w-full p-2 rounded-md border border-input bg-background">
//                         <option value="">Where Needed Most</option>
//                         <option value="educational">Educational Programs</option>
//                         <option value="therapy">Therapy Services</option>
//                         <option value="scholarship">Scholarship Fund</option>
//                         <option value="vocational">Vocational Training</option>
//                         <option value="parent">Parent Support</option>
//                         <option value="infrastructure">Infrastructure</option>
//                       </select>
//                     </div>

//                     <div className="grid gap-4 md:grid-cols-2">
//                       <div className="space-y-2">
//                         <label htmlFor="first-name" className="text-sm font-medium">
//                           First Name
//                         </label>
//                         <input
//                           id="first-name"
//                           placeholder="Your first name"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="last-name" className="text-sm font-medium">
//                           Last Name
//                         </label>
//                         <input
//                           id="last-name"
//                           placeholder="Your last name"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                     </div>

//                     <div className="grid gap-4 md:grid-cols-2">
//                       <div className="space-y-2">
//                         <label htmlFor="email" className="text-sm font-medium">
//                           Email
//                         </label>
//                         <input
//                           id="email"
//                           type="email"
//                           placeholder="Your email address"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="phone" className="text-sm font-medium">
//                           Phone
//                         </label>
//                         <input
//                           id="phone"
//                           placeholder="Your phone number"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                     </div>

//                     <div className="space-y-2">
//                       <label htmlFor="address" className="text-sm font-medium">
//                         Address
//                       </label>
//                       <input
//                         id="address"
//                         placeholder="Your address"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       />
//                     </div>

//                     <div className="grid gap-4 md:grid-cols-3">
//                       <div className="space-y-2">
//                         <label htmlFor="city" className="text-sm font-medium">
//                           City
//                         </label>
//                         <input
//                           id="city"
//                           placeholder="City"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="state" className="text-sm font-medium">
//                           State
//                         </label>
//                         <input
//                           id="state"
//                           placeholder="State"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="pincode" className="text-sm font-medium">
//                           PIN Code
//                         </label>
//                         <input
//                           id="pincode"
//                           placeholder="PIN Code"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-sm font-medium">Payment Method</label>
//                       <div className="grid grid-cols-3 gap-4">
//                         <Button variant="outline" className="h-12">
//                           Credit Card
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           Debit Card
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           UPI
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           Net Banking
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           PayTM
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           Google Pay
//                         </Button>
//                       </div>
//                     </div>

//                     <div className="flex items-center">
//                       <input id="tax-receipt" type="checkbox" className="mr-2" />
//                       <label htmlFor="tax-receipt" className="text-sm">
//                         I would like to receive a tax receipt for my donation.
//                       </label>
//                     </div>

//                     <div className="flex items-center">
//                       <input id="newsletter" type="checkbox" className="mr-2" />
//                       <label htmlFor="newsletter" className="text-sm">
//                         I would like to receive updates about Vruksh Special School's programs and impact.
//                       </label>
//                     </div>

//                     <Button type="submit" size="lg" className="w-full">
//                       Donate Now
//                     </Button>
//                   </form>
//                 </CardContent>
//               </Card>
//             </TabsContent>

//             <TabsContent value="monthly" className="mt-6">
//               <Card>
//                 <CardContent className="p-6">
//                   <div className="mb-6">
//                     <Badge className="bg-primary hover:bg-primary/90">Vruksh Champions Program</Badge>
//                     <h3 className="text-xl font-bold mt-2">Become a Monthly Donor</h3>
//                     <p className="text-muted-foreground mt-1">
//                       Join our Vruksh Champions program by making a monthly donation. Your sustained support helps us
//                       plan effectively and ensure the continuity of our programs.
//                     </p>
//                   </div>

//                   <form className="space-y-6">
//                     <div className="space-y-2">
//                       <label className="text-sm font-medium">Select Monthly Amount</label>
//                       <div className="grid grid-cols-3 gap-4">
//                         <Button variant="outline" className="h-12">
//                           ₹500/month
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           ₹1,000/month
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           ₹2,500/month
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           ₹5,000/month
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           ₹10,000/month
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           Other
//                         </Button>
//                       </div>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-sm font-medium">Designation (Optional)</label>
//                       <select className="w-full p-2 rounded-md border border-input bg-background">
//                         <option value="">Where Needed Most</option>
//                         <option value="educational">Educational Programs</option>
//                         <option value="therapy">Therapy Services</option>
//                         <option value="scholarship">Scholarship Fund</option>
//                         <option value="vocational">Vocational Training</option>
//                         <option value="parent">Parent Support</option>
//                         <option value="infrastructure">Infrastructure</option>
//                       </select>
//                     </div>

//                     <div className="grid gap-4 md:grid-cols-2">
//                       <div className="space-y-2">
//                         <label htmlFor="first-name-monthly" className="text-sm font-medium">
//                           First Name
//                         </label>
//                         <input
//                           id="first-name-monthly"
//                           placeholder="Your first name"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="last-name-monthly" className="text-sm font-medium">
//                           Last Name
//                         </label>
//                         <input
//                           id="last-name-monthly"
//                           placeholder="Your last name"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                     </div>

//                     <div className="grid gap-4 md:grid-cols-2">
//                       <div className="space-y-2">
//                         <label htmlFor="email-monthly" className="text-sm font-medium">
//                           Email
//                         </label>
//                         <input
//                           id="email-monthly"
//                           type="email"
//                           placeholder="Your email address"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="phone-monthly" className="text-sm font-medium">
//                           Phone
//                         </label>
//                         <input
//                           id="phone-monthly"
//                           placeholder="Your phone number"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                     </div>

//                     <div className="space-y-2">
//                       <label htmlFor="address-monthly" className="text-sm font-medium">
//                         Address
//                       </label>
//                       <input
//                         id="address-monthly"
//                         placeholder="Your address"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       />
//                     </div>

//                     <div className="grid gap-4 md:grid-cols-3">
//                       <div className="space-y-2">
//                         <label htmlFor="city-monthly" className="text-sm font-medium">
//                           City
//                         </label>
//                         <input
//                           id="city-monthly"
//                           placeholder="City"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="state-monthly" className="text-sm font-medium">
//                           State
//                         </label>
//                         <input
//                           id="state-monthly"
//                           placeholder="State"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label htmlFor="pincode-monthly" className="text-sm font-medium">
//                           PIN Code
//                         </label>
//                         <input
//                           id="pincode-monthly"
//                           placeholder="PIN Code"
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-sm font-medium">Payment Method</label>
//                       <div className="grid grid-cols-3 gap-4">
//                         <Button variant="outline" className="h-12">
//                           Credit Card
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           Debit Card
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           UPI
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           Net Banking
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           Auto Debit
//                         </Button>
//                         <Button variant="outline" className="h-12">
//                           Standing Instruction
//                         </Button>
//                       </div>
//                     </div>

//                     <div className="flex items-center">
//                       <input id="tax-receipt-monthly" type="checkbox" className="mr-2" />
//                       <label htmlFor="tax-receipt-monthly" className="text-sm">
//                         I would like to receive a consolidated tax receipt at the end of the financial year.
//                       </label>
//                     </div>

//                     <div className="flex items-center">
//                       <input id="newsletter-monthly" type="checkbox" className="mr-2" />
//                       <label htmlFor="newsletter-monthly" className="text-sm">
//                         I would like to receive updates about Vruksh Special School's programs and impact.
//                       </label>
//                     </div>

//                     <Button type="submit" size="lg" className="w-full">
//                       Become a Monthly Donor
//                     </Button>
//                   </form>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//           </Tabs>
//         </div>
//       </section>

//       <section id="other-ways" className="w-full py-12 md:py-24 bg-muted">
//         <div className="container px-4 md:px-6">
//           <div className="flex flex-col items-center text-center mb-12">
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Other Ways to Give</h2>
//             <p className="text-muted-foreground max-w-3xl">
//               There are many ways to support Vruksh Special School beyond monetary donations. Explore these additional
//               giving options.
//             </p>
//             <div className="mt-4 w-20 h-1 bg-primary"></div>
//           </div>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//             <Card>
//               <CardHeader>
//                 <CardTitle>Corporate Partnerships</CardTitle>
//                 <CardDescription>
//                   Partner with us through corporate social responsibility initiatives, employee matching gifts, or
//                   sponsorship opportunities.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground mb-4">
//                   We offer various partnership opportunities for businesses looking to make a positive impact in the
//                   community while fulfilling their CSR goals.
//                 </p>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Program sponsorships</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Employee volunteer opportunities</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Matching gift programs</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full">
//                   <Link href="/contact">Contact for Partnership</Link>
//                 </Button>
//               </CardFooter>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <CardTitle>In-Kind Donations</CardTitle>
//                 <CardDescription>
//                   Donate goods, services, or expertise that can benefit our students and programs.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground mb-4">
//                   We welcome donations of new or gently used items that can enhance our educational programs and
//                   facilities.
//                 </p>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Educational materials and books</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Art supplies and musical instruments</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Computers and technology equipment</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full">
//                   <Link href="/contact">Inquire About In-Kind Donations</Link>
//                 </Button>
//               </CardFooter>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <CardTitle>Legacy Giving</CardTitle>
//                 <CardDescription>
//                   Make a lasting impact by including Vruksh Special School in your will or estate planning.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground mb-4">
//                   A planned gift allows you to create a legacy that will support children with special needs for
//                   generations to come.
//                 </p>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Bequests in your will</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Charitable trusts</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Named endowments</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full">
//                   <Link href="/contact">Learn About Legacy Giving</Link>
//                 </Button>
//               </CardFooter>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <CardTitle>Fundraise for Us</CardTitle>
//                 <CardDescription>
//                   Create your own fundraising campaign to support Vruksh Special School.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground mb-4">
//                   Host an event, run a marathon, celebrate a birthday, or create any type of fundraiser to support our
//                   mission.
//                 </p>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Personal fundraising campaigns</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Community events</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>School or club fundraisers</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full">
//                   <Link href="/contact">Start a Fundraiser</Link>
//                 </Button>
//               </CardFooter>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <CardTitle>Sponsor a Child</CardTitle>
//                 <CardDescription>
//                   Make a direct impact by sponsoring a child's education and therapy services.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground mb-4">
//                   Your sponsorship provides comprehensive support for a child at Vruksh Special School, including
//                   education, therapy, and other essential services.
//                 </p>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Full sponsorship: ₹120,000/year</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Partial sponsorship: ₹60,000/year</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Therapy sponsorship: ₹30,000/year</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full">
//                   <Link href="/contact">Sponsor a Child</Link>
//                 </Button>
//               </CardFooter>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <CardTitle>Shop for a Cause</CardTitle>
//                 <CardDescription>
//                   Support our students by purchasing products made in our vocational training program.
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground mb-4">
//                   Our students create beautiful handcrafted products as part of their vocational training. Your purchase
//                   directly supports their skill development and confidence.
//                 </p>
//                 <ul className="space-y-2 text-sm">
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Handmade crafts and jewelry</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Greeting cards and stationery</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="12"
//                         height="12"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <polyline points="20 6 9 17 4 12"></polyline>
//                       </svg>
//                     </div>
//                     <span>Home decor items</span>
//                   </li>
//                 </ul>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild className="w-full">
//                   <Link href="/store">Visit Our Store</Link>
//                 </Button>
//               </CardFooter>
//             </Card>
//           </div>
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-24">
//         <div className="container px-4 md:px-6">
//           <div className="flex flex-col items-center text-center">
//             <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Our Commitment to Transparency</h2>
//             <p className="text-muted-foreground max-w-3xl mb-8">
//               We are committed to transparency and accountability in how we use your donations. Our financial statements
//               and annual reports are available for review.
//             </p>
//             <div className="grid gap-6 md:grid-cols-3 w-full max-w-4xl">
//               <div className="flex flex-col items-center p-4">
//                 <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="24"
//                     height="24"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     className="text-primary"
//                   >
//                     <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
//                     <polyline points="14 2 14 8 20 8"></polyline>
//                     <line x1="16" y1="13" x2="8" y2="13"></line>
//                     <line x1="16" y1="17" x2="8" y2="17"></line>
//                     <polyline points="10 9 9 9 8 9"></polyline>
//                   </svg>
//                 </div>
//                 <h3 className="text-lg font-semibold mb-2">Annual Reports</h3>
//                 <p className="text-sm text-muted-foreground text-center">
//                   Detailed information about our programs, impact, and financial performance.
//                 </p>
//                 <Button variant="link" className="mt-2">
//                   View Reports
//                 </Button>
//               </div>

//               <div className="flex flex-col items-center p-4">
//                 <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="24"
//                     height="24"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     className="text-primary"
//                   >
//                     <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
//                     <line x1="8" y1="21" x2="16" y2="21"></line>
//                     <line x1="12" y1="17" x2="12" y2="21"></line>
//                   </svg>
//                 </div>
//                 <h3 className="text-lg font-semibold mb-2">Financial Statements</h3>
//                 <p className="text-sm text-muted-foreground text-center">
//                   Audited financial statements showing how donations are allocated and used.
//                 </p>
//                 <Button variant="link" className="mt-2">
//                   View Financials
//                 </Button>
//               </div>

//               <div className="flex flex-col items-center p-4">
//                 <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     width="24"
//                     height="24"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     className="text-primary"
//                   >
//                     <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
//                     <polyline points="22 4 12 14.01 9 11.01"></polyline>
//                   </svg>
//                 </div>
//                 <h3 className="text-lg font-semibold mb-2">Certifications</h3>
//                 <p className="text-sm text-muted-foreground text-center">
//                   Information about our registrations, certifications, and tax-exempt status.
//                 </p>
//                 <Button variant="link" className="mt-2">
//                   View Certifications
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }


// app/donate/page.js
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Heart, Gift, School, Users, Lightbulb, BookOpen } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { donateContent } from "../../components/Content/donateContent"

const iconComponents = {
  Heart,
  Gift,
  School,
  Users,
  Lightbulb,
  BookOpen,
};

export const metadata = donateContent.metadata;

export default function DonatePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <PageHeader
                heading={donateContent.heroSection.heading}
                subheading={donateContent.heroSection.subheading}
                gradient
                className="items-start text-left"
              />
              <p className="text-muted-foreground">
                {donateContent.heroSection.description}
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
                <Button asChild size="lg" className="group">
                  <Link href="#donate-now">
                    Donate Now
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="#other-ways">Other Ways to Give</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-primary/10 animate-pulse-slow -z-10"></div>
              <Image
                src={donateContent.heroSection.image.src}
                alt={donateContent.heroSection.image.alt}
                width={800}
                height={600}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:aspect-square animate-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="w-full py-12 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{donateContent.impactSection.title}</h2>
            <p className="text-muted-foreground max-w-3xl">
              {donateContent.impactSection.description}
            </p>
            <div className="mt-4 w-20 h-1 bg-primary"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {donateContent.impactSection.cards.map((card, index) => {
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
                  <CardContent>
                    <div className="space-y-2">
                      {card.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex justify-between items-center">
                          <span className="text-sm">{item.amount}</span>
                          <span className="text-sm">{item.description}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Donate Now Section */}
      <section id="donate-now" className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{donateContent.donateNowSection.title}</h2>
            <p className="text-muted-foreground max-w-3xl">
              {donateContent.donateNowSection.description}
            </p>
            <div className="mt-4 w-20 h-1 bg-primary"></div>
          </div>

          <Tabs defaultValue="one-time" className="w-full max-w-3xl mx-auto">
            <TabsList className="grid w-full grid-cols-2">
              {donateContent.donateNowSection.tabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>{tab.label}</TabsTrigger>
              ))}
            </TabsList>

            {donateContent.donateNowSection.tabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    {tab.header && (
                      <div className="mb-6">
                        <Badge className="bg-primary hover:bg-primary/90">{tab.header.badge}</Badge>
                        <h3 className="text-xl font-bold mt-2">{tab.header.title}</h3>
                        <p className="text-muted-foreground mt-1">
                          {tab.header.description}
                        </p>
                      </div>
                    )}
                    <form className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Select {tab.value === 'monthly' ? 'Monthly ' : ''}Amount</label>
                        <div className="grid grid-cols-3 gap-4">
                          {tab.form.amountOptions.map((amount, index) => (
                            <Button key={index} variant="outline" className="h-12">
                              {amount}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor={`designation-${tab.value}`} className="text-sm font-medium">Designation (Optional)</label>
                        <select
                          id={`designation-${tab.value}`}
                          className="w-full p-2 rounded-md border border-input bg-background"
                        >
                          {tab.form.designationOptions.map((option, index) => (
                            <option key={index} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <label htmlFor={`first-name-${tab.value}`} className="text-sm font-medium">
                            First Name
                          </label>
                          <input
                            id={`first-name-${tab.value}`}
                            placeholder="Your first name"
                            className="w-full p-2 rounded-md border border-input bg-background"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor={`last-name-${tab.value}`} className="text-sm font-medium">
                            Last Name
                          </label>
                          <input
                            id={`last-name-${tab.value}`}
                            placeholder="Your last name"
                            className="w-full p-2 rounded-md border border-input bg-background"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <label htmlFor={`email-${tab.value}`} className="text-sm font-medium">
                            Email
                          </label>
                          <input
                            id={`email-${tab.value}`}
                            type="email"
                            placeholder="Your email address"
                            className="w-full p-2 rounded-md border border-input bg-background"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor={`phone-${tab.value}`} className="text-sm font-medium">
                            Phone
                          </label>
                          <input
                            id={`phone-${tab.value}`}
                            placeholder="Your phone number"
                            className="w-full p-2 rounded-md border border-input bg-background"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor={`address-${tab.value}`} className="text-sm font-medium">
                          Address
                        </label>
                        <input
                          id={`address-${tab.value}`}
                          placeholder="Your address"
                          className="w-full p-2 rounded-md border border-input bg-background"
                        />
                      </div>

                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                          <label htmlFor={`city-${tab.value}`} className="text-sm font-medium">
                            City
                          </label>
                          <input
                            id={`city-${tab.value}`}
                            placeholder="City"
                            className="w-full p-2 rounded-md border border-input bg-background"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor={`state-${tab.value}`} className="text-sm font-medium">
                            State
                          </label>
                          <input
                            id={`state-${tab.value}`}
                            placeholder="State"
                            className="w-full p-2 rounded-md border border-input bg-background"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor={`pincode-${tab.value}`} className="text-sm font-medium">
                            PIN Code
                          </label>
                          <input
                            id={`pincode-${tab.value}`}
                            placeholder="PIN Code"
                            className="w-full p-2 rounded-md border border-input bg-background"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Payment Method</label>
                        <div className="grid grid-cols-3 gap-4">
                          {tab.form.paymentMethods.map((method, index) => (
                            <Button key={index} variant="outline" className="h-12">
                              {method}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center">
                        <input id={`tax-receipt-${tab.value}`} type="checkbox" className="mr-2" />
                        <label htmlFor={`tax-receipt-${tab.value}`} className="text-sm">
                          {tab.form.taxReceiptLabel}
                        </label>
                      </div>

                      <div className="flex items-center">
                        <input id={`newsletter-${tab.value}`} type="checkbox" className="mr-2" />
                        <label htmlFor={`newsletter-${tab.value}`} className="text-sm">
                          {tab.form.newsletterLabel}
                        </label>
                      </div>

                      <Button type="submit" size="lg" className="w-full">
                        {tab.form.submitButton}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Other Ways Section */}
      <section id="other-ways" className="w-full py-12 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{donateContent.otherWaysSection.title}</h2>
            <p className="text-muted-foreground max-w-3xl">
              {donateContent.otherWaysSection.description}
            </p>
            <div className="mt-4 w-20 h-1 bg-primary"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {donateContent.otherWaysSection.cards.map((card, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{card.title}</CardTitle>
                  <CardDescription>
                    {card.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {card.content.description}
                  </p>
                  <ul className="space-y-2 text-sm">
                    {card.content.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <div className="mr-2 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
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
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href={card.button.link}>{card.button.text}</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">{donateContent.transparencySection.title}</h2>
            <p className="text-muted-foreground max-w-3xl mb-8">
              {donateContent.transparencySection.description}
            </p>
            <div className="grid gap-6 md:grid-cols-3 w-full max-w-4xl">
              {donateContent.transparencySection.items.map((item, index) => (
                <div key={index} className="flex flex-col items-center p-4">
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
                      {item.icon === "Document" ? (
                        <>
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                          <polyline points="14 2 14 8 20 8"></polyline>
                          <line x1="16" y1="13" x2="8" y2="13"></line>
                          <line x1="16" y1="17" x2="8" y2="17"></line>
                          <polyline points="10 9 9 9 8 9"></polyline>
                        </>
                      ) : item.icon === "Financial" ? (
                        <>
                          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                          <line x1="8" y1="21" x2="16" y2="21"></line>
                          <line x1="12" y1="17" x2="12" y2="21"></line>
                        </>
                      ) : (
                        <>
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                          <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </>
                      )}
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground text-center">
                    {item.description}
                  </p>
                  <Button variant="link" className="mt-2">
                    {item.button}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
