import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase";
import { Loader2, ShieldCheck } from "lucide-react";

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
        title: "Erro ao fazer login",
        description: error || "Verifique suas credenciais.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    toast({
      title: "Login realizado!",
      description: "Carregando seu ambiente...",
    });

    // Verifica papel para direcionar imediatamente à área certa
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
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md shadow-sm">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold text-primary">talentpass.com.br</span>
          </div>
          <CardTitle className="text-2xl">Acessar Plataforma</CardTitle>
          <CardDescription>
            Entre para acessar seu Planejamento Financeiro (Colaborador) ou o Portal do RH.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com.br"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                required
              />
            </div>

            <Button type="submit" size="lg" className="w-full font-semibold" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Entrando...
                </>
              ) : (
                "Entrar"
              )}
            </Button>

            <div className="space-y-2 pt-2 border-t text-xs text-center">
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/cadastro-colaborador")}
                  className="font-semibold text-primary hover:underline"
                >
                  Sou colaborador (primeiro acesso)
                </button>
                <span>•</span>
                <button
                  type="button"
                  onClick={() => navigate("/signup")}
                  className="font-semibold text-primary hover:underline"
                >
                  Cadastrar empresa (RH)
                </button>
              </div>
              <div className="flex justify-center gap-4 text-muted-foreground pt-1">
                <button type="button" onClick={() => navigate("/resetpassword")} className="hover:text-foreground">
                  Esqueci minha senha
                </button>
                <button type="button" onClick={() => navigate("/")} className="hover:text-foreground">
                  Voltar ao início
                </button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
