import HeroBanner from "@/components/HeroBanner";
import AboutUs from "@/components/AboutUs";
import StatsCounter from "@/components/StatsCounter";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import BlogSection from "@/components/BlogSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <HeroBanner />
      <AboutUs />
      <StatsCounter />
      <ServicesSection />
      <WhyChooseUs />
      <Testimonials />
      <BlogSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}