import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Fleet } from "@/components/fleet";
import { Coverage } from "@/components/coverage";
import { Stats } from "@/components/stats";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Fleet />
        <Coverage />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
