import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lock, FileCheck2, HeartHandshake } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();
  const [headcount, setHeadcount] = useState(120);

  const relievedPeople = Math.round(headcount * 0.68);
  const annualSavings = Math.round(headcount * 0.28 * 4600);

  return (
    <section className="py-10 sm:py-20 border-b border-border/70">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Mensagem Principal Editorial & Acolhedora */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Bem-estar financeiro • Saúde emocional (NR-1) • Custo R$ 0
            </p>

            <h1 className="font-display text-[2.1rem] font-bold leading-[1.13] text-foreground sm:text-5xl lg:text-[3.35rem]">
              Prosperidade e leveza financeira para quem faz sua empresa acontecer.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Cuidar da saúde psicológica começa por tirar a equipe do sufoco. Ofereça planejamento financeiro
              acolhedor, 100% sigiloso e alinhado à <strong>nova NR-1</strong> — sem nenhum custo para o RH.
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
              <span className="inline-flex items-center gap-1.5">
                <HeartHandshake className="h-4 w-4 text-primary" />
                Zero mensalidade
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="h-4 w-4 text-primary" />
                Relatório NR-1 &amp; Lei 14.831
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-primary" />
                Sigilo absoluto (LGPD)
              </span>
            </div>
          </div>

          {/* Card Verde Forte Fortuna: Simulador Lean para Gestoras de RH */}
          <div className="lg:col-span-5 rounded-3xl bg-fortune-velvet p-6 sm:p-7 shadow-xl space-y-6">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-200/90">
                Simulador para Gestoras de RH
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                O impacto real na sua equipe
              </h2>
            </div>

            <div className="space-y-3 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="hero-headcount-slider" className="text-emerald-100">
                  Pessoas na empresa
                </label>
                <span className="font-mono-num text-lg font-bold text-white">{headcount} pessoas</span>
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

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white p-4 text-foreground">
                <div className="text-xs text-muted-foreground">Custo para a empresa</div>
                <div className="font-mono-num mt-1 text-2xl font-bold text-primary">R$ 0</div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">Sempre gratuito</div>
              </div>

              <div className="rounded-2xl bg-white/12 p-4 text-white">
                <div className="text-xs text-emerald-100">Acolhimento emocional</div>
                <div className="font-mono-num mt-1 text-2xl font-bold">~{relievedPeople}</div>
                <div className="mt-0.5 text-[11px] text-emerald-200/90">Pessoas com menos ansiedade</div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs sm:text-sm">
              <span className="text-emerald-100">Juros poupados pelo time/ano:</span>
              <span className="font-mono-num font-bold text-emerald-200">
                R$ {annualSavings.toLocaleString("pt-BR")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
