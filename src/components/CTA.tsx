import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, UserPlus } from "lucide-react";

const CTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 sm:py-20 bg-secondary/40">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl rounded-2xl border bg-card p-8 sm:p-12 text-center space-y-6 shadow-sm">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            Pronto para tirar o peso financeiro das costas da sua equipe?
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            Ative o TalentPass hoje a custo zero, fortaleça suas ações de saúde psicológica na nova NR-1 e entregue
            planejamento financeiro de verdade para todos os colaboradores.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              id="cta-bottom-signup-hr"
              size="lg"
              className="w-full sm:w-auto font-semibold"
              onClick={() => navigate("/signup")}
            >
              Cadastrar minha empresa (R$ 0)
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              id="cta-bottom-employee-activate"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto font-semibold"
              onClick={() => navigate("/cadastro-colaborador")}
            >
              <UserPlus className="mr-2 h-4 w-4" />
              Sou colaborador • Criar acesso
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;