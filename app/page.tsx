import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import About from "@/components/About";
import Reputation from "@/components/Reputation";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Nav />
      <Hero />
      <TrustStrip />
      <Services />
      <About />
      <Reputation />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
