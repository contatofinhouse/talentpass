import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ShieldCheck, Lock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase";

const EmployeeSelfSignup = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();

  const companyFromLink = searchParams.get("empresa") || "";
  const managerFromLink = searchParams.get("gestor") || "";

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    companyName: companyFromLink,
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || form.password.length < 6) {
      toast({
        title: "Verifique os dados",
        description: "Preencha nome, e-mail e uma senha de no mínimo 6 caracteres.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    const metadata: Record<string, string> = {
      name: form.name.trim(),
      company_name: form.companyName.trim() || "Empresa Parceira",
      account_type: "employee",
    };
    if (managerFromLink) {
      metadata.manager_id = managerFromLink;
    }

    const { data, error } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        data: metadata,
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    setLoading(false);

    if (error) {
      toast({
        title: "Não foi possível criar o acesso",
        description: error.message.includes("already registered")
          ? "Este e-mail já possui conta. Faça login para acessar seu plano."
          : error.message,
        variant: "destructive",
      });
      return;
    }

    // Se o Supabase já retornar sessão ativa, direciona direto ao app do colaborador
    if (data.session) {
      toast({
        title: "Benefício ativado!",
        description: "Bem-vindo ao seu Planejamento Financeiro confidencial.",
      });
      navigate("/dashboard");
    } else {
      toast({
        title: "Quase lá! Confirme seu e-mail",
        description: "Enviamos um link de confirmação para liberar seu acesso seguro.",
      });
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md shadow-sm">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold text-primary">TalentPass • Acesso do Colaborador</span>
          </div>
          <CardTitle className="text-2xl">Ativar Meu Benefício Gratuito</CardTitle>
          <CardDescription>
            Crie seu acesso individual para realizar seu Raio-X Financeiro com 100% de sigilo (LGPD).
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="emp-signup-name">Seu nome completo</Label>
              <Input
                id="emp-signup-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ex: Mariana Costa"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="emp-signup-company">Empresa onde trabalha</Label>
              <Input
                id="emp-signup-company"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                placeholder="Ex: Acme Tecnologia"
                readOnly={Boolean(companyFromLink)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="emp-signup-email">Seu e-mail</Label>
              <Input
                id="emp-signup-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="voce@empresa.com.br"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="emp-signup-password">Crie uma senha privada</Label>
              <Input
                id="emp-signup-password"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Mínimo 6 caracteres"
                required
              />
            </div>

            <div className="flex items-start gap-2 rounded-lg bg-secondary/60 p-3 text-xs text-muted-foreground">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
              <span>Nenhum dado financeiro inserido na plataforma é visível para o RH da sua empresa.</span>
            </div>

            <Button type="submit" size="lg" className="w-full font-semibold" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Ativando benefício...
                </>
              ) : (
                "Ativar meu plano financeiro (R$ 0)"
              )}
            </Button>

            <div className="flex justify-between pt-2 text-xs">
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="font-medium text-primary hover:underline"
              >
                Já tenho conta • Entrar
              </button>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-muted-foreground hover:text-foreground"
              >
                Voltar ao site
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmployeeSelfSignup;
