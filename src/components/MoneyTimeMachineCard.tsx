import { useMemo, useState } from "react";
import { ArrowUpRight, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MoneyTimeMachineCardProps {
  suggestedMonthly?: number;
  onExplorePrevidencia: () => void;
}

const formatBRL = (val: number) => `R$ ${Math.round(val).toLocaleString("pt-BR")}`;

function futureValueMonthly(monthly: number, annualRate: number, years: number): number {
  const r = Math.pow(1 + annualRate, 1 / 12) - 1;
  const n = years * 12;
  if (r <= 0) return monthly * n;
  return monthly * ((Math.pow(1 + r, n) - 1) / r);
}

const MoneyTimeMachineCard = ({
  suggestedMonthly = 400,
  onExplorePrevidencia,
}: MoneyTimeMachineCardProps) => {
  const [monthlySave, setMonthlySave] = useState(
    Math.min(2500, Math.max(150, Math.round(suggestedMonthly / 50) * 50))
  );

  const scenarios = useMemo(() => {
    const horizons = [
      { label: "Em 1 ano", years: 1 },
      { label: "Em 5 anos", years: 5 },
      { label: "Em 15 anos", years: 15 },
    ];
    return horizons.map((h) => {
      const invested = monthlySave * h.years * 12;
      const poupanca = Math.round(futureValueMonthly(monthlySave, 0.062, h.years));
      const cdiSelic = Math.round(futureValueMonthly(monthlySave, 0.112, h.years));
      return {
        ...h,
        invested,
        poupanca,
        cdiSelic,
        extraOverPoupanca: Math.max(0, cdiSelic - poupanca),
        interestEarned: Math.max(0, cdiSelic - invested),
      };
    });
  }, [monthlySave]);

  const fifteenYear = scenarios[2];

  return (
    <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            O Efeito Invisível do Tempo
          </div>
          <h3 className="font-display text-lg sm:text-xl font-semibold">
            E se você colocar um valor pequeno para trabalhar por você?
          </h3>
        </div>
        <span className="font-mono-num text-xl font-bold text-primary">
          {formatBRL(monthlySave)}/mês
        </span>
      </div>

      <div className="space-y-1.5">
        <input
          id="emp-timemachine-slider"
          type="range"
          min={100}
          max={2500}
          step={50}
          value={monthlySave}
          onChange={(e) => setMonthlySave(Number(e.target.value))}
          className="w-full cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-muted-foreground">
          <span>Começando leve (R$ 100/mês)</span>
          <span>Ritmo acelerado (R$ 2.500/mês)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {scenarios.map((s) => (
          <div
            key={s.label}
            className={`rounded-2xl border p-3.5 space-y-1.5 ${
              s.years === 15 ? "bg-secondary/70 border-primary/25" : "bg-background"
            }`}
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-primary">{s.label}</span>
              <span className="text-muted-foreground">Renda Fixa 100% CDI*</span>
            </div>
            <div className="font-mono-num text-lg sm:text-xl font-bold text-foreground">
              {formatBRL(s.cdiSelic)}
            </div>
            <div className="text-[11px] text-muted-foreground leading-snug">
              Saiu do seu bolso: <strong>{formatBRL(s.invested)}</strong>
            </div>
            <div className="text-[11px] font-semibold text-primary">
              + {formatBRL(s.interestEarned)} só de juros a seu favor
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-secondary/50 p-3.5">
        <div className="flex items-start gap-2 text-xs text-foreground/90 leading-relaxed">
          <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>
            Só de sair da Poupança para uma renda fixa simples, em 15 anos você ganha{" "}
            <strong className="text-primary">{formatBRL(fifteenYear.extraOverPoupanca)} extras</strong> sem
            trabalhar uma hora a mais.
          </span>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="rounded-full bg-card px-4 text-xs font-semibold shrink-0"
          onClick={onExplorePrevidencia}
        >
          Simular aposentadoria
          <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
};

export default MoneyTimeMachineCard;
