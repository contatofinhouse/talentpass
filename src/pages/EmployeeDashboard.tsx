import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  Lock,
  LogOut,
  BookOpen,
  Check,
  ArrowUpRight,
  HeartHandshake,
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

const PEACE_LEVELS = [
  { level: 1, short: "Plena", desc: "Contas em paz e sono tranquilo" },
  { level: 2, short: "Estável", desc: "Leve atenção no fim do mês" },
  { level: 3, short: "Atenta", desc: "Algumas contas apertando" },
  { level: 4, short: "Ansiosa", desc: "Preocupação frequente com juros" },
  { level: 5, short: "No limite", desc: "Afetando meu sono e bem-estar" },
];

const formatBRL = (value: number) =>
  `R$ ${Math.round(value).toLocaleString("pt-BR")}`;

const EmployeeDashboard = ({ demoMode = false, onLeadGenerated }: EmployeeDashboardProps) => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { profile, loading: profileLoading } = useProfile();
  const { toast } = useToast();

  const [activeSection, setActiveSection] = useState<"plan" | "offers" | "guides">("plan");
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
    : profile?.name || user?.user_metadata?.name || user?.email?.split("@")[0] || "Você";

  const firstName = displayUserName.split(" ")[0];

  const displayCompany = demoMode
    ? "Acme Brasil"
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

  const orderedOffers = useMemo(() => {
    return [...FINANCIAL_OFFERS].sort((a, b) => {
      const idxA = diagnostic.priorityCategories.indexOf(a.category);
      const idxB = diagnostic.priorityCategories.indexOf(b.category);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });
  }, [diagnostic.priorityCategories]);

  const debtAmount = Math.max(2000, checkup.expensiveDebtAmount || 10000);
  const oldInstallment = calculateMonthlyInstallment(0.095, 24, debtAmount);
  const consignadoInstallment = calculateMonthlyInstallment(0.0165, 24, debtAmount);
  const monthlyRelief = Math.max(0, oldInstallment - consignadoInstallment);
  const totalSavedOnDebt = monthlyRelief * 24;

  const handleSaveCheckup = async () => {
    setSavingCheckup(true);
    await saveFinancialCheckup(checkup, demoMode ? undefined : user?.id);
    setSavingCheckup(false);
    toast({
      title: "Plano salvo com carinho",
      description: "Suas prioridades foram atualizadas em sigilo total.",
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
      title: "Tudo pronto!",
      description: "Abrindo atendimento acolhedor da especialista TalentPass.",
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

  const currentPeace = PEACE_LEVELS.find((p) => p.level === checkup.stressLevel) || PEACE_LEVELS[2];

  return (
    <div className={demoMode ? "space-y-5" : "min-h-screen bg-background pb-16"}>
      {!demoMode && (
        <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
          <div className="container mx-auto flex h-15 py-3 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-display text-lg font-bold">talentpass</span>
            </div>

            <Button variant="ghost" size="sm" onClick={handleLogout} className="rounded-full text-xs">
              <LogOut className="mr-1.5 h-3.5 w-3.5" />
              Sair
            </Button>
          </div>
        </header>
      )}

      <div className={demoMode ? "space-y-5" : "container mx-auto pt-5 space-y-6"}>
        {/* Card Principal Verde Fortuna: Saudação + Índice de Tranquilidade */}
        <div className="rounded-3xl bg-fortune-velvet p-5 sm:p-7 shadow-lg space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[11px] font-medium text-emerald-100">
                <Lock className="h-3 w-3 text-emerald-300" />
                Espaço 100% privado • Benefício {displayCompany}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Olá, {firstName}. Vamos cuidar da sua prosperidade?
              </h1>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-emerald-100">Seu Índice Atual</div>
                <div className="text-xs text-emerald-200/90">Saúde &amp; Paz Financeira</div>
              </div>
              <div className="font-mono-num text-3xl sm:text-4xl font-bold text-white">
                {score}
                <span className="text-sm font-normal text-emerald-200">/100</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/15">
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed max-w-2xl">
              {diagnostic.headline}
            </p>
            <Button
              id="emp-btn-book-1on1"
              size="sm"
              className="rounded-full h-10 px-5 bg-white text-primary hover:bg-emerald-50 font-semibold shrink-0 w-full sm:w-auto"
              onClick={() => openOfferModal(FINANCIAL_OFFERS[4])}
            >
              <HeartHandshake className="mr-1.5 h-4 w-4" />
              Consultoria 1:1 Gratuita
            </Button>
          </div>
        </div>

        {/* Navegação Segmentada Mobile-First (Lean: sem rolagem infinita) */}
        <div className="grid grid-cols-3 gap-1.5 rounded-full border bg-card p-1.5 shadow-sm max-w-lg">
          <button
            type="button"
            id="emp-seg-plan"
            onClick={() => setActiveSection("plan")}
            className={`rounded-full py-2.5 px-2 text-xs sm:text-sm font-semibold transition-all ${
              activeSection === "plan"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Meu Plano
          </button>
          <button
            type="button"
            id="emp-seg-offers"
            onClick={() => setActiveSection("offers")}
            className={`rounded-full py-2.5 px-2 text-xs sm:text-sm font-semibold transition-all ${
              activeSection === "offers"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Soluções ({orderedOffers.length})
          </button>
          <button
            type="button"
            id="emp-seg-guides"
            onClick={() => setActiveSection("guides")}
            className={`rounded-full py-2.5 px-2 text-xs sm:text-sm font-semibold transition-all ${
              activeSection === "guides"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Guias 5 min
          </button>
        </div>

        {/* SEÇÃO 1: MEU PLANO (RAIO-X + 50/30/20 + SIMULADOR DE ALÍVIO) */}
        {activeSection === "plan" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Momento & Termômetro Tátil de Paz Mental */}
            <div className="lg:col-span-5 rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-semibold">Seu Momento Hoje</h2>
                <p className="text-xs text-muted-foreground">
                  Toque nas opções abaixo para personalizar seu plano
                </p>
              </div>

              {/* Botões táteis de nível de paz/estresse */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-foreground">
                  Como você se sente em relação às contas?
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {PEACE_LEVELS.map((p) => {
                    const active = checkup.stressLevel === p.level;
                    return (
                      <button
                        key={p.level}
                        type="button"
                        onClick={() => setCheckup((prev) => ({ ...prev, stressLevel: p.level }))}
                        className={`rounded-2xl py-2.5 px-1 text-center text-[11px] font-semibold border transition-all ${
                          active
                            ? "border-primary bg-primary text-primary-foreground shadow-sm"
                            : "bg-background text-muted-foreground hover:bg-secondary/60"
                        }`}
                      >
                        {p.short}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-primary font-medium">{currentPeace.desc}</p>
              </div>

              {/* Opções Lean */}
              <div className="space-y-2">
                {[
                  {
                    id: "chk-debt",
                    label: "Tenho parcelas ou juros altos no cartão / empréstimo",
                    checked: checkup.hasExpensiveDebt,
                    toggle: (val: boolean) => setCheckup((p) => ({ ...p, hasExpensiveDebt: val })),
                  },
                  {
                    id: "chk-reserve",
                    label: "Já possuo uma reserva de tranquilidade (≥ 3 meses)",
                    checked: checkup.hasEmergencyFund,
                    toggle: (val: boolean) => setCheckup((p) => ({ ...p, hasEmergencyFund: val })),
                  },
                  {
                    id: "chk-home",
                    label: "Sonho comprar imóvel ou reduzir prestação atual",
                    checked: checkup.wantsRealEstate,
                    toggle: (val: boolean) => setCheckup((p) => ({ ...p, wantsRealEstate: val })),
                  },
                  {
                    id: "chk-dependents",
                    label: "Tenho filhos ou família que dependem da minha renda",
                    checked: checkup.hasDependentsUninsured,
                    toggle: (val: boolean) => setCheckup((p) => ({ ...p, hasDependentsUninsured: val })),
                  },
                  {
                    id: "chk-invest",
                    label: "Consigo guardar e investir um valor todo mês",
                    checked: checkup.investsMonthly,
                    toggle: (val: boolean) => setCheckup((p) => ({ ...p, investsMonthly: val })),
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    id={item.id}
                    type="button"
                    onClick={() => item.toggle(!item.checked)}
                    className={`w-full flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-left text-xs sm:text-sm transition-all ${
                      item.checked
                        ? "border-primary/40 bg-secondary/70 font-medium text-foreground"
                        : "bg-background text-muted-foreground hover:bg-secondary/30"
                    }`}
                  >
                    <span className="leading-snug">{item.label}</span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        item.checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted-foreground/30 bg-card"
                      }`}
                    >
                      {item.checked && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <Button
                  id="emp-btn-save-checkup"
                  variant="outline"
                  className="rounded-full h-11 text-xs font-semibold flex-1"
                  onClick={handleSaveCheckup}
                  disabled={savingCheckup}
                >
                  {savingCheckup ? "Salvando..." : "Salvar meu momento"}
                </Button>
                <Button
                  className="rounded-full h-11 text-xs font-semibold flex-1"
                  onClick={() => setActiveSection("offers")}
                >
                  Ver recomendações
                  <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            {/* Coluna Direita: Salário 50/30/20 + Alívio de Juros */}
            <div className="lg:col-span-7 space-y-5">
              {/* Organizador 50/30/20 */}
              <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="font-display text-xl font-semibold">Equilíbrio do Seu Salário</h2>
                    <p className="text-xs text-muted-foreground">Regra 50 / 30 / 20 para viver bem hoje sem descuidar do amanhã</p>
                  </div>
                  <div className="font-mono-num text-2xl font-bold text-primary">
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
                  className="w-full cursor-pointer"
                />

                {/* Barra visual elegante */}
                <div className="flex h-2.5 w-full overflow-hidden rounded-full">
                  <div className="w-1/2 bg-primary" />
                  <div className="w-[30%] bg-accent" />
                  <div className="w-[20%] bg-emerald-300" />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-background border p-3.5">
                    <div className="text-xs text-muted-foreground">50% Essenciais</div>
                    <div className="font-mono-num mt-1 text-lg font-bold">
                      {formatBRL(checkup.monthlyIncome * 0.5)}
                    </div>
                    <div className="text-[11px] text-muted-foreground">Casa, mercado e saúde</div>
                  </div>

                  <div className="rounded-2xl bg-background border p-3.5">
                    <div className="text-xs text-muted-foreground">30% Bem-Estar</div>
                    <div className="font-mono-num mt-1 text-lg font-bold">
                      {formatBRL(checkup.monthlyIncome * 0.3)}
                    </div>
                    <div className="text-[11px] text-muted-foreground">Lazer e autocuidado</div>
                  </div>

                  <div className="rounded-2xl bg-secondary/70 border border-primary/15 p-3.5">
                    <div className="text-xs font-medium text-primary">20% Sua Liberdade</div>
                    <div className="font-mono-num mt-1 text-lg font-bold text-primary">
                      {formatBRL(checkup.monthlyIncome * 0.2)}
                    </div>
                    <div className="text-[11px] text-muted-foreground">Reserva e futuro</div>
                  </div>
                </div>
              </div>

              {/* Simulador Lean de Alívio de Juros */}
              <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      Simulador de Alívio Mensal
                    </span>
                    <h3 className="font-display text-xl font-semibold mt-0.5">
                      Troque juros altos por fôlego no orçamento
                    </h3>
                  </div>
                  <span className="font-mono-num text-base font-bold text-foreground">
                    Dívida: {formatBRL(debtAmount)}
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
                  className="w-full cursor-pointer"
                />

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border bg-background p-3.5">
                    <div className="text-[11px] text-muted-foreground">No cartão (~9,5% a.m.)</div>
                    <div className="font-mono-num mt-1 text-sm sm:text-base font-bold text-destructive">
                      24x {formatBRL(oldInstallment)}
                    </div>
                  </div>

                  <div className="rounded-2xl border bg-background p-3.5">
                    <div className="text-[11px] text-muted-foreground">Pelo TalentPass (1,65%)</div>
                    <div className="font-mono-num mt-1 text-sm sm:text-base font-bold text-primary">
                      24x {formatBRL(consignadoInstallment)}
                    </div>
                  </div>

                  <div className="col-span-2 sm:col-span-1 rounded-2xl bg-secondary p-3.5 flex flex-col justify-center">
                    <div className="text-[11px] font-medium text-secondary-foreground">Economia em 24 meses</div>
                    <div className="font-mono-num text-base sm:text-lg font-bold text-primary">
                      {formatBRL(totalSavedOnDebt)}
                    </div>
                  </div>
                </div>

                <Button
                  id="emp-btn-simulate-debt-swap"
                  className="w-full sm:w-auto rounded-full h-11 px-6 text-xs sm:text-sm font-semibold"
                  onClick={() => openOfferModal(FINANCIAL_OFFERS[0])}
                >
                  Liberar {formatBRL(monthlyRelief)}/mês no meu orçamento
                  <ArrowUpRight className="ml-1.5 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* SEÇÃO 2: VITRINE CONTEXTUAL DE SOLUÇÕES */}
        {activeSection === "offers" && (
          <section className="space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold">
                Escolhidas para o seu momento
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Condições negociadas para empresas parceiras, ordenadas pela sua prioridade atual.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {orderedOffers.map((offer, index) => {
                const isRecommended =
                  index === 0 ||
                  (offer.category === "consignado" && checkup.hasExpensiveDebt) ||
                  (offer.category === "imobiliario" && checkup.wantsRealEstate) ||
                  (offer.category === "seguros" && checkup.hasDependentsUninsured) ||
                  (offer.category === "investimentos" && checkup.investsMonthly);

                return (
                  <div
                    key={offer.id}
                    className={`rounded-3xl bg-card p-6 flex flex-col justify-between space-y-5 shadow-sm transition-shadow hover:shadow-md ${
                      isRecommended ? "border-2 border-primary" : "border"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                          {offer.tag}
                        </span>
                        {isRecommended && (
                          <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-bold text-primary whitespace-nowrap">
                            Ideal p/ você
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-semibold leading-snug">{offer.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {offer.description}
                      </p>

                      <div className="rounded-2xl bg-secondary/60 px-3.5 py-2.5 text-xs font-semibold text-secondary-foreground">
                        {offer.rateHighlight}
                      </div>
                    </div>

                    <Button
                      id={`offer-cta-${offer.category}`}
                      variant={isRecommended ? "default" : "outline"}
                      className="w-full rounded-full h-11 text-xs sm:text-sm font-semibold"
                      onClick={() => openOfferModal(offer)}
                    >
                      {offer.ctaLabel}
                      <ArrowUpRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* SEÇÃO 3: GUIAS RÁPIDOS DE 5 MIN */}
        {activeSection === "guides" && (
          <section className="space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold">Pílulas de Autonomia Financeira</h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Leituras leves de 5 minutos, sem economês, para decisões seguras.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FINANCIAL_WELLNESS_PILLS.map((pill) => {
                const isDone = Boolean(completedPills[pill.id]);
                return (
                  <button
                    type="button"
                    key={pill.id}
                    onClick={() => setSelectedPill(pill)}
                    className="text-left rounded-3xl border bg-card p-5 shadow-sm hover:border-primary transition-colors flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-primary">{pill.category}</span>
                        <span className="text-muted-foreground">{pill.duration}</span>
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-snug">{pill.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {pill.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                        <BookOpen className="h-3.5 w-3.5" />
                        Abrir guia
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 font-semibold text-primary">
                          <Check className="h-3 w-3" />
                          Lido
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Modal Elegante de Solicitação */}
      <Dialog open={Boolean(selectedOffer)} onOpenChange={(open) => !open && setSelectedOffer(null)}>
        <DialogContent className="sm:max-w-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">{selectedOffer?.title}</DialogTitle>
            <DialogDescription>
              Atendimento sigiloso e gratuito pelo benefício <strong>{displayCompany}</strong>.
            </DialogDescription>
          </DialogHeader>

          {selectedOffer && (
            <div className="space-y-4 py-2">
              <div className="rounded-2xl bg-secondary/70 p-3.5 text-xs space-y-1">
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
                    className="rounded-xl h-11"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="lead-phone-input" className="text-xs">
                  Seu WhatsApp (opcional)
                </Label>
                <Input
                  id="lead-phone-input"
                  type="tel"
                  placeholder="(11) 99999-9999"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  className="rounded-xl h-11"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="lead-notes-input" className="text-xs">
                  Como podemos ajudar você?
                </Label>
                <Input
                  id="lead-notes-input"
                  placeholder="Ex: Quero simular sem compromisso"
                  value={leadNotes}
                  onChange={(e) => setLeadNotes(e.target.value)}
                  className="rounded-xl h-11"
                />
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" className="rounded-full h-11" onClick={() => setSelectedOffer(null)}>
              Voltar
            </Button>
            <Button
              id="modal-confirm-lead-btn"
              onClick={handleConfirmLead}
              disabled={submittingLead}
              className="rounded-full h-11 px-6 font-semibold"
            >
              {submittingLead ? "Enviando..." : "Receber simulação"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de Leitura dos Guias */}
      <Dialog open={Boolean(selectedPill)} onOpenChange={(open) => !open && setSelectedPill(null)}>
        <DialogContent className="sm:max-w-lg rounded-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">{selectedPill?.title}</DialogTitle>
            <DialogDescription>
              {selectedPill?.category} • Leitura leve de {selectedPill?.duration}
            </DialogDescription>
          </DialogHeader>

          {selectedPill && (
            <div className="space-y-3 py-2 text-sm leading-relaxed whitespace-pre-line text-foreground/90">
              {selectedPill.content.replace(/\*\*/g, "")}
            </div>
          )}

          <DialogFooter>
            <Button
              className="rounded-full h-11 px-6 font-semibold w-full sm:w-auto"
              onClick={() => {
                if (selectedPill) {
                  setCompletedPills((prev) => ({ ...prev, [selectedPill.id]: true }));
                }
                setSelectedPill(null);
              }}
            >
              Concluir leitura
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EmployeeDashboard;
