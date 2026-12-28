import { Check, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const solutions = [
  {
    tag: "Alívio imediato",
    title: "Crédito Consignado Inteligente",
    desc: "Troca juros sufocantes do cartão por parcelas leves que cabem na rotina.",
  },
  {
    tag: "Sonho da casa própria",
    title: "Crédito Imobiliário & Portabilidade",
    desc: "Compara todos os bancos para financiar ou reduzir a prestação atual.",
  },
  {
    tag: "Segurança para a família",
    title: "Seguros & Proteção de Renda",
    desc: "Tranquilidade para quem tem filhos e dependentes, com valores corporativos.",
  },
  {
    tag: "Autonomia & Futuro",
    title: "Investimentos & Consultoria 1:1",
    desc: "Reserva de paz, previdência com restituição de IR e conversa individual com especialista.",
  },
];

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <section id="modelo-custo-zero" className="py-14 sm:py-22 border-b border-border/70">
      <div className="container mx-auto space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Transparência &amp; Prosperidade Compartilhada
          </p>
          <h2 className="font-display text-2xl font-bold sm:text-4xl">
            Gratuito para o RH. Gratuito para cada colaboradora.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Inspirado nos maiores hubs financeiros dos EUA: você nunca recebe fatura. Somos remunerados apenas pelas
            instituições parceiras quando alguém escolhe uma condição melhor que a do mercado.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Card Verde Fortuna R$ 0 */}
          <div className="lg:col-span-5 rounded-3xl bg-fortune-velvet p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-lg">
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-100">
                Parceria RH • Sem limite de pessoas
              </span>

              <div className="flex items-baseline gap-2 text-white">
                <span className="font-display text-5xl font-bold">R$ 0</span>
                <span className="text-sm text-emerald-100/90">/mês para sempre</span>
              </div>

              <ul className="space-y-3 pt-3 border-t border-white/15 text-sm text-emerald-50">
                {[
                  "Diagnóstico de tranquilidade financeira ilimitado",
                  "Organizador salarial 50/30/20 fácil de usar no celular",
                  "Pílulas leves de 5 min sobre autonomia e reserva",
                  "Sessão individual 1:1 confidencial inclusa",
                  "Relatório de conformidade NR-1 / Saúde Mental em PDF",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              id="pricing-btn-activate-free"
              size="lg"
              className="w-full h-12 rounded-full bg-white text-primary hover:bg-emerald-50 font-semibold"
              onClick={() => navigate("/signup")}
            >
              Ativar gratuitamente na empresa
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Vitrine Lean de Como o App Gera Valor */}
          <div className="lg:col-span-7 rounded-3xl border bg-card p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-1.5">
              <h3 className="font-display text-xl sm:text-2xl font-semibold">
                Soluções sugeridas só quando fazem bem para o bolso
              </h3>
              <p className="text-sm text-muted-foreground">
                Zero insistência bancária. Apenas recomendações alinhadas ao momento real de cada pessoa.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {solutions.map((item) => (
                <div key={item.title} className="rounded-2xl border bg-background p-4 space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {item.tag}
                  </span>
                  <h4 className="font-sans text-sm font-bold text-foreground">{item.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-secondary/70 p-4">
              <span className="text-xs sm:text-sm font-medium text-secondary-foreground">
                Veja na prática como as recomendações funcionam no celular:
              </span>
              <Button
                id="pricing-btn-see-demo"
                variant="outline"
                size="sm"
                className="rounded-full bg-card px-5 font-semibold shrink-0"
                onClick={() => navigate("/demo")}
              >
                Abrir Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
