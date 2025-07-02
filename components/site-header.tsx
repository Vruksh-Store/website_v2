// "use client"

// import * as React from "react"
// import Link from "next/link"
// import { usePathname } from "next/navigation"
// import { Menu, ChevronDown } from "lucide-react"

// import { cn } from "@/lib/utils"
// import { Button } from "@/components/ui/button"
// import { ScrollArea } from "@/components/ui/scroll-area"
// import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
// import { ModeToggle } from "@/components/mode-toggle"
// import { Logo } from "@/components/logo"

// export function SiteHeader() {
//   const pathname = usePathname()
//   const [isOpen, setIsOpen] = React.useState(false)

//   // Grouped navigation items
//   const navItems = [
//     { href: "/", label: "Home" },
//     {
//       label: "About",
//       subItems: [
//         { href: "/about", label: "About Us" },
//         { href: "/history", label: "History" },
//         { href: "/testimonials", label: "Testimonials" },
//         { href: "/awards", label: "Awards" },
//       ],
//     },
//     {
//       label: "Programs",
//       subItems: [
//         { href: "/programs", label: "All Programs" },
//         { href: "/programs/early-intervention", label: "Early Intervention" },
//         { href: "/programs/primary-education", label: "Primary Education" },
//         { href: "/programs/vocational-training", label: "Vocational Training" },
//       ],
//     },
//     { href: "/events", label: "Events" },
//     { href: "/gallery", label: "Gallery" },
//     { href: "/blog", label: "Blog" },
//     { href: "/contact", label: "Contact" },
//     { href: "/volunteer", label: "Volunteer" },
//   ]

//   const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

//   return (
//     <header className="sticky top-0 z-50 w-full border-b border-slate-700/50 bg-slate-900/95 backdrop-blur-lg supports-[backdrop-filter]:bg-slate-900/80">
//       <div className="container flex h-20 items-center justify-between">
//         <div className="flex items-center gap-3">
//           <Logo className="h-10 w-10" />
//           <span className="hidden text-xl font-semibold tracking-tight md:inline-block bg-gradient-to-r from-teal-400 to-purple-400 bg-clip-text text-transparent">
//             Vruksh Special School
//           </span>
//         </div>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex items-center gap-1">
//           {navItems.map((item) => (
//             <div key={item.label} className="relative group">
//               {"href" in item ? (
//                 <Link
//                   href={item.href}
//                   className={cn(
//                     "flex items-center px-4 py-2 text-sm font-medium transition-all rounded-lg",
//                     isActive(item.href)
//                       ? "text-teal-400 bg-teal-500/10"
//                       : "text-slate-300 hover:text-teal-400 hover:bg-slate-800/50",
//                   )}
//                 >
//                   {item.label}
//                 </Link>
//               ) : (
//                 <>
//                   <button
//                     className={cn(
//                       "flex items-center px-4 py-2 text-sm font-medium transition-all rounded-lg gap-1",
//                       item.subItems.some((sub) => isActive(sub.href))
//                         ? "text-teal-400 bg-teal-500/10"
//                         : "text-slate-300 hover:text-teal-400 hover:bg-slate-800/50",
//                     )}
//                   >
//                     {item.label}
//                     <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
//                   </button>
//                   <div className="absolute top-full left-0 w-56 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
//                     <div className="rounded-lg border border-slate-700/50 bg-slate-800/95 backdrop-blur-lg shadow-lg p-2">
//                       {item.subItems.map((subItem) => (
//                         <Link
//                           key={subItem.href}
//                           href={subItem.href}
//                           className={cn(
//                             "flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
//                             isActive(subItem.href)
//                               ? "bg-teal-500/10 text-teal-400"
//                               : "text-slate-300 hover:bg-slate-700/50 hover:text-teal-400",
//                           )}
//                         >
//                           {subItem.label}
//                         </Link>
//                       ))}
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           ))}
//         </nav>

//         <div className="flex items-center gap-3">
//           <Button
//             asChild
//             size="sm"
//             className="hidden md:inline-flex bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg shadow-teal-500/20 rounded-full"
//           >
//             <Link href="/donate">Donate Now</Link>
//           </Button>
//           <ModeToggle />

