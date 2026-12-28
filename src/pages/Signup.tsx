import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { z } from "zod";
import { Loader2, ShieldCheck, CheckCircle2 } from "lucide-react";

const signupSchema = z.object({
  companyName: z.string().trim().min(2, "Nome da empresa é obrigatório").max(100, "Nome muito longo"),
  managerName: z.string().trim().min(2, "Seu nome é obrigatório").max(100, "Nome muito longo"),
  email: z.string().trim().email("E-mail inválido").max(255, "E-mail muito longo"),
  phone: z.string().trim().min(14, "Telefone inválido").max(15, "Telefone inválido"),
  password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres").max(72, "Senha muito longa"),
  honeypot: z.string().max(0, "Erro de validação"),
});

const Signup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    managerName: "",
    email: "",
    phone: "",
    password: "",
    honeypot: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = signupSchema.safeParse(formData);
    if (!validation.success) {
      toast({
        title: "Verifique os campos",
        description: validation.error.errors[0].message,
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    const { error } = await signUp(formData.email, formData.password, {
      name: formData.managerName,
      company_name: formData.companyName,
      phone: formData.phone,
    });

    if (error) {
      toast({
        title: "Erro no cadastro",
        description: error,
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    toast({
      title: "Empresa cadastrada com sucesso!",
      description: "Seu Portal do RH gratuito já está liberado.",
    });

    navigate("/welcome");
  };

  const formatPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    const match = cleaned.match(/^(\d{0,2})(\d{0,5})(\d{0,4})$/);
    if (match) {
      return [match[1], match[2], match[3]]
        .filter(Boolean)
        .join(" ")
        .replace(/^(\d{2}) /, "($1) ")
        .replace(/ (\d{4})$/, "-$1");
    }
    return value;
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 flex items-center justify-center">
      <Card className="w-full max-w-xl shadow-sm">
        <CardHeader className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <span className="text-sm font-bold text-primary">TalentPass Corporativo</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded bg-accent/15 px-2.5 py-0.5 text-xs font-bold text-accent">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Custo R$ 0 Vitalício
            </span>
          </div>
          <CardTitle className="text-2xl sm:text-3xl">Ativar Benefício na Minha Empresa</CardTitle>
          <CardDescription>
            Libere planejamento financeiro gratuito para seus colaboradores e emita evidências preventivas para a nova
            NR-1 e Lei 14.831/24.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="companyName">Nome da Empresa</Label>
              <Input
                id="companyName"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                placeholder="Ex: Tech Solutions Brasil"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="managerName">Seu Nome (RH / Liderança)</Label>
              <Input
                id="managerName"
                value={formData.managerName}
                onChange={(e) => setFormData({ ...formData, managerName: e.target.value })}
                placeholder="Seu nome completo"
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="email">E-mail Corporativo</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="rh@empresa.com.br"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone">WhatsApp / Telefone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: formatPhone(e.target.value) })}
                  placeholder="(11) 99999-9999"
                  maxLength={15}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Crie sua senha de gestor</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Mínimo 6 caracteres"
                required
              />
            </div>

            <input
              type="text"
              name="website"
              value={formData.honeypot}
              onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
              className="absolute -left-[9999px]"
              tabIndex={-1}
              autoComplete="off"
            />

            <Button type="submit" size="lg" className="w-full font-semibold" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Liberando Portal do RH...
                </>
              ) : (
                "Criar Conta Gratuita da Empresa"
              )}
            </Button>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
              <button
                type="button"
                onClick={() => navigate("/cadastro-colaborador")}
                className="font-medium text-primary hover:underline"
              >
                Sou colaborador (não sou do RH)
              </button>
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-muted-foreground hover:text-foreground"
              >
                Já possui conta? Entrar
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;
