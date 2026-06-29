"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AnimateIn } from "@/components/animate-in";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(800) 123-4567",
    href: "tel:+18001234567",
    detail: "24/7 dispatch line",
  },
  {
    icon: Mail,
    label: "Email",
    value: "dispatch@potenstransport.com",
    href: "mailto:dispatch@potenstransport.com",
    detail: "Response within 2 hours",
  },
  {
    icon: MapPin,
    label: "Headquarters",
    value: "1200 Logistics Blvd, Dallas, TX 75201",
    href: null,
    detail: "Corporate office",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "24/7 Dispatch Available",
    href: null,
    detail: "Office: Mon–Fri 8AM–6PM CT",
  },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="scroll-mt-16 relative overflow-hidden py-20 lg:py-28">
      <div className="absolute inset-0">
        <Image
          src="/images/contact-bg.jpg"
          alt="Highway at dusk"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Get In Touch
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Request a Free Quote
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/80">
              Tell us about your shipping needs and we&apos;ll get back to you
              with a competitive rate within 2 hours.
            </p>
          </div>
        </AnimateIn>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <AnimateIn from="left" className="lg:col-span-3">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle>Send Us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and our team will respond promptly.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <div className="flex flex-col items-center py-8 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                      <Send className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">
                      Quote Request Sent!
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Our team will review your request and get back to you
                      within 2 hours.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Request
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <div className="space-y-2">
                      <label
                        htmlFor="firstName"
                        className="text-sm font-medium"
                      >
                        First Name
                      </label>
                      <Input id="firstName" placeholder="John" required />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="lastName"
                        className="text-sm font-medium"
                      >
                        Last Name
                      </label>
                      <Input id="lastName" placeholder="Doe" required />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        Phone
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <label htmlFor="company" className="text-sm font-medium">
                        Company
                      </label>
                      <Input id="company" placeholder="Your company name" />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Shipment Details
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your freight: origin, destination, commodity type, weight, and any special requirements..."
                        rows={4}
                        required
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
                      >
                        <Send className="mr-2 h-4 w-4" />
                        Submit Quote Request
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </AnimateIn>

          <AnimateIn from="right" className="lg:col-span-2">
            <div className="flex flex-col gap-4">
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="group flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all hover:bg-white/10"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/20">
                    <info.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary-foreground">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm text-primary-foreground/80">
                        {info.value}
                      </p>
                    )}
                    <p className="mt-0.5 text-xs text-primary-foreground/50">
                      {info.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
