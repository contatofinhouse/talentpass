import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowLeft, User, Building2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import EmployeeDashboard from "@/pages/EmployeeDashboard";
import ManagerDashboard from "@/pages/ManagerDashboard";
import AdminLeadsDashboard from "@/pages/AdminLeadsDashboard";

const DemoPlayground = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<"employee" | "hr" | "revenue">("employee");
  const [leadCounter, setLeadCounter] = useState(0);

  return (
    <div className="min-h-screen bg-background pb-16">
      <header className="no-print sticky top-0 z-50 border-b bg-card/95 backdrop-blur">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="text-xs px-2">
              <ArrowLeft className="mr-1 h-4 w-4" />
              Site
            </Button>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-extrabold leading-none">TalentPass • Demo Interativa</div>
                <div className="text-[11px] text-muted-foreground">Teste todas as pontas sem criar conta</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            <Button
              id="demo-switch-employee"
              size="sm"
              variant={view === "employee" ? "default" : "outline"}
              onClick={() => setView("employee")}
              className="text-xs font-semibold whitespace-nowrap"
            >
              <User className="mr-1.5 h-3.5 w-3.5" />
              1. App Colaborador
            </Button>
            <Button
              id="demo-switch-hr"
              size="sm"
              variant={view === "hr" ? "default" : "outline"}
              onClick={() => setView("hr")}
              className="text-xs font-semibold whitespace-nowrap"
            >
              <Building2 className="mr-1.5 h-3.5 w-3.5" />
              2. Portal RH &amp; NR-1
            </Button>
            <Button
              id="demo-switch-revenue"
              size="sm"
              variant={view === "revenue" ? "default" : "outline"}
              onClick={() => setView("revenue")}
              className="text-xs font-semibold whitespace-nowrap"
            >
              <TrendingUp className="mr-1.5 h-3.5 w-3.5" />
              3. Motor de Receita
            </Button>
          </div>

          <Button size="sm" onClick={() => navigate("/signup")} className="hidden md:inline-flex text-xs font-semibold">
            Cadastrar Empresa Real (R$ 0)
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-6">
        {view === "employee" && (
          <EmployeeDashboard
            demoMode
            onLeadGenerated={() => {
              setLeadCounter((c) => c + 1);
            }}
          />
        )}
        {view === "hr" && <ManagerDashboard demoMode />}
        {view === "revenue" && <AdminLeadsDashboard demoMode refreshTrigger={leadCounter} />}
      </main>
    </div>
  );
};

export default DemoPlayground;
