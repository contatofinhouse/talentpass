import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductLeadRecord, fetchAllProductLeads } from "@/data/financialProducts";

interface AdminLeadsDashboardProps {
  demoMode?: boolean;
  refreshTrigger?: number;
}

const SEED_DEMO_LEADS: ProductLeadRecord[] = [
  {
    id: "seed-1",
    user_name: "Camila Rocha",
    user_email: "camila@acmetech.com.br",
    company_name: "Acme Brasil",
    product_category: "imobiliario",
    product_title: "Financiamento, Portabilidade ou Garantia de Imóvel",
    simulated_amount: 310000,
    estimated_commission: 3100,
    diagnostic_score: 76,
    notes: "Portabilidade de financiamento atual para reduzir prestação",
    status: "novo",
    created_at: new Date(Date.now() - 3600 * 1000 * 3).toISOString(),
  },
  {
    id: "seed-2",
    user_name: "Fernanda Lima",
    user_email: "fernanda@acmetech.com.br",
    company_name: "Acme Brasil",
    product_category: "consignado",
    product_title: "Quitação Inteligente de Juros Altos",
    simulated_amount: 14000,
    estimated_commission: 560,
    diagnostic_score: 38,
    notes: "Troca de rotativo do cartão por consignado corporativo",
    status: "em_atendimento",
    created_at: new Date(Date.now() - 3600 * 1000 * 8).toISOString(),
  },
  {
    id: "seed-3",
    user_name: "Beatriz Almeida",
    user_email: "beatriz@aurora.com.br",
    company_name: "Aurora Cosméticos",
    product_category: "seguros",
    product_title: "Seguro de Vida, Doenças Graves, Renda & Auto",
    simulated_amount: 200000,
    estimated_commission: 360,
    diagnostic_score: 68,
    notes: "Proteção familiar para 2 filhos dependentes",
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
    setLeads(demoMode ? [...fetched, ...SEED_DEMO_LEADS] : fetched);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demoMode, refreshTrigger]);

  const totalEstimatedRevenue = leads.reduce((acc, item) => acc + Number(item.estimated_commission || 0), 0);
  const totalVolume = leads.reduce((acc, item) => acc + Number(item.simulated_amount || 0), 0);

  return (
    <div className={demoMode ? "space-y-5" : "min-h-screen bg-background py-8 px-4"}>
      <div className={demoMode ? "space-y-5" : "container mx-auto space-y-6"}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold">Motor de Receita &amp; Originação</h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Comissionamento gerado pelas soluções solicitadas dentro do planejamento gratuito.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={load}
            disabled={loading}
            className="rounded-full h-9 px-4 text-xs font-semibold"
          >
            <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Atualizar
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          <div className="rounded-3xl border bg-card p-5 shadow-sm">
            <div className="text-xs text-muted-foreground">Oportunidades Qualificadas</div>
            <div className="font-mono-num mt-1 text-2xl font-bold">{leads.length}</div>
          </div>

          <div className="rounded-3xl border bg-card p-5 shadow-sm">
            <div className="text-xs text-muted-foreground">Volume Simulado</div>
            <div className="font-mono-num mt-1 text-2xl font-bold">
              R$ {Math.round(totalVolume).toLocaleString("pt-BR")}
            </div>
          </div>

          <div className="rounded-3xl bg-fortune-velvet p-5 shadow-sm text-white">
            <div className="text-xs text-emerald-100">Receita Estimada TalentPass</div>
            <div className="font-mono-num mt-1 text-2xl font-bold">
              R$ {Math.round(totalEstimatedRevenue).toLocaleString("pt-BR")}
            </div>
          </div>
        </div>

        {/* Lista Responsiva: Cards no Mobile, Tabela no Desktop */}
        <div className="rounded-3xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-semibold">Últimas Solicitações</h2>

          {leads.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              Nenhuma solicitação registrada ainda.
            </div>
          ) : (
            <div className="divide-y">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">{lead.user_name}</span>
                      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold uppercase text-primary">
                        {lead.product_category}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {lead.company_name} • {lead.notes || lead.product_title}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pt-1 sm:pt-0 shrink-0">
                    <span className="font-mono-num text-xs text-muted-foreground">
                      {lead.product_category === "consultoria"
                        ? "Sessão 1:1"
                        : `R$ ${Number(lead.simulated_amount).toLocaleString("pt-BR")}`}
                    </span>
                    <span className="font-mono-num text-sm font-bold text-primary">
                      + R$ {Number(lead.estimated_commission).toLocaleString("pt-BR")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminLeadsDashboard;
