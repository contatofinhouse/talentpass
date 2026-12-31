import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  LogOut,
  BookOpen,
  Check,
  ArrowUpRight,
  HeartHandshake,
  Loader2,
  Shield,
  Wallet,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import PrevidenciaPlanner from "@/components/PrevidenciaPlanner";
import FinancialGuideModal from "@/components/FinancialGuideModal";
import MoneyTimeMachineCard from "@/components/MoneyTimeMachineCard";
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
import {
  DidacticFinancialPill,
  FINANCIAL_PILL_CATEGORIES,
  FINANCIAL_WELLNESS_PILLS,
} from "@/data/financialPills";

export type EmployeeSectionTab = "plan" | "previdencia" | "offers" | "guides";

interface EmployeeDashboardProps {
  demoMode?: boolean;
  initialSection?: EmployeeSectionTab;
  hideInternalTabs?: boolean;
  onLeadGenerated?: () => void;
}

const PEACE_LEVELS = [
  { level: 1, short: "Em paz", desc: "Contas em dia e sono tranquilo" },
  { level: 2, short: "Estável", desc: "Leve atenção no fechamento do mês" },
  { level: 3, short: "Alerta", desc: "Algumas contas apertando o orçamento" },
  { level: 4, short: "Pressão", desc: "Preocupação frequente com juros e prazos" },
  { level: 5, short: "Crítico", desc: "Estresse financeiro afetando sono e foco" },
];

const formatBRL = (value: number) =>
  `R$ ${Math.round(value).toLocaleString("pt-BR")}`;

