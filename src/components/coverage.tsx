import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimateIn } from "@/components/animate-in";
import { MapPin, Route, Building2, ArrowRight } from "lucide-react";

const regions = [
  {
    name: "Northeast",
    states: "NY, NJ, PA, CT, MA, ME, NH, VT, RI",
    hub: "Newark, NJ",
  },
  {
    name: "Southeast",
    states: "FL, GA, NC, SC, VA, TN, AL, MS",
    hub: "Atlanta, GA",
  },
  {
    name: "Midwest",
    states: "IL, OH, MI, IN, WI, MN, IA, MO",
    hub: "Chicago, IL",
  },
  {
    name: "Southwest",
    states: "TX, AZ, NM, OK, AR, LA",
    hub: "Dallas, TX",
  },
  {
    name: "West Coast",
    states: "CA, WA, OR, NV, CO, UT",
    hub: "Los Angeles, CA",
  },
  {
    name: "Plains & Mountain",
    states: "KS, NE, SD, ND, MT, WY, ID",
    hub: "Denver, CO",
  },
];

export function Coverage() {
  return (
    <section id="coverage" className="scroll-mt-16 bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Where We Operate
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Coast-to-Coast Coverage
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              With strategic hubs across the country, we provide fast and
              reliable service to all 48 contiguous states.
            </p>
          </div>
        </AnimateIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((region, i) => (
            <AnimateIn key={region.name} from="up" delay={i * 80}>
              <div className="group rounded-xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Route className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground">
                    {region.name}
                  </h3>
                </div>
                <div className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{region.states}</span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">Hub:</span>
                  <Badge variant="outline" className="text-xs">
                    {region.hub}
                  </Badge>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn from="up" delay={200}>
          <div className="relative mt-12 overflow-hidden rounded-2xl">
            <Image
              src="/images/highway.jpg"
              alt="Aerial view of highway interchange"
              width={1200}
              height={400}
              className="h-64 w-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/85" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <p className="text-xl font-semibold text-primary-foreground sm:text-2xl">
                Need cross-border shipping to Canada or Mexico?
              </p>
              <p className="mt-2 max-w-lg text-primary-foreground/80">
                Contact us about our international freight services and customs
                brokerage partnerships.
              </p>
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-6 bg-accent text-accent-foreground hover:bg-accent/90"
                )}
              >
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
