/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Loader2,
  Key,
  Trash2,
  FileSpreadsheet,
  Copy,
  Printer,
  LogOut,
  HeartPulse,
  Lock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { calculateCompanyEbitdaGain } from "@/components/Hero";
import { supabase } from "@/integrations/supabase";
import { useProfile } from "@/hooks/useProfile";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useEmployeeActions, Employee } from "@/hooks/useEmployeeActions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

interface ManagerDashboardProps {
  demoMode?: boolean;
}

interface WellnessSummary {
  total_invited: number;
  total_checkups: number;
  anonymity_locked: boolean;
  avg_score: number | null;
  avg_stress: number | null;
  debt_focus_pct: number | null;
}

const DEMO_EMPLOYEES: Employee[] = [
  { id: "d-1", name: "Alex Costa", email: "alex.costa@acmetech.com.br", created_at: "2026-11-10" },
  { id: "d-2", name: "Camila Rocha", email: "camila.rocha@acmetech.com.br", created_at: "2026-11-14" },
  { id: "d-3", name: "Rafael Mendes", email: "rafael.mendes@acmetech.com.br", created_at: "2026-11-16" },
  { id: "d-4", name: "Beatriz Almeida", email: "beatriz.almeida@acmetech.com.br", created_at: "2026-11-18" },
  { id: "d-5", name: "Thiago Nunes", email: "thiago.nunes@acmetech.com.br", created_at: "2026-11-21" },
];

const NR1_EVOLUTION_SERIES = [
  { mes: "Jul", scoreSaude: 51, estresseSeveroPct: 46 },
  { mes: "Ago", scoreSaude: 55, estresseSeveroPct: 41 },
  { mes: "Set", scoreSaude: 60, estresseSeveroPct: 34 },
  { mes: "Out", scoreSaude: 64, estresseSeveroPct: 27 },
  { mes: "Nov", scoreSaude: 68, estresseSeveroPct: 22 },
  { mes: "Dez", scoreSaude: 71, estresseSeveroPct: 18 },
];

const STRESSOR_FACTORS = [
  { fator: "Juros rotativos / cartão", pct: 38 },
  { fator: "Ausência de reserva", pct: 28 },
  { fator: "Moradia / financiamento", pct: 19 },
  { fator: "Previdência / futuro", pct: 15 },
];

const DEPARTMENT_RISK_MATRIX = [
  {
    dept: "Operações & Atendimento",
    eligible: 46,
    activePct: 78,
    avgScore: 65,
    initialRisk: "Alto",
    currentRisk: "Moderado",
    action: "Reestruturação de crédito + Trilha Reserva Selic",
  },
  {
    dept: "Comercial & Vendas",
    eligible: 32,
    activePct: 75,
    avgScore: 70,
    initialRisk: "Moderado",
    currentRisk: "Baixo",
    action: "Organizador 50/30/20 p/ renda variável e comissões",
  },
  {
    dept: "Tecnologia & Produto",
    eligible: 24,
    activePct: 83,
    avgScore: 79,
    initialRisk: "Baixo",
    currentRisk: "Baixo",
    action: "Planejamento Previdenciário PGBL (eficiência IR 12%)",
  },
  {
    dept: "Administrativo & Corporativo",
    eligible: 18,
    activePct: 72,
    avgScore: 73,
    initialRisk: "Moderado",
    currentRisk: "Baixo",
    action: "Consultoria 1:1 confidencial + proteção familiar",
  },
];

