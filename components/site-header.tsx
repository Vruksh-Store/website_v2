// // "use client";

// // import * as React from "react";
// // import Link from "next/link";
// // import { usePathname } from "next/navigation";
// // import { Menu, X } from "lucide-react";
// // import { motion, AnimatePresence } from "framer-motion";

// // import { cn } from "@/lib/utils";
// // import { Button } from "@/components/ui/button";
// // import { Logo } from "@/components/logo";

// // export function SiteHeader() {
// //   const pathname = usePathname();
// //   const [isOpen, setIsOpen] = React.useState(false);
// //   const [scrolled, setScrolled] = React.useState(false);

// //   // Handle scroll effect
// //   React.useEffect(() => {
// //     const handleScroll = () => {
// //       setScrolled(window.scrollY > 50);
// //     };
// //     window.addEventListener("scroll", handleScroll);
// //     return () => window.removeEventListener("scroll", handleScroll);
// //   }, []);

// //   const navItems = [
// //     { href: "/", label: "Home" },
// //     { href: "/about", label: "About" },
// //     { href: "/programs", label: "Programs" },
// //     { href: "/gallery", label: "Gallery" },
// //     // { href: "/blog", label: "Blog" },
// //     { href: "/contact", label: "Contact" },
// //     { href: "/donate", label: "Donate" },
// //   ];

// //   const isActive = (href: string) => pathname === href;

// //   return (
// //     <motion.header
// //       initial={{ y: -100 }}
// //       animate={{ y: 0 }}
// //       className={cn(
// //         "fixed top-0 left-0 right-0 z-51 transition-all duration-300",
// //         scrolled
// //           ? "bg-slate-800/10 backdrop-blur-xl border-b border-slate-800/50 shadow-lg"
// //           : "bg-transparent"
// //       )}
// //     >
// //       <div className="container mx-auto px-4">
// //         <div className="flex h-20 items-center justify-between">
// //           {/* Logo */}
// //           <Link href="/" className="flex items-center gap-3 group">
// //             <div className="relative">
// //               <Logo className="h-12 w-12 transition-transform group-hover:scale-110" />
// //               <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity blur-xl" />
// //             </div>
// //             <span className="text-xl font-bold text-gradient hidden sm:block">
// //               Vruksh Special School
// //             </span>
// //           </Link>

// //           {/* Desktop Navigation */}
// //           <nav className="hidden lg:flex items-center gap-1">
// //             {navItems.map((item) => (
// //               <Link
// //                 key={item.href}
// //                 href={item.href}
// //                 className={cn(
// //                   "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group",
// //                   isActive(item.href)
// //                     ? "text-emerald-400"
// //                     : "text-slate-300 hover:text-emerald-400"
// //                 )}
// //               >
// //                 {item.label}
// //                 {isActive(item.href) && (
// //                   <motion.div
// //                     layoutId="activeTab"
// //                     className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20"
// //                     transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
// //                   />
// //                 )}
// //                 <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
// //               </Link>
// //             ))}
// //           </nav>

// //           {/* CTA Button */}
// //           <div className="hidden lg:flex items-center gap-4">
// //             <Button asChild className="bg-transparent text-white border-2">
// //               <a
// //                 href="https://vrukshspecialschooldatahub.vercel.app"
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //               >
// //                 Student LogIn
// //               </a>
// //             </Button>
// //             <Button asChild>
// //               <a
// //                 href="https://onthejobtraining.vrukshspecialschool.org"
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //               >
// //                 Vruksh Store
// //               </a>
// //             </Button>
// //           </div>

// //           {/* Mobile Menu Button */}
// //           <Button
// //             variant="ghost"
// //             size="icon"
// //             className="lg:hidden text-slate-300 hover:text-emerald-400"
// //             onClick={() => setIsOpen(!isOpen)}
// //           >
// //             {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
// //           </Button>
// //         </div>
// //       </div>

