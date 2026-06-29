"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

type Direction = "up" | "left" | "right" | "none";

export function AnimateIn({
  children,
  className,
  from = "up",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  from?: Direction;
  delay?: number;
}) {
  const { ref, inView } = useInView(0.1);

  const translateMap: Record<Direction, string> = {
    up: "translate-y-8",
    left: "-translate-x-8",
    right: "translate-x-8",
    none: "",
  };

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        inView
          ? "opacity-100 translate-x-0 translate-y-0"
          : `opacity-0 ${translateMap[from]}`,
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
