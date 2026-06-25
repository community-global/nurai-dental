import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import WhatsAppFAB from "@/components/ui/WhatsAppFAB";
import HeroSection from "@/components/sections/HeroSection";
import WhySection from "@/components/sections/WhySection";
import ServicesSection from "@/components/sections/ServicesSection";
import PricingSection from "@/components/sections/PricingSection";
import ProcessSection from "@/components/sections/ProcessSection";
import GallerySection from "@/components/sections/GallerySection";
import BeforeAfterSection from "@/components/sections/BeforeAfterSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import AppointmentSection from "@/components/sections/AppointmentSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhySection />
        <ServicesSection />
        <PricingSection />
        <ProcessSection />
        <GallerySection />
        <BeforeAfterSection />
        <ReviewsSection />
        <FAQSection />
        <AppointmentSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFAB />
      <MobileBottomNav />
    </>
  );
}
