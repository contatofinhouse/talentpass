import { supabase } from "@/integrations/supabase";

export type ProductCategory =
  | "consignado"
  | "imobiliario"
  | "seguros"
  | "investimentos"
  | "consultoria";

export interface FinancialCheckupState {
  monthlyIncome: number;
  expensiveDebtAmount: number;
  hasExpensiveDebt: boolean;
  hasEmergencyFund: boolean;
  wantsRealEstate: boolean;
  hasDependentsUninsured: boolean;
  investsMonthly: boolean;
  stressLevel: number; // 1 (tranquilo) a 5 (alto estresse financeiro)
}

export interface FinancialProductOffer {
  id: string;
  category: ProductCategory;
  tag: string;
  title: string;
  shortBenefit: string;
  description: string;
  rateHighlight: string;
  ctaLabel: string;
  estimatedCommissionRate: number; // decimal ou fixo se isFixedCommission
  isFixedCommission?: boolean;
  defaultAmount: number;
}

export interface ProductLeadRecord {
  id: string;
  user_id?: string | null;
  user_name: string;
  user_email: string;
  user_phone?: string;
  company_name?: string;
  product_category: ProductCategory;
  product_title: string;
  simulated_amount: number;
  estimated_commission: number;
  diagnostic_score: number;
  notes: string;
  status: "novo" | "em_atendimento" | "convertido" | "arquivado";
  created_at: string;
}

export const FINHOUSE_WHATSAPP = "5511955842951";

export const DEFAULT_CHECKUP: FinancialCheckupState = {
  monthlyIncome: 5800,
  expensiveDebtAmount: 10000,
  hasExpensiveDebt: true,
  hasEmergencyFund: false,
  wantsRealEstate: false,
  hasDependentsUninsured: true,
  investsMonthly: false,
  stressLevel: 4,
};

export const FINANCIAL_OFFERS: FinancialProductOffer[] = [
  {
    id: "consignado-corporativo",
    category: "consignado",
    tag: "Crédito Consignado CLT & Troca de Dívida",
    title: "Quitação Inteligente de Juros Altos",
    shortBenefit: "Reduza parcelas do cartão ou empréstimo pessoal em até 62%",
    description:
      "Substitua dívidas caras (rotativo, cheque especial ou crédito pessoal) por linha consignada corporativa com desconto em folha e Custo Efetivo Total drasticamente menor.",
    rateHighlight: "Taxas a partir de 1,65% a.m.",
    ctaLabel: "Simular troca de dívida",
    estimatedCommissionRate: 0.04, // 4% sobre volume originado
    defaultAmount: 12000,
  },
  {
    id: "credito-imobiliario-home-equity",
    category: "imobiliario",
    tag: "Crédito Imobiliário & Home Equity",
    title: "Financiamento, Portabilidade ou Garantia de Imóvel",
    shortBenefit: "Comparativo multibancos para financiar ou reduzir prestação atual",
    description:
      "Compare condições em todos os grandes bancos para compra de imóvel, portabilidade de financiamento caro ou crédito com garantia de imóvel (Home Equity) de longo prazo.",
    rateHighlight: "A partir de 0,89% a.m. + TR / IPCA",
    ctaLabel: "Comparar taxas imobiliárias",
    estimatedCommissionRate: 0.01, // 1% fee originação imobiliária
    defaultAmount: 280000,
  },
  {
    id: "seguros-protecao-familiar",
    category: "seguros",
    tag: "Seguros & Proteção de Renda",
    title: "Seguro de Vida, Doenças Graves, Renda & Auto",
    shortBenefit: "Tarifa corporativa até 30% menor para proteger sua família",
    description:
      "Evite desestruturação financeira em imprevistos médicos, invalidez ou perda de renda com apólices dimensionadas exatamente para o seu custo fixo familiar.",
    rateHighlight: "Planos a partir de R$ 34,90/mês",
    ctaLabel: "Cotar proteção sob medida",
    estimatedCommissionRate: 360,
    isFixedCommission: true,
    defaultAmount: 150000,
  },
  {
    id: "investimentos-previdencia",
    category: "investimentos",
    tag: "Investimentos & Benefício Fiscal",
    title: "Carteira Reserva Selic, Renda Fixa & Previdência PGBL",
    shortBenefit: "Rentabilidade institucional + até 12% de dedução no IR",
    description:
      "Estruture sua reserva de emergência com liquidez diária e monte uma carteira diversificada sem conflito de interesses para aposentadoria e objetivos de médio prazo.",
    rateHighlight: "100% CDI+ e fundos sem taxa abusiva",
    ctaLabel: "Montar carteira recomendada",
    estimatedCommissionRate: 0.008,
    defaultAmount: 25000,
  },
  {
    id: "consultoria-financeira-1on1",
    category: "consultoria",
    tag: "Consultoria Financeira Individual",
    title: "Sessão 1:1 Confidencial com Especialista",
    shortBenefit: "30 min gratuitos pelo benefício da sua empresa",
    description:
      "Atendimento individual e sigiloso para montar seu plano de quitação de passivos, organização familiar, planejamento sucessório ou alocação de patrimônio.",
    rateHighlight: "1ª sessão 100% gratuita",
    ctaLabel: "Agendar sessão confidencial",
    estimatedCommissionRate: 550,
    isFixedCommission: true,
    defaultAmount: 1,
  },
];

