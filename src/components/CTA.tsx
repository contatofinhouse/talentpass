import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-14 sm:py-20">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl rounded-3xl bg-fortune-velvet p-8 sm:p-14 text-center space-y-6 shadow-xl">
          <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
            Leve tranquilidade financeira e cuidado emocional para o seu time hoje.
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-emerald-100 leading-relaxed">
            Cadastro gratuito em 3 minutos, adequação imediata à NR-1 e autonomia real para cada pessoa da equipe.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <Button
              id="cta-bottom-signup-hr"
              size="lg"
              className="w-full sm:w-auto h-12 rounded-full px-7 bg-white text-primary hover:bg-emerald-50 font-semibold"
              onClick={() => navigate("/signup")}
            >
              Cadastrar minha empresa (R$ 0)
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              id="cta-bottom-employee-activate"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto h-12 rounded-full px-7 border-white/30 bg-transparent text-white hover:bg-white/10 font-semibold"
              onClick={() => navigate("/cadastro-colaborador")}
            >
              Sou colaborador(a) • Criar acesso
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;