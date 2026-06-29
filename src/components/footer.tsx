import { Separator } from "@/components/ui/separator";
import { Truck } from "lucide-react";

const footerLinks = [
  {
    title: "Services",
    links: [
      { label: "Full Truckload", href: "#services" },
      { label: "Less Than Truckload", href: "#services" },
      { label: "Refrigerated", href: "#services" },
      { label: "Flatbed & Oversized", href: "#services" },
      { label: "Expedited Freight", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Our Fleet", href: "#fleet" },
      { label: "Coverage Area", href: "#coverage" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Careers", href: "#" },
      { label: "Safety Record", href: "#" },
      { label: "Insurance & Compliance", href: "#" },
      { label: "MC & DOT Info", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#" className="flex items-center gap-2">
              <Truck className="h-7 w-7 text-accent" />
              <span className="text-xl font-bold">Potens Transport</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              Reliable trucking and logistics solutions serving all 48
              contiguous states. Your freight, our priority.
            </p>
            <div className="mt-6 flex gap-4 text-primary-foreground/50">
              <p className="text-xs">DOT# 1234567</p>
              <p className="text-xs">MC# 987654</p>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-10 bg-primary-foreground/10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-primary-foreground/50">
            &copy; {new Date().getFullYear()} Potens Transport LLC. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm text-primary-foreground/50 transition-colors hover:text-primary-foreground"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-primary-foreground/50 transition-colors hover:text-primary-foreground"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-sm text-primary-foreground/50 transition-colors hover:text-primary-foreground"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
