"use client";

import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, Phone, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Fleet of trucks on highway at sunset"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />

      <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p
            className={cn(
              "mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent transition-all duration-700",
              loaded
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            )}
          >
            Trusted Nationwide Carrier
          </p>
          <h1
            className={cn(
              "text-4xl font-bold leading-[1.1] tracking-tight text-primary-foreground transition-all delay-150 duration-700 sm:text-5xl lg:text-6xl",
              loaded
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            )}
          >
            Moving Freight{" "}
            <span className="text-accent">Safely</span> &{" "}
            <span className="text-accent">On Time</span>
          </h1>
          <p
            className={cn(
              "mt-6 max-w-lg text-lg leading-relaxed text-primary-foreground/80 transition-all delay-300 duration-700",
              loaded
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            )}
          >
            Potens Transport delivers reliable trucking and logistics solutions
            for businesses of all sizes. From full truckload to specialized
            freight, we keep your supply chain moving.
          </p>
          <div
            className={cn(
              "mt-10 flex flex-col gap-4 transition-all delay-500 duration-700 sm:flex-row",
              loaded
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            )}
          >
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-accent px-6 py-3 text-base text-accent-foreground shadow-lg hover:bg-accent/90 hover:shadow-xl"
              )}
            >
              Request a Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="tel:+18001234567"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-base font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              <Phone className="h-4 w-4" />
              (800) 123-4567
            </a>
          </div>
        </div>
      </div>

      <a
        href="#stats"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/60 transition-colors hover:text-white"
      >
        <ChevronDown className="h-8 w-8" />
      </a>
    </section>
  );
}
