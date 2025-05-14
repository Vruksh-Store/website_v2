// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { X, ArrowRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { PageHeader } from "@/components/page-header";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// export default function GalleryPage() {
//   const [selectedImage, setSelectedImage] = useState<string | null>(null);

//   const categories = [
//     { id: "all", label: "All" },
//     { id: "classroom", label: "Classroom Activities" },
//     { id: "events", label: "Events & Celebrations" },
//     { id: "therapy", label: "Therapy Sessions" },
//     { id: "outdoor", label: "Outdoor Activities" },
//   ];

//   const galleryImages = [
//     {
//       id: 1,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Classroom learning activity",
//       category: "classroom",
//       title: "Interactive Learning Session",
//     },
//     {
//       id: 2,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Annual day celebration",
//       category: "events",
//       title: "Annual Day Celebration",
//     },
//     {
//       id: 3,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Speech therapy session",
//       category: "therapy",
//       title: "Speech Therapy Session",
//     },
//     {
//       id: 4,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Garden activity",
//       category: "outdoor",
//       title: "Garden Exploration",
//     },
//     {
//       id: 5,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Art and craft session",
//       category: "classroom",
//       title: "Art & Craft Session",
//     },
//     {
//       id: 6,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Independence day celebration",
//       category: "events",
//       title: "Independence Day Celebration",
//     },
//     {
//       id: 7,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Occupational therapy session",
//       category: "therapy",
//       title: "Occupational Therapy",
//     },
//     {
//       id: 8,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Sports day",
//       category: "outdoor",
//       title: "Sports Day Activities",
//     },
//     {
//       id: 9,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Music therapy session",
//       category: "therapy",
//       title: "Music Therapy Session",
//     },
//     {
//       id: 10,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Science experiment",
//       category: "classroom",
//       title: "Science Experiment",
//     },
//     {
//       id: 11,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Diwali celebration",
//       category: "events",
//       title: "Diwali Celebration",
//     },
//     {
//       id: 12,
//       src: "/placeholder.svg?height=400&width=600",
//       alt: "Field trip",
//       category: "outdoor",
//       title: "Educational Field Trip",
//     },
//   ];

//   return (
//     <div className="flex flex-col min-h-screen">
//       <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
//         <div className="container px-4 md:px-6">
//           <PageHeader
//             heading="Gallery"
//             subheading="Explore moments from our school activities, events, and the journey of our students."
//             gradient
//           />
//         </div>
//       </section>

//       <section className="w-full py-12 md:py-16">
//         <div className="container px-4 md:px-6">
//           <Tabs defaultValue="all" className="w-full">
//             <div className="flex justify-center mb-8">
//               <TabsList className="bg-muted">
//                 {categories.map((category) => (
//                   <TabsTrigger
//                     key={category.id}
//                     value={category.id}
//                     className="px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-white"
//                   >
//                     {category.label}
//                   </TabsTrigger>
//                 ))}
//               </TabsList>
//             </div>

//             {categories.map((category) => (
//               <TabsContent
//                 key={category.id}
//                 value={category.id}
//                 className="mt-0"
//               >
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {galleryImages
//                     .filter(
//                       (img) =>
//                         category.id === "all" || img.category === category.id
//                     )
//                     .map((image) => (
//                       <Card
//                         key={image.id}
//                         className="border-2 hover:border-primary/50 transition-all duration-300 overflow-hidden cursor-pointer group"
//                         onClick={() => setSelectedImage(image.src)}
//                       >
//                         <div className="relative h-64">
//                           <Image
//                             src={image.src}
//                             alt={image.alt}
//                             fill
//                             className="object-cover transition-transform duration-500 group-hover:scale-105"
//                           />
//                         </div>
//                         <CardHeader>
//                           <CardTitle className="text-lg">
//                             {image.title}
//                           </CardTitle>
//                           <p className="text-sm text-muted-foreground capitalize">
//                             {image.category}
//                           </p>
//                         </CardHeader>
//                       </Card>
//                     ))}
//                 </div>
//               </TabsContent>
//             ))}
//           </Tabs>

//           <div className="mt-12 text-center">
//             <Button className="group">
//               Load More Images
//               <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//             </Button>
//           </div>
//         </div>
//       </section>

//       {selectedImage && (
//         <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
//           <div className="relative max-w-4xl w-full">
//             <Button
//               variant="ghost"
//               size="icon"
//               className="absolute -top-12 right-0 text-white hover:bg-white/20 rounded-full"
//               onClick={() => setSelectedImage(null)}
//             >
//               <X className="h-6 w-6" />
//               <span className="sr-only">Close</span>
//             </Button>
//             <Card className="border-primary/20">
//               <CardContent className="p-2">
//                 <Image
//                   src={selectedImage}
//                   alt="Gallery image"
//                   width={800}
//                   height={600}
//                   className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
//                 />
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { galleryContent } from "../../components/Content/galleryContent";

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { 
    header, 
    categories, 
    galleryImages, 
    buttons 
  } = galleryContent;

  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-subtle">
        <div className="container px-4 md:px-6">
          <PageHeader
            heading={header.heading}
            subheading={header.subheading}
            gradient
          />
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="bg-muted">
                {categories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-white"
                  >
                    {category.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {categories.map((category) => (
              <TabsContent
                key={category.id}
                value={category.id}
                className="mt-0"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {galleryImages
                    .filter(
                      (img) =>
                        category.id === "all" || img.category === category.id
                    )
                    .map((image) => (
                      <Card
                        key={image.id}
                        className="border-2 hover:border-primary/50 transition-all duration-300 overflow-hidden cursor-pointer group"
                        onClick={() => setSelectedImage(image.src)}
                      >
                        <div className="relative h-64">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <CardHeader>
                          <CardTitle className="text-lg">
                            {image.title}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground capitalize">
                            {image.category}
                          </p>
                        </CardHeader>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="mt-12 text-center">
            <Button className="group">
              {buttons.loadMore}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </section>

      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 text-white hover:bg-white/20 rounded-full"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-6 w-6" />
              <span className="sr-only">{buttons.close}</span>
            </Button>
            <Card className="border-primary/20">
              <CardContent className="p-2">
                <Image
                  src={selectedImage}
                  alt="Gallery image"
                  width={800}
                  height={600}
                  className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}