export function calculateFinancialScore(state: FinancialCheckupState): number {
  let score = 52;
  if (state.hasExpensiveDebt) score -= 22;
  else score += 14;

  if (state.hasEmergencyFund) score += 16;
  else score -= 8;

  if (state.hasDependentsUninsured) score -= 8;
  else score += 6;

  if (state.investsMonthly) score += 14;

  // Ajuste pelo nível de estresse percebido (1 tranquilo .. 5 crítico)
  score -= (state.stressLevel - 3) * 4;

  return Math.max(15, Math.min(98, Math.round(score)));
}

export function getDiagnosticSummary(state: FinancialCheckupState): {
  headline: string;
  actionPlan: string;
  priorityCategories: ProductCategory[];
} {
  const priorities: ProductCategory[] = [];

  if (state.hasExpensiveDebt) priorities.push("consignado");
  if (state.hasDependentsUninsured) priorities.push("seguros");
  if (state.wantsRealEstate) priorities.push("imobiliario");
  if (state.investsMonthly || state.hasEmergencyFund) priorities.push("investimentos");
  priorities.push("consultoria");

  if (state.hasExpensiveDebt) {
    return {
      headline: "Primeiro passo: estancar juros altos e devolver leveza para o seu mês",
      actionPlan:
        "Juros de cartão ou crédito pessoal drenam sua energia e aumentam o estresse no dia a dia. Antes de pensar em investir, vale trocar essa dívida cara por uma linha corporativa com parcela bem menor — o alívio aparece já no próximo mês.",
      priorityCategories: priorities,
    };
  }

  if (!state.hasEmergencyFund) {
    return {
      headline: "Primeiro passo: montar seu colchão de paz (de 3 a 6 meses)",
      actionPlan:
        "Ótima notícia: você está longe de dívidas caras! O próximo movimento é criar sua reserva de emergência em liquidez diária segura (Tesouro Selic ou CDB 100% CDI) — ela é o melhor remédio contra sustos e noites mal dormidas.",
      priorityCategories: priorities,
    };
  }

  if (state.hasDependentsUninsured) {
    return {
      headline: "Primeiro passo: blindar quem depende da sua renda",
      actionPlan:
        "Suas contas estão organizadas, mas sua família ainda fica vulnerável em caso de imprevisto médico ou afastamento temporário. Uma proteção coletiva custa bem pouco por mês e garante tranquilidade em vida.",
      priorityCategories: priorities,
    };
  }

  if (state.wantsRealEstate) {
    return {
      headline: "Primeiro passo: economizar anos no seu plano imobiliário",
      actionPlan:
        "Com o orçamento em dia, vale comparar o Custo Efetivo Total (CET) entre bancos ou simular portabilidade e amortização com FGTS — pequenas diferenças na taxa viram dezenas de milhares de reais no seu bolso.",
      priorityCategories: priorities,
    };
  }

  return {
    headline: "Base forte! Agora é hora de fazer o dinheiro trabalhar por você",
    actionPlan:
      "Você já superou o aperto básico. O próximo nível é multiplicar patrimônio acima da inflação e aproveitar benefícios fiscais (como o PGBL no Imposto de Renda) para construir liberdade lá na frente.",
    priorityCategories: priorities,
  };
}

export function calculateMonthlyInstallment(rateMonthly: number, months: number, principal: number): number {
  if (principal <= 0 || months <= 0) return 0;
  if (rateMonthly <= 0) return principal / months;
  return (principal * rateMonthly) / (1 - Math.pow(1 + rateMonthly, -months));
}

export function estimateCommission(offer: FinancialProductOffer, amount: number): number {
  if (offer.isFixedCommission) return offer.estimatedCommissionRate;
  return Math.round(Math.max(amount, offer.defaultAmount) * offer.estimatedCommissionRate);
}

const CHECKUP_STORAGE_PREFIX = "tp_fin_checkup_v2_";
const LEADS_STORAGE_KEY = "tp_product_leads_v2";