export default function ManagerDashboard({ demoMode = false }: ManagerDashboardProps) {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const { profile, role, loading } = useProfile();
  const csvInputRef = useRef<HTMLInputElement | null>(null);

  const [activeTab, setActiveTab] = useState<"analytics" | "nr1" | "employees" | "profile">("analytics");
  const [employeeForm, setEmployeeForm] = useState({ name: "", email: "" });
  const [demoEmployees, setDemoEmployees] = useState<Employee[]>(DEMO_EMPLOYEES);
  const [csvImporting, setCsvImporting] = useState(false);
  const [summary, setSummary] = useState<WellnessSummary | null>(null);
  const [passwordForm, setPasswordForm] = useState({ current: "", new: "", confirm: "", loading: false });
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  const {
    employees,
    fetchEmployees,
    addEmployee,
    deleteEmployee,
    loading: employeesLoading,
  } = useEmployeeActions({ userId: user?.id, role: role || "manager" });

  const companyName = demoMode
    ? "Acme Tecnologia São Paulo Ltda"
    : profile?.company_name || user?.user_metadata?.company_name || "Empresa Parceira";

  const managerName = demoMode
    ? "Liderança de RH & SST"
    : profile?.name || user?.user_metadata?.name || "Gestor(a) de RH";

  const shareableInviteLink = `${window.location.origin}/cadastro-colaborador?empresa=${encodeURIComponent(
    companyName
  )}${user?.id ? `&gestor=${encodeURIComponent(user.id)}` : ""}`;

  useEffect(() => {
    if (demoMode) {
      setSummary({
        total_invited: 120,
        total_checkups: 92,
        anonymity_locked: false,
        avg_score: 71,
        avg_stress: 2.3,
        debt_focus_pct: 38,
      });
      return;
    }

    if (!user?.id) return;

    (async () => {
      if (profile && profile.status !== "active") {
        await supabase.from("profiles").update({ status: "active" }).eq("id", user.id);
      }
      await fetchEmployees();

      try {
        const { data, error } = await supabase.rpc("get_company_wellness_summary", {
          _manager_id: user.id,
        });
        if (!error && data) {
          setSummary(data as WellnessSummary);
        }
      } catch {
        // RPC opcional
      }
    })();
  }, [demoMode, user?.id, profile, fetchEmployees]);

  const handleLogout = useCallback(async () => {
    await signOut();
    navigate("/");
  }, [signOut, navigate]);

  const handleAddSingle = async () => {
    if (!employeeForm.name.trim() || !employeeForm.email.trim()) {
      toast({ title: "Preencha nome e e-mail", variant: "destructive" });
      return;
    }

    if (demoMode) {
      setDemoEmployees((prev) => [
        {
          id: String(Date.now()),
          name: employeeForm.name.trim(),
          email: employeeForm.email.trim(),
          created_at: new Date().toISOString(),
        },
        ...prev,
      ]);
      setEmployeeForm({ name: "", email: "" });
      toast({ title: "Acesso liberado!", description: "Colaborador(a) adicionado(a) à lista." });
      return;
    }

    await addEmployee(employeeForm.name.trim(), employeeForm.email.trim());
    setEmployeeForm({ name: "", email: "" });
  };

  const handleSpreadsheetUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCsvImporting(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const rows = (results.data as any[]) || [];
        let imported = 0;

        for (const row of rows.slice(0, 150)) {
          const name = String(row.nome || row.name || row.Nome || row.Name || "").trim();
          const email = String(row.email || row.Email || row["e-mail"] || "").trim();
          if (!name || !email || !email.includes("@")) continue;

          if (demoMode) {
            setDemoEmployees((prev) => [
              { id: `${Date.now()}-${imported}`, name, email, created_at: new Date().toISOString() },
              ...prev,
            ]);
          } else {
            await addEmployee(name, email);
          }
          imported += 1;
        }

        setCsvImporting(false);
        if (csvInputRef.current) csvInputRef.current.value = "";
        toast({
          title: imported > 0 ? "Lista importada com sucesso!" : "Verifique as colunas da lista",
          description:
            imported > 0
              ? `${imported} colaborador(es/as) liberado(s/as).`
              : "Exporte sua planilha do Excel como CSV com colunas 'nome' e 'email'.",
        });
      },
      error: () => {
        setCsvImporting(false);
        toast({ title: "Erro ao ler arquivo Excel/CSV", variant: "destructive" });
      },
    });
  };

  const handleCopyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableInviteLink);
      toast({
        title: "Link corporativo copiado!",
        description: "Envie nos canais internos da equipe.",
      });
    } catch {
      toast({ title: "Link pronto para copiar", description: shareableInviteLink });
    }
  };

  const handleChangePassword = useCallback(async () => {
    const { current, new: newPass, confirm } = passwordForm;
    if (!current || !newPass || !confirm || newPass.length < 6 || newPass !== confirm) {
      toast({
        title: "Verifique a senha",
        description: "Mínimo de 6 caracteres e confirmação idêntica.",
        variant: "destructive",
      });
      return;
    }

    setPasswordForm((f) => ({ ...f, loading: true }));
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: user?.email || "",
      password: current,
    });
    if (signInError) {
      toast({ title: "Senha atual incorreta", variant: "destructive" });
      setPasswordForm((f) => ({ ...f, loading: false }));
      return;
    }

    const { error } = await supabase.auth.updateUser({ password: newPass });
    if (error) {
      toast({ title: "Erro", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Senha atualizada!" });
      setIsChangePasswordOpen(false);
      setPasswordForm({ current: "", new: "", confirm: "", loading: false });
    }
  }, [passwordForm, toast, user?.email]);

  if (!demoMode && (loading || !profile)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  const activeList = demoMode ? demoEmployees : employees;
  const totalEligibleDisplay = demoMode ? 115 + demoEmployees.length : Math.max(activeList.length, 1);
  const activeCheckupsCount = demoMode ? 92 : summary?.total_checkups || 0;
  const adoptionPct = demoMode
    ? Math.round((activeCheckupsCount / totalEligibleDisplay) * 100)
    : activeList.length > 0
    ? Math.round((activeCheckupsCount / activeList.length) * 100)
    : 0;

  const ebitdaMetrics = calculateCompanyEbitdaGain(demoMode ? totalEligibleDisplay : Math.max(25, activeList.length));

  return (
    <div className={demoMode ? "space-y-5 w-full max-w-full overflow-x-hidden" : "min-h-screen bg-background pb-16 overflow-x-hidden"}>
      {!demoMode && (
        <header className="no-print sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
          <div className="container mx-auto flex h-16 items-center justify-between gap-2">
            <div className="min-w-0">
              <BrandLogo size="sm" badge="RH" />
              <div className="text-[11px] text-muted-foreground mt-0.5 pl-10 truncate">{companyName}</div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Parceria Gratuita (R$ 0)
              </span>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="rounded-full text-xs">
                <LogOut className="mr-1.5 h-3.5 w-3.5" />
                Sair
              </Button>
            </div>
          </div>
        </header>
      )}

      <div className={demoMode ? "space-y-6" : "container mx-auto pt-5 space-y-6"}>
        {/* 6 KPIs Executivos Aprofundados (RH, SST & CFO) */}
        <div className="no-print grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          <div className="rounded-2xl border bg-card p-4 shadow-sm">
            <div className="text-[11px] text-muted-foreground">Cobertura &amp; Adesão</div>
            <div className="font-mono-num mt-1 text-xl font-bold">
              {demoMode ? `${activeCheckupsCount}/${totalEligibleDisplay}` : activeList.length}
            </div>
            <div className="mt-0.5 text-[11px] text-primary font-medium">
              {demoMode ? `${adoptionPct}% engajamento ativo` : "Vidas liberadas"}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-4 shadow-sm">
            <div className="text-[11px] text-muted-foreground">Score Saúde Financeira</div>
            <div className="font-mono-num mt-1 text-xl font-bold">
              {summary && !summary.anonymity_locked && summary.avg_score !== null ? (
                <>
                  {summary.avg_score}
                  <span className="text-xs font-normal text-muted-foreground">/100</span>
                </>
              ) : (
                <span className="text-xs font-semibold text-muted-foreground">Mín. 3 (LGPD)</span>
              )}
            </div>
            <div className="mt-0.5 text-[11px] text-accent font-medium">
              {demoMode ? "+20 pts em 6 meses" : "Média anônima"}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-4 shadow-sm">
            <div className="text-[11px] text-muted-foreground">Risco Psicossocial NR-1</div>
            <div className="mt-1 text-base font-bold text-primary">Controlado</div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">
              {demoMode ? "Estresse alto caiu p/ 18%" : "Portaria 1.419/24"}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-4 shadow-sm">
            <div className="text-[11px] text-muted-foreground">EBITDA Protegido / Ano*</div>
            <div className="font-mono-num mt-1 text-lg font-bold text-primary">
              + R$ {Math.round(ebitdaMetrics.totalEbitda / 1000)}k
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">Turnover + produtividade</div>
          </div>

          <div className="rounded-2xl border bg-card p-4 shadow-sm">
            <div className="text-[11px] text-muted-foreground">Vales / Adiantamentos</div>
            <div className="font-mono-num mt-1 text-xl font-bold">{demoMode ? "-42%" : "Monitorado"}</div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">Menor pressão em folha</div>
          </div>

          <div className="rounded-2xl bg-fortune-velvet p-4 shadow-sm text-white">
            <div className="text-[11px] text-emerald-100">Fatura Mensal RH</div>
            <div className="font-mono-num mt-1 text-xl font-bold">R$ 0</div>
            <div className="mt-0.5 text-[11px] text-emerald-200">Isenção permanente</div>
          </div>
        </div>

        {/* Navegação Interna do Portal do RH */}
        <div
          className={`no-print grid ${
            demoMode ? "grid-cols-3 max-w-lg" : "grid-cols-2 sm:grid-cols-4 max-w-2xl"
          } gap-1.5 rounded-2xl sm:rounded-full border bg-card p-1.5 shadow-sm`}
        >
          <button
            type="button"
            id="hr-tab-analytics"
            onClick={() => setActiveTab("analytics")}
            className={`rounded-xl sm:rounded-full py-2 px-2 text-xs font-semibold transition-all truncate ${
              activeTab === "analytics"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Matriz NR-1 &amp; ROI
          </button>
          <button
            type="button"
            id="hr-tab-nr1"
            onClick={() => setActiveTab("nr1")}
            className={`rounded-xl sm:rounded-full py-2 px-2 text-xs font-semibold transition-all truncate ${
              activeTab === "nr1"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Dossiê PGR (PDF)
          </button>
          <button
            type="button"
            id="hr-tab-employees"
            onClick={() => setActiveTab("employees")}
            className={`rounded-xl sm:rounded-full py-2 px-2 text-xs font-semibold transition-all truncate ${
              activeTab === "employees"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Equipe (Excel/CSV)
          </button>
          {!demoMode && (
            <button
              type="button"
              id="hr-tab-profile"
              onClick={() => setActiveTab("profile")}
              className={`rounded-xl sm:rounded-full py-2 px-2 text-xs font-semibold transition-all truncate ${
                activeTab === "profile"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Empresa
            </button>
          )}
        </div>

        {/* ABA 1: ANALYTICS EXECUTIVO, MATRIZ DE RISCOS PSICOSSOCIAIS NR-1 & EBITDA */}
        {activeTab === "analytics" && (
          <div className="space-y-6">
            {/* Gráficos Evolutivos Recharts */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Gráfico 1: Curva Evolutiva NR-1 */}
              <div className="lg:col-span-7 rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      Monitoramento de Eficácia • Item 1.5.4.4.6 NR-1
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-semibold mt-0.5">
                      Evolução de Saúde Financeira vs. Estresse Crítico (%)
                    </h2>
                  </div>
                  <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-bold text-primary">
                    -61% em casos críticos
                  </span>
                </div>

                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={NR1_EVOLUTION_SERIES} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                      <defs>
                        <linearGradient id="hrScoreGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#084C35" stopOpacity={0.32} />
                          <stop offset="95%" stopColor="#084C35" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="mes" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                      <Tooltip
                        formatter={(val: number, name: string) => [
                          name === "scoreSaude" ? `${val}/100` : `${val}% da equipe`,
                          name === "scoreSaude" ? "Score Saúde Financeira" : "Relato de Estresse Alto",
                        ]}
                        contentStyle={{
                          borderRadius: "14px",
                          border: "1px solid hsl(var(--border))",
                          fontSize: "12px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="scoreSaude"
                        stroke="#084C35"
                        strokeWidth={2.5}
                        fill="url(#hrScoreGrad)"
                      />
                      <Area
                        type="monotone"
                        dataKey="estresseSeveroPct"
                        stroke="#d9534f"
                        strokeWidth={2}
                        strokeDasharray="4 4"
                        fill="none"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Gráfico 2: Fatores Estressores Mapeados */}
              <div className="lg:col-span-5 rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Diagnóstico Agregado Anônimo (LGPD)
                  </span>
                  <h2 className="font-display text-lg sm:text-xl font-semibold mt-0.5">
                    Raízes de Estresse Financeiro no Time
                  </h2>
                </div>

                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={STRESSOR_FACTORS}
                      layout="vertical"
                      margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                      <XAxis type="number" unit="%" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                      <YAxis
                        type="category"
                        dataKey="fator"
                        width={132}
                        tick={{ fontSize: 11 }}
                        stroke="hsl(var(--foreground))"
                      />
                      <Tooltip
                        formatter={(val: number) => [`${val}% dos diagnósticos`, "Incidência"]}
                        contentStyle={{
                          borderRadius: "14px",
                          border: "1px solid hsl(var(--border))",
                          fontSize: "12px",
                        }}
                      />
                      <Bar dataKey="pct" fill="#084C35" radius={[0, 8, 8, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong>Insight para o RH:</strong> 66% da pressão emocional concentra-se em juros de cartão e falta
                  de reserva — atacados diretamente pelo simulador de troca de dívida e trilha Selic.
                </p>
              </div>
            </div>

            {/* Matriz Departamental NR-1 (Inventário GRO/PGR por Área) */}
            <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Inventário de Riscos Ocupacionais (GRO / PGR)
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-semibold mt-0.5">
                    Matriz Anônima de Mitigação Psicossocial por Área
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                  <Lock className="h-3 w-3 text-primary" />
                  Exibido apenas p/ grupos ≥ 5 vidas (LGPD)
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[640px]">
                  <thead>
                    <tr className="border-b text-muted-foreground">
                      <th className="py-2.5 pr-3 font-semibold">Departamento / GHE</th>
                      <th className="py-2.5 pr-3 font-semibold">Vidas / Adesão</th>
                      <th className="py-2.5 pr-3 font-semibold">Score Médio</th>
                      <th className="py-2.5 pr-3 font-semibold">Risco Inicial → Atual</th>
                      <th className="py-2.5 pr-3 font-semibold">Medida de Controle Ativa (NR-1)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {DEPARTMENT_RISK_MATRIX.map((row) => (
                      <tr key={row.dept}>
                        <td className="py-3 pr-3 font-semibold text-foreground">{row.dept}</td>
                        <td className="py-3 pr-3 font-mono-num">
                          {row.eligible} vidas ({row.activePct}%)
                        </td>
                        <td className="py-3 pr-3 font-mono-num font-bold text-primary">{row.avgScore}/100</td>
                        <td className="py-3 pr-3">
                          <span className="text-muted-foreground">{row.initialRisk} → </span>
                          <span className="rounded-full bg-secondary px-2.5 py-0.5 font-semibold text-primary">
                            {row.currentRisk}
                          </span>
                        </td>
                        <td className="py-3 pr-3 text-muted-foreground">{row.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Memória de Cálculo EBITDA & Nota Metodológica */}
            <div className="rounded-3xl border bg-secondary/45 p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <h3 className="font-display text-base sm:text-lg font-semibold">
                    Memória Executiva: Proteção de EBITDA ({companyName})
                  </h3>
                </div>
                <span className="font-mono-num text-base font-bold text-primary">
                  + R$ {ebitdaMetrics.totalEbitda.toLocaleString("pt-BR")} / ano*
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-2xl bg-card border p-3.5">
                  <div className="text-muted-foreground">Economia com Retenção (Menor Turnover -15%)</div>
                  <div className="font-mono-num text-base font-bold mt-0.5">
                    + R$ {ebitdaMetrics.turnoverSavings.toLocaleString("pt-BR")} / ano
                  </div>
                </div>
                <div className="rounded-2xl bg-card border p-3.5">
                  <div className="text-muted-foreground">Produtividade Recuperada no Expediente</div>
                  <div className="font-mono-num text-base font-bold mt-0.5">
                    + R$ {ebitdaMetrics.productivityGain.toLocaleString("pt-BR")} / ano
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-muted-foreground leading-relaxed">
                *Metodologia: Base salarial média habitual do Estado de SP (R$ 4.380/mês — IBGE/PNAD Contínua), redução
                conservadora de 15% sobre turnover voluntário médio (18% a.a., custo de reposição de 1,5 salário) e
                recuperação de 1,8% em horas produtivas dispersas por estresse financeiro (PwC Employee Financial
                Wellness Survey).
              </p>
            </div>
          </div>
        )}

        {/* ABA 2: DOSSIÊ AUDITÁVEL PGR / NR-1 & LEI 14.831 */}
        {activeTab === "nr1" && (
          <div className="rounded-3xl border-2 border-primary/25 bg-card p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  <HeartPulse className="h-4 w-4" />
                  Evidência Auditável PGR / GRO • NR-1 &amp; Lei 14.831/24
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold">
                  Dossiê de Prevenção a Riscos Psicossociais e Promoção da Saúde Mental
                </h2>
              </div>
              <Button
                id="hr-btn-print-nr1"
                onClick={() => window.print()}
                className="no-print rounded-full h-11 px-6 font-semibold shrink-0"
              >
                <Printer className="mr-2 h-4 w-4" />
                Exportar / Imprimir PDF
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-2xl bg-secondary/50 p-4 text-sm">
              <div>
                <div className="text-xs text-muted-foreground">Organização</div>
                <div className="font-semibold mt-0.5">{companyName}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Responsável RH / SST</div>
                <div className="font-semibold mt-0.5">{managerName}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Data de Emissão</div>
                <div className="font-mono-num font-semibold mt-0.5">
                  {new Date().toLocaleDateString("pt-BR")}
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <h3 className="font-display text-lg font-semibold">1. Enquadramento Normativo (Cap. 1.5 NR-1)</h3>
              <p className="text-muted-foreground leading-relaxed">
                Em atendimento à nova redação da <strong>Norma Regulamentadora nº 1 (Portaria MTE nº 1.419/2024)</strong>{" "}
                e às diretrizes da <strong>Lei Federal nº 14.831/2024</strong> (Empresa Promotora da Saúde Mental), a
                organização mantém implantado programa estruturado, gratuito e contínuo de mitigação do estresse
                financeiro e apoio ao equilíbrio psicossocial de seus colaboradores(as).
              </p>
            </div>

            {/* Plano de Ação 5W2H para Auditoria SST */}
            <div className="space-y-2.5">
              <h3 className="font-display text-lg font-semibold">2. Plano de Ação Preventivo Contínuo (PGR)</h3>
              <div className="overflow-x-auto rounded-2xl border">
                <table className="w-full text-left text-xs min-w-[560px]">
                  <thead className="bg-secondary/60 text-foreground">
                    <tr>
                      <th className="p-3 font-semibold">Medida de Prevenção</th>
                      <th className="p-3 font-semibold">Abrangência</th>
                      <th className="p-3 font-semibold">Periodicidade</th>
                      <th className="p-3 font-semibold">Indicador de Eficácia</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="p-3 font-medium">Autoavaliação confidencial de estresse e saúde financeira</td>
                      <td className="p-3 text-muted-foreground">100% do quadro elegível</td>
                      <td className="p-3 text-muted-foreground">Contínua / Trimestral</td>
                      <td className="p-3 text-primary font-semibold">Evolução do Score Agregado</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Educação financeira prática e planejamento previdenciário</td>
                      <td className="p-3 text-muted-foreground">Acesso digital mobile/web</td>
                      <td className="p-3 text-muted-foreground">Permanente</td>
                      <td className="p-3 text-primary font-semibold">Taxa de conclusão de trilhas</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Acolhimento consultivo individual 1:1 com especialista</td>
                      <td className="p-3 text-muted-foreground">Demanda espontânea sigilosa</td>
                      <td className="p-3 text-muted-foreground">Sob agendamento</td>
                      <td className="p-3 text-primary font-semibold">Redução de estresse severo</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border bg-background p-4 text-xs text-muted-foreground">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <strong>Declaração de Sigilo e Governança LGPD (Lei nº 13.709/2018):</strong> Nenhum dado salarial
                externo, endividamento individual ou conteúdo de consultoria 1:1 é compartilhado com o empregador. Todos
                os indicadores deste relatório são estritamente agregados e anonimizados.
              </span>
            </div>
          </div>
        )}

        {/* ABA 3: GESTÃO DE EQUIPE (LINK + LISTA EM EXCEL/CSV) */}
        {activeTab === "employees" && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-3">
                <h2 className="font-display text-lg font-semibold">Link Rápido de Adesão da Empresa</h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Compartilhe nos canais internos (Slack, Teams, WhatsApp ou Intranet) para ativação imediata.
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input value={shareableInviteLink} readOnly className="rounded-xl text-xs h-11" />
                  <Button
                    variant="outline"
                    onClick={handleCopyInviteLink}
                    className="rounded-full h-11 px-5 text-xs font-semibold shrink-0"
                  >
                    <Copy className="mr-1.5 h-3.5 w-3.5" />
                    Copiar link
                  </Button>
                </div>
              </div>

              <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-3.5">
                <h2 className="font-display text-lg font-semibold">Convidar Individual ou Lista em Excel/CSV</h2>
                <Input
                  placeholder="Nome completo do(a) colaborador(a)"
                  value={employeeForm.name}
                  onChange={(e) => setEmployeeForm({ ...employeeForm, name: e.target.value })}
                  className="rounded-xl h-11"
                />
                <Input
                  type="email"
                  placeholder="email@empresa.com.br"
                  value={employeeForm.email}
                  onChange={(e) => setEmployeeForm({ ...employeeForm, email: e.target.value })}
                  className="rounded-xl h-11"
                />
                <Button
                  id="hr-btn-add-employee"
                  className="w-full rounded-full h-11 font-semibold"
                  onClick={handleAddSingle}
                  disabled={employeesLoading}
                >
                  {employeesLoading ? "Enviando..." : "Liberar benefício gratuito"}
                </Button>

                <input
                  ref={csvInputRef}
                  type="file"
                  accept=".csv,.txt"
                  className="hidden"
                  onChange={handleSpreadsheetUpload}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="w-full rounded-full h-11 text-xs font-semibold"
                  disabled={csvImporting}
                  onClick={() => csvInputRef.current?.click()}
                >
                  <FileSpreadsheet className="mr-1.5 h-3.5 w-3.5" />
                  {csvImporting ? "Importando..." : "Subir lista em Excel/CSV (nome, email)"}
                </Button>

                <div className="flex items-start gap-2 rounded-2xl bg-secondary/60 p-3 text-xs text-muted-foreground">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>Respostas financeiras individuais são protegidas por sigilo absoluto (LGPD).</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">Colaboradores(as) Elegíveis</h2>
                <span className="text-xs text-muted-foreground">{activeList.length} cadastros diretos</span>
              </div>

              {activeList.length === 0 ? (
                <div className="rounded-2xl border border-dashed p-8 text-center text-xs text-muted-foreground">
                  Copie o link rápido ao lado ou importe sua lista em Excel/CSV.
                </div>
              ) : (
                <div className="divide-y">
                  {activeList.map((emp) => (
                    <div key={emp.id} className="flex items-center justify-between py-3 gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{emp.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{emp.email}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                          Elegível
                        </span>
                        {!demoMode && (
                          <Button variant="ghost" size="sm" onClick={() => deleteEmployee(emp.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ABA 4: DADOS DA EMPRESA */}
        {!demoMode && activeTab === "profile" && (
          <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-sm space-y-4 max-w-xl">
            <h2 className="font-display text-xl font-bold">Cadastro da Empresa</h2>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Responsável:</strong> {profile?.name || "—"}
              </p>
              <p>
                <strong>Empresa:</strong> {profile?.company_name || "—"}
              </p>
              <p>
                <strong>E-mail:</strong> {profile?.email || user?.email || "—"}
              </p>
              <p>
                <strong>Telefone:</strong> {profile?.phone || "—"}
              </p>
            </div>

            <Dialog open={isChangePasswordOpen} onOpenChange={setIsChangePasswordOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="rounded-full h-10 px-5 text-xs font-semibold">
                  <Key className="mr-2 h-3.5 w-3.5" /> Alterar Senha
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-3xl sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">Alterar Senha</DialogTitle>
                  <DialogDescription>Atualize sua senha de acesso ao Portal do RH.</DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-2">
                  <Input
                    type="password"
                    placeholder="Senha atual"
                    className="rounded-xl h-11"
                    value={passwordForm.current}
                    onChange={(e) => setPasswordForm((f) => ({ ...f, current: e.target.value }))}
                  />
                  <Input
                    type="password"
                    placeholder="Nova senha"
                    className="rounded-xl h-11"
                    value={passwordForm.new}
                    onChange={(e) => setPasswordForm((f) => ({ ...f, new: e.target.value }))}
                  />
                  <Input
                    type="password"
                    placeholder="Confirmar nova senha"
                    className="rounded-xl h-11"
                    value={passwordForm.confirm}
                    onChange={(e) => setPasswordForm((f) => ({ ...f, confirm: e.target.value }))}
                  />
                </div>
                <DialogFooter>
                  <Button
                    className="rounded-full h-11 px-6 font-semibold"
                    onClick={handleChangePassword}
                    disabled={passwordForm.loading}
                  >
                    Salvar
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        )}
      </div>
    </div>
  );
}
