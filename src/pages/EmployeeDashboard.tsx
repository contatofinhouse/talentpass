import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  Sparkles,
  LogOut,
  BookOpen,
  CheckCircle2,
  ArrowUpRight,
  SlidersHorizontal,
  HeartHandshake,
  Save,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";
import { useToast } from "@/hooks/use-toast";
import {
  DEFAULT_CHECKUP,
  FINANCIAL_OFFERS,
  FinancialCheckupState,
  FinancialProductOffer,
  calculateFinancialScore,
  calculateMonthlyInstallment,
  getDiagnosticSummary,
  loadFinancialCheckup,
  saveFinancialCheckup,
  submitProductLead,
} from "@/data/financialProducts";
import { FINANCIAL_WELLNESS_PILLS } from "@/data/financialPills";
import { Course } from "@/data/courses";

interface EmployeeDashboardProps {
  demoMode?: boolean;
  onLeadGenerated?: () => void;
}

const STRESS_LABELS: Record<number, string> = {
  1: "1 • Tranquilo com minhas contas",
  2: "2 • Leve atenção no fim do mês",
  3: "3 • Preocupação moderada",
  4: "4 • Ansiedade frequente com dívidas/contas",
  5: "5 • Estresse alto (afetando sono e foco)",
};

const formatBRL = (value: number) =>
  `R$ ${Math.round(value).toLocaleString("pt-BR")}`;

