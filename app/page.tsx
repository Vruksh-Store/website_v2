// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight, ChevronRight, Clock, MapPin } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// import {
//   hero,
//   about,
//   programs,
//   facilities,
//   gallery,
//   events,
//   testimonials,
//   contact
// } from "../components/Content/homeContent";
// import {User as UserIcon} from "lucide-react"

// export default function Home() {
//   return (
//     <div className="flex min-h-screen flex-col">
//       <main className="flex-1">
//         {/* Hero Section */}
//         <section className="relative">
//           <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 z-0" />
//           <div className="container relative z-10 py-24 md:py-32">
//             <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
//               <div className="space-y-4">
//                 <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
//   {hero.title}
// </h1>
// <p className="text-2xl font-bold tracking-tight sm:text-lg md:text-xl">
//   {hero.subtitle}
// </p>

//                 <p className="max-w-[600px] text-muted-foreground md:text-xl">
//                   {hero.description}
//                 </p>
//                 <div className="flex flex-col sm:flex-row gap-3 pt-4">
//                   {hero.buttons.map((button, index) => (
//                     <Button
//                       key={index}
//                       size="lg"
//                       variant={button.variant as
//                         | "default"
//                         | "outline"
//                         | "link"
//                         | "destructive"
//                         | "secondary"
//                         | "ghost"
//                         | undefined}
//                     >
//                       {button.text}
//                       {button.icon && <button.icon className="ml-2 h-4 w-4" />}
//                     </Button>
//                   ))}
//                 </div>
//               </div>
//               <div className="rounded-lg overflow-hidden shadow-xl">
//                <Image
//   src={hero.image.src}
//   alt={hero.image.alt}
//   width={hero.image.width}
//   height={hero.image.height}
//   className="aspect-video object-cover w-full rounded-xl transition-transform hover:scale-105 hover:shadow-lg border border-black border-2"
//   priority
// />

//               </div>
//             </div>
//           </div>
//         </section>

//         {/* About Section */}
//         <section id="about" className="py-16 md:py-24 bg-muted/50">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 {about.heading}
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 {about.description}
//               </p>
//             </div>
//             <div className="grid md:grid-cols-3 gap-8">
//               {about.values.map((value, index) => (
//                 <Card key={index}>
//                   <CardContent className="pt-6">
//                     <div className="rounded-full bg-teal-100 p-3 w-12 h-12 flex items-center justify-center mb-4 text-black">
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
//            {/* Detailed Description Section */}
//     <div className="mt-12 max-w-4xl mx-auto text-center 
//     ">
//       {about.detailedDescription.map((paragraph, idx) => (
//         <p key={idx} className="mb-4 text-muted-foreground">
//           {paragraph}
//         </p>
//       ))}
//     </div>
//   </div>
// </section>

//         {/* Programs Section */}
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
//                       <h3 className="text-2xl font-semibold mb-4">{tab.title}</h3>
//                       <p className="text-muted-foreground mb-4">{tab.description}</p>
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
//                   <div className="relative rounded-2xl overflow-hidden shadow-md h-100 w-full">
//   <Image
//     src={tab.image.src}
//     alt={tab.image.alt}
//     width={tab.image.width}
//     height={tab.image.height}
//     className="object-cover rounded-2xl w-full h-full border-white border-3"
//   />
// </div>


//                   </div>
//                 </TabsContent>
//               ))}
//             </Tabs>
//           </div>
//         </section>

//         {/* Facilities Section */}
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

//         {/* Gallery Section */}
//         <section id="gallery" className="py-16 md:py-24">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 {gallery.heading}
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 {gallery.description}
//               </p>
//             </div>
//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//               {gallery.images.map((image, index) => (
//                 <div key={index} className="overflow-hidden rounded-lg">
//                   <Image
//                     src={image.src}
//                     alt={image.alt}
//                     width={image.width}
//                     height={image.height}
//                     className="w-full h-full object-cover transition-transform hover:scale-105"
//                   />
//                 </div>
//               ))}
//             </div>
//             <div className="flex justify-center mt-8">
//               <Link href="/gallery">
//                 <Button variant="outline">View More Photos</Button>
//               </Link>
//             </div>
//           </div>
//         </section>

