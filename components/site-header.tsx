// "use client";

// import * as React from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Menu, ChevronDown } from "lucide-react";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
// import { ModeToggle } from "@/components/mode-toggle";
// import { Logo } from "@/components/logo";

// export function SiteHeader() {
//   const pathname = usePathname();
//   const [isOpen, setIsOpen] = React.useState(false);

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
//   ];

//   const isActive = (href: string) =>
//     pathname === href || pathname.startsWith(`${href}/`);

//   return (
//     <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-lg supports-[backdrop-filter]:bg-background/80">
//       <div className="container flex h-20 items-center justify-between">
//         <div className="flex items-center gap-3">
//           <Logo className="h-10 w-10" />
//           <span className="hidden text-xl font-semibold tracking-tight md:inline-block bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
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
//                       ? "text-primary bg-primary/10"
//                       : "text-muted-foreground hover:text-primary hover:bg-primary/5"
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
//                         ? "text-primary bg-primary/10"
//                         : "text-muted-foreground hover:text-primary hover:bg-primary/5"
//                     )}
//                   >
//                     {item.label}
//                     <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
//                   </button>
//                   <div className="absolute top-full left-0 w-56 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
//                     <div className="rounded-lg border bg-popover shadow-lg p-2">
//                       {item.subItems.map((subItem) => (
//                         <Link
//                           key={subItem.href}
//                           href={subItem.href}
//                           className={cn(
//                             "flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
//                             isActive(subItem.href)
//                               ? "bg-primary/10 text-primary"
//                               : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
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
//             className="hidden md:inline-flex bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white shadow-lg shadow-primary/20"
//           >
//             <Link href="/donate">Donate Now</Link>
//           </Button>
//           <ModeToggle />

//           {/* Mobile Navigation */}
//           <Sheet open={isOpen} onOpenChange={setIsOpen}>
//             <SheetTrigger asChild className="md:hidden">
//               <Button variant="ghost" size="icon" className="rounded-full">
//                 <Menu className="h-5 w-5" />
//                 <span className="sr-only">Toggle menu</span>
//               </Button>
//             </SheetTrigger>
//             <SheetContent side="right" className="w-[300px] sm:w-[350px] p-0">
//               <div className="flex items-center justify-between px-6 py-5 border-b">
//                 <div className="flex items-center gap-3">
//                   <Logo className="h-8 w-8" />
//                   <span className="text-lg font-semibold">
//                     Vruksh Special School
//                   </span>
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
//                             ? "bg-primary/10 text-primary"
//                             : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
//                         )}
//                         onClick={() => setIsOpen(false)}
//                       >
//                         {item.label}
//                       </Link>
//                     ) : (
//                       [
//                         <div
//                           key={item.label}
//                           className="px-4 py-3 text-sm font-medium text-muted-foreground"
//                         >
//                           {item.label}
//                         </div>,
//                         ...item.subItems.map((subItem) => (
//                           <Link
//                             key={subItem.href}
//                             href={subItem.href}
//                             className={cn(
//                               "px-6 py-2 rounded-lg text-sm font-medium transition-colors",
//                               isActive(subItem.href)
//                                 ? "bg-primary/10 text-primary"
//                                 : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
//                             )}
//                             onClick={() => setIsOpen(false)}
//                           >
//                             {subItem.label}
//                           </Link>
//                         )),
//                       ]
//                     )
//                   )}
//                   <Link
//                     href="/donate"
//                     className={cn(
//                       "mt-4 px-4 py-3 rounded-lg text-sm font-medium bg-gradient-to-r from-primary to-primary/80 text-white shadow-lg shadow-primary/20 text-center",
//                       isActive("/donate") && "ring-2 ring-primary/50"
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
//   );
// }

"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ModeToggle } from "@/components/mode-toggle"
import { Logo } from "@/components/logo"

