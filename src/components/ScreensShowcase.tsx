import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowRight,
  Check,
  Expand,
  MessageCircle,
  Play,
  Sparkles,
} from "lucide-react";
import { FINHOUSE_WHATSAPP } from "@/data/financialProducts";

interface ShowcaseScreen {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  bullets: string[];
  primaryCtaLabel: string;
  primaryCtaPath: string;
  secondaryCtaLabel: string;
  secondaryAction: "demo" | "signup" | "whatsapp" | "video";
}

const screens: ShowcaseScreen[] = [
  {
    id: "app-colaborador",
    tabLabel: "App do Colaborador",
    badge: "Experiência da Equipe",
    title: "Organizador 50/30/20, Previdência e Sessão 1:1 sigilosa",
    description:
      "Um espaço acolhedor e livre de julgamentos onde cada colaborador(a) organiza o salário, simula previdência PGBL/VGBL com restituição de IR, reduz juros sufocantes e agenda atendimento 1:1 com especialista.",
    image: "/media/tela-app-colaborador.jpg",
    alt: "Tela do aplicativo TalentPass mostrando organizador 50/30/20, previdência PGBL/VGBL e sessão 1:1 sigilosa",
    bullets: [
      "100% sigiloso e protegido pela LGPD",
      "Acesso leve pelo celular em poucos minutos",
      "Zero insistência bancária — apenas o que faz bem para o bolso",
    ],
    primaryCtaLabel: "Testar o app na demo agora",
    primaryCtaPath: "/demo",
    secondaryCtaLabel: "Ativar grátis para o time (R$ 0)",
    secondaryAction: "signup",
  },
  {
    id: "painel-rh-ebitda",
    tabLabel: "Painel RH & EBITDA",
    badge: "Gestão & Diretoria",
    title: "Retorno operacional, Dossiê NR-1 em 1 clique e custo R$ 0",
    description:
      "Leve números claros para a diretoria: estimativa de ganho no EBITDA (+R$ 265.476/ano para 120 vidas), menor turnover voluntário (-15%), produtividade recuperada e relatório auditável NR-1 pronto em PDF.",
    image: "/media/tela-painel-rh-ebitda.jpg",
    alt: "Tela executiva do TalentPass mostrando retorno EBITDA de R$ 265.476 por ano, dossiê NR-1 em 1 clique e custo R$ 0",
    bullets: [
      "Dossiê NR-1 e Lei 14.831/24 em PDF em 1 clique",
      "Indicadores agregados sem expor ninguém",
      "Investimento de R$ 0/mês para sempre",
    ],
    primaryCtaLabel: "Ativar painel do RH grátis (R$ 0)",
    primaryCtaPath: "/signup",
    secondaryCtaLabel: "Explorar o painel na demo",
    secondaryAction: "demo",
  },
  {
    id: "saude-mental-nr1",
    tabLabel: "Saúde Mental & NR-1",
    badge: "Conformidade Legal",
    title: "Prevenção real contra o estresse financeiro (60% da equipe)",
    description:
      "A ansiedade financeira é a maior fonte silenciosa de insônia e sobrecarga emocional. Com a nova NR-1 (Portaria 1.419/24), prevenir riscos psicossociais virou prioridade estratégica do RH.",
    image: "/media/tela-saude-mental-nr1.jpg",
    alt: "Tela TalentPass destacando 60% da equipe com ansiedade financeira e exigência da nova NR-1 Portaria 1.419/24",
    bullets: [
      "Alinhado à Nova NR-1 (Portaria 1.419/24)",
      "Evidência contínua de programa de bem-estar",
      "Menos distração e mais tranquilidade no expediente",
    ],
    primaryCtaLabel: "Adequar minha empresa à NR-1",
    primaryCtaPath: "/signup",
    secondaryCtaLabel: "Tirar dúvidas no WhatsApp",
    secondaryAction: "whatsapp",
  },
  {
    id: "cultura-cuidado",
    tabLabel: "De RH para RH",
    badge: "Ativação em 3 minutos",
    title: "Leveza financeira para quem faz sua empresa acontecer",
    description:
      "Sem integração complexa nem aprovação demorada de orçamento: em 3 minutos o RH ativa o benefício, compartilha o link ou lista em Excel/CSV e já recebe materiais prontos para divulgar internamente.",
    image: "/media/tela-cta-talentpass.jpg",
    alt: "Tela institucional TalentPass convidando o RH a levar leveza financeira gratuita para a equipe",
    bullets: [
      "Cadastro gratuito em 3 minutos sem cartão",
      "Onboarding por link exclusivo ou Excel/CSV",
      "Apoio próximo para lançamento interno no RH",
    ],
    primaryCtaLabel: "Levar para minha empresa (R$ 0)",
    primaryCtaPath: "/signup",
    secondaryCtaLabel: "Assistir ao vídeo (45s)",
    secondaryAction: "video",
  },
];

