import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/animate-in";
import {
  Package,
  Warehouse,
  Snowflake,
  Container,
  Zap,
  FileText,
} from "lucide-react";

const services = [
  {
    icon: Package,
    title: "Full Truckload (FTL)",
    description:
      "Dedicated truck capacity for large shipments. Direct point-to-point delivery with no stops in between for maximum speed and security.",
    badge: "Most Popular",
  },
  {
    icon: Warehouse,
    title: "Less Than Truckload (LTL)",
    description:
      "Cost-effective shipping for smaller loads. We consolidate shipments to optimize routes and save you money without sacrificing reliability.",
    badge: null,
  },
  {
    icon: Snowflake,
    title: "Refrigerated Transport",
    description:
      "Temperature-controlled shipping for perishable goods. Our reefer fleet maintains precise conditions from origin to destination.",
    badge: "Specialized",
  },
  {
    icon: Container,
    title: "Flatbed & Oversized",
    description:
      "Heavy haul and oversized load specialists. We handle permits, route planning, and escort services for your most challenging shipments.",
    badge: null,
  },
  {
    icon: Zap,
    title: "Expedited Freight",
    description:
      "Time-critical deliveries that can't wait. Dedicated team drivers and priority routing ensure the fastest possible transit times.",
    badge: "Rush",
  },
  {
    icon: FileText,
    title: "Freight Brokerage",
    description:
      "Access our extensive carrier network for competitive rates. Full visibility, insurance, and support on every brokered load.",
    badge: null,
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              What We Offer
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Comprehensive Transportation Solutions
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              From standard freight to specialized hauling, we have the
              equipment, expertise, and network to move any load across the
              country.
            </p>
          </div>
        </AnimateIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <AnimateIn key={service.title} from="up" delay={i * 80}>
              <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    {service.badge && (
                      <Badge className="bg-accent/10 text-accent">
                        {service.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="mt-4 text-lg">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
