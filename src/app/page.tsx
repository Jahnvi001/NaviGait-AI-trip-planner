import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Features from "@/src/components/Features";
import HowItWorks from "@/src/components/HowItWorks";
import Destinations from "@/src/components/Destination";
import Pricing from "@/src/components/Pricing";
import Footer from "@/src/components/Footer";
import BackToTop from "@/src/components/BackToTop";

export default function Home() {
  return (
    <main className="min-h-screen page-bg" >
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Destinations />
      <Pricing />
      <Footer />
      <BackToTop />
    </main>
  );
}