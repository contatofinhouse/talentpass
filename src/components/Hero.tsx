import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lock, FileCheck2, HeartHandshake, Play } from "lucide-react";

// Rendimento médio habitual Estado de SP (IBGE / PNAD Contínua): R$ 4.380/mês
const SP_AVG_MONTHLY_WAGE = 4380;

export function calculateCompanyEbitdaGain(headcount: number) {
  // 1. Economia com menor turnover voluntário:
  // Turnover voluntário médio anual ~18%; custo de reposição/ramp-up = 1,5 salário nominal;
  // Redução conservadora de 15% atribuída a programas de saúde financeira.
  const replacementCost = SP_AVG_MONTHLY_WAGE * 1.5; // R$ 6.570
  const turnoverSavings = Math.round(headcount * 0.18 * 0.15 * replacementCost);

  // 2. Ganho de produtividade recuperada:
  // ~60% da equipe com algum grau de distração financeira no expediente (ref. PwC);
  // Recuperação conservadora de 1,8% sobre a massa salarial anual desse grupo.
  const annualWagePerPerson = SP_AVG_MONTHLY_WAGE * 12; // R$ 52.560
  const productivityGain = Math.round(headcount * 0.6 * annualWagePerPerson * 0.018);

  return {
    turnoverSavings,
    productivityGain,
    totalEbitda: turnoverSavings + productivityGain,
  };
}

const Hero = () => {
  const navigate = useNavigate();
  const [headcount, setHeadcount] = useState(120);

  const { turnoverSavings, productivityGain, totalEbitda } = calculateCompanyEbitdaGain(headcount);

  return (
    <section className="py-10 sm:py-20 border-b border-border/70">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Mensagem Principal Editorial & Acolhedora */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Planejamento Financeiro &amp; Previdência • NR-1 • Custo R$ 0
            </p>

            <h1 className="font-display text-[2.05rem] font-bold leading-[1.13] text-foreground sm:text-5xl lg:text-[3.3rem]">
              Prosperidade e leveza financeira para quem faz sua empresa acontecer.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Cuidar da saúde psicológica começa por tirar a equipe do sufoco. Ofereça planejamento financeiro e
              previdenciário 100% sigiloso, alinhado à <strong>nova NR-1</strong> — sem nenhum custo para o RH.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Button
                id="hero-cta-signup-company"
                size="lg"
                className="h-12 rounded-full px-7 text-sm font-semibold shadow-sm w-full sm:w-auto"
                onClick={() => navigate("/signup")}
              >
                Levar para minha empresa (R$ 0)
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                id="hero-cta-interactive-demo"
                variant="outline"
                size="lg"
                className="h-12 rounded-full bg-card px-7 text-sm font-semibold w-full sm:w-auto"
                onClick={() => navigate("/demo")}
              >
                Experimentar o app agora
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-3 text-xs sm:text-sm font-medium text-muted-foreground">
              <button
                type="button"
                id="hero-cta-watch-video"
                onClick={() => {
                  const el = document.getElementById("video-rh");
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 72;
                    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-semibold text-primary transition-colors hover:bg-primary/15"
              >
                <Play className="h-3.5 w-3.5 fill-primary" />
                Assistir vídeo (45s)
              </button>
              <span className="inline-flex items-center gap-1.5">
                <HeartHandshake className="h-4 w-4 text-primary" />
                Zero mensalidade
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="h-4 w-4 text-primary" />
                Dossiê NR-1 &amp; Lei 14.831
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-primary" />
                Sigilo absoluto (LGPD)
              </span>
            </div>
          </div>

          {/* Card Verde Forte Fortuna: Simulador EBITDA para Gestores(as) de RH */}
          <div className="lg:col-span-5 rounded-3xl bg-fortune-velvet p-6 sm:p-7 shadow-xl space-y-5">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-200/95">
                Simulador para Gestores(as) de RH
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Retorno operacional para a empresa
              </h2>
            </div>

            <div className="space-y-3 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="hero-headcount-slider" className="text-emerald-100">
                  Colaboradores(as) na empresa
                </label>
                <span className="font-mono-num text-lg font-bold text-white">{headcount} vidas</span>
              </div>
              <input
                id="hero-headcount-slider"
                type="range"
                min={15}
                max={1000}
                step={5}
                value={headcount}
                onChange={(e) => setHeadcount(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            {/* Destaque Principal: EBITDA Adicional + Custo R$ 0 */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-7 rounded-2xl bg-white p-4 text-foreground">
                <div className="text-xs font-medium text-muted-foreground">EBITDA adicional estimado / ano*</div>
                <div className="font-mono-num mt-1 text-2xl font-bold text-primary">
                  + R$ {totalEbitda.toLocaleString("pt-BR")}
                </div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">Retenção + produtividade</div>
              </div>

              <div className="sm:col-span-5 rounded-2xl bg-white/12 p-4 text-white flex flex-col justify-between">
                <div className="text-xs text-emerald-100">Custo para o RH</div>
                <div className="font-mono-num mt-1 text-2xl font-bold">R$ 0</div>
                <div className="mt-0.5 text-[11px] text-emerald-200/90">Isento sempre</div>
              </div>
            </div>

            {/* Decomposição Executiva */}
            <div className="space-y-1.5 border-t border-white/15 pt-3.5 text-xs">
              <div className="flex items-center justify-between text-emerald-100">
                <span>Menor turnover voluntário (-15%):</span>
                <span className="font-mono-num font-semibold text-white">
                  + R$ {turnoverSavings.toLocaleString("pt-BR")}/ano
                </span>
              </div>
              <div className="flex items-center justify-between text-emerald-100">
                <span>Produtividade recuperada no expediente:</span>
                <span className="font-mono-num font-semibold text-white">
                  + R$ {productivityGain.toLocaleString("pt-BR")}/ano
                </span>
              </div>
            </div>

            {/* Nota Metodológica com Asterisco */}
            <p className="border-t border-white/10 pt-3 text-[10.5px] leading-relaxed text-emerald-100/80">
              *Estimativa conservadora com base na média salarial habitual do Estado de SP (R$ 4.380/mês — IBGE/PNAD
              Contínua), redução de 15% sobre turnover voluntário médio (18% a.a., custo de reposição de 1,5 salário) e
              recuperação de 1,8% em horas produtivas antes dispersas por estresse financeiro (ref. PwC Employee
              Financial Wellness).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
