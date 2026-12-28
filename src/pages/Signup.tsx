import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { z } from "zod";
import { Loader2, Sparkles, Check } from "lucide-react";

const signupSchema = z.object({
  companyName: z.string().trim().min(2, "Informe o nome da empresa").max(100),
  managerName: z.string().trim().min(2, "Informe seu nome").max(100),
  email: z.string().trim().email("Informe um e-mail válido").max(255),
  phone: z.string().trim().min(14, "Informe um WhatsApp válido").max(15),
  password: z.string().min(6, "A senha deve ter ao menos 6 caracteres").max(72),
  honeypot: z.string().max(0),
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
        title: "Quase lá",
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
      toast({ title: "Não foi possível concluir", description: error, variant: "destructive" });
      setLoading(false);
      return;
    }

    toast({ title: "Parceria ativada!", description: "Seu Portal do RH gratuito está liberado." });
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
    <div className="min-h-screen bg-background py-10 px-4 flex items-center justify-center">
      <div className="w-full max-w-lg rounded-3xl border bg-card p-6 sm:p-9 shadow-sm space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-left"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-display text-lg font-bold">talentpass</span>
            </button>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
              <Check className="h-3.5 w-3.5" />
              Custo R$ 0
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold pt-2">
            Leve saúde financeira e leveza emocional para sua empresa
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Ative em 2 minutos, sem cartão e com dossiê de saúde mental (NR-1) incluso.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="companyName" className="text-xs font-semibold">
              Nome da Empresa
            </Label>
            <Input
              id="companyName"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              placeholder="Ex: Aurora Cosméticos"
              className="rounded-xl h-11"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="managerName" className="text-xs font-semibold">
              Seu Nome (RH / Gestão)
            </Label>
            <Input
              id="managerName"
              value={formData.managerName}
              onChange={(e) => setFormData({ ...formData, managerName: e.target.value })}
              placeholder="Seu nome completo"
              className="rounded-xl h-11"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold">
                E-mail Corporativo
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="voce@empresa.com.br"
                className="rounded-xl h-11"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone" className="text-xs font-semibold">
                WhatsApp
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: formatPhone(e.target.value) })}
                placeholder="(11) 99999-9999"
                maxLength={15}
                className="rounded-xl h-11"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-xs font-semibold">
              Crie uma senha
            </Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Mínimo 6 caracteres"
              className="rounded-xl h-11"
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

          <Button type="submit" size="lg" className="w-full h-12 rounded-full font-semibold" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Liberando Portal do RH...
              </>
            ) : (
              "Ativar Benefício Gratuito"
            )}
          </Button>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
            <button
              type="button"
              onClick={() => navigate("/cadastro-colaborador")}
              className="font-semibold text-primary hover:underline"
            >
              Sou colaboradora (ativar meu plano)
            </button>
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-muted-foreground hover:text-foreground"
            >
              Já tenho conta • Entrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
