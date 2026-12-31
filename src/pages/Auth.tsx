import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase";
import { Loader2, ShieldCheck } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import SeoHead from "@/components/SeoHead";

const Auth = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await signIn(formData.email, formData.password);

    if (error || !data?.user) {
      toast({
        title: "Verifique seus dados",
        description: error || "E-mail ou senha incorretos.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    const userId = data.user.id;
    const metaType = data.user.user_metadata?.account_type;
    const hasInviteManager = Boolean(data.user.user_metadata?.manager_id);

    try {
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId);

      const roleList = (roles || []).map((r) => r.role);
      if (roleList.includes("admin")) {
        navigate("/admin/leads");
        return;
      }
      if (roleList.includes("employee") || metaType === "employee" || hasInviteManager) {
        navigate("/dashboard");
        return;
      }
    } catch {
      if (metaType === "employee" || hasInviteManager) {
        navigate("/dashboard");
        return;
      }
    }

    navigate("/manager/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-10 px-4">
      <SeoHead
        title="Acesso Seguro ao Portal | TalentPass"
        description="Acesso autenticado via HTTPS/TLS 1.3 ao Plano Financeiro Pessoal ou Portal Corporativo de RH do TalentPass (Finhouse CNPJ 60.806.192/0001-50)."
        canonicalPath="/login"
        noindex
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
          <h1 className="font-display text-2xl sm:text-3xl font-bold pt-1">Que bom ter você aqui</h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Acesse seu Plano Financeiro Pessoal ou o Portal do RH.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-xs font-semibold">
              Seu e-mail
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="voce@email.com.br"
              className="rounded-xl h-11"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-xs font-semibold">
              Senha
            </Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
              className="rounded-xl h-11"
              required
            />
          </div>

          <Button type="submit" size="lg" className="w-full h-12 rounded-full font-semibold" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Entrando...
              </>
            ) : (
              "Entrar"
            )}
          </Button>

          <div className="space-y-2.5 pt-3 border-t text-xs text-center">
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/cadastro-colaborador")}
                className="font-semibold text-primary hover:underline"
              >
                Sou colaborador(a) (1º acesso)
              </button>
              <span className="text-muted-foreground">•</span>
              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="font-semibold text-primary hover:underline"
              >
                Ativar empresa (RH)
              </button>
            </div>
            <div className="flex justify-center gap-4 text-muted-foreground">
              <button type="button" onClick={() => navigate("/resetpassword")} className="hover:text-foreground">
                Esqueci a senha
              </button>
              <button type="button" onClick={() => navigate("/")} className="hover:text-foreground">
                Início
              </button>
            </div>
            <div className="pt-2 flex flex-col items-center gap-1 text-[11px] text-muted-foreground">
              <Link to="/seguranca" className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
                <ShieldCheck className="h-3.5 w-3.5" />
                Conexão Criptografada TLS 1.3 • Sigilo LGPD
              </Link>
              <span>Finhouse • CNPJ 60.806.192/0001-50</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Auth;
