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

// Color palette constants for consistency
const COLORS = {
  leafGreen: "#2FB344",
  deepLeafGreen: "#1F8A35",
  earthBlue: "#1F6FDB",
  oceanBlue: "#0B4FA8",
  woodBrown: "#7A4A1E",
  goldenStem: "#E3A008",
  charcoal: "#1C1C1C",
  mutedGray: "#6B7280",
  softWhite: "#F4F7F5",
  pureWhite: "#FFFFFF",
};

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
    <div className="min-h-screen bg-[#F4F7F5] overflow-hidden">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative pt-20 pb-16 sm:pb-20 overflow-hidden"
        style={{ backgroundColor: COLORS.charcoal }}
      >
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <PageHeader
              heading="Moments of Growth & Joy"
              subheading={galleryContent.hero.subtitle}
              gradient={false}
            />
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        ref={galleryRef}
        className="py-16 sm:py-20 lg:py-24 relative"
        style={{ backgroundColor: COLORS.softWhite }}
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
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                  style={{ color: COLORS.mutedGray }}
                />
                <Input
                  placeholder="Search photos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                    color: COLORS.charcoal,
                  }}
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
                <TabsList
                  className="p-1 rounded-xl"
                  style={{
                    backgroundColor: COLORS.pureWhite,
                    borderColor: "#E5E7EB",
                    borderWidth: "1px",
                  }}
                >
                  {galleryContent.categories.map((category) => (
                    <TabsTrigger
                      key={category.id}
                      value={category.id}
                      className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-lg transition-all"
                      style={{
                        color:
                          activeCategory === category.id
                            ? COLORS.pureWhite
                            : COLORS.mutedGray,
                        backgroundColor:
                          activeCategory === category.id
                            ? COLORS.deepLeafGreen
                            : "transparent",
                      }}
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
                        <Card
                          className="overflow-hidden border hover:border-[#1F6FDB] transition-all duration-300"
                          style={{
                            backgroundColor: COLORS.pureWhite,
                            borderColor: "#E5E7EB",
                          }}
                        >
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
                                className="w-8 h-8 p-0 backdrop-blur-sm hover:bg-white/30"
                                style={{
                                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                                  borderColor: "rgba(255, 255, 255, 0.2)",
                                }}
                              >
                                <Heart className="w-4 h-4 text-white" />
                              </Button>
                              <Button
                                size="sm"
                                variant="secondary"
                                className="w-8 h-8 p-0 backdrop-blur-sm hover:bg-white/30"
                                style={{
                                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                                  borderColor: "rgba(255, 255, 255, 0.2)",
                                }}
                              >
                                <Share2 className="w-4 h-4 text-white" />
                              </Button>
                            </div>

                            {/* Category badge */}
                            <div className="absolute top-3 left-3">
                              <span
                                className="px-2 py-1 rounded-full text-xs font-medium"
                                style={{
                                  backgroundColor: COLORS.deepLeafGreen,
                                  color: COLORS.pureWhite,
                                }}
                              >
                                {image.category}
                              </span>
                            </div>

                            {/* Title overlay */}
                            <div
                              className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                              style={{
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                              }}
                            >
                              <h3
                                className="font-semibold text-sm sm:text-base mb-1"
                                style={{ color: COLORS.pureWhite }}
                              >
                                {image.title}
                              </h3>
                              <p
                                className="text-xs sm:text-sm line-clamp-2"
                                style={{ color: "rgba(255, 255, 255, 0.8)" }}
                              >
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
