import DiscountTopbar from "~/components/landing/discount-topbar";
import Navbar from "~/components/landing/navbar";
import Hero from "~/components/landing/hero";
import FeaturesSection from "~/components/landing/features-section";
import Stats from "~/components/landing/stats";
import Testimonials from "~/components/landing/testimonials";
import Pricing from "~/components/landing/pricing";
import Faq from "~/components/landing/faq";
import CtaSection from "~/components/landing/cta-section";
import Footer from "~/components/landing/footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-dvh">
      <DiscountTopbar />
      <Navbar />
      <Hero />
      <Testimonials />
      <FeaturesSection />
      <Stats />
      <Pricing />
      <Faq />
      <CtaSection />
      <Footer />
    </main>
  );
}
