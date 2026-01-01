"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, BookOpen, Phone, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// Color palette constants - matching SiteHeader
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

export function MobileBottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/about", label: "About", icon: User },
    { href: "/programs", label: "Programs", icon: BookOpen },
    { href: "/contact", label: "Contact", icon: Phone },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* Bottom Navigation Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
      >
        {/* Main navigation bar with white background */}
        <div
          className="px-4 py-3 border-t"
          style={{
            backgroundColor: COLORS.pureWhite,
            borderColor: COLORS.lightBorder,
          }}
        >
          <div className="flex items-center justify-around max-w-md mx-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-200 relative group",
                    active ? "text-white" : "text-slate-700 hover:text-white"
                  )}
                >
                  {/* Background for active/hover state */}
                  {active && (
                    <motion.div
                      layoutId="mobile-nav-active"
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: COLORS.deepLeafGreen }}
                      transition={{ type: "spring", bounce: 0.2 }}
                    />
                  )}

                  {/* Hover background */}
                  {!active && (
                    <div
                      className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ backgroundColor: COLORS.deepLeafGreen }}
                    />
                  )}

                  <div className="relative z-10">
                    <Icon
                      className={cn(
                        "h-4 w-4 mb-1 transition-transform duration-200",
                        active && "scale-110"
                      )}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-xs font-medium transition-all duration-200 relative z-10",
                      active
                        ? "text-white"
                        : "text-slate-700 group-hover:text-white"
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Floating Donate Button - Updated with theme colors */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.5, type: "spring", bounce: 0.6 }}
        className="fixed bottom-21 right-4 z-39 lg:hidden"
      >
        <Link href="/donate">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative group"
          >
            {/* Animated Background - using earthBlue gradient */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full blur-sm opacity-75"
              style={{
                background: `linear-gradient(to right, ${COLORS.earthBlue}, ${COLORS.oceanBlue})`,
              }}
            />

            {/* Button with earthBlue color */}
            <div
              className="relative p-3 rounded-full shadow-lg"
              style={{
                background: `linear-gradient(to right, ${COLORS.earthBlue}, ${COLORS.oceanBlue})`,
                boxShadow: `0 4px 12px rgba(${parseInt(
                  COLORS.earthBlue.slice(1, 3),
                  16
                )}, ${parseInt(COLORS.earthBlue.slice(3, 5), 16)}, ${parseInt(
                  COLORS.earthBlue.slice(5, 7),
                  16
                )}, 0.3)`,
              }}
            >
              <Heart className="h-5 w-5 text-white" />

              {/* Pulse Animation */}
              <motion.div
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.4, 0, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: COLORS.earthBlue }}
              />
            </div>

            {/* Tooltip */}
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="absolute right-full top-1/2 -translate-y-1/2 mr-3 px-3 py-2 text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  backgroundColor: COLORS.deepLeafGreen,
                  color: COLORS.pureWhite,
                }}
              >
                Donate Now
                <div
                  className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent"
                  style={{ borderLeftColor: COLORS.deepLeafGreen }}
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </Link>
      </motion.div>

      {/* Bottom Padding for Content */}
      <div className="h-24 lg:hidden" />
    </>
  );
}
