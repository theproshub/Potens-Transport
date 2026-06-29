import Image from "next/image";
import { Shield, TrendingUp, Handshake } from "lucide-react";
import { AnimateIn } from "@/components/animate-in";

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description:
      "Every driver is DOT-certified and our fleet meets the highest safety standards. Your cargo is fully insured from pickup to delivery.",
  },
  {
    icon: TrendingUp,
    title: "Efficiency Driven",
    description:
      "Real-time GPS tracking, optimized routing, and streamlined operations ensure your freight arrives on schedule, every time.",
  },
  {
    icon: Handshake,
    title: "Customer Focused",
    description:
      "A dedicated account manager for every client. We build long-term partnerships, not one-off transactions.",
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-16 overflow-hidden py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimateIn from="left">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/warehouse.jpg"
                  alt="Warehouse logistics operations"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-xl border-4 border-background bg-primary p-6 text-primary-foreground shadow-xl sm:block">
                <p className="text-3xl font-bold">15+</p>
                <p className="text-sm text-primary-foreground/80">
                  Years of Excellence
                </p>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn from="right">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Who We Are
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Built on Reliability,
                <br />
                Powered by People
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Potens Transport has been a trusted name in freight and logistics
                for over fifteen years. We combine deep industry expertise with
                modern technology to move your goods across the country with
                confidence.
              </p>
              <div className="mt-8 space-y-6">
                {values.map((value) => (
                  <div key={value.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {value.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {value.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
