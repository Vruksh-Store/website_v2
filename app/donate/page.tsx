"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, ArrowRight, Send, Phone, Mail, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { Banknote, CreditCard, Info, UserCheck } from "lucide-react";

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
              heading="Support Our Mission"
              subheading="Join us in making a difference in the lives of special children. Your support helps us provide quality education and care."
              gradient={false}
            />
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: COLORS.softWhite }}
      >
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
            {/* Left Column - Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2
                  className="text-3xl font-bold mb-6"
                  style={{ color: COLORS.deepLeafGreen }}
                >
                  How You Can Help
                </h2>
                <p
                  className="text-lg leading-relaxed mb-6"
                  style={{ color: COLORS.mutedGray }}
                >
                  At Vruksh Special School, we believe every child deserves the
                  opportunity to reach their full potential. Your support
                  enables us to continue our mission of providing specialized
                  education and therapy services.
                </p>
                <p
                  className="leading-relaxed"
                  style={{ color: COLORS.mutedGray }}
                >
                  Whether you're interested in making a donation, volunteering
                  your time, or partnering with us in other ways, we'd love to
                  hear from you. Fill out the inquiry form and we'll get back to
                  you with more information.
                </p>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <h3
                  className="text-xl font-semibold"
                  style={{ color: COLORS.deepLeafGreen }}
                >
                  Get in Touch
                </h3>

                <div className="space-y-4">
                  {/* Phone */}
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2 rounded-full"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <Phone
                        className="h-4 w-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                    </div>
                    <span style={{ color: COLORS.mutedGray }}>
                      9444487829 / 9445326187
                    </span>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2 rounded-full"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <Mail
                        className="h-4 w-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                    </div>
                    <span style={{ color: COLORS.mutedGray }}>
                      vrukshspecialschool@gmail.com / shannesh@gmail.com
                    </span>
                  </div>

                  {/* Address */}
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2 rounded-full"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <MapPin
                        className="h-4 w-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                    </div>
                    <span style={{ color: COLORS.mutedGray }}>
                      Plot No.12, 3rd Street, Shanthinikethan Colony,
                      <br />
                      Madambakkam, Chennai – 600126
                    </span>
                  </div>

                  {/* Website */}
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2 rounded-full"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <Send
                        className="h-4 w-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                    </div>
                    <span style={{ color: COLORS.mutedGray }}>
                      vrukshspecialschool.org
                    </span>
                  </div>
                </div>

                <h3
                  className="text-xl font-semibold"
                  style={{ color: COLORS.deepLeafGreen }}
                >
                  Donation Details
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div
                      className="p-2 rounded-full"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <Banknote
                        className="h-4 w-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                    </div>
                    <span
                      className="leading-relaxed"
                      style={{ color: COLORS.mutedGray }}
                    >
                      <strong style={{ color: COLORS.charcoal }}>
                        ANANDHA CHARITABLE TRUST
                      </strong>
                      <br />
                      Indian Overseas Bank, Madambakkam Branch, Chennai – 600
                      126
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className="p-2 rounded-full"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <CreditCard
                        className="h-4 w-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                    </div>
                    <span
                      className="leading-relaxed"
                      style={{ color: COLORS.mutedGray }}
                    >
                      <strong style={{ color: COLORS.charcoal }}>
                        SB Account No:
                      </strong>{" "}
                      285201000003858
                      <br />
                      <strong style={{ color: COLORS.charcoal }}>
                        IFSC:
                      </strong>{" "}
                      IOBA0002852
                      <br />
                      <strong style={{ color: COLORS.charcoal }}>
                        MICR Code:
                      </strong>{" "}
                      600020202
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className="p-2 rounded-full"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <Info
                        className="h-4 w-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                    </div>
                    <span
                      className="leading-relaxed"
                      style={{ color: COLORS.mutedGray }}
                    >
                      Right now we accept only Indian Accounts and contributions
                      in Indian Rupees (INR) only.
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className="p-2 rounded-full"
                      style={{ backgroundColor: `${COLORS.leafGreen}20` }}
                    >
                      <UserCheck
                        className="h-4 w-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                    </div>
                    <span
                      className="leading-relaxed"
                      style={{ color: COLORS.mutedGray }}
                    >
                      For donors, please provide your{" "}
                      <strong style={{ color: COLORS.charcoal }}>
                        Name, PAN Number & Address
                      </strong>{" "}
                      for proper accounting and receipt generation.
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Inquiry Form */}
            <motion.div
              ref={formRef}
              initial={{ opacity: 0, x: 50 }}
              animate={isFormInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Card
                className="border hover:border-[#1F6FDB] transition-all duration-300 shadow-lg"
                style={{
                  backgroundColor: COLORS.pureWhite,
                  borderColor: "#E5E7EB",
                }}
              >
                <CardHeader>
                  <CardTitle
                    className="text-xl sm:text-2xl"
                    style={{ color: COLORS.deepLeafGreen }}
                  >
                    Send Us an Inquiry
                  </CardTitle>
                  <p style={{ color: COLORS.mutedGray }}>
                    We'll get back to you within 24 hours with more information
                    about how you can support our mission.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium"
                        style={{ color: COLORS.charcoal }}
                      >
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                        className="h-12 border-[#E5E7EB] placeholder-[#6B7280] focus:border-[#2FB344]"
                        style={{
                          backgroundColor: COLORS.softWhite,
                          color: COLORS.charcoal,
                        }}
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium"
                        style={{ color: COLORS.charcoal }}
                      >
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
                        className="h-12 border-[#E5E7EB] placeholder-[#6B7280] focus:border-[#2FB344]"
                        style={{
                          backgroundColor: COLORS.softWhite,
                          color: COLORS.charcoal,
                        }}
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="text-sm font-medium"
                        style={{ color: COLORS.charcoal }}
                      >
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                        className="h-12 border-[#E5E7EB] placeholder-[#6B7280] focus:border-[#2FB344]"
                        style={{
                          backgroundColor: COLORS.softWhite,
                          color: COLORS.charcoal,
                        }}
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium"
                        style={{ color: COLORS.charcoal }}
                      >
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
                        className="resize-none border-[#E5E7EB] placeholder-[#6B7280] focus:border-[#2FB344]"
                        style={{
                          backgroundColor: COLORS.softWhite,
                          color: COLORS.charcoal,
                        }}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-12 group"
                      style={{
                        backgroundColor: COLORS.leafGreen,
                        color: COLORS.pureWhite,
                      }}
                    >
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

      {/* CTA Section */}
      <section
        className="py-16 sm:py-20 lg:py-24"
        style={{ backgroundColor: `${COLORS.charcoal}` }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6">
            <h2
              className="text-3xl font-bold"
              style={{ color: COLORS.pureWhite }}
            >
              Every Contribution Matters
            </h2>
            <p
              className="max-w-2xl mx-auto text-lg"
              style={{ color: COLORS.softWhite }}
            >
              Together, we can create a brighter future for children with
              special needs. Thank you for considering supporting our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="group"
                style={{
                  backgroundColor: COLORS.leafGreen,
                  color: COLORS.pureWhite,
                }}
              >
                <a href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                style={{
                  borderColor: COLORS.deepLeafGreen,
                  color: COLORS.deepLeafGreen,
                  backgroundColor: COLORS.pureWhite,
                }}
              >
                <a href="/contact">Contact Us</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
