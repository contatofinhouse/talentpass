import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase";

const Welcome = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user?.id) return;
    supabase.from("profiles").update({ status: "active" }).eq("id", user.id);
  }, [user?.id]);

  const isEmployee =
    user?.user_metadata?.account_type === "employee" || Boolean(user?.user_metadata?.manager_id);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl bg-fortune-velvet p-7 sm:p-10 text-center space-y-6 shadow-xl text-white">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15">
          <Sparkles className="h-7 w-7 text-emerald-200" />
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            {isEmployee ? "Seu espaço de prosperidade está pronto!" : "Sua empresa já está ativa a Custo R$ 0!"}
          </h1>
          <p className="text-sm text-emerald-100 leading-relaxed">
            {isEmployee
              ? "Descubra seu índice de tranquilidade financeira em menos de 2 minutos, com sigilo total."
              : "Compartilhe o link rápido com sua equipe e baixe o dossiê de saúde emocional (NR-1) sempre que precisar."}
          </p>
        </div>

        <Button
          size="lg"
          className="w-full h-12 rounded-full bg-white text-primary hover:bg-emerald-50 font-semibold"
          onClick={() => navigate(isEmployee ? "/dashboard" : "/manager/dashboard")}
        >
          {isEmployee ? "Começar Meu Plano" : "Abrir Portal do RH"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default Welcome;
