import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/BrandLogo";

interface LegalPageLayoutProps {
  children: ReactNode;
  title: string;
  lastUpdated?: string;
}

const LegalPageLayout = ({ children, title, lastUpdated }: LegalPageLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="container mx-auto py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center">
              <BrandLogo size="md" />
            </Link>
            <Link to="/">
              <Button variant="ghost" size="sm" className="rounded-full">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <h1 className="font-display mb-2 text-3xl sm:text-4xl font-bold">{title}</h1>
            {lastUpdated && (
              <p className="text-sm text-muted-foreground">Última atualização: {lastUpdated}</p>
            )}
          </div>
          <div className="prose prose-slate dark:prose-invert max-w-none">{children}</div>
        </div>
      </main>

      <footer className="border-t bg-card py-8">
        <div className="container mx-auto text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TalentPass. Todos os direitos reservados.</p>
          <p className="mt-1.5">CNPJ: 60.806.192/0001-50</p>
        </div>
      </footer>
    </div>
  );
};

export default LegalPageLayout;
