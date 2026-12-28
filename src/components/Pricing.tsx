import { Check, ArrowRight, Building2, UserCheck, Landmark } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const productLines = [
  {
    title: "Crédito Consignado & Troca de Dívida",
    context: "Para quem sofre com juros de cartão ou cheque especial",
    detail: "Substituição de dívidas acima de 9% a.m. por linhas corporativas muito mais leves.",
  },
  {
    title: "Crédito Imobiliário & Home Equity",
    context: "Para quem quer comprar imóvel ou reduzir prestação atual",
    detail: "Comparativo multibancos de financiamento, portabilidade gratuita e garantia de imóvel.",
  },
  {
    title: "Seguros & Proteção Familiar",
    context: "Para quem possui filhos ou dependentes descobertos",
    detail: "Seguro de vida, doenças graves, renda protegida e auto com tarifas coletivas.",
  },
  {
    title: "Investimentos, Reserva & Consultoria 1:1",
    context: "Para quem já poupa e quer multiplicar patrimônio",
    detail: "Reserva Selic, renda fixa institucional, previdência PGBL (dedução IR) e especialista 1:1.",
  },
];

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <section id="modelo-custo-zero" className="py-16 sm:py-24 border-b">
      <div className="container mx-auto px-4 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-accent">
            Transparência Total • Alinhamento de Interesses
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            Por que o TalentPass custa R$ 0 para a empresa e R$ 0 para o colaborador?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Eliminamos a mensalidade SaaS para que qualquer RH consiga aprovar o benefício hoje, sem disputa de
            orçamento. Nossa receita vem exclusivamente das instituições financeiras parceiras quando o colaborador
            escolhe voluntariamente uma oferta mais vantajosa.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Card Plano Corporativo R$ 0 */}
          <div className="lg:col-span-5 rounded-2xl border-2 border-primary bg-card p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
                  <Building2 className="h-4 w-4" />
                  Parceria Corporativa RH
                </span>
                <span className="rounded-md bg-accent/15 px-2.5 py-1 text-xs font-bold text-accent">
                  Isento de Mensalidade
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-mono-num text-4xl font-extrabold">R$ 0</span>
                <span className="text-sm text-muted-foreground">/mês • colaboradores ilimitados</span>
              </div>

              <p className="text-sm text-muted-foreground">
                Tudo o que seu RH precisa para apoiar o bem-estar financeiro da equipe e documentar ações preventivas na
                NR-1.
              </p>

              <ul className="space-y-2.5 pt-2 border-t text-sm">
                {[
                  "Raio-X de Saúde Financeira e Nível de Estresse ilimitado",
                  "Organizador salarial 50/30/20 e simuladores práticos",
                  "Pílulas educativas de 5 min sobre dívidas, reserva e patrimônio",
                  "1ª Sessão 1:1 confidencial com consultor financeiro inclusa",
                  "Importação rápida de elegíveis por CSV ou link da empresa",
                  "Relatório agregado LGPD de conformidade NR-1 / Lei 14.831",
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 pt-2">
              <Button
                id="pricing-btn-activate-free"
                size="lg"
                className="w-full font-semibold"
                onClick={() => navigate("/signup")}
              >
                Liberar benefício gratuito na empresa
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Sem cartão de crédito • Sem contrato de fidelidade
              </p>
            </div>
          </div>

          {/* Como o Ecossistema se Sustenta */}
          <div className="lg:col-span-7 rounded-2xl border bg-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                <Landmark className="h-4 w-4 text-primary" />
                Motor de Sustentabilidade (Embedded Finance)
              </div>
              <h3 className="text-xl font-bold">
                Ofertas recomendadas apenas quando melhoram a vida financeira do colaborador
              </h3>
              <p className="text-sm text-muted-foreground">
                Nada de spam bancário: o algoritmo de planejamento só destaca produtos coerentes com o diagnóstico atual
                de cada pessoa.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {productLines.map((line) => (
                <div key={line.title} className="rounded-xl border bg-background p-4 space-y-1.5">
                  <div className="text-xs font-semibold text-primary">{line.context}</div>
                  <div className="text-sm font-bold">{line.title}</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{line.detail}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-secondary/60 p-4 text-xs">
              <div className="flex items-center gap-2 font-medium">
                <UserCheck className="h-4 w-4 text-accent shrink-0" />
                <span>Quer ver exatamente como as recomendações aparecem para o seu time?</span>
              </div>
              <Button
                id="pricing-btn-see-demo"
                variant="outline"
                size="sm"
                className="bg-card text-xs font-semibold"
                onClick={() => navigate("/demo")}
              >
                Abrir simulador do colaborador
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