//         {/* Events Section */}
//         <section id="events" className="py-16 md:py-24 bg-muted/50">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 {events.heading}
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 {events.description}
//               </p>
//             </div>
//             <div className="grid md:grid-cols-3 gap-8">
//               {events.items.map((event, index) => (
//                 <Card key={index}>
//                   <CardContent className="p-6">
//                     <div className="flex items-center gap-4 mb-4">
//                       <div className="flex flex-col items-center justify-center bg-teal-100 text-teal-700 rounded-lg p-3 w-16 h-16">
//                         <span className="text-xl font-bold">{event.date.day}</span>
//                         <span className="text-sm">{event.date.month}</span>
//                       </div>
//                       <div>
//                         <h3 className="text-xl font-semibold">{event.title}</h3>
//                         <div className="flex items-center text-muted-foreground text-sm mt-1">
//                           <Clock className="h-4 w-4 mr-1" />
//                           <span>{event.time}</span>
//                         </div>
//                       </div>
//                     </div>
//                     <p className="text-muted-foreground mb-4">
//                       {event.description}
//                     </p>
//                     <div className="flex items-center text-sm text-muted-foreground">
//                       <MapPin className="h-4 w-4 mr-1" />
//                       <span>{event.location}</span>
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//             <div className="flex justify-center mt-8">
//               <Button variant="outline">View All Events</Button>
//             </div>
//           </div>
//         </section>

//         {/* Testimonials Section */}
//         <section id="testimonials" className="py-16 md:py-24 bg-gradient-to-r from-teal-500/10 to-emerald-500/10">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 {testimonials.heading}
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 {testimonials.description}
//               </p>
//             </div>
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {testimonials.items.map((testimonial, index) => (
//                 <Card key={index} className="bg-background/80 backdrop-blur">
//                   <CardContent className="p-6">
//                     <div className="flex flex-col items-center mb-4">
//                       <div className="relative w-16 h-16 mb-4">
//                         <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
//   <UserIcon className="w-8 h-8 text-gray-900" />
// </div>
//                         <div className="absolute -bottom-2 -right-2 bg-teal-100 rounded-full p-1">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             width="16"
//                             height="16"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             className="text-teal-700"
//                           >
//                             <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
//                             <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
//                           </svg>
//                         </div>
//                       </div>
//                       <h3 className="text-lg font-semibold">{testimonial.name}</h3>
//                       <p className="text-sm text-muted-foreground">
//                         {testimonial.role}
//                       </p>
//                     </div>
//                     <p className="text-muted-foreground italic">
//                       "{testimonial.quote}"
//                     </p>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Contact Section */}
//         <section id="contact" className="py-16 md:py-24">
//           <div className="container">
//             <div className="flex flex-col items-center text-center mb-12">
//               <h2 className="text-3xl font-bold tracking-tight mb-4">
//                 {contact.heading}
//               </h2>
//               <div className="w-20 h-1 bg-teal-500 mb-6"></div>
//               <p className="max-w-3xl text-muted-foreground">
//                 {contact.description}
//               </p>
//             </div>
//             <div className="grid md:grid-cols-2 gap-8 items-start">
//               <div>
//                 <div className="grid gap-6">
//                   {contact.info.map((info, index) => (
//                     <Card key={index}>
//                       <CardContent className="p-6">
//                         <div className="flex items-start gap-4">
//                           <div className="rounded-full bg-teal-100 text-black p-3 mt-1">
//                             {info.icon}
//                           </div>
//                           <div>
//                             <h3 className="text-lg font-semibold mb-1">
//                               {info.title}
//                             </h3>
//                             <p className="text-muted-foreground whitespace-pre-line">
//                               {info.content}
//                             </p>
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   ))}
//                 </div>
//               </div>
//               <Card>
//                 <CardContent className="p-6">
//                   <h3 className="text-xl font-semibold mb-4">
//                     Send Us a Message
//                   </h3>
//                   <form className="space-y-4">
//                     <div className="grid md:grid-cols-2 gap-4">
//                       {contact.form.fields.slice(0, 2).map((field) => (
//                         <div key={field.id} className="space-y-2">
//                           <label htmlFor={field.id} className="text-sm font-medium">
//                             {field.label}
//                           </label>
//                           <input
//                             id={field.id}
//                             type={field.type}
//                             placeholder={field.placeholder}
//                             className="w-full p-2 rounded-md border border-input bg-background"
//                           />
//                         </div>
//                       ))}
//                     </div>
//                     {contact.form.fields.slice(2).map((field) => (
//                       <div key={field.id} className="space-y-2">
//                         <label htmlFor={field.id} className="text-sm font-medium">
//                           {field.label}
//                         </label>
//                         <input
//                           id={field.id}
//                           type={field.type}
//                           placeholder={field.placeholder}
//                           className="w-full p-2 rounded-md border border-input bg-background"
//                         />
//                       </div>
//                     ))}
//                     <div className="space-y-2">
//                       <label htmlFor="subject" className="text-sm font-medium">
//                         Subject
//                       </label>
//                       <select
//                         id="subject"
//                         className="w-full p-2 rounded-md border border-input bg-background"
//                       >
//                         {contact.form.options.map((option, index) => (
//                           <option key={index} value={option.value}>
//                             {option.label}
//                           </option>
//                         ))}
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