// //       {/* Mobile Navigation */}
// //       <AnimatePresence>
// //         {isOpen && (
// //           <motion.div
// //             initial={{ opacity: 0, height: 0 }}
// //             animate={{ opacity: 1, height: "auto" }}
// //             exit={{ opacity: 0, height: 0 }}
// //             className={
// //               "lg:hidden bg-black/90 backdrop-blur-lg border-t border-slate-800/50"
// //             }
// //           >
// //             <div className="container mx-auto px-4 py-6">
// //               <nav className="flex flex-col gap-4">
// //                 {navItems.map((item, index) => (
// //                   <motion.div
// //                     key={item.href}
// //                     initial={{ opacity: 0, x: -20 }}
// //                     animate={{ opacity: 1, x: 0 }}
// //                     transition={{ delay: index * 0.1 }}
// //                   >
// //                     <Link
// //                       href={item.href}
// //                       className={cn(
// //                         "block px-4 py-3 text-lg font-medium transition-all duration-300 rounded-lg",
// //                         isActive(item.href)
// //                           ? "text-emerald-400 bg-emerald-500/10"
// //                           : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50"
// //                       )}
// //                       onClick={() => setIsOpen(false)}
// //                     >
// //                       {item.label}
// //                     </Link>
// //                   </motion.div>
// //                 ))}
// //                 <motion.div
// //                   initial={{ opacity: 0, x: -20 }}
// //                   animate={{ opacity: 1, x: 0 }}
// //                   transition={{ delay: navItems.length * 0.1 }}
// //                   className="pt-4"
// //                 >
// //                   <Button
// //                     asChild
// //                     className="w-full border-2 text-white bg-transparent mb-2"
// //                     onClick={() => setIsOpen(false)}
// //                   >
// //                     <a
// //                       href="https://vrukshspecialschooldatahub.vercel.app"
// //                       target="_blank"
// //                       rel="noopener noreferrer"
// //                     >
// //                       Student LogIn
// //                     </a>
// //                   </Button>
// //                   <Button
// //                     asChild
// //                     className="w-full"
// //                     onClick={() => setIsOpen(false)}
// //                   >
// //                     <a
// //                       href="https://onthejobtraining.vrukshspecialschool.org"
// //                       target="_blank"
// //                       rel="noopener noreferrer"
// //                     >
// //                       Vruksh Store
// //                     </a>
// //                   </Button>
// //                 </motion.div>
// //               </nav>
// //             </div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </motion.header>
// //   );
// // }



// "use client"

// import * as React from "react"
// import Link from "next/link"
// import { usePathname } from "next/navigation"
// import { Menu, X, ChevronDown } from "lucide-react"
// import { motion, AnimatePresence } from "framer-motion"

// import { cn } from "@/lib/utils"
// import { Button } from "@/components/ui/button"
// import { Logo } from "@/components/logo"
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// export function SiteHeader() {
//   const pathname = usePathname()
//   const [isOpen, setIsOpen] = React.useState(false)
//   const [scrolled, setScrolled] = React.useState(false)
//   const [aboutOpen, setAboutOpen] = React.useState(false)

//   // Handle scroll effect
//   React.useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50)
//     }
//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   const navItems = [
//     { href: "/", label: "Home" },
//     { href: "/programs", label: "Programs" },
//     { href: "/gallery", label: "Gallery" },
//     { href: "/contact", label: "Contact" },
//     { href: "/donate", label: "Donate" },
//   ]

//   const aboutDropdownItems = [
//     { href: "/about", label: "About Us" },
//     { href: "/about#mission", label: "Mission & Vision" },
//     { href: "/on-job-training", label: "On-Job Training" },
//   ]

//   const isActive = (href: string) => pathname === href
//   const isAboutActive = pathname === "/about" || pathname === "/about#mission" || pathname === "/on-job-training"

