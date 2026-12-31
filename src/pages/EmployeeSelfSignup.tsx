import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Lock, Loader2 } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase";
import SeoHead from "@/components/SeoHead";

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
        title: "Verifique os campos",
        description: "Preencha seu nome, e-mail e uma senha de ao menos 6 caracteres.",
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
          ? "Este e-mail já possui conta. Entre com sua senha."
          : error.message,
        variant: "destructive",
      });
      return;
    }

    if (data.session) {
      toast({
        title: "Bem-vindo(a) ao seu espaço!",
        description: "Seu planejamento financeiro gratuito já está pronto.",
      });
      navigate("/dashboard");
    } else {
      toast({
        title: "Confirme seu e-mail",
        description: "Enviamos um link rápido para ativar seu acesso seguro.",
      });
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-10 px-4">
      <SeoHead
        title="Ativar Benefício Gratuito de Saúde Financeira | TalentPass"
        description="Ative gratuitamente seu plano individual e 100% sigiloso (LGPD) de planejamento financeiro e educação previdenciária pelo TalentPass."
        canonicalPath="/cadastro-colaborador"
      />
      <div className="w-full max-w-md rounded-3xl border bg-card p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center text-left"
          >
            <BrandLogo size="sm" />
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-bold pt-1">
            Ativar Meu Plano de Prosperidade
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Seu espaço gratuito e confidencial para organizar suas finanças com leveza.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="emp-signup-name" className="text-xs font-semibold">
              Seu nome
            </Label>
            <Input
              id="emp-signup-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ex: Mariana Costa"
              className="rounded-xl h-11"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="emp-signup-company" className="text-xs font-semibold">
              Empresa onde trabalha
            </Label>
            <Input
              id="emp-signup-company"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              placeholder="Nome da empresa"
              readOnly={Boolean(companyFromLink)}
              className="rounded-xl h-11"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="emp-signup-email" className="text-xs font-semibold">
              Seu e-mail
            </Label>
            <Input
              id="emp-signup-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="voce@email.com.br"
              className="rounded-xl h-11"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="emp-signup-password" className="text-xs font-semibold">
              Senha privada
            </Label>
            <Input
              id="emp-signup-password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Mínimo 6 caracteres"
              className="rounded-xl h-11"
              required
            />
          </div>

          <div className="flex items-start gap-2 rounded-2xl bg-secondary/70 p-3 text-xs text-secondary-foreground">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <span>Sigilo total (LGPD): o RH da sua empresa nunca vê seus dados financeiros.</span>
          </div>

          <Button type="submit" size="lg" className="w-full h-12 rounded-full font-semibold" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Preparando seu espaço...
              </>
            ) : (
              "Entrar no Meu Plano (R$ 0)"
            )}
          </Button>

          <div className="flex justify-between pt-1 text-xs">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="font-semibold text-primary hover:underline"
            >
              Já tenho conta
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-muted-foreground hover:text-foreground"
            >
              Voltar ao início
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeSelfSignup;
