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
} from "lucide-react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = {
    quickLinks: [
      { href: "/", label: "Home", external: false },
      { href: "/about", label: "About Us", external: false },
      { href: "/programs", label: "Programs", external: false },
      { href: "/gallery", label: "Gallery", external: false },
      { href: "/donate", label: "Donate Now", external: false },
      { href: "/contact", label: "Contact Us", external: false },
      {
        href: "https://vrukshspecialschooldatahub.vercel.app",
        label: "Student Login",
        external: true,
      },
      {
        href: "https://onthejobtraining.vrukshspecialschool.org",
        label: "On The Job Training",
        external: true,
      },
    ],
    programs: [
      { href: "/programs", label: "Early Intervention" },
      { href: "/programs", label: "Primary Education" },
      { href: "/programs", label: "Vocational Training" },
      { href: "/programs", label: "Therapy Services" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="relative bg-slate-800/10 border-t border-slate-800/50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1),transparent_50%)]" />
      </div>

      <div className="relative container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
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
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full opacity-20 blur-xl" />
              </div>
              {/* <span className="text-xl font-bold text-gradient">
                Vruksh Special School
              </span> */}
            </div>

            <p className="text-slate-400 leading-relaxed">
              Empowering children with special needs through innovative
              education, compassionate care, and personalized learning
              experiences since 2005.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 text-emerald-400 flex-shrink-0" />
                <span className="text-slate-400 text-sm">
                  Plot No.12, 3rd Street, Shanthinikethan Colony,
                  {/* <br /> */} Madambakkam, Chennai – 600126
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-emerald-400" />
                <span className="text-slate-400 text-sm">
                  9444487829 / 9445326187
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-emerald-400" />
                <span className="text-slate-400 text-sm">
                  vrukshspecialschool@gmail.com / shannesh@gmail.com
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-emerald-400" />
                <span className="text-slate-400 text-sm">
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
                  className="p-3 rounded-full bg-slate-800/50 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Programs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">
              Our Programs
            </h3>
            <ul className="space-y-3">
              {footerLinks.programs.map((program) => (
                <li key={program.href}>
                  <Link
                    href={program.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="h-1 w-1 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {program.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">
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
                      className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                    >
                      <span className="h-1 w-1 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                    >
                      <span className="h-1 w-1 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.label}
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
            <h3 className="text-lg font-semibold text-white">Stay Connected</h3>
            <p className="text-slate-400">
              Subscribe to our newsletter for updates on school events and
              activities.
            </p>

            <form className="space-y-4">
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  type="email"
                  placeholder="Your email address"
                  className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder-slate-400 focus:border-emerald-500"
                />
              </div>
              <Button className="w-full btn-primary">Subscribe</Button>
            </form>

            {/* Support Links */}
            {/* <div className="pt-4 space-y-3">
              <h4 className="font-medium text-white">Support Us</h4>
              {footerLinks.support.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div> */}
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/50 py-4 px-4">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2 text-slate-400 text-sm text-center md:text-left">
              <span>© {new Date().getFullYear()} Vruksh Special School.</span>
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />

              <span>
                by <b>WebGI</b>
              </span>
            </div>
          </div>
        </div>

        {/* Scroll to Top */}
        {/* <Button
                variant="ghost"
                size="icon"
                onClick={scrollToTop}
                className="cursor-pointer text-emerald-400 bg-emerald-500/10 rounded-full"
              >
                <ArrowUp className="h-4 w-4" />
              </Button> */}
      </div>
    </footer>
  );
}
