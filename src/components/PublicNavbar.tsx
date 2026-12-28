import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/BrandLogo";

export const PublicNavbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <button
          type="button"
          className="flex items-center text-left"
          onClick={() => navigate("/")}
        >
          <BrandLogo size="md" />
        </button>

        <div className="flex items-center gap-2.5">
          <Button variant="ghost" className="rounded-full" onClick={() => navigate("/login")}>
            Entrar
          </Button>
          <Button className="rounded-full font-semibold" onClick={() => navigate("/signup")}>
            Ativar Grátis
          </Button>
        </div>
      </div>
    </nav>
  );
};
