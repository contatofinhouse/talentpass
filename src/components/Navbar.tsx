import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setMobileOpen(false);

    const performScroll = () => {
      const element = document.getElementById(sectionId);
      if (!element) return;
      const navbarOffset = 72; // Altura exata da navbar sticky + respiro visual
      const top = element.getBoundingClientRect().top + window.scrollY - navbarOffset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });
    };

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(performScroll, 120);
      return;
    }

    // Aguarda fechar eventual menu mobile para calcular o offset exato
    requestAnimationFrame(() => {
      requestAnimationFrame(performScroll);
    });
  };

  const go = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <button
          type="button"
          id="nav-brand-home"
          className="flex items-center text-left"
          onClick={() => {
            setMobileOpen(false);
            if (location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              navigate("/");
            }
          }}
        >
          <BrandLogo size="md" />
        </button>

        {/* Navegação Desktop */}
        <div className="hidden items-center gap-6 xl:gap-8 lg:flex text-sm">
          <button
            type="button"
            id="nav-link-video"
            onClick={() => scrollToSection("video-rh")}
            className="font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Vídeo (45s)
          </button>
          <button
            type="button"
            id="nav-link-telas"
            onClick={() => scrollToSection("telas-plataforma")}
            className="font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Telas
          </button>
          <button
            type="button"
            id="nav-link-nr1"
            onClick={() => scrollToSection("nr1-saude-mental")}
            className="font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Saúde Mental &amp; NR-1
          </button>
          <button
            type="button"
            id="nav-link-como-funciona"
            onClick={() => scrollToSection("como-funciona")}
            className="font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Como Funciona
          </button>
          <button
            type="button"
            id="nav-link-custo-zero"
            onClick={() => scrollToSection("modelo-custo-zero")}
            className="font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Custo Zero
          </button>
          <button
            type="button"
            id="nav-link-seguranca"
            onClick={() => go("/seguranca")}
            className="font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Segurança
          </button>
          <button
            type="button"
            id="nav-link-demo"
            onClick={() => go("/demo")}
            className="font-semibold text-primary transition-colors hover:text-accent"
          >
            Experimentar Demo
          </button>
        </div>

        {/* Ações Desktop + Mobile Compacto */}
        <div className="flex items-center gap-2">
          <Button
            id="nav-btn-login"
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex rounded-full px-4 text-sm font-medium"
            onClick={() => go("/login")}
          >
            Entrar
          </Button>

          <Button
            id="nav-btn-signup-hr"
            size="sm"
            className="rounded-full px-4 sm:px-5 h-10 text-xs sm:text-sm font-semibold shadow-sm"
            onClick={() => go("/signup")}
          >
            Ativar Grátis
          </Button>

          <button
            type="button"
            id="nav-mobile-toggle"
            aria-label="Abrir menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border bg-card text-foreground lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t bg-card px-4 py-5 space-y-3 lg:hidden shadow-lg">
          <div className="flex flex-col space-y-1 text-sm">
            <button
              type="button"
              onClick={() => scrollToSection("video-rh")}
              className="rounded-xl px-3 py-2.5 text-left font-medium hover:bg-secondary"
            >
              Assistir Vídeo (45s • De RH para RH)
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("telas-plataforma")}
              className="rounded-xl px-3 py-2.5 text-left font-medium hover:bg-secondary"
            >
              Ver Telas da Plataforma
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("nr1-saude-mental")}
              className="rounded-xl px-3 py-2.5 text-left font-medium hover:bg-secondary"
            >
              Saúde Emocional &amp; Lei NR-1
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("como-funciona")}
              className="rounded-xl px-3 py-2.5 text-left font-medium hover:bg-secondary"
            >
              Como Funciona
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("modelo-custo-zero")}
              className="rounded-xl px-3 py-2.5 text-left font-medium hover:bg-secondary"
            >
              Por que o custo é R$ 0?
            </button>
            <button
              type="button"
              onClick={() => go("/seguranca")}
              className="rounded-xl px-3 py-2.5 text-left font-medium hover:bg-secondary"
            >
              Segurança da Informação &amp; LGPD
            </button>
            <button
              type="button"
              onClick={() => go("/demo")}
              className="rounded-xl px-3 py-2.5 text-left font-semibold text-primary bg-secondary/60"
            >
              Ver Demo Interativa
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-3 border-t">
            <Button
              variant="outline"
              className="rounded-full h-11 text-xs font-semibold"
              onClick={() => go("/login")}
            >
              Entrar na conta
            </Button>
            <Button
              className="rounded-full h-11 text-xs font-semibold"
              onClick={() => go("/cadastro-colaborador")}
            >
              Sou Colaborador(a)
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
