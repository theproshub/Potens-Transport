import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { AnimateIn } from "@/components/animate-in";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "James Whitfield",
    role: "VP of Supply Chain",
    company: "NovaTech Manufacturing",
    content:
      "Potens Transport has been our primary carrier for three years. Their on-time rate is consistently above 98%, and their communication is best-in-class. We've never had a damaged shipment.",
    rating: 5,
  },
  {
    name: "Maria Santos",
    role: "Logistics Director",
    company: "FreshHarvest Foods",
    content:
      "We switched to Potens for our reefer needs and the difference was immediate. Real-time temperature monitoring gave us peace of mind, and their drivers understand the urgency of perishable freight.",
    rating: 5,
  },
  {
    name: "Robert Chen",
    role: "Operations Manager",
    company: "BuildRight Construction",
    content:
      "Their flatbed division handled our oversized steel deliveries flawlessly. Permits, escorts, route planning — they took care of everything. A true partner for heavy haul.",
    rating: 5,
  },
  {
    name: "Angela Rivera",
    role: "Procurement Lead",
    company: "MedLine Distributors",
    content:
      "Fast, reliable, and always professional. Potens has been instrumental in keeping our pharmaceutical supply chain running smoothly, especially during peak seasons.",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: rating }, (_, i) => (
        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-16 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Client Testimonials
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Trusted by Leading Companies
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Don&apos;t take our word for it — hear from the businesses that
              rely on us to move their freight every day.
            </p>
          </div>
        </AnimateIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {testimonials.map((testimonial, i) => (
            <AnimateIn
              key={testimonial.name}
              from={i % 2 === 0 ? "left" : "right"}
              delay={i * 100}
            >
              <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <StarRating rating={testimonial.rating} />
                    <Quote className="h-8 w-8 text-primary/10 transition-colors group-hover:text-primary/20" />
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between">
                  <blockquote className="text-sm leading-relaxed text-muted-foreground">
                    &ldquo;{testimonial.content}&rdquo;
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t pt-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-card-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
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
