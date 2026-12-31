import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import SeoHead from "@/components/SeoHead";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <>
      <SeoHead
        title="Página não encontrada (404) | TalentPass"
        description="A página solicitada não foi encontrada no portal TalentPass."
        noindex
      />
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-16 text-center">
        <div className="mx-auto max-w-md rounded-3xl border border-border/80 bg-card p-8 shadow-sm space-y-5">
          <div className="flex justify-center">
            <BrandLogo size="md" />
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
            <span>Código 404</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
            Esta página não foi encontrada
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            O endereço acessado pode ter mudado ou não existe. Volte para a página principal do TalentPass ou acesse
            nossa Central de Segurança.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link to="/" className="w-full sm:w-auto">
              <Button className="w-full rounded-full px-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar ao Início
              </Button>
            </Link>
            <Link to="/seguranca" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full rounded-full px-5">
                <ShieldCheck className="mr-1.5 h-4 w-4 text-primary" />
                Segurança &amp; LGPD
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
