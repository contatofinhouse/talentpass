import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VideoShowcase from "@/components/VideoShowcase";
import Benefits from "@/components/Benefits";
import ScreensShowcase from "@/components/ScreensShowcase";
import Categories from "@/components/Categories";
import Pricing from "@/components/Pricing";
import FaqSection from "@/components/FaqSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SeoHead from "@/components/SeoHead";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <SeoHead
        title="TalentPass | Benefício Corporativo de Saúde Financeira, Previdência & Adequação NR-1 para RH"
        description="Plataforma B2B de bem-estar financeiro, previdência privada e adequação à nova NR-1 (Lei 14.831/24) para Recursos Humanos. Sigilo 100% LGPD, redução de turnover e custo zero para a empresa."
        canonicalPath="/"
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <VideoShowcase />
        <Benefits />
        <ScreensShowcase />
        <Categories />
        <Pricing />
        <FaqSection />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;