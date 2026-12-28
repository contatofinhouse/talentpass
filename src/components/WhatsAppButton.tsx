import { MessageCircle } from "lucide-react";
import { FINHOUSE_WHATSAPP } from "@/data/financialProducts";

const WhatsAppButton = () => {
  const message =
    "Olá! Quero saber mais sobre o benefício gratuito de Planejamento Financeiro e adequação à NR-1 do TalentPass.";
  const whatsappUrl = `https://wa.me/${FINHOUSE_WHATSAPP}?text=${encodeURIComponent(message)}`;

  return (
    <a
      id="floating-whatsapp-btn"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="no-print fixed bottom-6 right-6 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] p-3.5 text-white shadow-lg transition-transform hover:scale-105 hover:shadow-xl"
      aria-label="Falar com especialista via WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
};

export default WhatsAppButton;
