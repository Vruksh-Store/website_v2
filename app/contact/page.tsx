"use client";

import type React from "react";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  MapPin,
  Send,
  ArrowRight,
  MessageSquare,
  Calendar,
  Users,
  CheckCircle,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { contactContent } from "../../components/content/contactContent";
import { PageHeader } from "@/components/page-header";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const heroRef = useRef(null);
  const formRef = useRef(null);
  const mapRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isFormInView = useInView(formRef, { once: true, margin: "-100px" });
  const isMapInView = useInView(mapRef, { once: true, margin: "-100px" });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    // Show success message (you can implement toast notification here)
    alert("Thank you for your message! We'll get back to you soon.");
  };

  return (
    <div className="min-h-screen bg-slate-800/10 overflow-hidden">
      {/* Enhanced Hero Section */}
      <section
        ref={heroRef}
        className="relative pt-20 sm:pt-32 pb-16 sm:pb-20 overflow-hidden"
      >
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <div className="container px-4 md:px-6">
              <PageHeader
                heading="Ready to Connect with Vruksh Special School?"
                subheading={contactContent.hero.subtitle}
                gradient
              />
            </div>

            {/* Enhanced Quick Contact Cards */}
            <motion.div
              className="grid sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {contactContent.hero.quickContact.map((contact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                >
                  <Card className="bg-black/90 backdrop-blur-sm border-slate-700/50 card-hover group cursor-pointer hover:border-emerald-500/50 transition-all duration-300">
                    <CardContent className="p-4 sm:p-6 text-center">
                      <div className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <contact.icon className="w-6 sm:w-8 h-6 sm:h-8 text-emerald-400" />
                      </div>
                      <h3 className="font-semibold text-white mb-2 text-sm sm:text-base">
                        {contact.title}
                      </h3>
                      <p className="text-slate-300 text-xs sm:text-sm">
                        {contact.value}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section
        ref={formRef}
        className="py-16 sm:py-20 lg:py-24 relative bg-slate-800/20"
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <CardHeader className="pb-6">
                  <CardTitle className="flex  items-center gap-3 text-xl sm:text-2xl text-white">
                    {contactContent.form.title}
                  </CardTitle>
                  <p className="text-slate-300 text-sm sm:text-base">
                    {contactContent.form.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="text-sm font-medium text-slate-300"
                        >
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                          required
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-sm font-medium text-slate-300"
                        >
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your.email@example.com"
                          required
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="text-sm font-medium text-slate-300"
                      >
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="subject"
                        className="text-sm font-medium text-slate-300"
                      >
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full h-12 px-3 rounded-lg bg-slate-700/50 border border-slate-600 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      >
                        <option value="">Select inquiry type</option>
                        {contactContent.form.subjects.map((subject, index) => (
                          <option key={index} value={subject.value}>
                            {subject.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-slate-300"
                      >
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us how we can help you..."
                        required
                        rows={6}
                        className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-emerald-500 resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full group h-12"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 sm:space-y-8"
            >
              {/* Contact Details */}
              <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {contactContent.contactInfo.items.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex-shrink-0">
                        <item.icon className="h-5 w-5 text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-white mb-1 text-sm sm:text-base">
                          {item.title}
                        </h3>
                        {Array.isArray(item.content) ? (
                          item.content.map((line, i) => (
                            <p
                              key={i}
                              className="text-slate-300 text-xs sm:text-sm"
                            >
                              {line}
                            </p>
                          ))
                        ) : (
                          <p className="text-slate-300 text-xs sm:text-sm whitespace-pre-line">
                            {item.content}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Schedule Visit */}
              <Card className="bg-black/90 border-emerald-500/20 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-emerald-400" />
                    </div>
                    Schedule a Visit
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 mb-6 text-sm sm:text-base">
                    Experience our facilities firsthand and meet our dedicated
                    team. We welcome you to visit our school and see how we can
                    support your child's journey.
                  </p>
                  <Button className="w-full group">
                    Book a Visit
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>

              {/* Why Contact Us */}
              <Card className="bg-black/90 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg sm:text-xl text-white">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
                      <Users className="h-5 w-5 text-emerald-400" />
                    </div>
                    Why Reach Out?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {contactContent.whyContact.map((reason, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-300 text-xs sm:text-sm">
                          {reason}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section ref={mapRef} className="py-16 sm:py-20 lg:py-24 bg-slate-800/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isMapInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Find Us Here
            </h2>
            <p className="text-slate-300 max-w-3xl mx-auto text-sm sm:text-base px-4">
              Located in the heart of Chennai, our school is easily accessible
              and provides a safe, nurturing environment for learning and
              growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isMapInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50"
          >
            <iframe
              src={contactContent.map.embedUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vruksh Special School Location"
              className="w-full"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
