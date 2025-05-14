// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import {
//   MapPin,
//   Clock,
//   Users,
//   Play,
//   CheckCircle2,
//   X,
//   ArrowRight,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { PageHeader } from "@/components/page-header";
// import { format } from "date-fns";

// export default function EventsPage() {
//   const [date, setDate] = useState<Date | undefined>(new Date());
//   const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

//   const upcomingEvents = [
//     {
//       id: 1,
//       title: "Annual Sports Day",
//       date: new Date(2025, 4, 15), // May 15, 2025
//       time: "9:00 AM - 3:00 PM",
//       location: "School Grounds",
//       description:
//         "A day of fun sports activities and competitions for all students. Parents are welcome to attend and cheer for their children.",
//       image: "/placeholder.svg?height=400&width=600",
//       category: "Sports",
//     },
//     {
//       id: 2,
//       title: "Art Exhibition",
//       date: new Date(2025, 5, 10), // June 10, 2025
//       time: "11:00 AM - 4:00 PM",
//       location: "School Auditorium",
//       description:
//         "Showcasing the artistic talents of our students. Artwork will be available for purchase, with proceeds supporting our art program.",
//       image: "/placeholder.svg?height=400&width=600",
//       category: "Arts",
//     },
//     {
//       id: 3,
//       title: "Parent-Teacher Conference",
//       date: new Date(2025, 6, 5), // July 5, 2025
//       time: "9:00 AM - 5:00 PM",
//       location: "Classrooms",
//       description:
//         "Individual meetings with teachers to discuss student progress and development plans.",
//       image: "/placeholder.svg?height=400&width=600",
//       category: "Academic",
//     },
//     {
//       id: 4,
//       title: "Summer Camp Registration",
//       date: new Date(2025, 3, 20), // April 20, 2025
//       time: "10:00 AM - 2:00 PM",
//       location: "School Office",
//       description:
//         "Register your child for our summer camp program featuring various activities and learning opportunities.",
//       image: "/placeholder.svg?height=400&width=600",
//       category: "Camp",
//     },
//   ];

//   const pastEvents = [
//     {
//       id: 5,
//       title: "Annual Day Celebration",
//       date: new Date(2024, 11, 15), // December 15, 2024
//       location: "School Auditorium",
//       description:
//         "A grand celebration showcasing student performances, achievements, and cultural programs.",
//       image: "/placeholder.svg?height=400&width=600",
//       gallery: [
//         "/placeholder.svg?height=400&width=600",
//         "/placeholder.svg?height=400&width=600",
//         "/placeholder.svg?height=400&width=600",
//         "/placeholder.svg?height=400&width=600",
//       ],
//       video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
//       category: "Cultural",
//     },
//     {
//       id: 6,
//       title: "Science Exhibition",
//       date: new Date(2024, 9, 25), // October 25, 2024
//       location: "School Hall",
//       description:
//         "Students showcased their scientific knowledge through innovative projects and experiments.",
//       image: "/placeholder.svg?height=400&width=600",
//       gallery: [
//         "/placeholder.svg?height=400&width=600",
//         "/placeholder.svg?height=400&width=600",
//         "/placeholder.svg?height=400&width=600",
//       ],
//       video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
//       category: "Academic",
//     },
//     {
//       id: 7,
//       title: "Independence Day Celebration",
//       date: new Date(2024, 7, 15), // August 15, 2024
//       location: "School Grounds",
//       description:
//         "A patriotic celebration with flag hoisting, cultural performances, and special activities.",
//       image: "/placeholder.svg?height=400&width=600",
//       gallery: [
//         "/placeholder.svg?height=400&width=600",
//         "/placeholder.svg?height=400&width=600",
//         "/placeholder.svg?height=400&width=600",
//         "/placeholder.svg?height=400&width=600",
//         "/placeholder.svg?height=400&width=600",
//       ],
//       video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
//       category: "Cultural",
//     },
//     {
//       id: 8,
//       title: "Parents Workshop",
//       date: new Date(2024, 6, 5), // July 5, 2024
//       location: "Conference Room",
//       description:
//         "An interactive workshop for parents on supporting children with special needs at home.",
//       image: "/placeholder.svg?height=400&width=600",
//       gallery: [
//         "/placeholder.svg?height=400&width=600",
//         "/placeholder.svg?height=400&width=600",
//       ],
//       video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
//       category: "Workshop",
//     },
//   ];
//   const allEvents = [...upcomingEvents, ...pastEvents];

