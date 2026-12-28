import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, FileCheck2, Users } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase";

const Welcome = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user?.id) return;
    // Ativa automaticamente o perfil gratuito do RH (modelo Custo Zero)
    supabase.from("profiles").update({ status: "active" }).eq("id", user.id);
  }, [user?.id]);

  const isEmployee =
    user?.user_metadata?.account_type === "employee" || Boolean(user?.user_metadata?.manager_id);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-xl shadow-sm border-2 border-primary/20">
        <CardHeader className="text-center space-y-3 pb-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <CardTitle className="text-2xl sm:text-3xl font-extrabold">
            {isEmployee ? "Seu Benefício Financeiro Está Ativo!" : "Parceria Corporativa Ativada (Custo R$ 0)!"}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-5 text-center">
          {isEmployee ? (
            <>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Realize agora seu Raio-X Financeiro confidencial em 2 minutos para organizar seu salário e destravar
                condições corporativas exclusivas.
              </p>
              <Button size="lg" className="w-full font-semibold" onClick={() => navigate("/dashboard")}>
                Acessar Meu Planejamento Financeiro
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-left">
                <div className="rounded-lg border bg-secondary/40 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                    <Users className="h-4 w-4" />
                    Passo 1: Liberar Equipe
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Copie o link exclusivo da empresa ou suba a planilha CSV de colaboradores elegíveis.
                  </p>
                </div>
                <div className="rounded-lg border bg-secondary/40 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-accent">
                    <FileCheck2 className="h-4 w-4" />
                    Passo 2: Evidência NR-1
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Emita o relatório institucional de prevenção ao estresse financeiro para o PGR.
                  </p>
                </div>
              </div>

              <Button size="lg" className="w-full font-semibold" onClick={() => navigate("/manager/dashboard")}>
                Abrir Portal do RH Gratuito
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Welcome;
