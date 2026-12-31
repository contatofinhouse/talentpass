import { Link } from "react-router-dom";
import { ShieldCheck, Lock } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const Footer = () => {
  return (
    <footer className="border-t border-border/70 bg-card">
      <div className="container mx-auto py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <BrandLogo size="sm" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              Plataforma corporativa B2B de saúde financeira, previdência e adequação à NR-1 (Lei 14.831/24) a custo
              zero para o RH.
            </p>
            <p className="text-xs font-medium text-muted-foreground">Finhouse • CNPJ: 60.806.192/0001-50</p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                to="/seguranca"
                className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-secondary/70 px-2.5 py-1 text-[11px] font-semibold text-primary hover:bg-secondary"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                TLS 1.3 &amp; LGPD Verificado
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-sans mb-3 text-xs font-bold uppercase tracking-wider text-foreground">
              Para o RH &amp; Empresa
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
              <li>
                <Link to="/guia-educacao-corporativa" className="hover:text-primary">
                  Guia Corporativo para RH
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans mb-3 text-xs font-bold uppercase tracking-wider text-foreground">
              Para Colaboradores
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
                <a href="/#perguntas-frequentes" className="hover:text-primary">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans mb-3 text-xs font-bold uppercase tracking-wider text-foreground">
              Segurança, LGPD &amp; Contato
            </h3>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li>
                <Link to="/seguranca" className="font-semibold text-foreground hover:text-primary inline-flex items-center gap-1">
                  <Lock className="h-3 w-3 text-primary" />
                  Segurança &amp; Compliance TI
                </Link>
              </li>
              <li>
                <Link to="/politica-de-privacidade" className="hover:text-primary">
                  Política de Privacidade (LGPD)
                </Link>
              </li>
              <li>
                <Link to="/termos-e-condicoes" className="hover:text-primary">
                  Termos e Condições de Uso
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/5511955842951?text=Ol%C3%A1!%20Quero%20conhecer%20o%20benef%C3%ADcio%20gratuito%20do%20TalentPass."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  WhatsApp Oficial: (11) 95584-2951
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TalentPass • Mantido por Finhouse (CNPJ 60.806.192/0001-50)</p>
          <p>Ambiente criptografado HTTPS/TLS 1.3 • Conformidade LGPD (Lei nº 13.709/2018)</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