const EmployeeDashboard = ({ demoMode = false, onLeadGenerated }: EmployeeDashboardProps) => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { profile, loading: profileLoading } = useProfile();
  const { toast } = useToast();

  const [checkup, setCheckup] = useState<FinancialCheckupState>(DEFAULT_CHECKUP);
  const [savingCheckup, setSavingCheckup] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<FinancialProductOffer | null>(null);
  const [leadAmount, setLeadAmount] = useState<number>(12000);
  const [leadPhone, setLeadPhone] = useState<string>("");
  const [leadNotes, setLeadNotes] = useState<string>("");
  const [submittingLead, setSubmittingLead] = useState(false);
  const [selectedPill, setSelectedPill] = useState<Course | null>(null);
  const [completedPills, setCompletedPills] = useState<Record<string, boolean>>({
    "fin-2": true,
  });

  const displayUserName = demoMode
    ? "Mariana Costa"
    : profile?.name || user?.user_metadata?.name || user?.email?.split("@")[0] || "Colaborador";

  const displayCompany = demoMode
    ? "Acme Tecnologia Brasil"
    : profile?.company_name || user?.user_metadata?.company_name || "Empresa Parceira";

  useEffect(() => {
    let active = true;
    loadFinancialCheckup(demoMode ? "demo_employee" : user?.id).then((loaded) => {
      if (active) setCheckup(loaded);
    });
    return () => {
      active = false;
    };
  }, [demoMode, user?.id]);

  const score = useMemo(() => calculateFinancialScore(checkup), [checkup]);
  const diagnostic = useMemo(() => getDiagnosticSummary(checkup), [checkup]);

  // Ordena ofertas priorizando o diagnóstico atual (estilo Credit Karma)
  const orderedOffers = useMemo(() => {
    return [...FINANCIAL_OFFERS].sort((a, b) => {
      const idxA = diagnostic.priorityCategories.indexOf(a.category);
      const idxB = diagnostic.priorityCategories.indexOf(b.category);
      const rankA = idxA === -1 ? 99 : idxA;
      const rankB = idxB === -1 ? 99 : idxB;
      return rankA - rankB;
    });
  }, [diagnostic.priorityCategories]);

  // Matemática do simulador de troca de dívida cara vs. consignado
  const debtAmount = Math.max(2000, checkup.expensiveDebtAmount || 10000);
  const oldInstallment = calculateMonthlyInstallment(0.095, 24, debtAmount); // ~9.5% a.m. média pessoal/cartão parcelado
  const consignadoInstallment = calculateMonthlyInstallment(0.0165, 24, debtAmount); // 1.65% a.m. consignado corporativo
  const totalSavedOnDebt = Math.max(0, (oldInstallment - consignadoInstallment) * 24);

  const handleSaveCheckup = async () => {
    setSavingCheckup(true);
    await saveFinancialCheckup(checkup, demoMode ? undefined : user?.id);
    setSavingCheckup(false);
    toast({
      title: "Raio-X Financeiro atualizado",
      description: "Suas recomendações e metas foram recalculadas com sigilo total.",
    });
  };

  const openOfferModal = (offer: FinancialProductOffer) => {
    setSelectedOffer(offer);
    const defaultVal =
      offer.category === "consignado"
        ? debtAmount
        : offer.category === "investimentos"
        ? Math.round(checkup.monthlyIncome * 3)
        : offer.defaultAmount;
    setLeadAmount(defaultVal);
    setLeadPhone(profile?.phone || "");
    setLeadNotes("");
  };

  const handleConfirmLead = async () => {
    if (!selectedOffer) return;
    setSubmittingLead(true);

    const { whatsappUrl } = await submitProductLead({
      userId: demoMode ? undefined : user?.id,
      userName: displayUserName,
      userEmail: demoMode ? "mariana@empresa.com.br" : profile?.email || user?.email || "",
      userPhone: leadPhone,
      companyName: displayCompany,
      offer: selectedOffer,
      simulatedAmount: leadAmount,
      diagnosticScore: score,
      notes: leadNotes,
    });

    setSubmittingLead(false);
    setSelectedOffer(null);
    onLeadGenerated?.();

    toast({
      title: "Solicitação registrada com sucesso!",
      description: "Abrindo atendimento prioritário da mesa especialista TalentPass.",
    });

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  if (!demoMode && profileLoading && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className={demoMode ? "space-y-6" : "min-h-screen bg-background pb-16"}>
      {/* Header exclusivo quando não está embutido na Demo */}
      {!demoMode && (
        <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="text-base font-extrabold leading-none">TalentPass</div>
                <div className="text-xs text-muted-foreground mt-0.5">Meu Planejamento Financeiro</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => openOfferModal(FINANCIAL_OFFERS[4])}
                className="hidden sm:inline-flex text-xs font-semibold"
              >
                <HeartHandshake className="mr-1.5 h-3.5 w-3.5 text-primary" />
                Consultor 1:1 Grátis
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="text-xs">
                <LogOut className="mr-1.5 h-3.5 w-3.5" />
                Sair
              </Button>
            </div>
          </div>
        </header>
      )}

      <div className={demoMode ? "space-y-6" : "container mx-auto px-4 pt-6 space-y-8"}>
        {/* Faixa de Boas-Vindas & Garantia LGPD */}
        <div className="rounded-xl border bg-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg sm:text-xl font-extrabold">Plano Financeiro de {displayUserName}</h1>
              <span className="rounded-md bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                Benefício Gratuito • {displayCompany}
              </span>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5 shrink-0 text-accent" />
              <span>
                <strong>Sigilo Absoluto (LGPD):</strong> Seus valores, dívidas e simulações são privados e nunca são
                exibidos ao RH da sua empresa.
              </span>
            </p>
          </div>

          <Button
            id="emp-btn-book-1on1"
            size="sm"
            className="font-semibold"
            onClick={() => openOfferModal(FINANCIAL_OFFERS[4])}
          >
            Agendar Especialista 1:1 (R$ 0)
          </Button>
        </div>

        {/* Bloco 1: Raio-X de Saúde Financeira & Estresse + Planejador 50/30/20 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Coluna Esquerda: Raio-X + Termômetro de Estresse */}
          <div className="lg:col-span-5 rounded-xl border bg-card p-5 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Diagnóstico Pessoal
                </div>
                <h2 className="text-base font-bold mt-0.5">Índice de Saúde Financeira</h2>
              </div>
              <div className="text-right">
                <span
                  className={`font-mono-num text-3xl font-extrabold ${
                    score >= 70 ? "text-accent" : score >= 45 ? "text-primary" : "text-destructive"
                  }`}
                >
                  {score}
                </span>
                <span className="text-xs text-muted-foreground">/100</span>
              </div>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${score}%` }}
              />
            </div>

            {/* Termômetro de Estresse Financeiro (alinhado à NR-1) */}
            <div className="rounded-lg border bg-background p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">Como as finanças afetam sua tranquilidade hoje?</span>
              </div>
              <input
                id="emp-stress-slider"
                type="range"
                min={1}
                max={5}
                step={1}
                value={checkup.stressLevel}
                onChange={(e) => setCheckup((prev) => ({ ...prev, stressLevel: Number(e.target.value) }))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="text-xs font-medium text-primary">{STRESS_LABELS[checkup.stressLevel]}</div>
            </div>

            {/* Checkboxes do Momento Atual */}
            <div className="space-y-2 text-xs">
              {[
                {
                  id: "chk-debt",
                  label: "Possuo dívidas caras (cartão, cheque especial ou pessoal)",
                  checked: checkup.hasExpensiveDebt,
                  toggle: (val: boolean) => setCheckup((p) => ({ ...p, hasExpensiveDebt: val })),
                },
                {
                  id: "chk-reserve",
                  label: "Já tenho reserva de emergência (mínimo 3 meses)",
                  checked: checkup.hasEmergencyFund,
                  toggle: (val: boolean) => setCheckup((p) => ({ ...p, hasEmergencyFund: val })),
                },
                {
                  id: "chk-home",
                  label: "Planejo comprar imóvel ou reduzir parcela de financiamento",
                  checked: checkup.wantsRealEstate,
                  toggle: (val: boolean) => setCheckup((p) => ({ ...p, wantsRealEstate: val })),
                },
                {
                  id: "chk-dependents",
                  label: "Tenho dependentes sem seguro de vida ou proteção de renda",
                  checked: checkup.hasDependentsUninsured,
                  toggle: (val: boolean) => setCheckup((p) => ({ ...p, hasDependentsUninsured: val })),
                },
                {
                  id: "chk-invest",
                  label: "Invisto mensalmente para aposentadoria / longo prazo",
                  checked: checkup.investsMonthly,
                  toggle: (val: boolean) => setCheckup((p) => ({ ...p, investsMonthly: val })),
                },
              ].map((item) => (
                <label
                  key={item.id}
                  htmlFor={item.id}
                  className="flex items-center justify-between gap-3 rounded-lg border bg-background p-2.5 cursor-pointer hover:bg-secondary/40 transition-colors"
                >
                  <span className="font-medium leading-snug">{item.label}</span>
                  <input
                    id={item.id}
                    type="checkbox"
                    checked={item.checked}
                    onChange={(e) => item.toggle(e.target.checked)}
                    className="h-4 w-4 accent-primary shrink-0"
                  />
                </label>
              ))}
            </div>

            <div className="rounded-lg bg-secondary/70 p-3.5 space-y-1">
              <div className="text-xs font-bold text-foreground">{diagnostic.headline}</div>
              <p className="text-xs text-muted-foreground leading-relaxed">{diagnostic.actionPlan}</p>
            </div>

            <Button
              id="emp-btn-save-checkup"
              variant="outline"
              size="sm"
              className="w-full text-xs font-semibold"
              onClick={handleSaveCheckup}
              disabled={savingCheckup}
            >
              {savingCheckup ? (
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="mr-1.5 h-3.5 w-3.5" />
              )}
              Salvar meu Raio-X
            </Button>
          </div>

          {/* Coluna Direita: Organizador 50/30/20 + Simulador de Troca de Dívida */}
          <div className="lg:col-span-7 space-y-6">
            {/* Organizador Salarial 50/30/20 */}
            <div className="rounded-xl border bg-card p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold">Organizador Salarial (Método 50 / 30 / 20)</h2>
                  <p className="text-xs text-muted-foreground">
                    Ajuste sua renda líquida mensal para definir limites saudáveis sem planilha complexa
                  </p>
                </div>
                <div className="font-mono-num text-base font-extrabold text-primary">
                  {formatBRL(checkup.monthlyIncome)}
                </div>
              </div>

              <input
                id="emp-income-slider"
                type="range"
                min={1800}
                max={30000}
                step={200}
                value={checkup.monthlyIncome}
                onChange={(e) => setCheckup((p) => ({ ...p, monthlyIncome: Number(e.target.value) }))}
                className="w-full accent-primary cursor-pointer"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border bg-background p-3.5">
                  <div className="text-xs text-muted-foreground">50% Custo Essencial</div>
                  <div className="font-mono-num mt-1 text-lg font-extrabold">
                    {formatBRL(checkup.monthlyIncome * 0.5)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">Moradia, contas, alimentação</div>
                </div>

                <div className="rounded-lg border bg-background p-3.5">
                  <div className="text-xs text-muted-foreground">30% Estilo de Vida</div>
                  <div className="font-mono-num mt-1 text-lg font-extrabold">
                    {formatBRL(checkup.monthlyIncome * 0.3)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">Lazer, bem-estar, compras</div>
                </div>

                <div className="rounded-lg border bg-background p-3.5">
                  <div className="text-xs text-muted-foreground">20% Quitação &amp; Futuro</div>
                  <div className="font-mono-num mt-1 text-lg font-extrabold text-accent">
                    {formatBRL(checkup.monthlyIncome * 0.2)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">Quitar dívidas / Reserva Selic</div>
                </div>
              </div>
            </div>

            {/* Simulador de Alívio Mensal: Dívida Cara vs. Consignado Corporativo */}
            <div className="rounded-xl border bg-card p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wide text-accent">
                    Calculadora Anti-Juros Abusivos
                  </span>
                  <h3 className="text-base font-bold mt-0.5">
                    Quanto você economiza trocando dívida cara por Consignado Corporativo?
                  </h3>
                </div>
                <span className="font-mono-num text-sm font-bold">
                  Saldo: {formatBRL(debtAmount)}
                </span>
              </div>

              <input
                id="emp-debt-slider"
                type="range"
                min={2000}
                max={60000}
                step={1000}
                value={debtAmount}
                onChange={(e) =>
                  setCheckup((p) => ({
                    ...p,
                    expensiveDebtAmount: Number(e.target.value),
                    hasExpensiveDebt: true,
                  }))
                }
                className="w-full accent-primary cursor-pointer"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border bg-background p-3">
                  <div className="text-xs text-muted-foreground">Cartão / Pessoal (~9,5% a.m.)</div>
                  <div className="font-mono-num mt-1 text-sm font-extrabold text-destructive">
                    24x de {formatBRL(oldInstallment)}
                  </div>
                </div>

                <div className="rounded-lg border bg-background p-3">
                  <div className="text-xs text-muted-foreground">Consignado TalentPass (1,65% a.m.)</div>
                  <div className="font-mono-num mt-1 text-sm font-extrabold text-accent">
                    24x de {formatBRL(consignadoInstallment)}
                  </div>
                </div>

                <div className="rounded-lg bg-accent/10 border border-accent/20 p-3 flex flex-col justify-center">
                  <div className="text-xs font-medium text-muted-foreground">Dinheiro salvo em 24 meses</div>
                  <div className="font-mono-num text-base font-extrabold text-accent">
                    {formatBRL(totalSavedOnDebt)}
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  id="emp-btn-simulate-debt-swap"
                  size="sm"
                  variant={checkup.hasExpensiveDebt ? "default" : "outline"}
                  className="text-xs font-semibold"
                  onClick={() => openOfferModal(FINANCIAL_OFFERS[0])}
                >
                  Simular proposta para quitar {formatBRL(debtAmount)}
                  <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bloco 2: Vitrine Contextual de Soluções Financeiras (Monetização) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Condições Corporativas Exclusivas
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold mt-0.5">
                Soluções Recomendadas pelo Seu Planejamento
              </h2>
            </div>
            <p className="text-xs text-muted-foreground">
              Ordenadas automaticamente de acordo com as prioridades do seu Raio-X
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {orderedOffers.map((offer, index) => {
              const isTopPriority =
                index === 0 ||
                (offer.category === "consignado" && checkup.hasExpensiveDebt) ||
                (offer.category === "imobiliario" && checkup.wantsRealEstate) ||
                (offer.category === "seguros" && checkup.hasDependentsUninsured) ||
                (offer.category === "investimentos" && checkup.investsMonthly);

              return (
                <div
                  key={offer.id}
                  className={`rounded-xl bg-card p-5 flex flex-col justify-between space-y-4 shadow-sm transition-shadow hover:shadow-md ${
                    isTopPriority ? "border-2 border-primary" : "border"
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                        {offer.tag}
                      </span>
                      {isTopPriority && (
                        <span className="rounded bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground whitespace-nowrap">
                          Prioridade p/ você
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold leading-snug">{offer.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{offer.description}</p>

                    <div className="rounded-lg bg-secondary/60 px-3 py-2 text-xs font-semibold text-foreground">
                      {offer.rateHighlight}
                    </div>
                  </div>

                  <Button
                    id={`offer-cta-${offer.category}`}
                    variant={isTopPriority ? "default" : "outline"}
                    size="sm"
                    className="w-full text-xs font-semibold"
                    onClick={() => openOfferModal(offer)}
                  >
                    {offer.ctaLabel}
                    <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bloco 3: Pílulas Práticas de Educação Financeira & Paz Mental */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold">Pílulas Práticas de Educação Financeira (5 min)</h2>
              <p className="text-xs text-muted-foreground">
                Guias rápidos e diretos para tomar decisões melhores sem jargão bancário
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FINANCIAL_WELLNESS_PILLS.map((pill) => {
              const isDone = Boolean(completedPills[pill.id]);
              return (
                <button
                  type="button"
                  key={pill.id}
                  onClick={() => setSelectedPill(pill)}
                  className="text-left rounded-xl border bg-card p-4 shadow-sm hover:border-primary transition-colors flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-primary">{pill.category}</span>
                      <span className="text-muted-foreground">{pill.duration}</span>
                    </div>
                    <h3 className="text-sm font-bold leading-snug">{pill.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{pill.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t text-xs">
                    <span className="inline-flex items-center gap-1 font-medium text-foreground">
                      <BookOpen className="h-3.5 w-3.5 text-primary" />
                      Ler guia prático
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 font-semibold text-accent">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Concluído
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Modal de Solicitação Contextual de Produto Financeiro */}
      <Dialog open={Boolean(selectedOffer)} onOpenChange={(open) => !open && setSelectedOffer(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedOffer?.title}</DialogTitle>
            <DialogDescription>
              Atendimento corporativo confidencial vinculado ao benefício de <strong>{displayCompany}</strong>.
            </DialogDescription>
          </DialogHeader>

          {selectedOffer && (
            <div className="space-y-4 py-2">
              <div className="rounded-lg bg-secondary/70 p-3 text-xs space-y-1">
                <div className="font-bold text-primary">{selectedOffer.rateHighlight}</div>
                <p className="text-muted-foreground">{selectedOffer.shortBenefit}</p>
              </div>

              {selectedOffer.category !== "consultoria" && (
                <div className="space-y-1.5">
                  <Label htmlFor="lead-amount-input" className="text-xs">
                    Valor aproximado para simulação (R$)
                  </Label>
                  <Input
                    id="lead-amount-input"
                    type="number"
                    min={500}
                    step={500}
                    value={leadAmount}
                    onChange={(e) => setLeadAmount(Number(e.target.value))}
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="lead-phone-input" className="text-xs">
                  Seu WhatsApp para receber a simulação (opcional)
                </Label>
                <Input
                  id="lead-phone-input"
                  type="tel"
                  placeholder="(11) 99999-9999"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="lead-notes-input" className="text-xs">
                  Objetivo ou dúvida principal
                </Label>
                <Input
                  id="lead-notes-input"
                  placeholder="Ex: Quero comparar taxas sem compromisso"
                  value={leadNotes}
                  onChange={(e) => setLeadNotes(e.target.value)}
                />
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setSelectedOffer(null)}>
              Voltar
            </Button>
            <Button
              id="modal-confirm-lead-btn"
              size="sm"
              onClick={handleConfirmLead}
              disabled={submittingLead}
              className="font-semibold"
            >
              {submittingLead ? "Enviando..." : "Receber proposta personalizada"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de Leitura das Pílulas Práticas */}
      <Dialog open={Boolean(selectedPill)} onOpenChange={(open) => !open && setSelectedPill(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedPill?.title}</DialogTitle>
            <DialogDescription>
              {selectedPill?.category} • Leitura de {selectedPill?.duration}
            </DialogDescription>
          </DialogHeader>

          {selectedPill && (
            <div className="space-y-3 py-2 text-sm leading-relaxed whitespace-pre-line text-foreground/90">
              {selectedPill.content.replace(/\*\*/g, "")}
            </div>
          )}

          <DialogFooter>
            <Button
              size="sm"
              onClick={() => {
                if (selectedPill) {
                  setCompletedPills((prev) => ({ ...prev, [selectedPill.id]: true }));
                }
                setSelectedPill(null);
              }}
            >
              Marcar como concluído
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EmployeeDashboard;
