// import Image from "next/image";
// import { CheckCircle2, ArrowRight, Badge } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { PageHeader } from "@/components/page-header";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// export const metadata = {
//   title: "Our History",
//   description:
//     "The journey of Vruksh Special School from its inception to becoming a leading institution for special education.",
// };

// const milestones = [
//   {
//     year: "2005",
//     title: "Foundation",
//     description:
//       "Vruksh Special School was founded with a vision to provide quality education to children with special needs.",
//     image: "/placeholder.svg?height=300&width=400",
//   },
//   {
//     year: "2008",
//     title: "Expansion of Programs",
//     description:
//       "Introduced specialized therapy programs including speech therapy, occupational therapy, and physical therapy.",
//     image: "/placeholder.svg?height=300&width=400",
//   },
//   {
//     year: "2011",
//     title: "New Campus",
//     description:
//       "Moved to a larger campus with improved facilities to accommodate growing number of students.",
//     image: "/placeholder.svg?height=300&width=400",
//   },
//   {
//     year: "2015",
//     title: "10th Anniversary",
//     description:
//       "Celebrated 10 years of service with a special event honoring our students, staff, and supporters.",
//     image: "/placeholder.svg?height=300&width=400",
//   },
//   {
//     year: "2018",
//     title: "Innovation in Education",
//     description:
//       "Implemented new teaching methodologies and technologies to enhance learning experiences.",
//     image: "/placeholder.svg?height=300&width=400",
//   },
//   {
//     year: "2023",
//     title: "Community Outreach",
//     description:
//       "Expanded our reach to serve more families and communities through outreach programs.",
//     image: "/placeholder.svg?height=300&width=400",
//   },
// ];

// export default function HistoryPage() {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
//         <div className="container px-4 md:px-6">
//           <PageHeader
//             heading="Our History"
//             subheading="The journey of Vruksh Special School from its inception to becoming a leading institution for special education."
//             gradient
//           />
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-16">
//         <div className="container px-4 md:px-6">
//           <div className="max-w-3xl mx-auto mb-12 text-center">
//             <h2 className="text-3xl font-bold mb-6 text-gradient">
//               Our Journey
//             </h2>
//             <p className="text-muted-foreground">
//               Founded in 2005, Vruksh Special School has been dedicated to
//               providing quality education and therapeutic services to children
//               with special needs. Our journey has been one of growth, learning,
//               and unwavering commitment to our mission.
//             </p>
//           </div>

//           <div className="space-y-16">
//             {milestones.map((milestone, index) => (
//               <div
//                 key={index}
//                 className={`flex flex-col ${
//                   index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
//                 } gap-8 items-center`}
//               >
//                 <div className="w-full md:w-1/2">
//                   <div className="relative rounded-lg overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
//                     <Image
//                       src={milestone.image}
//                       alt={milestone.title}
//                       width={600}
//                       height={400}
//                       className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
//                     />
//                   </div>
//                 </div>
//                 <div className="w-full md:w-1/2">
//                   <Badge className="bg-primary text-white mb-4">
//                     {milestone.year}
//                   </Badge>
//                   <h3 className="text-2xl font-bold mb-3">{milestone.title}</h3>
//                   <p className="text-muted-foreground mb-4">
//                     {milestone.description}
//                   </p>
//                   <div className="border-l-4 border-primary pl-4 italic text-muted-foreground">
//                     "If they can't learn the way we teach, we teach the way they
//                     learn."
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="mt-16 pt-16 border-t">
//             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
//               <Card className="text-center border-2 hover:border-primary/50 transition-all duration-300">
//                 <CardContent className="p-6">
//                   <div className="text-4xl font-bold text-primary mb-2">
//                     18+
//                   </div>
//                   <p className="text-muted-foreground">Years of Excellence</p>
//                 </CardContent>
//               </Card>
//               <Card className="text-center border-2 hover:border-primary/50 transition-all duration-300">
//                 <CardContent className="p-6">
//                   <div className="text-4xl font-bold text-primary mb-2">
//                     500+
//                   </div>
//                   <p className="text-muted-foreground">Students Supported</p>
//                 </CardContent>
//               </Card>
//               <Card className="text-center border-2 hover:border-primary/50 transition-all duration-300">
//                 <CardContent className="p-6">
//                   <div className="text-4xl font-bold text-primary mb-2">
//                     30+
//                   </div>
//                   <p className="text-muted-foreground">Specialized Educators</p>
//                 </CardContent>
//               </Card>
//               <Card className="text-center border-2 hover:border-primary/50 transition-all duration-300">
//                 <CardContent className="p-6">
//                   <div className="text-4xl font-bold text-primary mb-2">
//                     12+
//                   </div>
//                   <p className="text-muted-foreground">Specialized Programs</p>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>