//   return (
//     <motion.header
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       className={cn(
//         "fixed top-0 left-0 right-0 z-51 transition-all duration-300",
//         scrolled ? "bg-slate-800/10 backdrop-blur-xl border-b border-slate-800/50 shadow-lg" : "bg-transparent",
//       )}
//     >
//       <div className="container mx-auto px-4">
//         <div className="flex h-20 items-center justify-between">
//           {/* Logo */}
//           <Link href="/" className="flex items-center gap-3 group">
//             <div className="relative">
//               <div className="h-12 w-12 transition-transform group-hover:scale-110">
//                 <Logo />
//               </div>
//               <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity blur-xl" />
//             </div>
//             <span className="text-xl font-bold text-gradient hidden sm:block">Vruksh Special School</span>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center gap-1">
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <button
//                   className={cn(
//                     "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group flex items-center gap-1",
//                     isAboutActive ? "text-emerald-400" : "text-slate-300 hover:text-emerald-400",
//                   )}
//                 >
//                   About
//                   <ChevronDown className="h-4 w-4" />
//                   {isAboutActive && (
//                     <motion.div
//                       layoutId="activeTab"
//                       className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20"
//                       transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
//                     />
//                   )}
//                   <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
//                 </button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="start" className="bg-slate-800/95 border-slate-700 backdrop-blur-lg">
//                 {aboutDropdownItems.map((item) => (
//                   <DropdownMenuItem key={item.href} asChild>
//                     <Link href={item.href} className="text-slate-300 hover:text-emerald-400 cursor-pointer">
//                       {item.label}
//                     </Link>
//                   </DropdownMenuItem>
//                 ))}
//               </DropdownMenuContent>
//             </DropdownMenu>

//             {navItems.map((item) => (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 className={cn(
//                   "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group",
//                   isActive(item.href) ? "text-emerald-400" : "text-slate-300 hover:text-emerald-400",
//                 )}
//               >
//                 {item.label}
//                 {isActive(item.href) && (
//                   <motion.div
//                     layoutId="activeTab"
//                     className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20"
//                     transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
//                   />
//                 )}
//                 <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
//               </Link>
//             ))}
//           </nav>

//           {/* CTA Button */}
//           <div className="hidden lg:flex items-center gap-4">
//             <Button asChild className="bg-transparent text-white border-2">
//               <a href="https://vrukshspecialschooldatahub.vercel.app" target="_blank" rel="noopener noreferrer">
//                 Student LogIn
//               </a>
//             </Button>
//             <Button asChild>
//               <a href="https://onthejobtraining.vrukshspecialschool.org" target="_blank" rel="noopener noreferrer">
//                 Vruksh Store
//               </a>
//             </Button>
//           </div>

//           {/* Mobile Menu Button */}
//           <Button
//             variant="ghost"
//             size="icon"
//             className="lg:hidden text-slate-300 hover:text-emerald-400"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//           </Button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             className={"lg:hidden bg-black/90 backdrop-blur-lg border-t border-slate-800/50"}
//           >
//             <div className="container mx-auto px-4 py-6">
//               <nav className="flex flex-col gap-4">
//                 <div>
//                   <button
//                     onClick={() => setAboutOpen(!aboutOpen)}
//                     className={cn(
//                       "block w-full text-left px-4 py-3 text-lg font-medium transition-all duration-300 rounded-lg flex items-center justify-between",
//                       isAboutActive
//                         ? "text-emerald-400 bg-emerald-500/10"
//                         : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50",
//                     )}
//                   >
//                     About
//                     <ChevronDown className={cn("h-4 w-4 transition-transform", aboutOpen && "rotate-180")} />
//                   </button>
//                   <AnimatePresence>
//                     {aboutOpen && (
//                       <motion.div
//                         initial={{ opacity: 0, height: 0 }}
//                         animate={{ opacity: 1, height: "auto" }}
//                         exit={{ opacity: 0, height: 0 }}
//                         className="overflow-hidden"
//                       >
//                         {aboutDropdownItems.map((item, index) => (
//                           <motion.div
//                             key={item.href}
//                             initial={{ opacity: 0, x: -20 }}
//                             animate={{ opacity: 1, x: 0 }}
//                             transition={{ delay: index * 0.05 }}
//                           >
//                             <Link
//                               href={item.href}
//                               className={cn(
//                                 "block px-8 py-2 text-base font-medium transition-all duration-300 rounded-lg",
//                                 pathname === item.href
//                                   ? "text-emerald-400 bg-emerald-500/10"
//                                   : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50",
//                               )}
//                               onClick={() => {
//                                 setAboutOpen(false)
//                                 setIsOpen(false)
//                               }}
//                             >
//                               {item.label}
//                             </Link>
//                           </motion.div>
//                         ))}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>

//                 {navItems.map((item, index) => (
//                   <motion.div
//                     key={item.href}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.1 }}
//                   >
//                     <Link
//                       href={item.href}
//                       className={cn(
//                         "block px-4 py-3 text-lg font-medium transition-all duration-300 rounded-lg",
//                         isActive(item.href)
//                           ? "text-emerald-400 bg-emerald-500/10"
//                           : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50",
//                       )}
//                       onClick={() => setIsOpen(false)}
//                     >
//                       {item.label}
//                     </Link>
//                   </motion.div>
//                 ))}
//                 <motion.div
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: navItems.length * 0.1 }}
//                   className="pt-4"
//                 >
//                   <Button
//                     asChild
//                     className="w-full border-2 text-white bg-transparent mb-2"
//                     onClick={() => setIsOpen(false)}
//                   >
//                     <a href="https://vrukshspecialschooldatahub.vercel.app" target="_blank" rel="noopener noreferrer">
//                       Student LogIn
//                     </a>
//                   </Button>
//                   <Button asChild className="w-full" onClick={() => setIsOpen(false)}>
//                     <a
//                       href="https://onthejobtraining.vrukshspecialschool.org"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                     >
//                       Vruksh Store
//                     </a>
//                   </Button>
//                 </motion.div>
//               </nav>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.header>
//   )
// }


