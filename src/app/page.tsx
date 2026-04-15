import SequenceScroll from "@/components/SequenceScroll";
import AboutReveal from "@/components/AboutReveal";
import BentoSection from "@/components/BentoSection";
import StatsSection from "@/components/StatsSection";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      {/* 
        Hero Section (Scrollytelling Canvas).
        Takes up multiple viewport heights allowing scroll progress to drive the sequence.
      */}
      <SequenceScroll />

      {/* 
        The rest of the sections roll up over the sticky canvas to seamlessly close it off.
        Negative margin matches the height of the sticky canvas frame (100vh).
      */}
      <div className="relative z-10 flex flex-col bg-[#050505]">
        <AboutReveal />
        <BentoSection />
        <StatsSection />
        <TestimonialSlider />
        <CTASection />
        <Footer />
      </div>
    </main>
  );
}
