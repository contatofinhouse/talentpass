import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowLeft } from "lucide-react";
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
      <header className="no-print sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-md">
        <div className="container mx-auto py-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/")}
                className="rounded-full h-9 px-2.5 text-xs"
              >
                <ArrowLeft className="mr-1 h-4 w-4" />
                Voltar
              </Button>
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <span className="font-display text-base font-bold">talentpass</span>
                <span className="hidden sm:inline text-xs text-muted-foreground">• Demo Interativa</span>
              </div>
            </div>

            <Button
              size="sm"
              onClick={() => navigate("/signup")}
              className="rounded-full h-9 px-4 text-xs font-semibold"
            >
              Ativar no RH (R$ 0)
            </Button>
          </div>

          {/* Barra segmentada 100% responsiva no mobile (sem corte lateral) */}
          <div className="grid grid-cols-3 gap-1 rounded-full bg-secondary p-1 max-w-xl">
            <button
              type="button"
              id="demo-switch-employee"
              onClick={() => setView("employee")}
              className={`rounded-full py-2 px-2 text-xs font-semibold transition-all ${
                view === "employee"
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Colaboradora
            </button>
            <button
              type="button"
              id="demo-switch-hr"
              onClick={() => setView("hr")}
              className={`rounded-full py-2 px-2 text-xs font-semibold transition-all ${
                view === "hr"
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Portal RH (NR-1)
            </button>
            <button
              type="button"
              id="demo-switch-revenue"
              onClick={() => setView("revenue")}
              className={`rounded-full py-2 px-2 text-xs font-semibold transition-all ${
                view === "revenue"
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Receita
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto pt-5">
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
