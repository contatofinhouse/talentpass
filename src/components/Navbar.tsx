import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  const smoothScroll = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md h-16">
      <div className="container mx-auto flex h-full items-center justify-between px-4">
        {/* Marca */}
        <button
          type="button"
          id="nav-brand-home"
          className="flex items-center gap-2.5 text-left"
          onClick={() => navigate("/")}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="leading-none">
            <span className="text-lg font-extrabold tracking-tight text-foreground">
              talentpass<span className="text-accent">.com.br</span>
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-muted-foreground">
              Saúde Financeira &amp; Adequação NR-1
            </span>
          </div>
        </button>

        {/* Navegação Desktop */}
        <div className="hidden items-center gap-7 lg:flex text-sm">
          <button
            type="button"
            id="nav-link-nr1"
            onClick={() => smoothScroll("#nr1-saude-mental")}
            className="font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Lei NR-1 &amp; Saúde Mental
          </button>
          <button
            type="button"
            id="nav-link-como-funciona"
            onClick={() => smoothScroll("#como-funciona")}
            className="font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Como Funciona
          </button>
          <button
            type="button"
            id="nav-link-custo-zero"
            onClick={() => smoothScroll("#modelo-custo-zero")}
            className="font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Por que é R$ 0?
          </button>
          <button
            type="button"
            id="nav-link-demo"
            onClick={() => navigate("/demo")}
            className="font-semibold text-primary transition-colors hover:text-primary/80"
          >
            Demo Interativa
          </button>
        </div>

        {/* Ações */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            id="nav-btn-login"
            variant="ghost"
            size="sm"
            className="text-xs sm:text-sm font-medium"
            onClick={() => navigate("/login")}
          >
            Entrar
          </Button>

          <Button
            id="nav-btn-signup-hr"
            size="sm"
            className="text-xs sm:text-sm font-semibold shadow-sm"
            onClick={() => navigate("/signup")}
          >
            Ativar no RH (R$ 0)
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
