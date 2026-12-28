import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <span className="text-lg font-extrabold tracking-tight">talentpass.com.br</span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Plataforma corporativa gratuita de planejamento financeiro, redução de estresse psicossocial (adequação
              NR-1 e Lei 14.831/24) e acesso inteligente a soluções financeiras com condições institucionais.
            </p>
            <p className="text-xs text-muted-foreground">CNPJ: 60.806.192/0001-50</p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold">Para Empresas &amp; RH</h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link to="/signup" className="hover:text-foreground">
                  Cadastrar Empresa Gratuitamente
                </Link>
              </li>
              <li>
                <Link to="/demo" className="hover:text-foreground">
                  Demo Interativa (Colaborador &amp; RH)
                </Link>
              </li>
              <li>
                <a href="/#nr1-saude-mental" className="hover:text-foreground">
                  Conformidade NR-1 &amp; Saúde Mental
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold">Para Colaboradores</h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link to="/login" className="hover:text-foreground">
                  Acessar Meu Plano Financeiro
                </Link>
              </li>
              <li>
                <Link to="/cadastro-colaborador" className="hover:text-foreground">
                  Ativar Benefício da Minha Empresa
                </Link>
              </li>
              <li>
                <a href="/#modelo-custo-zero" className="hover:text-foreground">
                  Por que é 100% Gratuito?
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold">Legal &amp; Atendimento</h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link to="/termos-e-condicoes" className="hover:text-foreground">
                  Termos e Condições
                </Link>
              </li>
              <li>
                <Link to="/politica-de-privacidade" className="hover:text-foreground">
                  Política de Privacidade &amp; LGPD
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/5511955842951?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20o%20benef%C3%ADcio%20gratuito%20de%20Sa%C3%BAde%20Financeira%20e%20NR-1%20do%20TalentPass."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground font-medium text-primary"
                >
                  WhatsApp Mesa Especialista: (11) 95584-2951
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TalentPass. Todos os direitos reservados. CNPJ 60.806.192/0001-50</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
