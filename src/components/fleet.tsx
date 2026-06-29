import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/animate-in";
import { Weight, Ruler, CheckCircle } from "lucide-react";

const vehicles = [
  {
    name: "Dry Van",
    capacity: "45,000 lbs",
    length: "53 ft",
    image:
      "/images/dry-van.jpg",
    description:
      "Standard enclosed trailers for general freight. Weather-protected and secure for most commodity types.",
    features: ["Air-ride suspension", "Swing or roll-up doors", "GPS tracked"],
    count: "120+",
  },
  {
    name: "Refrigerated (Reefer)",
    capacity: "44,000 lbs",
    length: "53 ft",
    image:
      "/images/reefer.jpg",
    description:
      "Temperature-controlled trailers ranging from -20°F to 70°F. Ideal for food, pharmaceuticals, and temperature-sensitive goods.",
    features: ["Multi-temp zones", "Real-time monitoring", "FSMA compliant"],
    count: "45+",
  },
  {
    name: "Flatbed",
    capacity: "48,000 lbs",
    length: "48–53 ft",
    image:
      "/images/flatbed.jpg",
    description:
      "Open-deck trailers for oversized, heavy, or irregularly shaped freight. Available with tarps and tie-downs.",
    features: ["Step deck available", "Conestoga option", "Permit-ready"],
    count: "60+",
  },
  {
    name: "Straight Truck",
    capacity: "12,000 lbs",
    length: "26 ft",
    image:
      "/images/straight-truck.jpg",
    description:
      "Medium-duty trucks for regional deliveries and last-mile logistics. Lift-gate equipped for easy loading.",
    features: ["Lift gate", "Residential delivery", "Same-day capable"],
    count: "30+",
  },
];

export function Fleet() {
  return (
    <section id="fleet" className="scroll-mt-16 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Our Equipment
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Modern Fleet, Maintained to Perfection
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Our diverse fleet of well-maintained vehicles is equipped with the
              latest technology to handle any freight requirement.
            </p>
          </div>
        </AnimateIn>

        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {vehicles.map((vehicle, i) => (
            <AnimateIn
              key={vehicle.name}
              from={i % 2 === 0 ? "left" : "right"}
              delay={i * 100}
            >
              <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <Badge className="bg-accent text-accent-foreground">
                      {vehicle.count} Units
                    </Badge>
                    <div className="flex items-center gap-1.5 text-xs text-white">
                      <Weight className="h-3.5 w-3.5" />
                      {vehicle.capacity}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-white">
                      <Ruler className="h-3.5 w-3.5" />
                      {vehicle.length}
                    </div>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl">{vehicle.name}</CardTitle>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {vehicle.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {vehicle.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-1.5 text-sm text-muted-foreground"
                      >
                        <CheckCircle className="h-3.5 w-3.5 text-primary" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
