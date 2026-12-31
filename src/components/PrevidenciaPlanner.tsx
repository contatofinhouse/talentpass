import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight, Landmark, Percent, ShieldCheck, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FINANCIAL_OFFERS, FinancialProductOffer } from "@/data/financialProducts";

interface PrevidenciaPlannerProps {
  initialMonthlyIncome?: number;
  onRequestProposal?: (offer: FinancialProductOffer, amount: number, summaryNote: string) => void;
}

const formatBRL = (val: number) => `R$ ${Math.round(val).toLocaleString("pt-BR")}`;

export const PrevidenciaPlanner = ({
  initialMonthlyIncome = 6500,
  onRequestProposal,
}: PrevidenciaPlannerProps) => {
  const [currentAge, setCurrentAge] = useState(33);
  const [retireAge, setRetireAge] = useState(60);
  const [grossMonthlyIncome, setGrossMonthlyIncome] = useState(initialMonthlyIncome);
  const [monthlyContribution, setMonthlyContribution] = useState(750);
  const [initialBalance, setInitialBalance] = useState(15000);
  const [taxModel, setTaxModel] = useState<"completa" | "simplificada">("completa");

  const yearsToRetire = Math.max(5, retireAge - currentAge);

  // Cálculo do benefício fiscal anual PGBL (até 12% da renda bruta anual tributável, alíquota efetiva topo 27,5%)
  const annualGrossIncome = grossMonthlyIncome * 12;
  const maxDeductiblePgbl = annualGrossIncome * 0.12;
  const annualContribution = monthlyContribution * 12;
  const deductibleUsed = taxModel === "completa" ? Math.min(annualContribution, maxDeductiblePgbl) : 0;
  const annualTaxRefund = Math.round(deductibleUsed * 0.275);

  // Projeção atuarial ano a ano (juros reais acima da inflação: 5,8% a.a. carteira previdenciária eficiente vs 1,8% a.a. tradicional)
  const projection = useMemo(() => {
    const points: {
      age: string;
      estrategiaOtimizada: number;
      tradicional: number;
    }[] = [];

    let optBalance = initialBalance;
    let tradBalance = initialBalance;
    const realRateOpt = 0.058; // IPCA + 5,8% a.a. líquido de taxa adm baixa
    const realRateTrad = 0.018; // Poupança / fundo bancário caro

    for (let y = 0; y <= yearsToRetire; y++) {
      points.push({
        age: `${currentAge + y}a`,
        estrategiaOtimizada: Math.round(optBalance),
        tradicional: Math.round(tradBalance),
      });

      // Reinvestimento inteligente da restituição fiscal PGBL na estratégia otimizada
      const yearlyInflowOpt = annualContribution + annualTaxRefund;
      optBalance = optBalance * (1 + realRateOpt) + yearlyInflowOpt;
      tradBalance = tradBalance * (1 + realRateTrad) + annualContribution;
    }

    return points;
  }, [currentAge, yearsToRetire, initialBalance, annualContribution, annualTaxRefund]);

  const finalOptimized = projection[projection.length - 1]?.estrategiaOtimizada || 0;
  const finalTraditional = projection[projection.length - 1]?.tradicional || 0;
  const extraWealthGenerated = Math.max(0, finalOptimized - finalTraditional);

  // Renda passiva mensal sustentável (taxa real segura ~4,6% a.a. / 12 = 0,383% a.m. em poder de compra atual)
  const estimatedMonthlyPension = Math.round(finalOptimized * 0.00383);
  const incomeReplacementPct = Math.min(
    180,
    Math.round((estimatedMonthlyPension / Math.max(1, grossMonthlyIncome)) * 100)
  );

  const handleOpenCta = () => {
    const investOffer = FINANCIAL_OFFERS.find((o) => o.category === "investimentos") || FINANCIAL_OFFERS[3];
    const summaryNote = `Planejamento Previdenciário (${
      taxModel === "completa" ? "PGBL + Regressiva 10%" : "VGBL / Tesouro IPCA+"
    }): aporte R$ ${monthlyContribution}/mês por ${yearsToRetire} anos (meta patrimônio ${formatBRL(finalOptimized)}).`;
    onRequestProposal?.(investOffer, finalOptimized, summaryNote);
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho Editorial do Módulo */}
      <div className="rounded-3xl bg-fortune-velvet p-5 sm:p-7 text-white shadow-lg">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-100">
              <Landmark className="h-3.5 w-3.5" />
              Previdência Privada, Benefício Fiscal &amp; Aposentadoria
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Construa liberdade financeira além do INSS
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/95 leading-relaxed max-w-2xl">
              Simule sua renda passiva futura em poder de compra real, compare fundos institucionais sem taxas abusivas
              e descubra quanto Imposto de Renda você pode recuperar todos os anos.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white p-4 text-foreground">
              <div className="text-[11px] font-medium text-muted-foreground">Patrimônio aos {retireAge} anos</div>
              <div className="font-mono-num mt-1 text-lg sm:text-xl font-bold text-primary">
                {formatBRL(finalOptimized)}
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">Em moeda de hoje (real)</div>
            </div>

            <div className="rounded-2xl bg-white/12 p-4 text-white">
              <div className="text-[11px] text-emerald-100">Renda vitalícia est.</div>
              <div className="font-mono-num mt-1 text-lg sm:text-xl font-bold">
                {formatBRL(estimatedMonthlyPension)}/mês
              </div>
              <div className="mt-0.5 text-[11px] text-emerald-200">{incomeReplacementPct}% da renda atual</div>
            </div>
          </div>
        </div>
      </div>

      {/* Mini-guia didático: PGBL vs VGBL em 15 segundos */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-2xl border bg-card p-4 space-y-1 shadow-sm">
          <div className="text-[11px] font-bold uppercase tracking-wider text-primary">Quando usar PGBL</div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Faz <strong>declaração completa do IR</strong> e contribui para o INSS? Você pode abater até{" "}
            <strong>12% da renda bruta anual</strong> e receber restituição todo ano.
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-4 space-y-1 shadow-sm">
          <div className="text-[11px] font-bold uppercase tracking-wider text-primary">Quando usar VGBL</div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Faz <strong>declaração simplificada</strong>, é isento(a) ou quer investir além dos 12%? No VGBL o imposto
            no resgate incide <strong>só sobre o lucro</strong>.
          </p>
        </div>
        <div className="rounded-2xl border bg-secondary/50 p-4 space-y-1 shadow-sm">
          <div className="text-[11px] font-bold uppercase tracking-wider text-primary">Segredo dos 10%</div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Na tabela regressiva, após 10 anos o imposto cai para <strong>apenas 10%</strong> — menor do que qualquer
            CDB ou Tesouro Direto, e ainda aceita portabilidade gratuita.
          </p>
        </div>
      </div>

      {/* Controles Atuariais + Gráfico de Curva Patrimonial */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Parâmetros */}
        <div className="lg:col-span-5 rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <h3 className="font-display text-lg font-semibold">Parâmetros do Seu Futuro</h3>
            <p className="text-xs text-muted-foreground">Ajuste sua idade, aportes e perfil tributário</p>
          </div>

          {/* Modelo IRPF */}
          <div className="space-y-1.5">
            <div className="text-xs font-semibold">Declaração anual de Imposto de Renda</div>
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-secondary p-1">
              <button
                type="button"
                onClick={() => setTaxModel("completa")}
                className={`rounded-xl py-2 px-2.5 text-xs font-semibold transition-all ${
                  taxModel === "completa"
                    ? "bg-card text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Completa (PGBL)
              </button>
              <button
                type="button"
                onClick={() => setTaxModel("simplificada")}
                className={`rounded-xl py-2 px-2.5 text-xs font-semibold transition-all ${
                  taxModel === "simplificada"
                    ? "bg-card text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Simplificada (VGBL)
              </button>
            </div>
          </div>

          {/* Idade Atual & Aposentadoria */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Idade atual</span>
                <span className="font-mono-num font-bold">{currentAge} anos</span>
              </div>
              <input
                type="range"
                min={20}
                max={62}
                value={currentAge}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setCurrentAge(v);
                  if (retireAge <= v + 4) setRetireAge(Math.min(75, v + 5));
                }}
                className="w-full cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Aposentar aos</span>
                <span className="font-mono-num font-bold text-primary">{retireAge} anos</span>
              </div>
              <input
                type="range"
                min={Math.min(70, currentAge + 5)}
                max={75}
                value={retireAge}
                onChange={(e) => setRetireAge(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
          </div>

          {/* Renda Bruta Mensal */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Renda bruta mensal (base IR)</span>
              <span className="font-mono-num font-bold">{formatBRL(grossMonthlyIncome)}</span>
            </div>
            <input
              type="range"
              min={2500}
              max={40000}
              step={500}
              value={grossMonthlyIncome}
              onChange={(e) => setGrossMonthlyIncome(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
          </div>

          {/* Aporte Mensal */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Aporte mensal para o futuro</span>
              <span className="font-mono-num font-bold text-primary">{formatBRL(monthlyContribution)}/mês</span>
            </div>
            <input
              type="range"
              min={150}
              max={8000}
              step={50}
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
          </div>

          {/* Reserva Já Acumulada */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Saldo já investido / previdência atual</span>
              <span className="font-mono-num font-bold">{formatBRL(initialBalance)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={300000}
              step={5000}
              value={initialBalance}
              onChange={(e) => setInitialBalance(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
          </div>
        </div>

        {/* Gráfico Recharts + Diagnóstico Tributário PGBL/VGBL */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-semibold">
                  Evolução Patrimonial Real ({yearsToRetire} anos)
                </h3>
                <p className="text-xs text-muted-foreground">
                  Previdência Institucional IPCA+ &amp; Reinvestimento Fiscal vs. Aplicação Bancária Comum
                </p>
              </div>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
                + {formatBRL(extraWealthGenerated)} de ganho extra
              </span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={projection} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorOpt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#084C35" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#084C35" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="age" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis
                    tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                    tick={{ fontSize: 11 }}
                    stroke="hsl(var(--muted-foreground))"
                    width={46}
                  />
                  <Tooltip
                    formatter={(value: number, name: string) => [
                      formatBRL(value),
                      name === "estrategiaOtimizada"
                        ? "Previdência Institucional + Eficiência IR"
                        : "Aplicação Tradicional",
                    ]}
                    contentStyle={{
                      borderRadius: "16px",
                      border: "1px solid hsl(var(--border))",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="estrategiaOtimizada"
                    stroke="#084C35"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorOpt)"
                  />
                  <Area
                    type="monotone"
                    dataKey="tradicional"
                    stroke="#94a3b8"
                    strokeWidth={1.8}
                    strokeDasharray="4 4"
                    fill="none"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 3 Cards Técnicos: Benefício Fiscal 12%, Tabela Regressiva 10%, Portabilidade */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="rounded-2xl border bg-card p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Percent className="h-3.5 w-3.5" />
                Benefício Fiscal IR
              </div>
              <div className="font-mono-num text-lg font-bold">
                {taxModel === "completa" ? `${formatBRL(annualTaxRefund)}/ano` : "VGBL Isento Entrada"}
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                {taxModel === "completa"
                  ? `Teto 12% PGBL: até ${formatBRL(maxDeductiblePgbl)}/ano abatidos da base do IR.`
                  : "Na declaração simplificada, o VGBL tributa apenas o rendimento líquido."}
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                <TrendingUp className="h-3.5 w-3.5" />
                Alíquota Mínima 10%
              </div>
              <div className="font-mono-num text-lg font-bold">Tabela Regressiva</div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Para horizontes acima de 10 anos, o IR cai de 27,5% para apenas 10% (menor do mercado).
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                <ShieldCheck className="h-3.5 w-3.5" />
                Sucessão &amp; Taxa Zero
              </div>
              <div className="font-mono-num text-lg font-bold">0% Carregamento</div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Portabilidade gratuita de planos bancários caros e transmissão direta sem inventário.
              </p>
            </div>
          </div>

          {onRequestProposal && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-secondary/80 p-4">
              <div className="text-xs sm:text-sm">
                <span className="font-bold text-foreground">Já possui previdência em banco ou quer iniciar seu plano?</span>
                <p className="text-xs text-muted-foreground">
                  Compare fundos institucionais sem taxa de carregamento com um(a) consultor(a) TalentPass.
                </p>
              </div>
              <Button
                id="btn-previdencia-cta"
                onClick={handleOpenCta}
                className="rounded-full h-11 px-6 text-xs sm:text-sm font-semibold shrink-0"
              >
                Estruturar minha previdência
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrevidenciaPlanner;