const EmployeeDashboard = ({
  demoMode = false,
  initialSection = "plan",
  hideInternalTabs = false,
  onLeadGenerated,
}: EmployeeDashboardProps) => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { profile, loading: profileLoading } = useProfile();
  const { toast } = useToast();

  const [activeSection, setActiveSection] = useState<EmployeeSectionTab>(initialSection);
  const [checkup, setCheckup] = useState<FinancialCheckupState>(DEFAULT_CHECKUP);
  const [currentReserveSaved, setCurrentReserveSaved] = useState<number>(4500);
  const [savingCheckup, setSavingCheckup] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<FinancialProductOffer | null>(null);
  const [leadAmount, setLeadAmount] = useState<number>(12000);
  const [leadPhone, setLeadPhone] = useState<string>("");
  const [leadNotes, setLeadNotes] = useState<string>("");
  const [submittingLead, setSubmittingLead] = useState(false);
  const [selectedPill, setSelectedPill] = useState<DidacticFinancialPill | null>(null);
  const [guideCategory, setGuideCategory] = useState<string>("Todos");
  const [completedPills, setCompletedPills] = useState<Record<string, boolean>>({
    "fin-2": true,
  });

  useEffect(() => {
    setActiveSection(initialSection);
  }, [initialSection]);

  const displayUserName = demoMode
    ? "Alex Costa"
    : profile?.name || user?.user_metadata?.name || user?.email?.split("@")[0] || "Colaborador(a)";

  const firstName = displayUserName.split(" ")[0];

  const displayCompany = demoMode
    ? "Acme Tecnologia SP"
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

  const recommendedPill = useMemo(() => {
    if (checkup.hasExpensiveDebt) return FINANCIAL_WELLNESS_PILLS[0]; // Rotativo
    if (checkup.stressLevel >= 4) return FINANCIAL_WELLNESS_PILLS[4]; // Dinheiro & Ansiedade
    if (!checkup.hasEmergencyFund) return FINANCIAL_WELLNESS_PILLS[2]; // Reserva
    if (checkup.wantsRealEstate) return FINANCIAL_WELLNESS_PILLS[5]; // Imobiliário
    if (checkup.hasDependentsUninsured) return FINANCIAL_WELLNESS_PILLS[7]; // Blindagem Familiar
    return FINANCIAL_WELLNESS_PILLS[3]; // PGBL vs VGBL
  }, [checkup]);

  const filteredPills = useMemo(() => {
    if (guideCategory === "Todos") return FINANCIAL_WELLNESS_PILLS;
    return FINANCIAL_WELLNESS_PILLS.filter((p) => p.category === guideCategory);
  }, [guideCategory]);

  const completedCount = useMemo(
    () => FINANCIAL_WELLNESS_PILLS.filter((p) => completedPills[p.id]).length,
    [completedPills]
  );

  // Cálculos aprofundados: Reserva de Emergência (meta = 6 meses de gastos essenciais = 6 * 50% da renda)
  const monthlyEssentials = Math.round(checkup.monthlyIncome * 0.5);
  const monthlySavingsCapacity = Math.max(100, Math.round(checkup.monthlyIncome * 0.2));
  const targetEmergencyFund = monthlyEssentials * 6;
  const reserveProgressPct = Math.min(100, Math.round((currentReserveSaved / Math.max(1, targetEmergencyFund)) * 100));
  const monthsCovered = (currentReserveSaved / Math.max(1, monthlyEssentials)).toFixed(1).replace(".", ",");
  const monthsToCompleteReserve = Math.max(
    0,
    Math.ceil((targetEmergencyFund - currentReserveSaved) / monthlySavingsCapacity)
  );

  // Simulador de alívio de dívidas
  const debtAmount = Math.max(2000, checkup.expensiveDebtAmount || 10000);
  const oldInstallment = calculateMonthlyInstallment(0.095, 24, debtAmount);
  const consignadoInstallment = calculateMonthlyInstallment(0.0165, 24, debtAmount);
  const monthlyRelief = Math.max(0, oldInstallment - consignadoInstallment);
  const totalSavedOnDebt = monthlyRelief * 24;
  const debtCommitmentPct = Math.min(100, Math.round((oldInstallment / Math.max(1, checkup.monthlyIncome)) * 100));
  const newCommitmentPct = Math.min(100, Math.round((consignadoInstallment / Math.max(1, checkup.monthlyIncome)) * 100));

  const handleSaveCheckup = async () => {
    setSavingCheckup(true);
    await saveFinancialCheckup(checkup, demoMode ? undefined : user?.id);
    setSavingCheckup(false);
    toast({
      title: "Diagnóstico atualizado",
      description: "Suas projeções e recomendações foram salvas em sigilo total.",
    });
  };

  const openOfferModal = (offer: FinancialProductOffer, customAmount?: number, customNote?: string) => {
    setSelectedOffer(offer);
    const defaultVal =
      customAmount ??
      (offer.category === "consignado"
        ? debtAmount
        : offer.category === "investimentos"
        ? Math.round(checkup.monthlyIncome * 3)
        : offer.defaultAmount);
    setLeadAmount(defaultVal);
    setLeadPhone(profile?.phone || "");
    setLeadNotes(customNote || "");
  };

  const handleConfirmLead = async () => {
    if (!selectedOffer) return;
    setSubmittingLead(true);

    const { whatsappUrl } = await submitProductLead({
      userId: demoMode ? undefined : user?.id,
      userName: displayUserName,
      userEmail: demoMode ? "alex@empresa.com.br" : profile?.email || user?.email || "",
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
      title: "Solicitação registrada!",
      description: "Abrindo atendimento confidencial com especialista TalentPass.",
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
    <div className={demoMode ? "space-y-5 w-full max-w-full overflow-x-hidden" : "min-h-screen bg-background pb-16 overflow-x-hidden"}>
      {!demoMode && (
        <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
          <div className="container mx-auto flex h-15 py-3 items-center justify-between">
            <BrandLogo size="sm" />

            <Button variant="ghost" size="sm" onClick={handleLogout} className="rounded-full text-xs">
              <LogOut className="mr-1.5 h-3.5 w-3.5" />
              Sair
            </Button>
          </div>
        </header>
      )}

      <div className={demoMode ? "space-y-5" : "container mx-auto pt-5 space-y-6"}>
        {/* Quando exibindo apenas Previdência direto via aba superior da Demo, renderiza o módulo dedicado sem duplicar o hero */}
        {hideInternalTabs && activeSection === "previdencia" ? (
          <PrevidenciaPlanner
            initialMonthlyIncome={checkup.monthlyIncome}
            onRequestProposal={(offer, amount, note) => openOfferModal(offer, amount, note)}
          />
        ) : (
          <>
            {/* Card Principal Verde Fortuna: Saudação + Índice de Saúde Financeira */}
            <div className="rounded-3xl bg-fortune-velvet p-5 sm:p-7 shadow-lg space-y-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5 min-w-0">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[11px] font-medium text-emerald-100">
                    <Lock className="h-3 w-3 shrink-0 text-emerald-300" />
                    <span className="truncate">100% sigiloso (LGPD) • {displayCompany}</span>
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Olá, {firstName}. Seu painel de saúde financeira e futuro.
                  </h1>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm shrink-0">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-emerald-100">Score Financeiro</div>
                    <div className="text-xs text-emerald-200/90">Equilíbrio &amp; Reserva</div>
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
                  Consultor(a) 1:1 Grátis
                </Button>
              </div>
            </div>

            {/* Navegação Interna 100% Responsiva (2x2 no mobile, 4 colunas no desktop) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-2xl sm:rounded-full border bg-card p-1.5 shadow-sm max-w-2xl">
              {[
                { id: "plan" as const, label: "Orçamento & Dívidas" },
                { id: "previdencia" as const, label: "Previdência & IR" },
                { id: "offers" as const, label: `Soluções (${orderedOffers.length})` },
                { id: "guides" as const, label: `Guias 5 min (${FINANCIAL_WELLNESS_PILLS.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  id={`emp-seg-${tab.id}`}
                  onClick={() => setActiveSection(tab.id)}
                  className={`rounded-xl sm:rounded-full py-2.5 px-2 text-xs font-semibold transition-all truncate ${
                    activeSection === tab.id
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* SEÇÃO 1: ORÇAMENTO, RESERVA DE EMERGÊNCIA & DÍVIDAS */}
            {activeSection === "plan" && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Coluna Esquerda: Diagnóstico & Termômetro */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-5">
                    <div className="space-y-1">
                      <h2 className="font-display text-xl font-semibold">Seu ponto de partida</h2>
                      <p className="text-xs text-muted-foreground">
                        Sem julgamentos — ajuste como está seu momento hoje para montarmos seu plano
                      </p>
                    </div>

                    {/* Termômetro Neutro de Tranquilidade Financeira */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-foreground">
                        Como está sua paz com o dinheiro hoje?
                      </div>
                      <div className="grid grid-cols-5 gap-1">
                        {PEACE_LEVELS.map((p) => {
                          const active = checkup.stressLevel === p.level;
                          return (
                            <button
                              key={p.level}
                              type="button"
                              onClick={() => setCheckup((prev) => ({ ...prev, stressLevel: p.level }))}
                              className={`rounded-xl py-2 px-1 text-center text-[11px] font-semibold border transition-all truncate ${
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

                    {/* Checklist Financeiro */}
                    <div className="space-y-2">
                      {[
                        {
                          id: "chk-debt",
                          label: "Tenho parcelas ou juros altos no cartão / crédito pessoal",
                          checked: checkup.hasExpensiveDebt,
                          toggle: (val: boolean) => setCheckup((p) => ({ ...p, hasExpensiveDebt: val })),
                        },
                        {
                          id: "chk-reserve",
                          label: "Já tenho reserva de emergência acima de 3 meses",
                          checked: checkup.hasEmergencyFund,
                          toggle: (val: boolean) => setCheckup((p) => ({ ...p, hasEmergencyFund: val })),
                        },
                        {
                          id: "chk-home",
                          label: "Quero financiar imóvel ou reduzir a prestação atual",
                          checked: checkup.wantsRealEstate,
                          toggle: (val: boolean) => setCheckup((p) => ({ ...p, wantsRealEstate: val })),
                        },
                        {
                          id: "chk-dependents",
                          label: "Tenho filhos ou dependentes sem seguro de vida/renda",
                          checked: checkup.hasDependentsUninsured,
                          toggle: (val: boolean) => setCheckup((p) => ({ ...p, hasDependentsUninsured: val })),
                        },
                        {
                          id: "chk-invest",
                          label: "Já invisto todo mês pensando na minha aposentadoria",
                          checked: checkup.investsMonthly,
                          toggle: (val: boolean) => setCheckup((p) => ({ ...p, investsMonthly: val })),
                        },
                      ].map((item) => (
                        <button
                          key={item.id}
                          id={item.id}
                          type="button"
                          onClick={() => item.toggle(!item.checked)}
                          className={`w-full flex items-center justify-between gap-3 rounded-2xl border p-3 text-left text-xs sm:text-sm transition-all ${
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

                    <div className="rounded-2xl bg-secondary/60 p-3.5 space-y-1">
                      <div className="text-xs font-bold text-primary">Seu próximo passo mais inteligente:</div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{diagnostic.actionPlan}</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 pt-1">
                      <Button
                        id="emp-btn-save-checkup"
                        variant="outline"
                        className="rounded-full h-11 text-xs font-semibold flex-1"
                        onClick={handleSaveCheckup}
                        disabled={savingCheckup}
                      >
                        {savingCheckup ? "Salvando..." : "Salvar diagnóstico"}
                      </Button>
                      <Button
                        className="rounded-full h-11 text-xs font-semibold flex-1"
                        onClick={() => setActiveSection("previdencia")}
                      >
                        Simular Previdência
                        <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* Card Didático Recomendado para o Momento */}
                  <div className="rounded-3xl border border-amber-300/60 bg-amber-50/60 p-5 shadow-sm space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-900">
                        <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                        Guia recomendado para você • {recommendedPill.duration}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-foreground">
                      {recommendedPill.title}
                    </h3>
                    <p className="text-xs text-foreground/80 leading-relaxed">{recommendedPill.hook}</p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Button
                        type="button"
                        id="emp-btn-open-recommended-guide"
                        size="sm"
                        className="rounded-full h-9 px-4 text-xs font-semibold"
                        onClick={() => setSelectedPill(recommendedPill)}
                      >
                        <BookOpen className="mr-1.5 h-3.5 w-3.5" />
                        Ler guia + desafio rápido
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="rounded-full h-9 px-3 text-xs font-semibold text-primary"
                        onClick={() => setActiveSection("guides")}
                      >
                        Ver todos os {FINANCIAL_WELLNESS_PILLS.length} guias
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Coluna Direita: 50/30/20 + Construtor de Reserva + Troca Inteligente de Dívida */}
                <div className="lg:col-span-7 space-y-5">
                  {/* Organizador Salarial 50/30/20 */}
                  <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                          <Wallet className="h-3.5 w-3.5" />
                          Seu salário trabalhando por você
                        </div>
                        <h2 className="font-display text-xl font-semibold">Para onde vai cada real (50 / 30 / 20)</h2>
                      </div>
                      <div className="font-mono-num text-2xl font-bold text-primary">
                        {formatBRL(checkup.monthlyIncome)}
                      </div>
                    </div>

                    <input
                      id="emp-income-slider"
                      type="range"
                      min={1800}
                      max={35000}
                      step={200}
                      value={checkup.monthlyIncome}
                      onChange={(e) => setCheckup((p) => ({ ...p, monthlyIncome: Number(e.target.value) }))}
                      className="w-full cursor-pointer"
                    />

                    <div className="flex h-2.5 w-full overflow-hidden rounded-full">
                      <div className="w-1/2 bg-primary" />
                      <div className="w-[30%] bg-accent" />
                      <div className="w-[20%] bg-emerald-300" />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl bg-background border p-3.5">
                        <div className="text-xs text-muted-foreground">50% Custo Essencial</div>
                        <div className="font-mono-num mt-1 text-lg font-bold">{formatBRL(monthlyEssentials)}</div>
                        <div className="text-[11px] text-muted-foreground">Moradia, contas e alimentação</div>
                      </div>

                      <div className="rounded-2xl bg-background border p-3.5">
                        <div className="text-xs text-muted-foreground">30% Qualidade de Vida</div>
                        <div className="font-mono-num mt-1 text-lg font-bold">
                          {formatBRL(checkup.monthlyIncome * 0.3)}
                        </div>
                        <div className="text-[11px] text-muted-foreground">Lazer, família e bem-estar</div>
                      </div>

                      <div className="rounded-2xl bg-secondary/70 border border-primary/15 p-3.5">
                        <div className="text-xs font-medium text-primary">20% Reserva &amp; Previdência</div>
                        <div className="font-mono-num mt-1 text-lg font-bold text-primary">
                          {formatBRL(monthlySavingsCapacity)}
                        </div>
                        <div className="text-[11px] text-muted-foreground">Quitação, Selic e PGBL/VGBL</div>
                      </div>
                    </div>
                  </div>

                  {/* Construtor de Reserva de Emergência (6 meses de custo essencial) */}
                  <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                          <Shield className="h-3.5 w-3.5" />
                          Colchão de Segurança (Tesouro Selic / 100% CDI)
                        </div>
                        <h3 className="font-display text-lg font-semibold mt-0.5">
                          Meta de Reserva: {formatBRL(targetEmergencyFund)} (6 meses essenciais)
                        </h3>
                      </div>
                      <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
                        {monthsCovered} meses cobertos
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Valor já guardado hoje em liquidez diária</span>
                        <span className="font-mono-num font-bold">{formatBRL(currentReserveSaved)}</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={Math.max(30000, targetEmergencyFund)}
                        step={500}
                        value={currentReserveSaved}
                        onChange={(e) => setCurrentReserveSaved(Number(e.target.value))}
                        className="w-full cursor-pointer"
                      />
                    </div>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${reserveProgressPct}%` }}
                      />
                    </div>

                    <p className="text-xs text-muted-foreground">
                      {monthsToCompleteReserve === 0
                        ? "Parabéns! Sua reserva de 6 meses está completa. Direcione seus aportes mensais para Previdência e ganho real."
                        : `Poupando os 20% recomendados (${formatBRL(monthlySavingsCapacity)}/mês), você atinge 6 meses de segurança total em cerca de ${monthsToCompleteReserve} meses.`}
                    </p>
                  </div>

                  {/* Simulador de Alívio de Juros & Comprometimento de Renda */}
                  <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                          Alívio Imediato no Bolso
                        </span>
                        <h3 className="font-display text-lg font-semibold mt-0.5">
                          Troca de Dívida Cara vs. Consignado Corporativo
                        </h3>
                      </div>
                      <span className="font-mono-num text-sm font-bold text-foreground">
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
                      className="w-full cursor-pointer"
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl border bg-background p-3.5">
                        <div className="text-[11px] text-muted-foreground">Cartão / Pessoal (~9,5% a.m.)</div>
                        <div className="font-mono-num mt-1 text-sm sm:text-base font-bold text-destructive">
                          24x {formatBRL(oldInstallment)}
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">
                          Compromete {debtCommitmentPct}% da renda
                        </div>
                      </div>

                      <div className="rounded-2xl border bg-background p-3.5">
                        <div className="text-[11px] text-muted-foreground">Consignado TalentPass (1,65%)</div>
                        <div className="font-mono-num mt-1 text-sm sm:text-base font-bold text-primary">
                          24x {formatBRL(consignadoInstallment)}
                        </div>
                        <div className="text-[11px] text-primary font-medium mt-0.5">
                          Cai para {newCommitmentPct}% da renda
                        </div>
                      </div>

                      <div className="rounded-2xl bg-secondary p-3.5 flex flex-col justify-center">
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

                  {/* Simulador Instigante: O Efeito Invisível do Tempo */}
                  <MoneyTimeMachineCard
                    suggestedMonthly={Math.max(250, Math.min(1200, monthlyRelief || monthlySavingsCapacity))}
                    onExplorePrevidencia={() => setActiveSection("previdencia")}
                  />
                </div>
              </div>
            )}

            {/* SEÇÃO 2: PREVIDÊNCIA PRIVADA, PGBL/VGBL & APOSENTADORIA */}
            {activeSection === "previdencia" && (
              <PrevidenciaPlanner
                initialMonthlyIncome={checkup.monthlyIncome}
                onRequestProposal={(offer, amount, note) => openOfferModal(offer, amount, note)}
              />
            )}

            {/* SEÇÃO 3: VITRINE CONTEXTUAL DE SOLUÇÕES */}
            {activeSection === "offers" && (
              <section className="space-y-4">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold">Soluções Recomendadas pelo Seu Plano</h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Condições institucionais negociadas para empresas parceiras, ordenadas pela sua prioridade atual.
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
                                Prioridade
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

            {/* SEÇÃO 4: GUIAS DIDÁTICOS & TRILHA INTERATIVA DE 5 MIN */}
            {activeSection === "guides" && (
              <section className="space-y-5">
                <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                        <Sparkles className="h-3.5 w-3.5" />
                        Trilha de Clareza Financeira • Sem economês
                      </div>
                      <h2 className="font-display text-2xl font-bold">
                        Guias práticos de 5 minutos com exemplos reais e desafios
                      </h2>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Cada guia traz contas reais do dia a dia, mitos desmontados, 3 passos práticos e um desafio
                        relâmpago.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-secondary/70 px-4 py-3 text-left sm:text-right shrink-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                        Seu progresso
                      </div>
                      <div className="font-mono-num text-xl font-bold text-foreground">
                        {completedCount} de {FINANCIAL_WELLNESS_PILLS.length}{" "}
                        <span className="text-xs font-normal text-muted-foreground">concluídos</span>
                      </div>
                    </div>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full bg-primary transition-all duration-300"
                      style={{
                        width: `${Math.round((completedCount / FINANCIAL_WELLNESS_PILLS.length) * 100)}%`,
                      }}
                    />
                  </div>

                  {/* Filtros por tema */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {FINANCIAL_PILL_CATEGORIES.map((cat) => {
                      const active = guideCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setGuideCategory(cat)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                            active
                              ? "bg-primary text-primary-foreground shadow-sm"
                              : "bg-background border text-muted-foreground hover:text-foreground hover:border-primary/40"
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredPills.map((pill) => {
                    const isDone = Boolean(completedPills[pill.id]);
                    const isRecommended = pill.id === recommendedPill.id;
                    return (
                      <button
                        type="button"
                        key={pill.id}
                        id={`guide-card-${pill.id}`}
                        onClick={() => setSelectedPill(pill)}
                        className={`text-left rounded-3xl border bg-card p-5 shadow-sm hover:border-primary hover:shadow-md transition-all flex flex-col justify-between space-y-4 ${
                          isRecommended ? "border-primary/50 ring-1 ring-primary/15" : ""
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-primary">{pill.category}</span>
                            <span className="text-muted-foreground">{pill.duration}</span>
                          </div>
                          {isRecommended && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900">
                              <Sparkles className="h-3 w-3" />
                              Recomendado para você
                            </span>
                          )}
                          <h3 className="font-display text-lg font-semibold leading-snug text-foreground">
                            {pill.title}
                          </h3>
                          <p className="rounded-xl bg-secondary/45 p-2.5 text-xs text-foreground/85 leading-relaxed line-clamp-3">
                            “{pill.hook}”
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t text-xs">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                            <BookOpen className="h-3.5 w-3.5" />
                            Abrir guia
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="inline-flex items-center gap-1 rounded-full bg-background border px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                              <HelpCircle className="h-3 w-3 text-primary" />
                              Desafio
                            </span>
                            {isDone && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 font-semibold text-primary">
                                <Check className="h-3 w-3" />
                                Feito
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {/* Modal de Solicitação Contextual */}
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
                  Objetivo ou observação
                </Label>
                <Input
                  id="lead-notes-input"
                  placeholder="Ex: Quero comparar condições sem compromisso"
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

      {/* Modal Interativo e Didático dos Guias */}
      <FinancialGuideModal
        pill={selectedPill}
        isCompleted={Boolean(selectedPill && completedPills[selectedPill.id])}
        onClose={() => setSelectedPill(null)}
        onComplete={(pillId) => setCompletedPills((prev) => ({ ...prev, [pillId]: true }))}
        onNavigateTab={(tab) => setActiveSection(tab)}
      />
    </div>
  );
};

export default EmployeeDashboard;