//   const getEventsForDate = (selectedDate: Date | undefined) => {
//     if (!selectedDate) return [];
//     return allEvents.filter(
//       (event) =>
//         event.date.getDate() === selectedDate.getDate() &&
//         event.date.getMonth() === selectedDate.getMonth() &&
//         event.date.getFullYear() === selectedDate.getFullYear()
//     );
//   };

//   const isDayWithEvent = (day: Date) => {
//     return allEvents.some(
//       (event) =>
//         event.date.getDate() === day.getDate() &&
//         event.date.getMonth() === day.getMonth() &&
//         event.date.getFullYear() === day.getFullYear()
//     );
//   };

//   return (
//     <div className="flex flex-col min-h-screen">
//       <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
//         <div className="container px-4 md:px-6">
//           <PageHeader
//             heading="Events"
//             subheading="Stay updated with all the events and activities happening at Vruksh Special School."
//             gradient
//           />
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-16">
//         <div className="container px-4 md:px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
//             <div className="lg:col-span-2 space-y-6">
//               <h2 className="text-3xl font-bold text-gradient">
//                 Upcoming Events
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {upcomingEvents.map((event) => (
//                   <Card
//                     key={event.id}
//                     className="border-2 hover:border-primary/50 transition-all duration-300"
//                   >
//                     <div className="relative h-48">
//                       <Image
//                         src={event.image}
//                         alt={event.title}
//                         fill
//                         className="object-cover transition-transform duration-500 group-hover:scale-105"
//                       />
//                       <div className="absolute top-2 right-2">
//                         <Badge className="bg-primary">{event.category}</Badge>
//                       </div>
//                     </div>
//                     <CardHeader>
//                       <CardTitle>{event.title}</CardTitle>
//                       <CardDescription>
//                         {format(event.date, "MMMM d, yyyy")}
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-3">
//                       <div className="flex items-start gap-2">
//                         <Clock className="h-4 w-4 text-primary mt-0.5" />
//                         <span className="text-sm text-muted-foreground">
//                           {event.time}
//                         </span>
//                       </div>
//                       <div className="flex items-start gap-2">
//                         <MapPin className="h-4 w-4 text-primary mt-0.5" />
//                         <span className="text-sm text-muted-foreground">
//                           {event.location}
//                         </span>
//                       </div>
//                       <p className="text-sm text-muted-foreground line-clamp-2">
//                         {event.description}
//                       </p>
//                     </CardContent>
//                     <CardFooter>
//                       <Button className="w-full group">
//                         View Details
//                         <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                       </Button>
//                     </CardFooter>
//                   </Card>
//                 ))}
//               </div>
//             </div>

//             <div className="space-y-6">
//               <h2 className="text-2xl font-bold text-gradient">
//                 Event Calendar
//               </h2>
//               <Card className="border-2 hover:border-primary/50 transition-all duration-300">
//                 <CardContent className="p-4">
//                   <Calendar
//                     mode="single"
//                     selected={date}
//                     onSelect={setDate}
//                     modifiers={{ hasEvent: isDayWithEvent }}
//                     modifiersStyles={{
//                       hasEvent: {
//                         border: "2px solid hsl(var(--primary))",
//                         borderRadius: "50%",
//                       },
//                     }}
//                   />

//                   <div className="mt-6 space-y-3">
//                     <h3 className="font-medium">
//                       Events on{" "}
//                       {date ? format(date, "MMMM d, yyyy") : "Selected Date"}
//                     </h3>
//                     {getEventsForDate(date).length > 0 ? (
//                       getEventsForDate(date).map((event) => (
//                         <Card
//                           key={event.id}
//                           className="border-2 hover:border-primary/50 transition-all duration-300 p-3"
//                           onClick={() => setSelectedEvent(event)}
//                         >
//                           <div className="font-medium">{event.title}</div>
//                           <div className="text-sm text-muted-foreground flex items-center gap-1">
//                             <Clock className="h-3 w-3" />
//                             {event.date.getTime() || "All day"}
//                           </div>
//                         </Card>
//                       ))
//                     ) : (
//                       <p className="text-muted-foreground">
//                         No events scheduled
//                       </p>
//                     )}
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>

//           <div className="mb-16">
//             <h2 className="text-3xl font-bold mb-6 text-gradient">
//               Past Events
//             </h2>
//             <Tabs defaultValue="all">
//               <TabsList className="bg-muted">
//                 <TabsTrigger value="all">All</TabsTrigger>
//                 <TabsTrigger value="Cultural">Cultural</TabsTrigger>
//                 <TabsTrigger value="Academic">Academic</TabsTrigger>
//                 <TabsTrigger value="Sports">Sports</TabsTrigger>
//               </TabsList>

//               <TabsContent value="all" className="mt-6">
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                   {pastEvents.map((event) => (
//                     <Card
//                       key={event.id}
//                       className="border-2 hover:border-primary/50 transition-all duration-300"
//                       onClick={() => setSelectedEvent(event)}
//                     >
//                       <div className="relative h-48 group">
//                         <Image
//                           src={event.image}
//                           alt={event.title}
//                           fill
//                           className="object-cover transition-transform duration-500 group-hover:scale-105"
//                         />
//                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
//                           <div className="bg-primary/20 p-3 rounded-full">
//                             <Play className="h-8 w-8 text-white" />
//                           </div>
//                         </div>
//                         <div className="absolute top-2 right-2">
//                           <Badge className="bg-primary">{event.category}</Badge>
//                         </div>
//                       </div>
//                       <CardHeader>
//                         <CardTitle>{event.title}</CardTitle>
//                         <CardDescription>
//                           {format(event.date, "MMMM d, yyyy")}
//                         </CardDescription>
//                       </CardHeader>
//                       <CardContent>
//                         <div className="flex items-start gap-2 mb-3">
//                           <MapPin className="h-4 w-4 text-primary mt-0.5" />
//                           <span className="text-sm text-muted-foreground">
//                             {event.location}
//                           </span>
//                         </div>
//                         <p className="text-sm text-muted-foreground line-clamp-2">
//                           {event.description}
//                         </p>
//                       </CardContent>
//                     </Card>
//                   ))}
//                 </div>
//               </TabsContent>

//               {["Cultural", "Academic", "Sports"].map((category) => (
//                 <TabsContent key={category} value={category} className="mt-6">
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                     {pastEvents
//                       .filter((event) => event.category === category)
//                       .map((event) => (
//                         <Card
//                           key={event.id}
//                           className="border-2 hover:border-primary/50 transition-all duration-300"
//                           onClick={() => setSelectedEvent(event)}
//                         >
//                           {/* Same card content as above */}
//                         </Card>
//                       ))}
//                   </div>
//                 </TabsContent>
//               ))}
//             </Tabs>
//           </div>

//           <Card className="border-primary/20 bg-primary/5 hover:border-primary/50 transition-all duration-300 mb-16">
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
//               <div>
//                 <CardHeader>
//                   <CardTitle className="text-gradient">
//                     Host Your Event at Our School
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-muted-foreground mb-6">
//                     Our facilities are available for community events,
//                     workshops, and seminars related to special education.
//                   </p>
//                   <ul className="space-y-3 mb-6">
//                     {[
//                       "Modern auditorium with seating for 200 people",
//                       "Conference rooms for smaller gatherings",
//                       "Outdoor spaces for recreational events",
//                       "Fully accessible facilities",
//                     ].map((item) => (
//                       <li key={item} className="flex items-start gap-2">
//                         <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
//                         <span>{item}</span>
//                       </li>
//                     ))}
//                   </ul>
//                   <Button className="group">
//                     Inquire About Venue
//                     <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                   </Button>
//                 </CardContent>
//               </div>
//               <div className="relative rounded-lg overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
//                 <Image
//                   src="/placeholder.svg?height=400&width=600"
//                   alt="School facilities"
//                   width={600}
//                   height={400}
//                   className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
//                 />
//               </div>
//             </div>
//           </Card>
//         </div>
//       </section>

//       {/* Event Detail Modal */}
//       {selectedEvent && (
//         <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
//           <div className="relative max-w-4xl w-full bg-background rounded-lg shadow-lg border-2 border-primary/20">
//             <Button
//               variant="ghost"
//               size="icon"
//               className="absolute -top-12 right-0 text-white hover:bg-white/20 rounded-full"
//               onClick={() => setSelectedEvent(null)}
//             >
//               <X className="h-6 w-6" />
//               <span className="sr-only">Close</span>
//             </Button>

//             <div className="relative h-64 md:h-80">
//               <Image
//                 src={selectedEvent.image}
//                 alt={selectedEvent.title}
//                 fill
//                 className="object-cover rounded-t-lg"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
//                 <div>
//                   <Badge className="mb-2 bg-primary">
//                     {selectedEvent.category}
//                   </Badge>
//                   <h2 className="text-2xl md:text-3xl font-bold text-white">
//                     {selectedEvent.title}
//                   </h2>
//                   <p className="text-white/80">
//                     {format(selectedEvent.date, "MMMM d, yyyy")}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="p-6 space-y-8">
//               <div className="flex flex-wrap gap-4">
//                 <div className="flex items-center gap-2">
//                   <MapPin className="h-5 w-5 text-primary" />
//                   <span>{selectedEvent.location}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Users className="h-5 w-5 text-primary" />
//                   <span>120+ Attendees</span>
//                 </div>
//               </div>

//               <div>
//                 <h3 className="text-xl font-bold mb-3 text-gradient">
//                   About the Event
//                 </h3>
//                 <p className="text-muted-foreground">
//                   {selectedEvent.description}
//                 </p>
//               </div>

//               {selectedEvent.gallery && (
//                 <div>
//                   <h3 className="text-xl font-bold mb-4 text-gradient">
//                     Event Gallery
//                   </h3>
//                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     {selectedEvent.gallery.map((img, index) => (
//                       <div
//                         key={index}
//                         className="relative aspect-square rounded-lg overflow-hidden border-2 hover:border-primary/50 transition-all duration-300"
//                       >
//                         <Image
//                           src={img}
//                           alt={`Event image ${index + 1}`}
//                           fill
//                           className="object-cover"
//                         />
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {selectedEvent.video && (
//                 <div>
//                   <h3 className="text-xl font-bold mb-4 text-gradient">
//                     Event Video
//                   </h3>
//                   <div className="relative aspect-video rounded-lg overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
//                     <iframe
//                       src={selectedEvent.video}
//                       title="Event video"
//                       className="absolute inset-0 w-full h-full"
//                       allowFullScreen
//                     />
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Clock,
  Users,
  Play,
  CheckCircle2,
  X,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/page-header";
import { format } from "date-fns";
import { eventContent } from "../../components/Content/eventContent";

export default function EventsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

  const { 
    upcomingEvents, 
    pastEvents, 
    venueInfo, 
    tabs, 
    sectionTitles,
    common
  } = eventContent;

  const allEvents = [...upcomingEvents, ...pastEvents];

  const getEventsForDate = (selectedDate: Date | undefined) => {
    if (!selectedDate) return [];
    return allEvents.filter(
      (event) =>
        event.date.getDate() === selectedDate.getDate() &&
        event.date.getMonth() === selectedDate.getMonth() &&
        event.date.getFullYear() === selectedDate.getFullYear()
    );
  };

  const isDayWithEvent = (day: Date) => {
    return allEvents.some(
      (event) =>
        event.date.getDate() === day.getDate() &&
        event.date.getMonth() === day.getMonth() &&
        event.date.getFullYear() === day.getFullYear()
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <PageHeader
            heading={eventContent.header.heading}
            subheading={eventContent.header.subheading}
            gradient
          />
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-bold text-gradient">
                {sectionTitles.upcomingEvents}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcomingEvents.map((event) => (
                  <Card
                    key={event.id}
                    className="border-2 hover:border-primary/50 transition-all duration-300"
                  >
                    <div className="relative h-48">
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-primary">{event.category}</Badge>
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle>{event.title}</CardTitle>
                      <CardDescription>
                        {format(event.date, "MMMM d, yyyy")}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-start gap-2">
                        <Clock className="h-4 w-4 text-primary mt-0.5" />
                        <span className="text-sm text-muted-foreground">
                          {event.time}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-primary mt-0.5" />
                        <span className="text-sm text-muted-foreground">
                          {event.location}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {event.description}
                      </p>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full group">
                        {common.viewDetails}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gradient">
                {sectionTitles.eventCalendar}
              </h2>
              <Card className="border-2 hover:border-primary/50 transition-all duration-300">
                <CardContent className="p-4">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    modifiers={{ hasEvent: isDayWithEvent }}
                    modifiersStyles={{
                      hasEvent: {
                        border: "2px solid hsl(var(--primary))",
                        borderRadius: "50%",
                      },
                    }}
                  />

                  <div className="mt-6 space-y-3">
                    <h3 className="font-medium">
                      {sectionTitles.eventsOnDate.replace(
                        "{date}", 
                        date ? format(date, "MMMM d, yyyy") : "Selected Date"
                      )}
                    </h3>
                    {getEventsForDate(date).length > 0 ? (
                      getEventsForDate(date).map((event) => (
                        <Card
                          key={event.id}
                          className="border-2 hover:border-primary/50 transition-all duration-300 p-3"
                          onClick={() => setSelectedEvent(event)}
                        >
                          <div className="font-medium">{event.title}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {"time" in event && event.time ? event.time : "All day"}
                          </div>
                        </Card>
                      ))
                    ) : (
                      <p className="text-muted-foreground">
                        {sectionTitles.noEvents}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 text-gradient">
              {sectionTitles.pastEvents}
            </h2>
            <Tabs defaultValue="all">
              <TabsList className="bg-muted">
                {Object.entries(tabs).map(([value, label]) => (
                  <TabsTrigger key={value} value={value}>
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {Object.keys(tabs).map((tabValue) => (
                <TabsContent key={tabValue} value={tabValue} className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {pastEvents
                      .filter(event => 
                        tabValue === "all" || event.category === tabValue
                      )
                      .map((event) => (
                        <Card
                          key={event.id}
                          className="border-2 hover:border-primary/50 transition-all duration-300"
                          onClick={() => setSelectedEvent(event)}
                        >
                          <div className="relative h-48 group">
                            <Image
                              src={event.image}
                              alt={event.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <div className="bg-primary/20 p-3 rounded-full">
                                <Play className="h-8 w-8 text-white" />
                              </div>
                            </div>
                            <div className="absolute top-2 right-2">
                              <Badge className="bg-primary">{event.category}</Badge>
                            </div>
                          </div>
                          <CardHeader>
                            <CardTitle>{event.title}</CardTitle>
                            <CardDescription>
                              {format(event.date, "MMMM d, yyyy")}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-start gap-2 mb-3">
                              <MapPin className="h-4 w-4 text-primary mt-0.5" />
                              <span className="text-sm text-muted-foreground">
                                {event.location}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {event.description}
                            </p>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          <Card className="border-primary/20 bg-primary/5 hover:border-primary/50 transition-all duration-300 mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
              <div>
                <CardHeader>
                  <CardTitle className="text-gradient">
                    {venueInfo.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    {venueInfo.description}
                  </p>
                  <ul className="space-y-3 mb-6">
                    {venueInfo.features.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="group">
                    {venueInfo.buttonText}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </div>
              <div className="relative rounded-lg overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
                <Image
                  src={venueInfo.image}
                  alt={venueInfo.imageAlt}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-background rounded-lg shadow-lg border-2 border-primary/20">
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 text-white hover:bg-white/20 rounded-full"
              onClick={() => setSelectedEvent(null)}
            >
              <X className="h-6 w-6" />
              <span className="sr-only">{common.close}</span>
            </Button>

            <div className="relative h-64 md:h-80">
              <Image
                src={selectedEvent.image}
                alt={selectedEvent.title}
                fill
                className="object-cover rounded-t-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div>
                  <Badge className="mb-2 bg-primary">
                    {selectedEvent.category}
                  </Badge>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    {selectedEvent.title}
                  </h2>
                  <p className="text-white/80">
                    {format(selectedEvent.date, "MMMM d, yyyy")}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-8">
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>{selectedEvent.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>{common.attendees}</span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3 text-gradient">
                  {sectionTitles.aboutEvent}
                </h3>
                <p className="text-muted-foreground">
                  {selectedEvent.description}
                </p>
              </div>

              {selectedEvent.gallery && (
                <div>
                  <h3 className="text-xl font-bold mb-4 text-gradient">
                    {sectionTitles.eventGallery}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectedEvent.gallery.map((img: string, index: number) => (
                      <div
                        key={index}
                        className="relative aspect-square rounded-lg overflow-hidden border-2 hover:border-primary/50 transition-all duration-300"
                      >
                        <Image
                          src={img}
                          alt={`Event image ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedEvent.video && (
                <div>
                  <h3 className="text-xl font-bold mb-4 text-gradient">
                    {sectionTitles.eventVideo}
                  </h3>
                  <div className="relative aspect-video rounded-lg overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
                    <iframe
                      src={selectedEvent.video}
                      title="Event video"
                      className="absolute inset-0 w-full h-full"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}