//           {/* Mobile Navigation */}
//           <Sheet open={isOpen} onOpenChange={setIsOpen}>
//             <SheetTrigger asChild className="md:hidden">
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="rounded-full text-slate-300 hover:text-teal-400 hover:bg-slate-800/50"
//               >
//                 <Menu className="h-5 w-5" />
//                 <span className="sr-only">Toggle menu</span>
//               </Button>
//             </SheetTrigger>
//             <SheetContent side="right" className="w-[300px] sm:w-[350px] p-0 bg-slate-900 border-slate-700/50">
//               <div className="flex items-center justify-between px-6 py-5 border-b border-slate-700/50">
//                 <div className="flex items-center gap-3">
//                   <Logo className="h-8 w-8" />
//                   <span className="text-lg font-semibold text-white">Vruksh Special School</span>
//                 </div>
//                 <ModeToggle />
//               </div>
//               <ScrollArea className="h-[calc(100vh-80px)]">
//                 <div className="flex flex-col p-4 space-y-1">
//                   {navItems.flatMap((item) =>
//                     "href" in item ? (
//                       <Link
//                         key={item.href}
//                         href={item.href}
//                         className={cn(
//                           "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
//                           isActive(item.href)
//                             ? "bg-teal-500/10 text-teal-400"
//                             : "text-slate-300 hover:bg-slate-800/50 hover:text-teal-400",
//                         )}
//                         onClick={() => setIsOpen(false)}
//                       >
//                         {item.label}
//                       </Link>
//                     ) : (
//                       [
//                         <div key={item.label} className="px-4 py-3 text-sm font-medium text-slate-400">
//                           {item.label}
//                         </div>,
//                         ...item.subItems.map((subItem) => (
//                           <Link
//                             key={subItem.href}
//                             href={subItem.href}
//                             className={cn(
//                               "px-6 py-2 rounded-lg text-sm font-medium transition-colors",
//                               isActive(subItem.href)
//                                 ? "bg-teal-500/10 text-teal-400"
//                                 : "text-slate-300 hover:bg-slate-800/50 hover:text-teal-400",
//                             )}
//                             onClick={() => setIsOpen(false)}
//                           >
//                             {subItem.label}
//                           </Link>
//                         )),
//                       ]
//                     ),
//                   )}
//                   <Link
//                     href="/donate"
//                     className={cn(
//                       "mt-4 px-4 py-3 rounded-lg text-sm font-medium bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/20 text-center",
//                       isActive("/donate") && "ring-2 ring-teal-500/50",
//                     )}
//                     onClick={() => setIsOpen(false)}
//                   >
//                     Donate Now
//                   </Link>
//                 </div>
//               </ScrollArea>
//             </SheetContent>
//           </Sheet>
//         </div>
//       </div>
//     </header>
//   )
// }
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import logo1 from "../images/logo/124.jpg"

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  // Handle scroll effect
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/programs", label: "Programs" },
    { href: "/gallery", label: "Gallery" },
    // { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
    { href: "/donate", label: "Donate" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-51 transition-all duration-300",
        scrolled
          ? "bg-slate-900/95 backdrop-blur-md border-b border-slate-800/50 shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Logo className="h-12 w-12 transition-transform group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity blur-xl" />
            </div>
            <span className="text-xl font-bold text-gradient hidden sm:block">
              Vruksh Special School
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group",
                  isActive(item.href)
                    ? "text-emerald-400"
                    : "text-slate-300 hover:text-emerald-400"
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
            <Button asChild className="btn-primary">
              <Link href="/donate">Support Us</Link>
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
            className="lg:hidden bg-slate-900/98 backdrop-blur-md border-t border-slate-800/50"
          >
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col gap-4">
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
                          : "text-slate-300 hover:text-emerald-400 hover:bg-slate-800/50"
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
                    className="w-full btn-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    <Link href="/donate">Support Us</Link>
                  </Button>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