const ScreensShowcase = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomScreen, setZoomScreen] = useState<ShowcaseScreen | null>(null);

  const active = screens[activeIndex];

  const handleSecondaryAction = (action: ShowcaseScreen["secondaryAction"]) => {
    if (action === "demo") {
      navigate("/demo");
    } else if (action === "signup") {
      navigate("/signup");
    } else if (action === "whatsapp") {
      const msg =
        "Olá! Vi as telas do TalentPass no site e quero saber como ativar gratuitamente para o meu RH.";
      window.open(`https://wa.me/${FINHOUSE_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    } else if (action === "video") {
      const el = document.getElementById("video-rh");
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="telas-plataforma"
      className="scroll-mt-20 py-14 sm:py-22 border-b border-border/70 bg-background"
    >
      <div className="container mx-auto space-y-10">
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Por dentro do TalentPass • Telas em destaque
            </p>
            <h2 className="font-display text-2xl font-bold sm:text-4xl">
              Telas feitas para acolher a equipe e dar clareza ao RH.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Navegue pelos 4 destaques da plataforma — clique em qualquer tela para ampliar ou testar ao vivo na demo.
            </p>
          </div>

          <Button
            id="screens-header-cta-demo"
            variant="outline"
            size="lg"
            className="h-11 rounded-full bg-card px-6 text-sm font-semibold self-start lg:self-auto"
            onClick={() => navigate("/demo")}
          >
            Abrir Demo Interativa
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Galeria Visual das 4 Telas (Seleção Direta) */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {screens.map((screen, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                id={`screen-card-${screen.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`group text-left rounded-3xl border p-2.5 sm:p-3 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? "border-primary bg-secondary/70 shadow-lg ring-2 ring-primary/25 -translate-y-0.5"
                    : "border-border bg-card hover:border-primary/40 hover:shadow-md"
                }`}
              >
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-muted">
                  <img
                    src={screen.image}
                    alt={screen.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-background/90 text-foreground"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-3 px-1 space-y-0.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {screen.badge}
                  </div>
                  <div className="font-display text-sm sm:text-base font-semibold text-foreground leading-snug">
                    {screen.tabLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Painel Spotlight da Tela Selecionada com CTAs Contextuais */}
        <div className="rounded-3xl border bg-card p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Preview Ampliável */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-[260px]">
                <button
                  type="button"
                  id="screen-spotlight-zoom"
                  onClick={() => setZoomScreen(active)}
                  className="group relative block w-full overflow-hidden rounded-[2rem] border-4 border-[#0C261D] bg-[#0C261D] shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={`Ampliar tela: ${active.title}`}
                >
                  <div className="aspect-[9/16] w-full overflow-hidden rounded-[1.65rem]">
                    <img
                      src={active.image}
                      alt={active.alt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#084C35]/95 px-3 py-1.5 text-[11px] font-semibold text-white shadow-md">
                    <Expand className="h-3 w-3 text-amber-200" />
                    Ampliar
                  </span>
                </button>
              </div>
            </div>

            {/* Detalhes e CTAs da Tela Ativa */}
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2.5">
                <span className="inline-block rounded-full bg-secondary px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {active.badge}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-foreground">
                  {active.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {active.description}
                </p>
              </div>

              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 pt-1">
                {active.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 rounded-2xl bg-secondary/50 p-3.5 text-xs sm:text-sm font-medium text-foreground"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Button
                  id={`screen-cta-primary-${active.id}`}
                  size="lg"
                  className="h-12 rounded-full px-7 text-sm font-semibold shadow-sm w-full sm:w-auto"
                  onClick={() => navigate(active.primaryCtaPath)}
                >
                  {active.primaryCtaLabel}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <Button
                  id={`screen-cta-secondary-${active.id}`}
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full bg-background px-7 text-sm font-semibold w-full sm:w-auto"
                  onClick={() => handleSecondaryAction(active.secondaryAction)}
                >
                  {active.secondaryAction === "whatsapp" && <MessageCircle className="mr-2 h-4 w-4 text-primary" />}
                  {active.secondaryAction === "video" && <Play className="mr-2 h-4 w-4 text-primary" />}
                  {active.secondaryCtaLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Lightbox para Ampliar Tela */}
      <Dialog open={Boolean(zoomScreen)} onOpenChange={(open) => !open && setZoomScreen(null)}>
        <DialogContent className="max-w-md rounded-3xl p-4 sm:p-5">
          {zoomScreen && (
            <div className="space-y-4">
              <DialogHeader className="text-left">
                <DialogTitle className="font-display text-lg">{zoomScreen.tabLabel}</DialogTitle>
                <DialogDescription className="text-xs">{zoomScreen.title}</DialogDescription>
              </DialogHeader>
              <div className="mx-auto max-w-[300px] overflow-hidden rounded-2xl border shadow-md">
                <img
                  src={zoomScreen.image}
                  alt={zoomScreen.alt}
                  className="aspect-[9/16] w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  className="w-full rounded-full font-semibold"
                  onClick={() => {
                    const path = zoomScreen.primaryCtaPath;
                    setZoomScreen(null);
                    navigate(path);
                  }}
                >
                  {zoomScreen.primaryCtaLabel}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ScreensShowcase;
