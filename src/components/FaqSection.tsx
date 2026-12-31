import { Link } from "react-router-dom";
import { ShieldCheck, HelpCircle, ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    id: "custo-zero",
    question: "Por que o TalentPass tem custo R$ 0 para a empresa e para o RH?",
    answer:
      "A implantação, o painel do RH, o dossiê de conformidade NR-1 e toda a jornada educativa, simuladores e diagnóstico financeiro dos colaboradores são 100% gratuitos para a empresa, sem mensalidade nem taxa por vida. A sustentabilidade do modelo vem exclusivamente da remuneração institucional padrão quando algum colaborador opta, de forma livre e opcional, por contratar soluções financeiras ou previdenciárias reguladas.",
  },
  {
    id: "sigilo-lgpd",
    question: "O RH tem acesso aos dados financeiros individuais dos colaboradores?",
    answer:
      "Jamais. Em estrita conformidade com a LGPD (Lei nº 13.709/2018) e isolamento criptográfico Row-Level Security (RLS), todas as informações financeiras individuais pertencem exclusivamente ao colaborador. O RH visualiza apenas indicadores estatísticos agregados e anônimos de engajamento, além do dossiê institucional de conformidade.",
  },
  {
    id: "nr1-lei-14831",
    question: "Como o TalentPass auxilia na adequação à nova NR-1 e à Lei 14.831/24?",
    answer:
      "O estresse financeiro é apontado por pesquisas globais (PwC) como a principal causa de ansiedade e perda de foco no expediente. O TalentPass atua na prevenção primária desse risco psicossocial com educação prática, planejamento previdenciário e emissão em 1 clique do Dossiê de Evidências para o Programa de Gerenciamento de Riscos (PGR / NR-1) e diretrizes da Lei 14.831/2024.",
  },
  {
    id: "seguranca-zscaler-ti",
    question:
      "O TalentPass atende aos requisitos de Segurança da Informação e firewalls corporativos (Zscaler, Fortinet, Palo Alto)?",
    answer:
      "Sim. A plataforma opera 100% sob HTTPS/TLS 1.3 com HSTS Preload, Content-Security-Policy (CSP) restritiva contra XSS, proteção anti-clickjacking (X-Frame-Options: DENY), criptografia AES-256 em repouso, zero trackers publicitários e política pública RFC 9116 (/.well-known/security.txt), sob governança da Finhouse (CNPJ 60.806.192/0001-50). Disponibilizamos uma Central de Segurança completa em /seguranca para homologação imediata pela equipe de TI.",
  },
  {
    id: "implantacao-rapida",
    question: "Quanto tempo leva para implantar e qual o trabalho operacional do RH?",
    answer:
      "Menos de 5 minutos, sem integração complexa de folha de pagamento. O RH ativa o portal gratuitamente, recebe o kit de comunicação interna e o link de convite seguro para a equipe, e já pode acompanhar a adesão agregada e emitir o dossiê NR-1.",
  },
];

const FaqSection = () => {
  return (
    <section id="perguntas-frequentes" className="py-16 sm:py-24 border-t border-border/70 bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-semibold text-primary">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Dúvidas de RH, Jurídico &amp; Segurança da Informação</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Transparência total para aprovar com tranquilidade
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-muted-foreground">
            Respostas diretas às perguntas mais frequentes de diretorias de Recursos Humanos, DPOs e equipes de TI /
            Cibersegurança.
          </p>
        </div>

        <div className="rounded-3xl border border-border/80 bg-card p-5 sm:p-8 shadow-sm">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} className="border-border/70">
                <AccordionTrigger className="text-left font-sans text-sm sm:text-base font-semibold text-foreground hover:text-primary hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-secondary/60 p-4 sm:p-5 border border-primary/15">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm">
                <p className="font-semibold text-foreground">
                  Precisa enviar a documentação técnica para TI, Compliance ou homologação de Firewall/Zscaler?
                </p>
                <p className="text-muted-foreground mt-0.5">
                  Acesse nossa Central de Segurança com arquitetura TLS/CSP, isolamento LGPD e parâmetros de rede.
                </p>
              </div>
            </div>
            <Link
              to="/seguranca"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Central de Segurança TI
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
