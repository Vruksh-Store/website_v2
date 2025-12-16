"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Heart, ArrowRight, Send, Phone, Mail, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";

import { Banknote, CreditCard, Info, UserCheck } from "lucide-react";

export default function DonatePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const heroRef = useRef(null);
  const formRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isFormInView = useInView(formRef, { once: true, margin: "-100px" });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <div className="flex flex-col min-h-screen overflow-hidden pt-10 md:pt-0">
      {/* Hero Section - matching home page theme */}
      <section
        ref={heroRef}
        className="w-full pt-20 pb-12 md:py-24 lg:py-32 bg-slate-800/10"
      >
        <div className="container px-4 md:px-6">
          <PageHeader
            heading="Support Our Mission"
            subheading="Join us in making a difference in the lives of special children. Your support helps us provide quality education and care."
            gradient
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full py-12 md:py-16 bg-slate-800/20 relative">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            {/* Left Column - Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-6 text-gradient">
                  How You Can Help
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  At Vruksh Special School, we believe every child deserves the
                  opportunity to reach their full potential. Your support
                  enables us to continue our mission of providing specialized
                  education and therapy services.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you're interested in making a donation, volunteering
                  your time, or partnering with us in other ways, we'd love to
                  hear from you. Fill out the inquiry form and we'll get back to
                  you with more information.
                </p>
              </div>

              {/* Contact Information */}
              {/* Contact Information */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gradient">
                  Get in Touch
                </h3>

                <div className="space-y-4">
                  {/* Phone */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Phone className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground">
                      9444487829 / 9445326187
                    </span>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Mail className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground">
                      vrukshspecialschool@gmail.com / shannesh@gmail.com
                    </span>
                  </div>

                  {/* Address */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <MapPin className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground">
                      Plot No.12, 3rd Street, Shanthinikethan Colony,
                      <br />
                      Madambakkam, Chennai – 600126
                    </span>
                  </div>

                  {/* Website */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Send className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground">
                      vrukshspecialschool.org
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gradient">
                  Donation Details
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Banknote className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground leading-relaxed">
                      <strong>ANANDHA CHARITABLE TRUST</strong>
                      <br />
                      Indian Overseas Bank, Madambakkam Branch, Chennai – 600
                      126
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <CreditCard className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground leading-relaxed">
                      <strong>SB Account No:</strong> 285201000003858
                      <br />
                      <strong>IFSC:</strong> IOBA0002852
                      <br />
                      <strong>MICR Code:</strong> 600020202
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <Info className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground leading-relaxed">
                      Right now we accept only Indian Accounts and contributions
                      in Indian Rupees (INR) only.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      <UserCheck className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground leading-relaxed">
                      For donors, please provide your{" "}
                      <strong>Name, PAN Number & Address</strong> for proper
                      accounting and receipt generation.
                    </span>
                  </div>
                </div>
              </div>

              {/* Image */}
              {/* <div className="relative">
                <div className="absolute -inset-4 rounded-xl bg-primary/10 animate-pulse-slow -z-10"></div>
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="Children at Vruksh Special School"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-xl w-full h-auto object-cover"
                />
              </div> */}
            </motion.div>

            {/* Right Column - Inquiry Form */}
            <motion.div
              ref={formRef}
              initial={{ opacity: 0, x: 50 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 mt-15 ">
                <CardHeader>
                  <CardTitle className="text-2xl text-gradient">
                    Send Us an Inquiry
                  </CardTitle>
                  <p className="text-muted-foreground">
                    We'll get back to you within 24 hours with more information
                    about how you can support our mission.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        required
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us how you'd like to support our mission or any questions you have..."
                        required
                        rows={5}
                        className="resize-none"
                      />
                    </div>

                    <Button type="submit" className="w-full h-12 group">
                      Send Inquiry
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Simple CTA Section */}
      <section className="w-full py-12 md:py-16 bg-slate-800/30">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gradient">
              Every Contribution Matters
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Together, we can create a brighter future for children with
              special needs. Thank you for considering supporting our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="group">
                <a href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/contact">Contact Us</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
