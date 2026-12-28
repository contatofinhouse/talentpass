import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border/70 bg-card">
      <div className="container mx-auto py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight">talentpass</span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Prosperidade financeira e saúde emocional para empresas modernas. Adequação à NR-1 e Lei 14.831/24 a custo
              zero para o RH.
            </p>
            <p className="text-xs text-muted-foreground">CNPJ: 60.806.192/0001-50</p>
          </div>

          <div>
            <h3 className="font-sans mb-3 text-xs font-bold uppercase tracking-wider text-foreground">
              Para o RH
            </h3>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li>
                <Link to="/signup" className="hover:text-primary">
                  Ativar na Empresa (R$ 0)
                </Link>
              </li>
              <li>
                <Link to="/demo" className="hover:text-primary">
                  Experimentar Demo Interativa
                </Link>
              </li>
              <li>
                <a href="/#nr1-saude-mental" className="hover:text-primary">
                  Saúde Mental &amp; NR-1
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans mb-3 text-xs font-bold uppercase tracking-wider text-foreground">
              Para Você
            </h3>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li>
                <Link to="/login" className="hover:text-primary">
                  Entrar no Meu Plano
                </Link>
              </li>
              <li>
                <Link to="/cadastro-colaborador" className="hover:text-primary">
                  Ativar Meu Benefício Gratuito
                </Link>
              </li>
              <li>
                <a href="/#modelo-custo-zero" className="hover:text-primary">
                  Por que é 100% Gratuito?
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans mb-3 text-xs font-bold uppercase tracking-wider text-foreground">
              Transparência &amp; Contato
            </h3>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li>
                <Link to="/termos-e-condicoes" className="hover:text-primary">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link to="/politica-de-privacidade" className="hover:text-primary">
                  Privacidade &amp; Sigilo LGPD
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/5511955842951?text=Ol%C3%A1!%20Quero%20conhecer%20o%20benef%C3%ADcio%20gratuito%20do%20TalentPass."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  WhatsApp: (11) 95584-2951
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TalentPass • CNPJ 60.806.192/0001-50</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