"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function SiteHeader() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [aboutOpen, setAboutOpen] = React.useState(false)

  // Handle scroll effect
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/programs", label: "Programs" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
    { href: "/donate", label: "Donate" },
  ]

  const aboutDropdownItems = [
    { href: "/about", label: "About Us" },
    { href: "/vision", label: "Our Vision" },
    { href: "/mission", label: "Our Mission" },
    { href: "/on-job-training", label: "On-Job Training" },
  ]

  const isActive = (href: string) => pathname === href
  const isAboutActive =
    pathname === "/about" || pathname === "/vision" || pathname === "/mission" || pathname === "/on-job-training"

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-51 transition-all duration-300",
        scrolled ? "bg-slate-800/10 backdrop-blur-xl border-b border-slate-800/50 shadow-lg" : "bg-transparent",
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="h-12 w-12 transition-transform group-hover:scale-110">
                <Logo />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity blur-xl" />
            </div>
            <span className="text-xl font-bold text-gradient hidden sm:block">Vruksh Special School</span>
          </Link>

          {/* Desktop Navigation */}
          {/* <nav className="hidden lg:flex items-center gap-1">
            

            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group",
                  isActive(item.href) ? "text-emerald-400" : "text-slate-300 hover:text-emerald-400",
                )}
              >
                {item.label}
                {isActive(item.href) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group flex items-center gap-1",
                    isAboutActive ? "text-emerald-400" : "text-slate-300 hover:text-emerald-400",
                  )}
                >
                  About
                  <ChevronDown className="h-4 w-4" />
                  {isAboutActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="bg-slate-800/95 border-slate-700 backdrop-blur-lg">
                {aboutDropdownItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href} className="text-slate-300 hover:text-emerald-400 cursor-pointer">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav> */}

          <nav className="hidden lg:flex items-center gap-1">

  {/* Home */}
  <Link
    href="/"
    className={cn(
      "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group",
      isActive("/") ? "text-emerald-400" : "text-slate-300 hover:text-emerald-400",
    )}
  >
    Home
    {isActive("/") && (
      <motion.div
        layoutId="activeTab"
        className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20"
        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
      />
    )}
    <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
  </Link>

  {/* ABOUT — NOW PLACED AFTER HOME */}
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <button
        className={cn(
          "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group flex items-center gap-1",
          isAboutActive ? "text-emerald-400" : "text-slate-300 hover:text-emerald-400",
        )}
      >
        About
        <ChevronDown className="h-4 w-4" />
        {isAboutActive && (
          <motion.div
            layoutId="activeTab"
            className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20"
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          />
        )}
        <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
      </button>
    </DropdownMenuTrigger>

    <DropdownMenuContent align="start" className="min-w-[14rem] 
             rounded-xl 
             border border-white/10 
             bg-white/5 
             backdrop-blur-xl 
             shadow-2xl 
             p-2 
             text-slate-200
             animate-in fade-in-0 zoom-in-95">
      {aboutDropdownItems.map((item) => (
        <DropdownMenuItem key={item.href} asChild>
          <Link href={item.href} className="text-slate-300 hover:text-emerald-400 cursor-pointer">
            {item.label}
          </Link>
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>

  {/* Remaining navItems except Home */}
  {navItems
    .filter((item) => item.href !== "/") // removes Home
    .map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group",
          isActive(item.href) ? "text-emerald-400" : "text-slate-300 hover:text-emerald-400",
        )}
      >
        {item.label}

        {isActive(item.href) && (
          <motion.div
            layoutId="activeTab"
            className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20"
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          />
        )}

        <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
      </Link>
    ))}
