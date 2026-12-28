/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse";
import {
  Loader2,
  Users,
  FileCheck2,
  ShieldCheck,
  Key,
  Trash2,
  Upload,
  Copy,
  Printer,
  LogOut,
  HeartPulse,
  Lock,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase";
import { useProfile } from "@/hooks/useProfile";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useEmployeeActions, Employee } from "@/hooks/useEmployeeActions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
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
  { id: "d-2", name: "Rafael Mendes", email: "rafael@acmetech.com.br", created_at: "2026-11-11" },
  { id: "d-3", name: "Camila Rocha", email: "camila@acmetech.com.br", created_at: "2026-11-14" },
  { id: "d-4", name: "Pedro Henrique", email: "pedro@acmetech.com.br", created_at: "2026-11-18" },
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
    ? "Acme Tecnologia Brasil Ltda"
    : profile?.company_name || user?.user_metadata?.company_name || "Empresa Parceira";

  const managerName = demoMode
    ? "Fernanda Oliveira (RH)"
    : profile?.name || user?.user_metadata?.name || "Gestor de RH";

  const shareableInviteLink = `${window.location.origin}/cadastro-colaborador?empresa=${encodeURIComponent(
    companyName
  )}${user?.id ? `&gestor=${encodeURIComponent(user.id)}` : ""}`;

  // Garante ativação gratuita automática (sem paywall antigo de trial) e carrega dados
  useEffect(() => {
    if (demoMode) {
      setSummary({
        total_invited: 84,
        total_checkups: 61,
        anonymity_locked: false,
        avg_score: 68,
        avg_stress: 2.6,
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
        // RPC opcional caso migração SQL ainda não tenha sido aplicada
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
      toast({ title: "Convite simulado enviado!", description: "Colaborador adicionado à lista." });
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
          title: imported > 0 ? "Importação concluída" : "Nenhuma linha válida encontrada",
          description:
            imported > 0
              ? `${imported} colaborador(es) processado(s) com sucesso.`
              : "Use colunas 'nome' e 'email' no arquivo CSV.",
        });
      },
      error: () => {
        setCsvImporting(false);
        toast({ title: "Erro ao ler CSV", variant: "destructive" });
      },
    });
  };

  const handleCopyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableInviteLink);
      toast({
        title: "Link corporativo copiado!",
        description: "Compartilhe no Slack, Teams ou WhatsApp interno da empresa.",
      });
    } catch {
      toast({ title: "Copie o link exibido no campo", description: shareableInviteLink });
    }
  };

  const handleChangePassword = useCallback(async () => {
    const { current, new: newPass, confirm } = passwordForm;
    if (!current || !newPass || !confirm || newPass.length < 6 || newPass !== confirm) {
      toast({
        title: "Verifique os campos",
        description: "A nova senha deve ter no mínimo 6 caracteres e coincidir com a confirmação.",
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
      toast({ title: "Senha alterada com sucesso." });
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
    <div className={demoMode ? "space-y-6" : "min-h-screen bg-background pb-16"}>
      {!demoMode && (
        <header className="no-print sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="text-base font-extrabold leading-none">TalentPass • Portal do RH</div>
                <div className="text-xs text-muted-foreground mt-0.5">{companyName}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1 rounded-md bg-accent/15 px-2.5 py-1 text-xs font-bold text-accent">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Plano Corporativo Gratuito (R$ 0)
              </span>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="text-xs">
                <LogOut className="mr-1.5 h-3.5 w-3.5" />
                Sair
              </Button>
            </div>
          </div>
        </header>
      )}

      <div className={demoMode ? "space-y-6" : "container mx-auto px-4 pt-6 space-y-6"}>
        {/* KPIs Agregados e Anônimos */}
        <div className="no-print grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="text-xs text-muted-foreground">Colaboradores Elegíveis</div>
            <div className="font-mono-num mt-1 text-2xl font-extrabold">{totalEligibleDisplay}</div>
            <div className="mt-0.5 text-xs text-accent font-medium">Vidas liberadas sem limite</div>
          </div>

          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="text-xs text-muted-foreground">Saúde Financeira Média</div>
            <div className="font-mono-num mt-1 text-2xl font-extrabold">
              {summary && !summary.anonymity_locked && summary.avg_score !== null ? (
                <>
                  {summary.avg_score}
                  <span className="text-sm font-normal text-muted-foreground">/100</span>
                </>
              ) : (
                <span className="text-sm font-semibold text-muted-foreground">Aguardando ≥ 3 check-ups</span>
              )}
            </div>
            <div className="mt-0.5 text-xs text-muted-foreground">Indicador anônimo (LGPD)</div>
          </div>

          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="text-xs text-muted-foreground">Status Adequação NR-1</div>
            <div className="mt-1 text-lg font-extrabold text-primary">Programa Ativo</div>
            <div className="mt-0.5 text-xs text-muted-foreground">Portaria MTE 1.419/24</div>
          </div>

          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="text-xs text-muted-foreground">Fatura Mensal RH</div>
            <div className="font-mono-num mt-1 text-2xl font-extrabold text-accent">R$ 0,00</div>
            <div className="mt-0.5 text-xs text-muted-foreground">Isenção permanente</div>
          </div>
        </div>

        {/* Sub-navegação do RH */}
        <div className="no-print flex flex-wrap items-center gap-2 border-b pb-3">
          <Button
            id="hr-tab-employees"
            size="sm"
            variant={activeTab === "employees" ? "default" : "outline"}
            onClick={() => setActiveTab("employees")}
            className="text-xs font-semibold"
          >
            <Users className="mr-1.5 h-3.5 w-3.5" />
            Colaboradores &amp; Convites
          </Button>
          <Button
            id="hr-tab-nr1"
            size="sm"
            variant={activeTab === "nr1" ? "default" : "outline"}
            onClick={() => setActiveTab("nr1")}
            className="text-xs font-semibold"
          >
            <FileCheck2 className="mr-1.5 h-3.5 w-3.5" />
            Evidência NR-1 &amp; Saúde Mental (PDF)
          </Button>
          {!demoMode && (
            <Button
              id="hr-tab-profile"
              size="sm"
              variant={activeTab === "profile" ? "default" : "outline"}
              onClick={() => setActiveTab("profile")}
              className="text-xs font-semibold"
            >
              <Building2 className="mr-1.5 h-3.5 w-3.5" />
              Dados da Empresa
            </Button>
          )}
        </div>

        {/* ABA 1: GESTÃO DE ELEGIBILIDADE (LINK + INDIVIDUAL + CSV) */}
        {activeTab === "employees" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              {/* Link Compartilhável */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Link Rápido de Adesão da Equipe</CardTitle>
                  <CardDescription className="text-xs">
                    Envie nos canais internos da empresa para que os colaboradores ativem o benefício sozinhos.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  <div className="flex gap-2">
                    <Input value={shareableInviteLink} readOnly className="text-xs font-mono" />
                    <Button size="sm" variant="outline" onClick={handleCopyInviteLink} className="shrink-0">
                      <Copy className="mr-1.5 h-3.5 w-3.5" />
                      Copiar
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Convite Individual & Upload CSV */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Convidar Colaboradores por E-mail ou CSV</CardTitle>
                  <CardDescription className="text-xs">
                    Sem limite de vidas no plano corporativo gratuito.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Input
                    placeholder="Nome completo do colaborador"
                    value={employeeForm.name}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, name: e.target.value })}
                  />
                  <Input
                    type="email"
                    placeholder="colaborador@empresa.com.br"
                    value={employeeForm.email}
                    onChange={(e) => setEmployeeForm({ ...employeeForm, email: e.target.value })}
                  />
                  <Button
                    id="hr-btn-add-employee"
                    className="w-full font-semibold"
                    onClick={handleAddSingle}
                    disabled={employeesLoading}
                  >
                    {employeesLoading ? "Enviando..." : "Liberar acesso gratuito"}
                  </Button>

                  <div className="relative py-1 text-center text-xs text-muted-foreground">ou em lote</div>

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
                    className="w-full text-xs font-semibold"
                    disabled={csvImporting}
                    onClick={() => csvInputRef.current?.click()}
                  >
                    <Upload className="mr-1.5 h-3.5 w-3.5" />
                    {csvImporting ? "Importando planilha..." : "Importar planilha CSV (colunas: nome, email)"}
                  </Button>

                  <div className="flex items-start gap-2 rounded-lg bg-secondary/60 p-3 text-xs text-muted-foreground">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                    <span>
                      Conforme a LGPD, respostas individuais de dívidas, renda e estresse nunca são exibidas ao RH.
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-7">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Base de Colaboradores Convidados</CardTitle>
                  <CardDescription className="text-xs">
                    {activeList.length} registro(s) gerenciados diretamente por e-mail
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {activeList.length === 0 ? (
                    <div className="rounded-lg border border-dashed p-8 text-center text-xs text-muted-foreground">
                      Nenhum colaborador convidado individualmente ainda. Copie o link rápido ao lado ou adicione o
                      primeiro e-mail.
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
                            <span className="rounded bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent">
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
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* ABA 2: DOSSIÊ DE EVIDÊNCIA NR-1 & LEI 14.831 (IMPRIMÍVEL / PDF) */}
        {activeTab === "nr1" && (
          <Card className="border-2 border-primary/25">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <HeartPulse className="h-4 w-4" />
                  Documento de Evidência Preventiva • PGR / GRO
                </div>
                <CardTitle className="text-xl">
                  Relatório Institucional de Apoio à Saúde Mental e Prevenção ao Estresse Financeiro
                </CardTitle>
                <CardDescription>
                  Adequação à Portaria MTE nº 1.419/2024 (Nova NR-1) e diretrizes da Lei Federal nº 14.831/2024
                </CardDescription>
              </div>
              <Button id="hr-btn-print-nr1" onClick={() => window.print()} className="no-print shrink-0 font-semibold">
                <Printer className="mr-2 h-4 w-4" />
                Imprimir / Salvar PDF
              </Button>
            </CardHeader>

            <CardContent className="pt-6 space-y-6 text-sm">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 rounded-xl bg-secondary/50 p-4">
                <div>
                  <div className="text-xs text-muted-foreground">Organização Beneficiária</div>
                  <div className="font-bold mt-0.5">{companyName}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Responsável RH / SST</div>
                  <div className="font-bold mt-0.5">{managerName}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Data de Emissão</div>
                  <div className="font-mono-num font-bold mt-0.5">
                    {new Date().toLocaleDateString("pt-BR")}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-base">1. Escopo da Medida Preventiva Implementada</h3>
                <p className="text-muted-foreground leading-relaxed">
                  A organização mantém ativo, de forma gratuita e universal para seu quadro elegível, o programa
                  contínuo <strong>TalentPass de Planejamento Financeiro e Redução de Estresse</strong>, visando mitigar
                  fatores externos e psicossociais associados a ansiedade, endividamento severo, perda de concentração e
                  desgaste emocional dos trabalhadores.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-base">2. Recursos Disponibilizados aos Trabalhadores</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                  <li>Autoavaliação individual e confidencial de saúde financeira e nível de estresse percebido;</li>
                  <li>Ferramenta prática de estruturação orçamentária (Método 50/30/20) e formação de reserva;</li>
                  <li>Trilhas educativas rápidas sobre prevenção ao superendividamento e proteção familiar;</li>
                  <li>Canal de acolhimento e orientação individual 1:1 com especialista financeiro sem custo.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-base">3. Indicadores Agregados &amp; Governança LGPD</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border p-3.5">
                    <div className="text-xs text-muted-foreground">Cobertura Disponibilizada</div>
                    <div className="font-mono-num text-lg font-bold mt-0.5">
                      {totalEligibleDisplay} colaboradores
                    </div>
                  </div>
                  <div className="rounded-lg border p-3.5">
                    <div className="text-xs text-muted-foreground">Índice Médio de Saúde Financeira</div>
                    <div className="font-mono-num text-lg font-bold mt-0.5">
                      {summary && !summary.anonymity_locked && summary.avg_score !== null
                        ? `${summary.avg_score} / 100`
                        : "Protegido (< 3 respostas)"}
                    </div>
                  </div>
                  <div className="rounded-lg border p-3.5">
                    <div className="text-xs text-muted-foreground">Proteção de Dados Individuais</div>
                    <div className="text-sm font-bold text-accent mt-1">100% Anonimizado (Lei 13.709/18)</div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4 text-xs text-muted-foreground">
                Documento emitido digitalmente pela plataforma TalentPass (talentpass.com.br • CNPJ 60.806.192/0001-50)
                para composição de evidências de programas de bem-estar no PGR/GRO (NR-1) e iniciativas correlatas à Lei
                nº 14.831/2024.
              </div>
            </CardContent>
          </Card>
        )}

        {/* ABA 3: PERFIL DA EMPRESA */}
        {!demoMode && activeTab === "profile" && (
          <Card>
            <CardHeader>
              <CardTitle>Dados Cadastrais da Empresa</CardTitle>
              <CardDescription>Parceria Corporativa TalentPass • Isenta de Mensalidade</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>
                <strong>Gestor:</strong> {profile?.name || "—"}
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

              <div className="pt-3">
                <Dialog open={isChangePasswordOpen} onOpenChange={setIsChangePasswordOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Key className="mr-2 h-4 w-4" /> Alterar Senha
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Alterar Senha</DialogTitle>
                      <DialogDescription>Digite sua senha atual e defina uma nova senha.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-3 py-3">
                      <Input
                        type="password"
                        placeholder="Senha atual"
                        value={passwordForm.current}
                        onChange={(e) => setPasswordForm((f) => ({ ...f, current: e.target.value }))}
                      />
                      <Input
                        type="password"
                        placeholder="Nova senha"
                        value={passwordForm.new}
                        onChange={(e) => setPasswordForm((f) => ({ ...f, new: e.target.value }))}
                      />
                      <Input
                        type="password"
                        placeholder="Confirmar nova senha"
                        value={passwordForm.confirm}
                        onChange={(e) => setPasswordForm((f) => ({ ...f, confirm: e.target.value }))}
                      />
                    </div>
                    <DialogFooter>
                      <Button onClick={handleChangePassword} disabled={passwordForm.loading}>
                        Salvar nova senha
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
