//new

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Heart,
  ArrowUp,
  Globe,
  Calendar,
  Users,
  BookOpen,
  Home,
  Camera,
  Gift,
} from "lucide-react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Color palette constants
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
  lightBorder: "#E5E7EB",
};

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = {
    quickLinks: [
      { href: "/", label: "Home", icon: Home, external: false },
      { href: "/about", label: "About Us", icon: Users, external: false },
      { href: "/programs", label: "Programs", icon: BookOpen, external: false },
      { href: "/gallery", label: "Gallery", icon: Camera, external: false },
      { href: "/donate", label: "Donate Now", icon: Gift, external: false },
      { href: "/contact", label: "Contact Us", icon: Mail, external: false },
      {
        href: "https://vrukshspecialschooldatahub.vercel.app",
        label: "Student Login",
        icon: Users,
        external: true,
      },
      {
        href: "https://onthejobtraining.vrukshspecialschool.org",
        label: "On The Job Training",
        icon: Calendar,
        external: true,
      },
    ],
    programs: [
      { href: "/programs", label: "Early Intervention", icon: Users },
      { href: "/programs", label: "Primary Education", icon: BookOpen },
      { href: "/programs", label: "Vocational Training", icon: Calendar },
      { href: "/programs", label: "Therapy Services", icon: Users },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook", color: "#1877F2" },
    { icon: Instagram, href: "#", label: "Instagram", color: "#E4405F" },
    { icon: Twitter, href: "#", label: "Twitter", color: "#1DA1F2" },
    { icon: Linkedin, href: "#", label: "LinkedIn", color: "#0A66C2" },
  ];

  return (
    <footer className="relative">
      {/* Main Footer Content - Navbar Theme (White Background) */}
      <div
        className="bg-white border-t"
        style={{
          backgroundColor: COLORS.pureWhite,
          borderColor: COLORS.lightBorder,
        }}
      >
        <div className="container mx-auto px-4">
          <div className="grid gap-8 py-12 md:grid-cols-2 lg:grid-cols-4">
            {/* School Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Logo className="h-12 w-12" />
                  {/* <div
                    className="absolute inset-0 rounded-full opacity-20 blur-xl"
                    style={{ backgroundColor: COLORS.leafGreen }}
                  /> */}
                </div>
              </div>

              <p
                className="leading-relaxed"
                style={{ color: COLORS.mutedGray }}
              >
                Empowering children with special needs through innovative
                education, compassionate care, and personalized learning
                experiences since 2005.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-5 w-5 mt-0.5 flex-shrink-0"
                    style={{ color: COLORS.leafGreen }}
                  />
                  <span className="text-sm" style={{ color: COLORS.charcoal }}>
                    Plot No.12, 3rd Street, Shanthinikethan Colony, Madambakkam,
                    Chennai – 600126
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone
                    className="h-5 w-5"
                    style={{ color: COLORS.leafGreen }}
                  />
                  <span className="text-sm" style={{ color: COLORS.charcoal }}>
                    9444487829 / 9445326187
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail
                    className="h-5 w-5"
                    style={{ color: COLORS.leafGreen }}
                  />
                  <span className="text-sm" style={{ color: COLORS.charcoal }}>
                    vrukshspecialschool@gmail.com / shannesh@gmail.com
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe
                    className="h-5 w-5"
                    style={{ color: COLORS.leafGreen }}
                  />
                  <span className="text-sm" style={{ color: COLORS.charcoal }}>
                    vrukshspecialschool.org
                  </span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="p-2 rounded-full transition-all duration-300 group hover:scale-110"
                    style={{
                      backgroundColor: `${COLORS.deepLeafGreen}10`,
                      color: COLORS.deepLeafGreen,
                    }}
                    aria-label={social.label}
                  >
                    <social.icon
                      className="h-4 w-4 transition-transform"
                      style={{ color: COLORS.deepLeafGreen }}
                    />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Programs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3
                className="text-lg font-semibold mb-6"
                style={{ color: COLORS.deepLeafGreen }}
              >
                Our Programs
              </h3>
              <ul className="space-y-3">
                {footerLinks.programs.map((program) => (
                  <li key={program.href}>
                    <Link
                      href={program.href}
                      className="transition-colors flex items-center gap-2 group py-1"
                      style={{ color: COLORS.charcoal }}
                    >
                      <program.icon
                        className="h-4 w-4"
                        style={{ color: COLORS.leafGreen }}
                      />
                      <span className="group-hover:translate-x-1 transition-transform group-hover:text-[#1F8A35]">
                        {program.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3
                className="text-lg font-semibold mb-6"
                style={{ color: COLORS.deepLeafGreen }}
              >
                Quick Links
              </h3>
              <ul className="space-y-3">
                {footerLinks.quickLinks.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors flex items-center gap-2 group py-1"
                        style={{ color: COLORS.charcoal }}
                      >
                        <link.icon
                          className="h-4 w-4"
                          style={{ color: COLORS.leafGreen }}
                        />
                        <span className="group-hover:translate-x-1 transition-transform group-hover:text-[#1F8A35]">
                          {link.label}
                        </span>
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="transition-colors flex items-center gap-2 group py-1"
                        style={{ color: COLORS.charcoal }}
                      >
                        <link.icon
                          className="h-4 w-4"
                          style={{ color: COLORS.leafGreen }}
                        />
                        <span className="group-hover:translate-x-1 transition-transform group-hover:text-[#1F8A35]">
                          {link.label}
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <h3
                className="text-lg font-semibold"
                style={{ color: COLORS.deepLeafGreen }}
              >
                Stay Connected
              </h3>
              <p style={{ color: COLORS.mutedGray }}>
                Subscribe to our newsletter for updates on school events and
                activities.
              </p>

              <form className="space-y-4">
                <div className="relative">
                  <Mail
                    className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: COLORS.mutedGray }}
                  />
                  <Input
                    type="email"
                    placeholder="Your email address"
                    className="pl-10 placeholder-[#6B7280] focus:border-[#2FB344] h-12"
                    style={{
                      backgroundColor: COLORS.softWhite,
                      borderColor: COLORS.lightBorder,
                      color: COLORS.charcoal,
                    }}
                  />
                </div>
                <Button
                  className="w-full h-12 hover:scale-[1.02] transition-transform"
                  style={{
                    backgroundColor: COLORS.earthBlue,
                    color: COLORS.pureWhite,
                  }}
                >
                  Subscribe
                </Button>
              </form>

              {/* Back to Top Button */}
              <div className="pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={scrollToTop}
                  className="w-full group border-2"
                  style={{
                    borderColor: COLORS.deepLeafGreen,
                    color: COLORS.deepLeafGreen,
                    backgroundColor: "transparent",
                  }}
                >
                  <ArrowUp className="h-4 w-4 mr-2 group-hover:-translate-y-1 transition-transform" />
                  Back to Top
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Hero Section Theme (Deep Leaf Green) */}
      <div className="py-6" style={{ backgroundColor: COLORS.deepLeafGreen }}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-center md:text-left">
              <span style={{ color: COLORS.pureWhite }}>
                © {new Date().getFullYear()} Vruksh Special School. All rights
                reserved.
              </span>
            </div>

            {/* Policies */}
            <div className="flex items-center gap-4 text-sm">
              <Link
                href="/privacy-policy"
                className="hover:underline transition-all"
                style={{ color: COLORS.softWhite }}
              >
                Privacy Policy
              </Link>
              <span
                className="h-4 w-px"
                style={{ backgroundColor: `${COLORS.pureWhite}40` }}
              ></span>
              <Link
                href="/terms"
                className="hover:underline transition-all"
                style={{ color: COLORS.softWhite }}
              >
                Terms of Service
              </Link>
            </div>

            {/* Made with Love */}
            <div className="flex items-center gap-2 text-sm">
              <span style={{ color: COLORS.softWhite }}>Made with</span>
              <Heart className="h-4 w-4 text-red-400 fill-current" />
              <span style={{ color: COLORS.softWhite }}>
                by <b style={{ color: COLORS.softWhite }}>WebGI</b>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Contact Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Link href="/contact">
          <Button
            size="lg"
            className="rounded-full shadow-xl group hover:scale-105 transition-transform"
            style={{
              backgroundColor: COLORS.leafGreen,
              color: COLORS.pureWhite,
            }}
          >
            <Mail className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
            Contact Us
          </Button>
        </Link>
      </motion.div>
    </footer>
  );
}
