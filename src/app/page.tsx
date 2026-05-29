import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValueProps from "@/components/ValueProps";
import FeaturedListings from "@/components/FeaturedListings";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import FloralBorders from "@/components/FloralBorders";
import Butterflies from "@/components/Butterflies";

export default function Home() {
  return (
    <>
      <Butterflies />
      <Header />
      <main className="flex-1">
        <Hero />

        {/* Cream body framed by decorative floral borders.
            CTA sits outside this wrapper so its background does not
            alter the florals' appearance. */}
        <div className="relative isolate overflow-x-clip bg-eden-cream">
          <FloralBorders />
          <div className="relative z-10">
            <ValueProps />
            <FeaturedListings />
          </div>
        </div>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
