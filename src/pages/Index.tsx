import { HeroSection } from "@/components/HeroSection";
import { QuickOpenSection } from "@/components/QuickOpenSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <QuickOpenSection />
      <HowItWorksSection />
      <FAQSection />
      <Footer />
    </main>
  );
};

export default Index;