import Image from "next/image"
import {
  ArrowRight,
  ChevronRight,
  Clock,
  MapPin,
  Heart,
  Users,
  BookOpen,
  Award,
  Sparkles,
  GraduationCap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { about, programs, facilities, events, testimonials, contact } from "../components/Content/homeContent"
import { UserIcon } from "lucide-react"

export default function Home() {
  // Define program icons and colors for the circular layout
  const programFeatures = [
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Early Intervention",
      description: "Specialized early childhood programs",
      color: "from-purple-500 to-purple-600",
      angle: 0, // top
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      title: "Primary Education",
      description: "Comprehensive learning programs",
      color: "from-orange-500 to-orange-600",
      angle: 72, // top right
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Vocational Training",
      description: "Life skills development",
      color: "from-teal-500 to-teal-600",
      angle: 144, // bottom right
    },
    {
      icon: <Heart className="w-5 h-5" />,
      title: "Therapy Services",
      description: "Specialized therapeutic support",
      color: "from-pink-500 to-pink-600",
      angle: 216, // bottom left
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: "Special Programs",
      description: "Customized learning paths",
      color: "from-emerald-500 to-emerald-600",
      angle: 288, // top left
    },
  ]

  // Function to calculate position based on angle with larger radius
  const getPositionFromAngle = (angle: number, radius: number) => {
    const radian = (angle - 90) * (Math.PI / 180) // -90 to start from top
    const x = Math.cos(radian) * radius
    const y = Math.sin(radian) * radius
    return { x, y }
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <main className="flex-1">
        {/* Modern Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-purple-500/5 to-orange-500/10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.1),transparent_50%)]" />

          <div className="container relative z-10 py-24">
            <div className="text-center mb-20">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Explore the Possibilities of
                <br />
                <span className="bg-gradient-to-r from-teal-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
                  Special Education
                </span>
                <br />
                with <span className="text-teal-400">Vruksh</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
                Empowering children with special needs through innovative education, compassionate care, and
                personalized learning experiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-8 py-4 text-lg rounded-full shadow-lg shadow-teal-500/25"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Get Started Today
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-4 text-lg rounded-full"
                >
                  Learn More
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>

            {/* Spacious Circular Layout Container */}
            <div className="relative w-full max-w-6xl mx-auto h-[700px] flex items-center justify-center">
              {/* Central Education Hub - Smaller and cleaner */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-full backdrop-blur-sm border border-slate-700/50 shadow-2xl z-20">
                <div className="flex flex-col items-center justify-center h-full text-center p-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-purple-400 rounded-full flex items-center justify-center mb-3 shadow-lg">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-2xl mb-1">Education</h3>
                  <div className="w-12 h-0.5 bg-gradient-to-r from-teal-400 to-purple-400 mb-1"></div>
                  <p className="text-slate-300 text-xs">Center</p>
                </div>
              </div>

              {/* Program Cards in Spacious Circle - Smaller cards, larger radius */}
              {programFeatures.map((feature, index) => {
                const radius = 280 // Much larger distance from center
                const position = getPositionFromAngle(feature.angle, radius)

                return (
                  <div
                    key={index}
                    className="absolute w-44 group cursor-pointer z-10"
                    style={{
                      left: "50%",
                      top: "50%",
                      transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
                    }}
                  >
                    <Card className="bg-slate-800/90 backdrop-blur-sm border-slate-700/50 hover:bg-slate-700/90 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-teal-500/20">
                      <CardContent className="p-5 text-center">
                        <div
                          className={`w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center text-white shadow-lg`}
                        >
                          {feature.icon}
                        </div>
                        <h3 className="text-white font-semibold text-sm mb-2">{feature.title}</h3>
                        <p className="text-slate-400 text-xs leading-relaxed">{feature.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                )
              })}

              {/* Subtle connecting circle - much larger */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 600 600">
                <circle
                  cx="300"
                  cy="300"
                  r="140"
                  fill="none"
                  stroke="rgba(20,184,166,0.08)"
                  strokeWidth="1"
                  strokeDasharray="8,8"
                />
              </svg>
            </div>
          </div>
        </section>

        {/* About Section - Modern Cards */}
        <section id="about" className="py-24 bg-slate-800/50">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Why Choose Vruksh Special School?</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-purple-400 mx-auto mb-6"></div>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                We provide comprehensive special education services with a focus on individual growth, family support,
                and community integration.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {about.values.map((value, index) => (
                <Card
                  key={index}
                  className="bg-slate-800/80 backdrop-blur-sm border-slate-700/50 hover:bg-slate-700/80 transition-all duration-300 group hover:scale-105"
                >
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-teal-500/20 to-purple-500/20 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-4">{value.title}</h3>
                    <p className="text-slate-300 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Detailed Description */}
            <div className="mt-16 max-w-4xl mx-auto text-center">
              {about.detailedDescription.map((paragraph, idx) => (
                <p key={idx} className="mb-6 text-slate-300 text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Programs Section - Modern Tabs */}
        <section id="programs" className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Our Specialized Programs</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-purple-400 mx-auto mb-6"></div>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Comprehensive educational programs designed to meet the unique needs of each child and promote their
                overall development.
              </p>
            </div>

            <Tabs defaultValue={programs.tabs[0].value} className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-slate-800/50 border border-slate-700/50 rounded-xl p-2">
                {programs.tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-500 data-[state=active]:to-teal-600 data-[state=active]:text-white text-slate-300 rounded-lg"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {programs.tabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value} className="mt-8">
                  <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                      <h3 className="text-3xl font-bold text-white">{tab.title}</h3>
                      <p className="text-slate-300 text-lg leading-relaxed">{tab.description}</p>
                      <ul className="space-y-3">
                        {tab.points.map((point, index) => (
                          <li key={index} className="flex items-start text-slate-300">
                            <ChevronRight className="h-5 w-5 text-teal-400 mr-3 mt-0.5 flex-shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-full px-8">
                        Learn More
                      </Button>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-3xl blur-xl"></div>
                      <div className="relative rounded-3xl overflow-hidden border border-slate-700/50">
                        <Image
                          src={tab.image.src || "/placeholder.svg"}
                          alt={tab.image.alt}
                          width={tab.image.width}
                          height={tab.image.height}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Facilities Section */}
        <section id="facilities" className="py-24 bg-slate-800/50">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">World-Class Facilities</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-purple-400 mx-auto mb-6"></div>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                State-of-the-art facilities designed to create an optimal learning environment for children with special
                needs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {facilities.items.map((facility, index) => (
                <Card
                  key={index}
                  className="bg-slate-800/80 backdrop-blur-sm border-slate-700/50 overflow-hidden hover:bg-slate-700/80 transition-all duration-300 group hover:scale-105"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={facility.image.src || "/placeholder.svg"}
                      alt={facility.image.alt}
                      width={facility.image.width}
                      height={facility.image.height}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-3">{facility.title}</h3>
                    <p className="text-slate-300 leading-relaxed">{facility.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section id="events" className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Upcoming Events</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-purple-400 mx-auto mb-6"></div>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Join us for special events, workshops, and community gatherings designed to support our students and
                families.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {events.items.map((event, index) => (
                <Card
                  key={index}
                  className="bg-slate-800/80 backdrop-blur-sm border-slate-700/50 hover:bg-slate-700/80 transition-all duration-300 group hover:scale-105"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex flex-col items-center justify-center bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-xl p-3 w-16 h-16">
                        <span className="text-xl font-bold">{event.date.day}</span>
                        <span className="text-xs">{event.date.month}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">{event.title}</h3>
                        <div className="flex items-center text-slate-400 text-sm mt-1">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{event.time}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-300 mb-4 leading-relaxed">{event.description}</p>
                    <div className="flex items-center text-sm text-slate-400">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{event.location}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex justify-center mt-12">
              <Button
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-800 rounded-full px-8"
              >
                View All Events
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-24 bg-slate-800/50">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">What Families Say</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-purple-400 mx-auto mb-6"></div>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Hear from the families who have experienced the transformative impact of our special education programs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.items.map((testimonial, index) => (
                <Card
                  key={index}
                  className="bg-slate-800/80 backdrop-blur-sm border-slate-700/50 hover:bg-slate-700/80 transition-all duration-300 group"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center mb-6">
                      <div className="relative w-16 h-16 mb-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-500/20 to-purple-500/20 flex items-center justify-center border border-slate-700/50">
                          <UserIcon className="w-8 h-8 text-teal-400" />
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full p-1">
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
                            className="text-white"
                          >
                            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                            <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                          </svg>
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-white">{testimonial.name}</h3>
                      <p className="text-sm text-slate-400">{testimonial.role}</p>
                    </div>
                    <p className="text-slate-300 italic leading-relaxed">"{testimonial.quote}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Get in Touch</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-purple-400 mx-auto mb-6"></div>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Ready to start your child's journey with us? Contact our team to learn more about our programs and
                enrollment process.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <div className="grid gap-6">
                  {contact.info.map((info, index) => (
                    <Card key={index} className="bg-slate-800/80 backdrop-blur-sm border-slate-700/50">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="rounded-xl bg-gradient-to-br from-teal-500/20 to-purple-500/20 text-teal-400 p-3 mt-1">
                            {info.icon}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-2">{info.title}</h3>
                            <p className="text-slate-300 whitespace-pre-line leading-relaxed">{info.content}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Card className="bg-slate-800/80 backdrop-blur-sm border-slate-700/50">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-white mb-6">Send Us a Message</h3>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      {contact.form.fields.slice(0, 2).map((field) => (
                        <div key={field.id} className="space-y-2">
                          <label htmlFor={field.id} className="text-sm font-medium text-slate-300">
                            {field.label}
                          </label>
                          <input
                            id={field.id}
                            type={field.type}
                            placeholder={field.placeholder}
                            className="w-full p-3 rounded-lg border border-slate-600 bg-slate-700/50 text-white placeholder-slate-400 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                          />
                        </div>
                      ))}
                    </div>
                    {contact.form.fields.slice(2).map((field) => (
                      <div key={field.id} className="space-y-2">
                        <label htmlFor={field.id} className="text-sm font-medium text-slate-300">
                          {field.label}
                        </label>
                        <input
                          id={field.id}
                          type={field.type}
                          placeholder={field.placeholder}
                          className="w-full p-3 rounded-lg border border-slate-600 bg-slate-700/50 text-white placeholder-slate-400 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                        />
                      </div>
                    ))}
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium text-slate-300">
                        Subject
                      </label>
                      <select
                        id="subject"
                        className="w-full p-3 rounded-lg border border-slate-600 bg-slate-700/50 text-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                      >
                        {contact.form.options.map((option, index) => (
                          <option key={index} value={option.value} className="bg-slate-700">
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-slate-300">
                        Message
                      </label>
                      <textarea
                        id="message"
                        placeholder="Your message"
                        rows={4}
                        className="w-full p-3 rounded-lg border border-slate-600 bg-slate-700/50 text-white placeholder-slate-400 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                      ></textarea>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-lg py-3">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
