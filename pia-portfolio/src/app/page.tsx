import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ParallaxShowcase } from "@/components/parallax-showcase";
import { WorkSection } from "@/components/work-section";
import { About } from "@/components/about";
import { Capabilities } from "@/components/capabilities";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ParallaxShowcase />
        <WorkSection />
        <About />
        <Capabilities />
      </main>
      <Footer />
    </>
  );
}
