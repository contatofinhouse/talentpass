/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse";
import {
  Loader2,
  Sparkles,
  Key,
  Trash2,
  Upload,
  Copy,
  Printer,
  LogOut,
  HeartPulse,
  Lock,
  CheckCircle2,
} from "lucide-react";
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
  { id: "d-1", name: "Mariana Costa", email: "mariana@acmetech.com.br", created_at: "2026-11-10" },
  { id: "d-2", name: "Camila Rocha", email: "camila@acmetech.com.br", created_at: "2026-11-14" },
  { id: "d-3", name: "Beatriz Almeida", email: "beatriz@acmetech.com.br", created_at: "2026-11-16" },
  { id: "d-4", name: "Rafael Mendes", email: "rafael@acmetech.com.br", created_at: "2026-11-18" },
];

export default function ManagerDashboard({ demoMode = false }: ManagerDashboardProps) {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const { profile, role, loading } = useProfile();
  const csvInputRef = useRef<HTMLInputElement | null>(null);

  const [activeTab, setActiveTab] = useState<"employees" | "nr1" | "profile">("employees");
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
    ? "Acme Tecnologia Brasil"
    : profile?.company_name || user?.user_metadata?.company_name || "Empresa Parceira";

  const managerName = demoMode
    ? "Fernanda Oliveira (Gestora de Pessoas)"
    : profile?.name || user?.user_metadata?.name || "Gestão de Pessoas";

  const shareableInviteLink = `${window.location.origin}/cadastro-colaborador?empresa=${encodeURIComponent(
    companyName
  )}${user?.id ? `&gestor=${encodeURIComponent(user.id)}` : ""}`;

  useEffect(() => {
    if (demoMode) {
      setSummary({
        total_invited: 84,
        total_checkups: 61,
        anonymity_locked: false,
        avg_score: 71,
        avg_stress: 2.4,
        debt_focus_pct: 41,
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
      toast({ title: "Acesso liberado!", description: "Convite adicionado à lista da equipe." });
      return;
    }

    await addEmployee(employeeForm.name.trim(), employeeForm.email.trim());
    setEmployeeForm({ name: "", email: "" });
  };

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCsvImporting(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const rows = (results.data as any[]) || [];
        let imported = 0;

        for (const row of rows.slice(0, 100)) {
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
          title: imported > 0 ? "Planilha importada!" : "Verifique as colunas",
          description:
            imported > 0
              ? `${imported} pessoa(s) liberada(s) com sucesso.`
              : "Use colunas 'nome' e 'email' no CSV.",
        });
      },
      error: () => {
        setCsvImporting(false);
        toast({ title: "Erro ao ler arquivo CSV", variant: "destructive" });
      },
    });
  };

  const handleCopyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableInviteLink);
      toast({
        title: "Link copiado!",
        description: "Envie no WhatsApp ou Slack da equipe.",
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
  const totalEligibleDisplay = demoMode ? 80 + demoEmployees.length : activeList.length;

  return (
    <div className={demoMode ? "space-y-5" : "min-h-screen bg-background pb-16"}>
      {!demoMode && (
        <header className="no-print sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
          <div className="container mx-auto flex h-16 items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <div className="font-display text-base font-bold leading-none">talentpass • RH</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{companyName}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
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

      <div className={demoMode ? "space-y-5" : "container mx-auto pt-5 space-y-6"}>
        {/* KPIs Lean do RH */}
        <div className="no-print grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div className="rounded-3xl border bg-card p-4 sm:p-5 shadow-sm">
            <div className="text-xs text-muted-foreground">Pessoas Elegíveis</div>
            <div className="font-mono-num mt-1 text-2xl font-bold">{totalEligibleDisplay}</div>
            <div className="mt-0.5 text-[11px] text-primary font-medium">Acesso ilimitado</div>
          </div>

          <div className="rounded-3xl border bg-card p-4 sm:p-5 shadow-sm">
            <div className="text-xs text-muted-foreground">Índice de Tranquilidade</div>
            <div className="font-mono-num mt-1 text-2xl font-bold">
              {summary && !summary.anonymity_locked && summary.avg_score !== null ? (
                <>
                  {summary.avg_score}
                  <span className="text-sm font-normal text-muted-foreground">/100</span>
                </>
              ) : (
                <span className="text-xs font-semibold text-muted-foreground">Mín. 3 adesões (LGPD)</span>
              )}
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">Média anônima</div>
          </div>

          <div className="rounded-3xl border bg-card p-4 sm:p-5 shadow-sm">
            <div className="text-xs text-muted-foreground">Saúde Mental (NR-1)</div>
            <div className="font-display mt-1 text-lg font-semibold text-primary">Ativo</div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">Portaria 1.419/24</div>
          </div>

          <div className="rounded-3xl bg-fortune-velvet p-4 sm:p-5 shadow-sm text-white">
            <div className="text-xs text-emerald-100">Custo para o RH</div>
            <div className="font-mono-num mt-1 text-2xl font-bold">R$ 0</div>
            <div className="mt-0.5 text-[11px] text-emerald-200">Sempre isento</div>
          </div>
        </div>

        {/* Barra Segmentada do RH */}
        <div
          className={`no-print grid ${
            demoMode ? "grid-cols-2 max-w-sm" : "grid-cols-3 max-w-md"
          } gap-1.5 rounded-full border bg-card p-1.5 shadow-sm`}
        >
          <button
            type="button"
            id="hr-tab-employees"
            onClick={() => setActiveTab("employees")}
            className={`rounded-full py-2 px-3 text-xs sm:text-sm font-semibold transition-all ${
              activeTab === "employees"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Equipe
          </button>
          <button
            type="button"
            id="hr-tab-nr1"
            onClick={() => setActiveTab("nr1")}
            className={`rounded-full py-2 px-3 text-xs sm:text-sm font-semibold transition-all ${
              activeTab === "nr1"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Dossiê NR-1
          </button>
          {!demoMode && (
            <button
              type="button"
              id="hr-tab-profile"
              onClick={() => setActiveTab("profile")}
              className={`rounded-full py-2 px-3 text-xs sm:text-sm font-semibold transition-all ${
                activeTab === "profile"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Empresa
            </button>
          )}
        </div>

        {/* ABA 1: EQUIPE */}
        {activeTab === "employees" && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              {/* Link Compartilhável */}
              <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-3">
                <h2 className="font-display text-lg font-semibold">Link Rápido da Empresa</h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Compartilhe no grupo da equipe para ativação imediata pelo celular.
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

              {/* Convite Individual ou CSV */}
              <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-3.5">
                <h2 className="font-display text-lg font-semibold">Convidar por E-mail ou Planilha</h2>
                <Input
                  placeholder="Nome da pessoa"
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
                  accept=".csv"
                  className="hidden"
                  onChange={handleCsvUpload}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="w-full rounded-full h-11 text-xs font-semibold"
                  disabled={csvImporting}
                  onClick={() => csvInputRef.current?.click()}
                >
                  <Upload className="mr-1.5 h-3.5 w-3.5" />
                  {csvImporting ? "Importando..." : "Subir planilha CSV (nome, email)"}
                </Button>

                <div className="flex items-start gap-2 rounded-2xl bg-secondary/60 p-3 text-xs text-muted-foreground">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>Respostas financeiras individuais são protegidas por sigilo absoluto (LGPD).</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">Pessoas Convidadas</h2>
                <span className="text-xs text-muted-foreground">{activeList.length} cadastros</span>
              </div>

              {activeList.length === 0 ? (
                <div className="rounded-2xl border border-dashed p-8 text-center text-xs text-muted-foreground">
                  Copie o link rápido ao lado ou adicione o primeiro e-mail da equipe.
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
                          Ativo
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

        {/* ABA 2: DOSSIÊ NR-1 */}
        {activeTab === "nr1" && (
          <div className="rounded-3xl border-2 border-primary/25 bg-card p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  <HeartPulse className="h-4 w-4" />
                  Evidência Preventiva • NR-1 &amp; Lei 14.831/24
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold">
                  Relatório de Apoio à Saúde Emocional e Bem-Estar Financeiro
                </h2>
              </div>
              <Button
                id="hr-btn-print-nr1"
                onClick={() => window.print()}
                className="no-print rounded-full h-11 px-6 font-semibold shrink-0"
              >
                <Printer className="mr-2 h-4 w-4" />
                Salvar PDF
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-2xl bg-secondary/50 p-4 text-sm">
              <div>
                <div className="text-xs text-muted-foreground">Empresa</div>
                <div className="font-semibold mt-0.5">{companyName}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Gestão Responsável</div>
                <div className="font-semibold mt-0.5">{managerName}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Emissão</div>
                <div className="font-mono-num font-semibold mt-0.5">
                  {new Date().toLocaleDateString("pt-BR")}
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <h3 className="font-display text-lg font-semibold">Medida Preventiva Documentada (PGR / GRO)</h3>
              <p className="text-muted-foreground leading-relaxed">
                A empresa disponibiliza gratuitamente a toda a equipe o programa contínuo{" "}
                <strong>TalentPass de Saúde Financeira e Prevenção ao Estresse</strong>, atuando na mitigação de fatores
                psicossociais ligados à ansiedade financeira, conforme diretrizes da Portaria MTE nº 1.419/2024 (NR-1) e
                Lei nº 14.831/2024.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border p-4">
                <div className="text-xs text-muted-foreground">Cobertura</div>
                <div className="font-mono-num text-lg font-bold mt-0.5">{totalEligibleDisplay} pessoas</div>
              </div>
              <div className="rounded-2xl border p-4">
                <div className="text-xs text-muted-foreground">Índice Médio do Time</div>
                <div className="font-mono-num text-lg font-bold mt-0.5">
                  {summary && !summary.anonymity_locked && summary.avg_score !== null
                    ? `${summary.avg_score} / 100`
                    : "Anonimizado (< 3 respostas)"}
                </div>
              </div>
              <div className="rounded-2xl border p-4">
                <div className="text-xs text-muted-foreground">Governança de Dados</div>
                <div className="text-sm font-bold text-primary mt-1">100% Sigiloso (LGPD)</div>
              </div>
            </div>
          </div>
        )}

        {/* ABA 3: DADOS DA EMPRESA */}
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
