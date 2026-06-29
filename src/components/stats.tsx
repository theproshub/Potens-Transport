"use client";

import { Truck, MapPin, Users, Clock } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";
import { useInView } from "@/hooks/use-in-view";
import { useEffect, useState } from "react";

const stats = [
  { icon: Truck, value: 5000, suffix: "+", label: "Loads Delivered Monthly" },
  { icon: MapPin, value: 48, suffix: "", label: "States Covered" },
  { icon: Users, value: 1200, suffix: "+", label: "Satisfied Clients" },
  { icon: Clock, value: 98.5, suffix: "%", label: "On-Time Delivery Rate" },
];

function AnimatedNumber({
  value,
  suffix,
  active,
}: {
  value: number;
  suffix: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1500;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      current = Math.min(value, increment * step);
      setDisplay(current);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [active, value]);

  const formatted =
    value % 1 !== 0
      ? display.toFixed(1)
      : display.toLocaleString("en-US", { maximumFractionDigits: 0 });

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export function Stats() {
  const { ref, inView } = useInView(0.3);

  return (
    <section id="stats" className="scroll-mt-16 border-b bg-primary py-16">
      <div
        ref={ref}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8"
      >
        {stats.map((stat, i) => (
          <AnimateIn key={stat.label} from="up" delay={i * 100}>
            <div className="flex flex-col items-center text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                <stat.icon className="h-7 w-7 text-accent" />
              </div>
              <p className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  active={inView}
                />
              </p>
              <p className="mt-1 text-sm font-medium text-primary-foreground/70">
                {stat.label}
              </p>
            </div>
          </AnimateIn>
        ))}
      </div>
    </section>
  );
}
