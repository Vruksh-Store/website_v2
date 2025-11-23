import type React from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  heading: string;
  subheading?: string;
  gradient?: boolean;
}

export function PageHeader({
  heading,
  subheading,
  gradient = false,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center text-center",
        className
      )}
      {...props}
    >
      <h1
        className={cn(
          "text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl",
          gradient &&
            "bg-gradient-to-r from-primary to-teal-400 bg-clip-text text-transparent"
        )}
      >
        {heading}
      </h1>
      {subheading && (
        <p className="mt-4 max-w-3xl text-muted-foreground md:text-xl">
          {subheading}
        </p>
      )}
      <div className="mt-6 w-20 h-1 bg-primary"></div>
    </div>
  );
}
