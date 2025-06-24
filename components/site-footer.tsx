// import Link from "next/link";
// import {
//   Facebook,
//   Instagram,
//   Linkedin,
//   Twitter,
//   Mail,
//   Phone,
//   MapPin,
// } from "lucide-react";

// import { Logo } from "@/components/logo";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";

// export function SiteFooter() {
//   return (
//     <footer className="bg-muted border-t">
//       <div className="container">
//         <div className="grid gap-12 py-12 md:grid-cols-2 lg:grid-cols-4">
//           {/* School Info */}
//           <div className="space-y-4">
//             <div className="flex items-center gap-3">
//               <Logo className="h-10 w-10" />
//               <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
//                 Vruksh Special School
//               </span>
//             </div>
//             <p className="text-muted-foreground">
//               Nurturing special abilities with care and compassion since 2005.
//             </p>

//             {/* Contact Info */}
//             <div className="space-y-2 pt-2">
//               <div className="flex items-start gap-3">
//                 <MapPin className="h-4 w-4 mt-0.5 text-primary" />
//                 <span className="text-muted-foreground text-sm">
//                   123 Education Street, Bangalore, Karnataka, India
//                 </span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <Phone className="h-4 w-4 text-primary" />
//                 <span className="text-muted-foreground text-sm">
//                   +91 98765 43210
//                 </span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <Mail className="h-4 w-4 text-primary" />
//                 <span className="text-muted-foreground text-sm">
//                   info@vrukshspecialschool.org
//                 </span>
//               </div>
//             </div>

//             {/* Social Links */}
//             <div className="flex gap-4 pt-2">
//               {[
//                 { icon: Facebook, label: "Facebook" },
//                 { icon: Instagram, label: "Instagram" },
//                 { icon: Twitter, label: "Twitter" },
//                 { icon: Linkedin, label: "LinkedIn" },
//               ].map((social) => (
//                 <Link
//                   key={social.label}
//                   href="#"
//                   className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/5"
//                   aria-label={social.label}
//                 >
//                   <social.icon className="h-5 w-5" />
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
//             <ul className="space-y-3">
//               {[
//                 { href: "/", label: "Home" },
//                 { href: "/about", label: "About Us" },
//                 { href: "/programs", label: "Programs" },
//                 { href: "/gallery", label: "Gallery" },
//                 { href: "/blog", label: "Blog" },
//                 { href: "/contact", label: "Contact" },
//               ].map((link) => (
//                 <li key={link.href}>
//                   <Link
//                     href={link.href}
//                     className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
//                   >
//                     <span className="h-1 w-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Programs */}
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Our Programs</h3>
//             <ul className="space-y-3">
//               {[
//                 {
//                   href: "/programs/early-intervention",
//                   label: "Early Intervention",
//                 },
//                 {
//                   href: "/programs/primary-education",
//                   label: "Primary Education",
//                 },
//                 {
//                   href: "/programs/vocational-training",
//                   label: "Vocational Training",
//                 },
//                 {
//                   href: "/programs/therapy-services",
//                   label: "Therapy Services",
//                 },
//                 { href: "/programs/parent-training", label: "Parent Training" },
//                 { href: "/programs/summer-programs", label: "Summer Programs" },
//               ].map((program) => (
//                 <li key={program.href}>
//                   <Link
//                     href={program.href}
//                     className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
//                   >
//                     <span className="h-1 w-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
//                     {program.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Newsletter */}
//           <div className="space-y-4">
//             <h3 className="text-lg font-semibold">Stay Updated</h3>
//             <p className="text-muted-foreground">
//               Subscribe to our newsletter for updates on school events and
//               activities.
//             </p>
//             <form className="space-y-3">
//               <div className="relative">
//                 <Mail className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
//                 <Input
//                   type="email"
//                   placeholder="Your email address"
//                   className="pl-10"
//                 />
//               </div>
//               <Button
//                 type="submit"
//                 className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/20"
//               >
//                 Subscribe
//               </Button>
//             </form>

//             {/* Quick Contact */}
//             <div className="pt-4">
//               <h4 className="font-medium mb-2">Need help?</h4>
//               <Button variant="outline" className="w-full" asChild>
//                 <Link href="/contact">Contact Us</Link>
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* Copyright */}
//         <div className="border-t py-8 text-center text-muted-foreground text-sm">
//           <div className="flex flex-col md:flex-row justify-center items-center gap-2">
//             <span>
//               © {new Date().getFullYear()} Vruksh Special School. All rights
//               reserved.
//             </span>
//             <span className="hidden md:block">•</span>
//             <div className="flex gap-4">
//               <Link
//                 href="/privacy"
//                 className="hover:text-primary transition-colors"
//               >
//                 Privacy Policy
//               </Link>
//               <Link
//                 href="/terms"
//                 className="hover:text-primary transition-colors"
//               >
//                 Terms of Service
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }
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
      { href: "/", label: "Home" },
      { href: "/about", label: "About Us" },
      { href: "/programs", label: "Programs" },
      { href: "/gallery", label: "Gallery" },
    ],
    programs: [
      { href: "/programs", label: "Early Intervention" },
      { href: "/programs", label: "Primary Education" },
      { href: "/programs", label: "Vocational Training" },
      { href: "/programs", label: "Therapy Services" },
    ],
    support: [
      { href: "/donate", label: "Donate Now" },
      { href: "/contact", label: "Contact Us" },
      // { href: "/blog", label: "Blog" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-t border-slate-800/50">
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
              <span className="text-xl font-bold text-gradient">
                Vruksh Special School
              </span>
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
                  Plot No:12, 3rd Street, Shanthinikethan Colony,
                  <br />
                  Madambakkam, Chennai – 600 126
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-emerald-400" />
                <span className="text-slate-400 text-sm">+91 94444 87829</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-emerald-400" />
                <span className="text-slate-400 text-sm">
                  vrukshspecialschool@gmail.com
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
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="h-1 w-1 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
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
            <div className="pt-4 space-y-3">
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
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/50 py-4 px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Left Section */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-slate-400 text-sm text-center md:text-left">
              <span>© {new Date().getFullYear()} Vruksh Special School.</span>
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />

              <span>
                by <b>WebGI</b>
              </span>
            </div>

            {/* Right Section */}
            <div className="flex flex-wrap justify-center md:justify-end items-center gap-4 md:gap-6">
              <Link
                href="/privacy"
                className="text-slate-400 hover:text-emerald-400 transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-slate-400 hover:text-emerald-400 transition-colors text-sm"
              >
                Terms of Service
              </Link>

              {/* Scroll to Top */}
              <Button
                variant="ghost"
                size="icon"
                onClick={scrollToTop}
                className="text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-full"
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
