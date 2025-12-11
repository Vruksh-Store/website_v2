import type React from "react";
import "@/app/globals.css";
import { Mona_Sans as FontSans } from "next/font/google";
import { cn } from "@/lib/utils";

import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: {
    default: "Vruksh Special School",
    template: "%s | Vruksh Special School",
  },
  description: "Nurturing special abilities with care and compassion",
  keywords: [
    "special education",
    "special needs",
    "school",
    "education",
    "therapy",
    "inclusive education",
    "disability support",
    "learning differences",
    "child development",
    "specialized programs",
    "individualized education",
    "support services",
    "Vruksh Special School",
  ],
  authors: [
    {
      name: "Vruksh Special School",
      url: "https://vrukshspecialschool.org",
    },
  ],
  creator: "Vruksh Special School",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <div className="flex-1">{children}</div>
            <SiteFooter />
            <MobileBottomNav />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

import "./globals.css";