export function SiteHeader() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  // Grouped navigation items
  const navItems = [
    { href: "/", label: "Home" },
    {
      label: "About",
      subItems: [
        { href: "/about", label: "About Us" },
        { href: "/history", label: "History" },
        { href: "/testimonials", label: "Testimonials" },
        { href: "/awards", label: "Awards" },
      ],
    },
    {
      label: "Programs",
      subItems: [
        { href: "/programs", label: "All Programs" },
        { href: "/programs/early-intervention", label: "Early Intervention" },
        { href: "/programs/primary-education", label: "Primary Education" },
        { href: "/programs/vocational-training", label: "Vocational Training" },
      ],
    },
    { href: "/events", label: "Events" },
    { href: "/gallery", label: "Gallery" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
    { href: "/volunteer", label: "Volunteer" },
  ]

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-700/50 bg-slate-900/95 backdrop-blur-lg supports-[backdrop-filter]:bg-slate-900/80">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo className="h-10 w-10" />
          <span className="hidden text-xl font-semibold tracking-tight md:inline-block bg-gradient-to-r from-teal-400 to-purple-400 bg-clip-text text-transparent">
            Vruksh Special School
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <div key={item.label} className="relative group">
              {"href" in item ? (
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center px-4 py-2 text-sm font-medium transition-all rounded-lg",
                    isActive(item.href)
                      ? "text-teal-400 bg-teal-500/10"
                      : "text-slate-300 hover:text-teal-400 hover:bg-slate-800/50",
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <>
                  <button
                    className={cn(
                      "flex items-center px-4 py-2 text-sm font-medium transition-all rounded-lg gap-1",
                      item.subItems.some((sub) => isActive(sub.href))
                        ? "text-teal-400 bg-teal-500/10"
                        : "text-slate-300 hover:text-teal-400 hover:bg-slate-800/50",
                    )}
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="absolute top-full left-0 w-56 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
                    <div className="rounded-lg border border-slate-700/50 bg-slate-800/95 backdrop-blur-lg shadow-lg p-2">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          className={cn(
                            "flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                            isActive(subItem.href)
                              ? "bg-teal-500/10 text-teal-400"
                              : "text-slate-300 hover:bg-slate-700/50 hover:text-teal-400",
                          )}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            size="sm"
            className="hidden md:inline-flex bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg shadow-teal-500/20 rounded-full"
          >
            <Link href="/donate">Donate Now</Link>
          </Button>
          <ModeToggle />

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-slate-300 hover:text-teal-400 hover:bg-slate-800/50"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] p-0 bg-slate-900 border-slate-700/50">
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-700/50">
                <div className="flex items-center gap-3">
                  <Logo className="h-8 w-8" />
                  <span className="text-lg font-semibold text-white">Vruksh Special School</span>
                </div>
                <ModeToggle />
              </div>
              <ScrollArea className="h-[calc(100vh-80px)]">
                <div className="flex flex-col p-4 space-y-1">
                  {navItems.flatMap((item) =>
                    "href" in item ? (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                          isActive(item.href)
                            ? "bg-teal-500/10 text-teal-400"
                            : "text-slate-300 hover:bg-slate-800/50 hover:text-teal-400",
                        )}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      [
                        <div key={item.label} className="px-4 py-3 text-sm font-medium text-slate-400">
                          {item.label}
                        </div>,
                        ...item.subItems.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className={cn(
                              "px-6 py-2 rounded-lg text-sm font-medium transition-colors",
                              isActive(subItem.href)
                                ? "bg-teal-500/10 text-teal-400"
                                : "text-slate-300 hover:bg-slate-800/50 hover:text-teal-400",
                            )}
                            onClick={() => setIsOpen(false)}
                          >
                            {subItem.label}
                          </Link>
                        )),
                      ]
                    ),
                  )}
                  <Link
                    href="/donate"
                    className={cn(
                      "mt-4 px-4 py-3 rounded-lg text-sm font-medium bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/20 text-center",
                      isActive("/donate") && "ring-2 ring-teal-500/50",
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    Donate Now
                  </Link>
                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
