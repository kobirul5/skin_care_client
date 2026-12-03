import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Products } from "@/components/home/products";
import { Craft } from "@/components/home/craft";
import { Ritual } from "@/components/home/ritual";
import { Confidence } from "@/components/home/confidence";
import { Faq } from "@/components/home/faq";
import { StackedSection } from "@/components/home/stacked-section";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#2b1810]">
      <Navbar />
      <main>
        {/* Sticky Hero Layer (remains fixed while About slides up over it) */}
        <StackedSection index={0} isFirst>
          <Hero />
        </StackedSection>

        {/* Incoming About Card + Normal Scroll Flow for All Subsequent Sections */}
        <div className="relative z-10 shadow-[0_-18px_48px_rgba(43,24,16,0.14)]">
          <About />
        </div>
        <div className="relative z-10">
          <Products />
          <Craft />
          <Ritual />
          <Confidence />
          <Faq />
        </div>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
