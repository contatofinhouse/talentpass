import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/BrandLogo";
import EmployeeDashboard from "@/pages/EmployeeDashboard";
import ManagerDashboard from "@/pages/ManagerDashboard";
import SeoHead from "@/components/SeoHead";

type DemoTab = "employee" | "previdencia" | "hr";

const DemoPlayground = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<DemoTab>("employee");

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-background pb-16">
      <SeoHead
        title="Demonstração Interativa do App & Painel RH NR-1 | TalentPass"
        description="Experimente na prática a jornada do colaborador (guias didáticos, juros compostos e previdência PGBL/VGBL) e o painel do RH com dossiê de riscos psicossociais NR-1."
        canonicalPath="/demo"
      />
      <header className="no-print sticky top-0 z-50 w-full border-b border-border/70 bg-background/95 backdrop-blur-md">
        <div className="container mx-auto py-2.5 space-y-2.5">
          {/* Linha superior ultra-compacta: sem quebra de linha nem overflow horizontal em telas 320px+ */}
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="inline-flex h-8 w-8 sm:w-auto sm:px-2.5 items-center justify-center rounded-full border bg-card text-xs font-medium text-foreground hover:bg-secondary shrink-0"
                aria-label="Voltar ao site"
              >
                <ArrowLeft className="h-3.5 w-3.5 sm:mr-1" />
                <span className="hidden sm:inline">Site</span>
              </button>
              <BrandLogo size="sm" className="min-w-0 truncate" />
            </div>

            <Button
              size="sm"
              onClick={() => navigate("/signup")}
              className="rounded-full h-8 sm:h-9 px-3 sm:px-4 text-[11px] sm:text-xs font-semibold shrink-0 whitespace-nowrap"
            >
              Ativar no RH (R$ 0)
            </Button>
          </div>

          {/* Barra segmentada 3 abas: Colaborador(a) | Previdência & IR | Portal RH NR-1 */}
          <div className="grid grid-cols-3 gap-1 rounded-full bg-secondary p-1 w-full max-w-xl">
            <button
              type="button"
              id="demo-switch-employee"
              onClick={() => setView("employee")}
              className={`min-w-0 truncate rounded-full py-2 px-1.5 text-[11px] sm:text-xs font-semibold transition-all ${
                view === "employee"
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Colaborador(a)
            </button>
            <button
              type="button"
              id="demo-switch-previdencia"
              onClick={() => setView("previdencia")}
              className={`min-w-0 truncate rounded-full py-2 px-1.5 text-[11px] sm:text-xs font-semibold transition-all ${
                view === "previdencia"
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Previdência &amp; IR
            </button>
            <button
              type="button"
              id="demo-switch-hr"
              onClick={() => setView("hr")}
              className={`min-w-0 truncate rounded-full py-2 px-1.5 text-[11px] sm:text-xs font-semibold transition-all ${
                view === "hr"
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Portal RH NR-1
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto pt-5">
        {view === "employee" && <EmployeeDashboard demoMode initialSection="plan" />}
        {view === "previdencia" && (
          <EmployeeDashboard demoMode initialSection="previdencia" hideInternalTabs />
        )}
        {view === "hr" && <ManagerDashboard demoMode />}
      </main>
    </div>
  );
};

export default DemoPlayground;
