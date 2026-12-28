import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Lock, FileCheck2, Calculator } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();
  const [headcount, setHeadcount] = useState(120);

  // Média nacional (FEBRABAN/Serasa): ~68% dos trabalhadores relatam estresse/ansiedade por finanças
  const stressedEmployees = Math.round(headcount * 0.68);
  const annualInterestSaved = Math.round(headcount * 0.28 * 4600);

  return (
    <section className="border-b bg-card/60 py-12 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Principal de Proposta de Valor */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Benefício Corporativo a Custo R$ 0 • Adequação NR-1 &amp; Lei 14.831/24
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
              Combata o estresse financeiro do seu time e proteja a saúde mental na empresa. Sem custo para o RH.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A nova <strong>NR-1 (Portaria MTE 1.419/24)</strong> exige ações documentadas contra fatores de estresse e
              riscos psicossociais. Com o TalentPass, sua empresa oferece{" "}
              <strong>planejamento financeiro individual 100% confidencial</strong> aos colaboradores e gera relatórios
              agregados para o PGR — pagando <strong>R$ 0,00 por mês</strong>.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Button
                id="hero-cta-signup-company"
                size="lg"
                className="font-semibold shadow-sm"
                onClick={() => navigate("/signup")}
              >
                Cadastrar minha empresa grátis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                id="hero-cta-interactive-demo"
                variant="outline"
                size="lg"
                className="bg-card font-semibold"
                onClick={() => navigate("/demo")}
              >
                Testar demo (Colaborador + RH)
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-4 border-t sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <div className="text-sm font-bold">Custo R$ 0 Vitalício</div>
                  <div className="text-xs text-muted-foreground">Sem mensalidade para empresa ou equipe</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="text-sm font-bold">Evidência para o PGR / NR-1</div>
                  <div className="text-xs text-muted-foreground">Relatório preventivo de saúde emocional</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="text-sm font-bold">100% Sigiloso (LGPD)</div>
                  <div className="text-xs text-muted-foreground">RH vê apenas indicadores anônimos</div>
                </div>
              </div>
            </div>
          </div>

          {/* Calculadora Interativa de Impacto Psicossocial & Financeiro para o RH */}
          <div className="lg:col-span-5 rounded-2xl border bg-card p-6 shadow-sm space-y-5">
            <div className="flex items-start justify-between gap-3 border-b pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-primary" />
                  <h2 className="text-base font-bold">Simulador de Impacto para o RH</h2>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Estime o alívio psicossocial e financeiro na sua folha
                </p>
              </div>
              <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                B2B Gratuito
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="hero-headcount-slider" className="font-medium text-muted-foreground">
                  Número de colaboradores
                </label>
                <span className="font-mono-num font-bold text-foreground">{headcount} vidas</span>
              </div>
              <input
                id="hero-headcount-slider"
                type="range"
                min={15}
                max={1000}
                step={5}
                value={headcount}
                onChange={(e) => setHeadcount(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>15 vidas</span>
                <span>250 vidas</span>
                <span>1.000+ vidas</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border bg-background p-3.5">
                <div className="text-xs text-muted-foreground">Investimento do RH</div>
                <div className="font-mono-num mt-1 text-xl font-extrabold text-accent">R$ 0,00</div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">Isento de taxa ou adesão</div>
              </div>

              <div className="rounded-xl border bg-background p-3.5">
                <div className="text-xs text-muted-foreground">Pessoas sob estresse*</div>
                <div className="font-mono-num mt-1 text-xl font-extrabold text-foreground">
                  ~{stressedEmployees}
                </div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">Acolhidas pelo programa</div>
              </div>
            </div>

            <div className="rounded-xl border bg-secondary/50 p-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-muted-foreground">Economia anual estimada em juros no time:</span>
                <span className="font-mono-num font-bold text-accent">
                  R$ {annualInterestSaved.toLocaleString("pt-BR")}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-muted-foreground">Dossiê NR-1 / Lei 14.831 para auditoria:</span>
                <span className="font-semibold text-primary">Emissão imediata em PDF</span>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-muted-foreground">
              *Baseado em levantamentos nacionais que apontam que 68% dos trabalhadores brasileiros sofrem perda de
              concentração, insônia ou ansiedade ligadas a dívidas e desorganização financeira.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
