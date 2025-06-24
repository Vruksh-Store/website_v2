"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, BookOpen, Phone, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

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
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
      >
        <div className="bg-slate-900/95 backdrop-blur-md border-t border-slate-800/50 px-4 py-2">
          <div className="flex items-center justify-around max-w-md mx-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-300 relative",
                    active
                      ? "text-emerald-400"
                      : "text-slate-400 hover:text-emerald-400"
                  )}
                >
                  <div className="relative">
                    <Icon className={cn("h-5 w-5 mb-1")} />
                  </div>
                  <span
                    className={cn(
                      "text-xs font-medium transition-all duration-300",
                      active ? "text-emerald-400" : "text-slate-400"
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

      {/* Floating Donate Button */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.5, type: "spring", bounce: 0.6 }}
        className="fixed bottom-20 right-4 z-50 lg:hidden"
      >
        <Link href="/donate">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative group"
          >
            {/* Animated Background */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 rounded-full blur-sm opacity-75"
            />

            {/* Button */}
            <div className="relative bg-gradient-to-r from-emerald-500 to-teal-500 p-4 rounded-full shadow-lg">
              <Heart className="h-6 w-6 text-white" />

              {/* Pulse Animation */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-emerald-400 rounded-full"
              />
            </div>

            {/* Tooltip */}
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="absolute right-full top-1/2 -translate-y-1/2 mr-3 px-3 py-2 bg-slate-800 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                Donate Now
                <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-slate-800" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </Link>
      </motion.div>

      {/* Bottom Padding for Content */}
      <div className="h-20 lg:hidden" />
    </>
  );
}
