//new

"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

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

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [isAboutHovered, setIsAboutHovered] = React.useState(false);
  const [isDropdownHovered, setIsDropdownHovered] = React.useState(false);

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
    { href: "/programs", label: "Programs" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
    { href: "/donate", label: "Donate" },
  ];

  const aboutDropdownItems = [
    { href: "/about", label: "About Us" },
    { href: "/vision", label: "Our Vision" },
    { href: "/mission", label: "Our Mission" },
    { href: "/on-job-training", label: "On-Job Training" },
  ];

  const isActive = (href: string) => pathname === href;
  const isAboutActive =
    pathname === "/about" ||
    pathname === "/vision" ||
    pathname === "/mission" ||
    pathname === "/on-job-training";

  const showDropdown = isAboutHovered || isDropdownHovered;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "sticky top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b shadow-lg"
          : "bg-white"
      )}
      style={{
        borderColor: scrolled ? COLORS.lightBorder : "transparent",
        backgroundColor: scrolled ? `${COLORS.pureWhite}95` : COLORS.pureWhite,
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="h-auto w-50 transition-transform group-hover:scale-105">
                <Logo />
              </div>
              <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 transition-opacity blur-xl"
                style={{ backgroundColor: COLORS.leafGreen }}
              />
            </div>
            {/* <span
              className="text-xl font-bold hidden sm:block"
              style={{ color: COLORS.deepLeafGreen }}
            >
              Vruksh Special School
            </span> */}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Home Link */}
            <Link
              href="/"
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group",
                isActive("/") ? "text-white" : "text-slate-700 hover:text-white"
              )}
            >
              <span className="relative z-10">Home</span>
              {isActive("/") && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-lg"
                  style={{ backgroundColor: COLORS.deepLeafGreen }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {!isActive("/") && (
                <div
                  className="absolute inset-0 scale-0 group-hover:scale-100 transition-transform origin-center rounded-lg"
                  style={{ backgroundColor: COLORS.deepLeafGreen }}
                />
              )}
            </Link>

            {/* About Dropdown with Hover Support */}
            <div
              className="relative"
              onMouseEnter={() => setIsAboutHovered(true)}
              onMouseLeave={() => setIsAboutHovered(false)}
            >
              <button
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group flex items-center gap-1",
                  isAboutActive || showDropdown
                    ? "text-white"
                    : "text-slate-700 hover:text-white"
                )}
              >
                <span className="relative z-10">About</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 relative z-10 transition-transform duration-200",
                    showDropdown && "rotate-180"
                  )}
                />
                {(isAboutActive || showDropdown) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-lg"
                    style={{ backgroundColor: COLORS.deepLeafGreen }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {!(isAboutActive || showDropdown) && (
                  <div
                    className="absolute inset-0 scale-0 group-hover:scale-100 transition-transform origin-center rounded-lg"
                    style={{ backgroundColor: COLORS.deepLeafGreen }}
                  />
                )}
              </button>

              {/* Dropdown Content */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 min-w-[180px] rounded-lg shadow-xl z-50 overflow-hidden border"
                    style={{
                      backgroundColor: COLORS.pureWhite,
                      borderColor: COLORS.lightBorder,
                    }}
                    onMouseEnter={() => setIsDropdownHovered(true)}
                    onMouseLeave={() => setIsDropdownHovered(false)}
                  >
                    <div className="py-1">
                      {aboutDropdownItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={cn(
                            "block px-4 py-3 text-sm font-medium transition-colors duration-200 relative",
                            isActive(item.href)
                              ? "text-white"
                              : "text-slate-700 hover:text-white"
                          )}
                          onClick={() => {
                            setIsAboutHovered(false);
                            setIsDropdownHovered(false);
                          }}
                        >
                          <span className="relative z-10">{item.label}</span>
                          {isActive(item.href) && (
                            <div
                              className="absolute inset-0"
                              style={{ backgroundColor: COLORS.deepLeafGreen }}
                            />
                          )}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Other Navigation Items */}
            {navItems
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group",
                    isActive(item.href)
                      ? "text-white"
                      : "text-slate-700 hover:text-white"
                  )}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive(item.href) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: COLORS.deepLeafGreen }}
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                  {!isActive(item.href) && (
                    <div
                      className="absolute inset-0 scale-0 group-hover:scale-100 transition-transform origin-center rounded-lg"
                      style={{ backgroundColor: COLORS.deepLeafGreen }}
                    />
                  )}
                </Link>
              ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              asChild
              variant="outline"
              className="border-2 hover:scale-105 transition-transform"
              style={{
                borderColor: COLORS.deepLeafGreen,
                color: COLORS.deepLeafGreen,
                backgroundColor: COLORS.pureWhite,
              }}
            >
              <a
                href="https://vrukshspecialschooldatahub.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Student Login
              </a>
            </Button>
            <Button
              asChild
              className="hover:scale-105 transition-transform"
              style={{
                backgroundColor: COLORS.earthBlue,
                color: COLORS.pureWhite,
              }}
            >
              <a
                href="https://onthejobtraining.vrukshspecialschool.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                Vruksh Store
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden hover:bg-white/10"
            onClick={() => setIsOpen(!isOpen)}
            style={{ color: COLORS.deepLeafGreen }}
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
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t shadow-lg"
            style={{
              backgroundColor: COLORS.pureWhite,
              borderColor: COLORS.lightBorder,
            }}
          >
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col gap-1">
                {/* Mobile Home Link */}
                <Link
                  href="/"
                  className={cn(
                    "block px-4 py-3 text-lg font-medium transition-all duration-300 rounded-lg",
                    isActive("/")
                      ? "text-white"
                      : "text-slate-700 hover:text-white"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="relative z-10">Home</span>
                  {isActive("/") && (
                    <div
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: COLORS.deepLeafGreen }}
                    />
                  )}
                </Link>

                {/* Mobile About Section */}
                <div className="space-y-1">
                  <div
                    className="text-sm px-4 py-2 font-medium"
                    style={{ color: COLORS.deepLeafGreen }}
                  >
                    About
                  </div>
                  {aboutDropdownItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block px-8 py-3 text-base font-medium transition-all duration-300 rounded-lg relative",
                        isActive(item.href)
                          ? "text-white"
                          : "text-slate-700 hover:text-white"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="relative z-10">{item.label}</span>
                      {isActive(item.href) && (
                        <div
                          className="absolute inset-0 rounded-lg"
                          style={{ backgroundColor: COLORS.deepLeafGreen }}
                        />
                      )}
                    </Link>
                  ))}
                </div>

                {/* Other Mobile Navigation Items */}
                {navItems
                  .filter((item) => item.href !== "/")
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block px-4 py-3 text-lg font-medium transition-all duration-300 rounded-lg relative",
                        isActive(item.href)
                          ? "text-white"
                          : "text-slate-700 hover:text-white"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="relative z-10">{item.label}</span>
                      {isActive(item.href) && (
                        <div
                          className="absolute inset-0 rounded-lg"
                          style={{ backgroundColor: COLORS.deepLeafGreen }}
                        />
                      )}
                    </Link>
                  ))}

                {/* Mobile CTA Buttons */}
                <div
                  className="pt-6 space-y-3 border-t mt-3"
                  style={{ borderColor: COLORS.lightBorder }}
                >
                  <Button
                    asChild
                    className="w-full border-2 hover:scale-105 transition-transform"
                    style={{
                      borderColor: COLORS.deepLeafGreen,
                      color: COLORS.deepLeafGreen,
                      backgroundColor: COLORS.pureWhite,
                    }}
                    onClick={() => setIsOpen(false)}
                  >
                    <a
                      href="https://vrukshspecialschooldatahub.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Student Login
                    </a>
                  </Button>
                  <Button
                    asChild
                    className="w-full hover:scale-105 transition-transform"
                    style={{
                      backgroundColor: COLORS.earthBlue,
                      color: COLORS.pureWhite,
                    }}
                    onClick={() => setIsOpen(false)}
                  >
                    <a
                      href="https://onthejobtraining.vrukshspecialschool.org"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Vruksh Store
                    </a>
                  </Button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
