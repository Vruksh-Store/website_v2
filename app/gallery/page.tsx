"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Search, Share2, Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import galleryContent from "../../components/content/galleryContent";
import { PageHeader } from "@/components/page-header";

export default function GalleryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const heroRef = useRef(null);
  const galleryRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isGalleryInView = useInView(galleryRef, {
    once: true,
    margin: "-100px",
  });

  const filteredImages = galleryContent.images.filter((image) => {
    const matchesCategory =
      activeCategory === "all" || image.category === activeCategory;
    const matchesSearch =
      image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      image.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen overflow-hidden pt-10 md:pt-0 ">
      {/* Enhanced Hero Section */}
      <section
        ref={heroRef}
        className="w-full pt-20 pb-12 md:py-24 lg:py-32 bg-slate-800/10"
      >
        <div className="container px-4 md:px-6">
          <PageHeader
            heading="Moments of Growth & Joy"
            subheading={galleryContent.hero.subtitle}
            gradient
          />
        </div>
      </section>

      {/* Gallery Section */}
      <section
        ref={galleryRef}
        className="py-16 sm:py-20 lg:py-24 relative bg-slate-800/20"
      >
        <div className="container mx-auto px-4">
          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isGalleryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-8 sm:mb-12"
          >
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center max-w-4xl mx-auto">
              {/* Search */}
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  placeholder="Search photos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-800/50 border-slate-700/50 text-white placeholder-slate-400 focus:border-emerald-500 h-12"
                />
              </div>
            </div>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isGalleryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 sm:mb-12"
          >
            <Tabs
              value={activeCategory}
              onValueChange={setActiveCategory}
              className="w-full"
            >
              <div className="flex justify-center mb-8">
                <TabsList className="bg-slate-800/50 border border-slate-700/50 p-1 rounded-xl">
                  {galleryContent.categories.map((category) => (
                    <TabsTrigger
                      key={category.id}
                      value={category.id}
                      className="px-4 sm:px-6 py-2 sm:py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-blue-500 data-[state=active]:text-white text-slate-300 rounded-lg transition-all text-sm sm:text-base"
                    >
                      {category.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {galleryContent.categories.map((category) => (
                <TabsContent
                  key={category.id}
                  value={category.id}
                  className="mt-0"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
                  >
                    {filteredImages.map((image, index) => (
                      <motion.div
                        key={image.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group cursor-pointer"
                      >
                        <Card className="bg-slate-800/80 border-slate-700/50 overflow-hidden card-hover group">
                          <div className="relative aspect-square overflow-hidden">
                            <Image
                              src={image.src || "/placeholder.svg"}
                              alt={image.alt}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Action buttons */}
                            <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <Button
                                size="sm"
                                variant="secondary"
                                className="w-8 h-8 p-0 bg-white/20 backdrop-blur-sm border-white/20 hover:bg-white/30"
                              >
                                <Heart className="w-4 h-4 text-white" />
                              </Button>
                              <Button
                                size="sm"
                                variant="secondary"
                                className="w-8 h-8 p-0 bg-white/20 backdrop-blur-sm border-white/20 hover:bg-white/30"
                              >
                                <Share2 className="w-4 h-4 text-white" />
                              </Button>
                            </div>

                            {/* Category badge */}
                            <div className="absolute top-3 left-3">
                              <span className="bg-emerald-500/90 text-white px-2 py-1 rounded-full text-xs font-medium">
                                {image.category}
                              </span>
                            </div>

                            {/* Title overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                              <h3 className="text-white font-semibold text-sm sm:text-base mb-1">
                                {image.title}
                              </h3>
                              <p className="text-slate-300 text-xs sm:text-sm line-clamp-2">
                                {image.description}
                              </p>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