export async function loadFinancialCheckup(userId?: string): Promise<FinancialCheckupState> {
  const localKey = `${CHECKUP_STORAGE_PREFIX}${userId || "guest"}`;
  let localFallback: FinancialCheckupState | null = null;

  try {
    const raw = localStorage.getItem(localKey);
    if (raw) localFallback = JSON.parse(raw);
  } catch {
    // ignore storage errors
  }

  if (!userId) {
    return localFallback || DEFAULT_CHECKUP;
  }

  try {
    const { data, error } = await supabase
      .from("financial_checkups")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (!error && data) {
      const mapped: FinancialCheckupState = {
        monthlyIncome: Number(data.monthly_income ?? DEFAULT_CHECKUP.monthlyIncome),
        expensiveDebtAmount: Number(data.expensive_debt_amount ?? DEFAULT_CHECKUP.expensiveDebtAmount),
        hasExpensiveDebt: Boolean(data.has_expensive_debt),
        hasEmergencyFund: Boolean(data.has_emergency_fund),
        wantsRealEstate: Boolean(data.wants_real_estate),
        hasDependentsUninsured: Boolean(data.has_dependents_uninsured),
        investsMonthly: Boolean(data.invests_monthly),
        stressLevel: Number(data.stress_level ?? 3),
      };
      localStorage.setItem(localKey, JSON.stringify(mapped));
      return mapped;
    }
  } catch {
    // fallback gracefully if table not migrated yet
  }

  return localFallback || DEFAULT_CHECKUP;
}

export async function saveFinancialCheckup(
  state: FinancialCheckupState,
  userId?: string
): Promise<{ persistedRemote: boolean }> {
  const localKey = `${CHECKUP_STORAGE_PREFIX}${userId || "guest"}`;
  try {
    localStorage.setItem(localKey, JSON.stringify(state));
  } catch {
    // ignore
  }

  if (!userId) return { persistedRemote: false };

  const score = calculateFinancialScore(state);
  const primaryGoal = state.hasExpensiveDebt
    ? "quitar_dividas"
    : !state.hasEmergencyFund
    ? "reserva_emergencia"
    : state.wantsRealEstate
    ? "imovel"
    : "investir_patrimonio";

  try {
    const { error } = await supabase.from("financial_checkups").upsert(
      {
        user_id: userId,
        monthly_income: state.monthlyIncome,
        expensive_debt_amount: state.expensiveDebtAmount,
        has_expensive_debt: state.hasExpensiveDebt,
        has_emergency_fund: state.hasEmergencyFund,
        wants_real_estate: state.wantsRealEstate,
        has_dependents_uninsured: state.hasDependentsUninsured,
        invests_monthly: state.investsMonthly,
        stress_level: state.stressLevel,
        health_score: score,
        primary_goal: primaryGoal,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );

    return { persistedRemote: !error };
  } catch {
    return { persistedRemote: false };
  }
}

export async function submitProductLead(params: {
  userId?: string;
  userName: string;
  userEmail: string;
  userPhone?: string;
  companyName?: string;
  offer: FinancialProductOffer;
  simulatedAmount: number;
  diagnosticScore: number;
  notes: string;
}): Promise<{ lead: ProductLeadRecord; whatsappUrl: string }> {
  const commission = estimateCommission(params.offer, params.simulatedAmount);
  const record: ProductLeadRecord = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    user_id: params.userId || null,
    user_name: params.userName || "Colaborador TalentPass",
    user_email: params.userEmail || "",
    user_phone: params.userPhone || "",
    company_name: params.companyName || "Empresa Parceira",
    product_category: params.offer.category,
    product_title: params.offer.title,
    simulated_amount: params.simulatedAmount,
    estimated_commission: commission,
    diagnostic_score: params.diagnosticScore,
    notes: params.notes,
    status: "novo",
    created_at: new Date().toISOString(),
  };

  // Salva localmente para visibilidade instantânea na sessão/demo
  try {
    const existingRaw = localStorage.getItem(LEADS_STORAGE_KEY);
    const existing: ProductLeadRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 100)));
  } catch {
    // ignore
  }

  // Persiste no Supabase se autenticado / tabela disponível
  if (params.userId) {
    try {
      await supabase.from("product_leads").insert({
        user_id: params.userId,
        user_name: record.user_name,
        user_email: record.user_email,
        user_phone: record.user_phone,
        company_name: record.company_name,
        product_category: record.product_category,
        product_title: record.product_title,
        simulated_amount: record.simulated_amount,
        estimated_commission: record.estimated_commission,
        diagnostic_score: record.diagnostic_score,
        notes: record.notes,
        status: "novo",
      });
    } catch {
      // ignore if SQL migration pending
    }
  }

  const formattedVal =
    params.offer.category === "consultoria"
      ? "Sessão 1:1 Gratuita"
      : `R$ ${Number(params.simulatedAmount).toLocaleString("pt-BR")}`;

  const msg = [
    `Olá! Vim pelo benefício financeiro *TalentPass* (${record.company_name}).`,
    `Gostaria de atendimento para: *${params.offer.title}* (${params.offer.tag}).`,
    `Valor/Escopo simulado: *${formattedVal}*`,
    params.notes ? `Observação: ${params.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${FINHOUSE_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  return { lead: record, whatsappUrl };
}

export async function fetchAllProductLeads(): Promise<ProductLeadRecord[]> {
  let localLeads: ProductLeadRecord[] = [];
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    if (raw) localLeads = JSON.parse(raw);
  } catch {
    // ignore
  }

  try {
    const { data, error } = await supabase
      .from("product_leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);

    if (!error && data && data.length > 0) {
      return data as ProductLeadRecord[];
    }
  } catch {
    // ignore
  }

  return localLeads;
}