</nav>


          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Button asChild className="bg-transparent text-white border-2">
              <a href="https://vrukshspecialschooldatahub.vercel.app" target="_blank" rel="noopener noreferrer">
                Student LogIn
              </a>
            </Button>
            <Button asChild>
              <a href="https://onthejobtraining.vrukshspecialschool.org" target="_blank" rel="noopener noreferrer">
                Vruksh Store
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-slate-300 hover:text-emerald-400"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={"lg:hidden bg-black/90 backdrop-blur-lg border-t border-slate-800/50"}
          >
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col gap-4">
                <div>
                  <button
                    onClick={() => setAboutOpen(!aboutOpen)}
                    className={cn(
                      "block w-full text-left px-4 py-3 text-lg font-medium transition-all duration-300 rounded-lg flex items-center justify-between",
                      isAboutActive
                        ? "text-emerald-400 bg-emerald-500/10"
                        : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50",
                    )}
                  >
                    About
                    <ChevronDown className={cn("h-4 w-4 transition-transform", aboutOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence>
                    {aboutOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        {aboutDropdownItems.map((item, index) => (
                          <motion.div
                            key={item.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              href={item.href}
                              className={cn(
                                "block px-8 py-2 text-base font-medium transition-all duration-300 rounded-lg",
                                pathname === item.href
                                  ? "text-emerald-400 bg-emerald-500/10"
                                  : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50",
                              )}
                              onClick={() => {
                                setAboutOpen(false)
                                setIsOpen(false)
                              }}
                            >
                              {item.label}
                            </Link>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "block px-4 py-3 text-lg font-medium transition-all duration-300 rounded-lg",
                        isActive(item.href)
                          ? "text-emerald-400 bg-emerald-500/10"
                          : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50",
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.1 }}
                  className="pt-4"
                >
                  <Button
                    asChild
                    className="w-full border-2 text-white bg-transparent mb-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <a href="https://vrukshspecialschooldatahub.vercel.app" target="_blank" rel="noopener noreferrer">
                      Student LogIn
                    </a>
                  </Button>
                  <Button asChild className="w-full" onClick={() => setIsOpen(false)}>
                    <a
                      href="https://onthejobtraining.vrukshspecialschool.org"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Vruksh Store
                    </a>
                  </Button>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
