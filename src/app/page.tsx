import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Products } from "@/components/home/products";
import { Craft } from "@/components/home/craft";
import { Ritual } from "@/components/home/ritual";
import { Confidence } from "@/components/home/confidence";
import { Faq } from "@/components/home/faq";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#2b1810]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Craft />
        <Ritual />
        <Confidence />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
