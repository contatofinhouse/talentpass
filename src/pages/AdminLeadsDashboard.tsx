import { useEffect, useState } from "react";
import { Landmark, RefreshCw, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductLeadRecord, fetchAllProductLeads } from "@/data/financialProducts";

interface AdminLeadsDashboardProps {
  demoMode?: boolean;
  refreshTrigger?: number;
}

const SEED_DEMO_LEADS: ProductLeadRecord[] = [
  {
    id: "seed-1",
    user_name: "Carlos Eduardo S.",
    user_email: "carlos@acmetech.com.br",
    company_name: "Acme Tecnologia Brasil",
    product_category: "imobiliario",
    product_title: "Financiamento, Portabilidade ou Garantia de Imóvel",
    simulated_amount: 310000,
    estimated_commission: 3100,
    diagnostic_score: 74,
    notes: "Portabilidade de financiamento atual para reduzir taxa",
    status: "novo",
    created_at: new Date(Date.now() - 3600 * 1000 * 3).toISOString(),
  },
  {
    id: "seed-2",
    user_name: "Fernanda Lima",
    user_email: "fernanda@acmetech.com.br",
    company_name: "Acme Tecnologia Brasil",
    product_category: "consignado",
    product_title: "Quitação Inteligente de Juros Altos",
    simulated_amount: 14000,
    estimated_commission: 560,
    diagnostic_score: 36,
    notes: "Troca de rotativo do cartão por consignado folha",
    status: "em_atendimento",
    created_at: new Date(Date.now() - 3600 * 1000 * 8).toISOString(),
  },
  {
    id: "seed-3",
    user_name: "Roberto Martins",
    user_email: "roberto@logbrasil.com.br",
    company_name: "LogBrasil S.A.",
    product_category: "seguros",
    product_title: "Seguro de Vida, Doenças Graves, Renda & Auto",
    simulated_amount: 200000,
    estimated_commission: 360,
    diagnostic_score: 62,
    notes: "2 filhos dependentes sem apólice ativa",
    status: "convertido",
    created_at: new Date(Date.now() - 3600 * 1000 * 24).toISOString(),
  },
];

const AdminLeadsDashboard = ({ demoMode = false, refreshTrigger = 0 }: AdminLeadsDashboardProps) => {
  const [leads, setLeads] = useState<ProductLeadRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const fetched = await fetchAllProductLeads();
    if (demoMode) {
      // Mescla leads gerados na sessão interativa com os exemplos de referência
      const combined = [...fetched, ...SEED_DEMO_LEADS];
      setLeads(combined);
    } else {
      setLeads(fetched);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demoMode, refreshTrigger]);

  const totalEstimatedRevenue = leads.reduce((acc, item) => acc + Number(item.estimated_commission || 0), 0);
  const totalVolume = leads.reduce((acc, item) => acc + Number(item.simulated_amount || 0), 0);

  return (
    <div className={demoMode ? "space-y-6" : "min-h-screen bg-background py-8 px-4"}>
      <div className={demoMode ? "space-y-6" : "container mx-auto space-y-6"}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold">Backoffice TalentPass — Motor de Receita &amp; Originação</h1>
            <p className="text-xs text-muted-foreground">
              Oportunidades financeiras originadas organicamente a partir do diagnóstico gratuito dos colaboradores.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={load} disabled={loading} className="text-xs">
            <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Atualizar pipeline
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Leads Qualificados (CAC R$ 0)</span>
              <Users className="h-4 w-4 text-primary" />
            </div>
            <div className="font-mono-num mt-1 text-2xl font-extrabold">{leads.length}</div>
          </div>

          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Volume Financeiro Simulado</span>
              <Landmark className="h-4 w-4 text-primary" />
            </div>
            <div className="font-mono-num mt-1 text-2xl font-extrabold">
              R$ {Math.round(totalVolume).toLocaleString("pt-BR")}
            </div>
          </div>

          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Comissão / Fee Estimado</span>
              <TrendingUp className="h-4 w-4 text-accent" />
            </div>
            <div className="font-mono-num mt-1 text-2xl font-extrabold text-accent">
              R$ {Math.round(totalEstimatedRevenue).toLocaleString("pt-BR")}
            </div>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Pipeline de Solicitações Contextuais</CardTitle>
            <CardDescription className="text-xs">
              Cada clique em simular produto no App do Colaborador registra o contexto do Raio-X para atendimento
              consultivo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {leads.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted-foreground">
                Nenhuma solicitação registrada ainda.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b text-muted-foreground">
                      <th className="py-2.5 pr-3">Colaborador / Empresa</th>
                      <th className="py-2.5 pr-3">Vertical</th>
                      <th className="py-2.5 pr-3">Volume / Escopo</th>
                      <th className="py-2.5 pr-3">Score Saúde</th>
                      <th className="py-2.5 pr-3">Fee Estimado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {leads.map((lead) => (
                      <tr key={lead.id}>
                        <td className="py-3 pr-3">
                          <div className="font-semibold text-foreground">{lead.user_name}</div>
                          <div className="text-muted-foreground">{lead.company_name}</div>
                        </td>
                        <td className="py-3 pr-3">
                          <span className="rounded bg-secondary px-2 py-0.5 font-semibold uppercase text-[11px]">
                            {lead.product_category}
                          </span>
                          <div className="mt-1 text-muted-foreground">{lead.notes || lead.product_title}</div>
                        </td>
                        <td className="py-3 pr-3 font-mono-num font-medium">
                          {lead.product_category === "consultoria"
                            ? "Sessão 1:1"
                            : `R$ ${Number(lead.simulated_amount).toLocaleString("pt-BR")}`}
                        </td>
                        <td className="py-3 pr-3 font-mono-num">{lead.diagnostic_score}/100</td>
                        <td className="py-3 pr-3 font-mono-num font-bold text-accent">
                          R$ {Number(lead.estimated_commission).toLocaleString("pt-BR")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminLeadsDashboard;