//           <Card className="mt-16 border-primary/20 bg-primary/5 hover:border-primary/50 transition-all duration-300">
//             <div className="grid gap-8 md:grid-cols-2 items-center p-6">
//               <div>
//                 <CardHeader>
//                   <CardTitle className="text-gradient">
//                     Our Vision for the Future
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-muted-foreground mb-6">
//                     As we look to the future, we remain committed to expanding
//                     our reach, enhancing our programs, and continuing to make a
//                     positive impact in the lives of children with special needs.
//                   </p>
//                   <ul className="space-y-3">
//                     <li className="flex items-start gap-2">
//                       <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
//                       <span>
//                         Expanding our facilities to accommodate more students
//                       </span>
//                     </li>
//                     <li className="flex items-start gap-2">
//                       <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
//                       <span>Developing innovative teaching methodologies</span>
//                     </li>
//                     <li className="flex items-start gap-2">
//                       <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
//                       <span>Building stronger community partnerships</span>
//                     </li>
//                     <li className="flex items-start gap-2">
//                       <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
//                       <span>Enhancing our therapeutic services</span>
//                     </li>
//                   </ul>
//                 </CardContent>
//               </div>
//               <div className="text-center">
//                 <div className="inline-block bg-primary/10 p-8 rounded-full">
//                   <div className="text-5xl font-bold text-primary">2025</div>
//                   <div className="text-muted-foreground mt-2">
//                     20th Anniversary
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </Card>

//           <div className="mt-16 text-center">
//             <Button asChild className="group">
//               <a href="/about">
//                 Learn More About Our School
//                 <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//               </a>
//             </Button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }


import Image from "next/image";
import { ArrowRight, Badge, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { historyContent } from "../../components/Content/historyContent"
export const metadata = historyContent.metadata;

export default function HistoryPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <PageHeader
            heading={historyContent.header.heading}
            subheading={historyContent.header.subheading}
            gradient
          />
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto mb-12 text-center">
            <h2 className="text-3xl font-bold mb-6 text-gradient">
              {historyContent.journey.title}
            </h2>
            <p className="text-muted-foreground">
              {historyContent.journey.description}
            </p>
          </div>

          <div className="space-y-16">
            {historyContent.milestones.map((milestone, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } gap-8 items-center`}
              >
                <div className="w-full md:w-1/2">
                  <div className="relative rounded-lg overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
                    <Image
                      src={milestone.image}
                      alt={milestone.title}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
                <div className="w-full md:w-1/2">
                  <Badge className="bg-primary text-white mb-4">
                    {milestone.year}
                  </Badge>
                  <h3 className="text-2xl font-bold mb-3">{milestone.title}</h3>
                  <p className="text-muted-foreground mb-4">
                    {milestone.description}
                  </p>
                  <div className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                    "{historyContent.quote}"
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-16 border-t">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {historyContent.stats.map((stat, index) => (
                <Card key={index} className="text-center border-2 hover:border-primary/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="text-4xl font-bold text-primary mb-2">
                      {stat.value}
                    </div>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Card className="mt-16 border-primary/20 bg-primary/5 hover:border-primary/50 transition-all duration-300">
            <div className="grid gap-8 md:grid-cols-2 items-center p-6">
              <div>
                <CardHeader>
                  <CardTitle className="text-gradient">
                    {historyContent.vision.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    {historyContent.vision.description}
                  </p>
                  <ul className="space-y-3">
                    {historyContent.vision.goals.map((goal, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>
              <div className="text-center">
                <div className="inline-block bg-primary/10 p-8 rounded-full">
                  <div className="text-5xl font-bold text-primary">
                    {historyContent.vision.anniversary.year}
                  </div>
                  <div className="text-muted-foreground mt-2">
                    {historyContent.vision.anniversary.label}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="mt-16 text-center">
            <Button asChild className="group">
              <a href={historyContent.cta.link}>
                {historyContent.cta.text}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}