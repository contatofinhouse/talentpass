import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Download,
  HeartHandshake,
  Lock,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  Volume2,
  VolumeX,
} from "lucide-react";
import { FINHOUSE_WHATSAPP } from "@/data/financialProducts";

const highlights = [
  {
    icon: Lock,
    title: "100% sigiloso para cada pessoa",
    description: "Planejamento 50/30/20, previdência PGBL/VGBL e sessão 1:1 sem exposição no RH.",
  },
  {
    icon: ShieldCheck,
    title: "Dossiê NR-1 pronto em 1 clique",
    description: "Relatório anônimo e auditável (LGPD) alinhado à Portaria 1.419/24 e Lei 14.831.",
  },
  {
    icon: HeartHandshake,
    title: "Custo R$ 0 para sempre",
    description: "Gratuito para a empresa e para toda a equipe — sem fatura e sem pegadinha.",
  },
];

const VideoShowcase = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const whatsappUrl = `https://wa.me/${FINHOUSE_WHATSAPP}?text=${encodeURIComponent(
    "Olá! Assisti ao vídeo de RH para RH do TalentPass e quero ativar gratuitamente na minha empresa."
  )}`;

  const handleStartPlay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    setIsMuted(false);
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        el.muted = true;
        setIsMuted(true);
        el.play().then(() => setIsPlaying(true)).catch(() => {});
      });
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      handleStartPlay();
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <section
      id="video-rh"
      className="scroll-mt-20 py-14 sm:py-22 border-b border-border/70 bg-secondary/35"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Player Vertical 9:16 em Moldura Editorial */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[330px]">
              {/* Halo suave verde/dourado */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2.6rem] bg-gradient-to-br from-primary/20 via-accent/10 to-amber-300/20 blur-xl"
              />

              <div className="relative overflow-hidden rounded-[2.25rem] border-[6px] border-[#0C261D] bg-[#0C261D] shadow-2xl">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.85rem] bg-[#042D1F]">
                  <video
                    ref={videoRef}
                    src="/media/talentpass-rh-para-rh.mp4"
                    poster="/media/video-poster.jpg"
                    playsInline
                    preload="metadata"
                    controls={isPlaying}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    className="h-full w-full object-cover"
                    aria-label="Vídeo institucional TalentPass de RH para RH (45 segundos)"
                  />

                  {/* Overlay convidativo antes do play (posicionado abaixo do título do pôster) */}
                  {!isPlaying && (
                    <button
                      type="button"
                      id="video-showcase-play-overlay"
                      onClick={handleStartPlay}
                      className="group absolute inset-0 flex flex-col items-center justify-end pb-10 bg-gradient-to-t from-[#042D1F]/80 via-[#042D1F]/15 to-transparent transition-colors hover:from-[#042D1F]/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      aria-label="Assistir vídeo TalentPass com áudio (45 segundos)"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-primary shadow-2xl ring-8 ring-white/25 transition-transform duration-200 group-hover:scale-105">
                        <Play className="ml-1 h-7 w-7 fill-primary" />
                      </span>
                      <span className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-[#084C35]/95 px-4 py-1.5 text-xs font-semibold text-white shadow-lg border border-amber-200/40">
                        <Volume2 className="h-3.5 w-3.5 text-amber-200" />
                        Assistir com áudio • 45s
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Ações rápidas do player */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <Button
                  type="button"
                  id="video-showcase-toggle-play"
                  variant="outline"
                  size="sm"
                  className="rounded-full bg-card px-4 text-xs font-semibold"
                  onClick={togglePlay}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="mr-1.5 h-3.5 w-3.5 text-primary" />
                      Pausar
                    </>
                  ) : (
                    <>
                      <Play className="mr-1.5 h-3.5 w-3.5 text-primary" />
                      Assistir vídeo
                    </>
                  )}
                </Button>

                {isPlaying && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="rounded-full bg-card px-3.5 text-xs font-semibold"
                    onClick={toggleMute}
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="mr-1.5 h-3.5 w-3.5 text-primary" />
                        Ativar som
                      </>
                    ) : (
                      <>
                        <Volume2 className="mr-1.5 h-3.5 w-3.5 text-primary" />
                        Silenciar
                      </>
                    )}
                  </Button>
                )}

                <a
                  id="video-showcase-download"
                  href="/media/talentpass-rh-para-rh.mp4"
                  download="talentpass-rh-para-rh.mp4"
                  className="inline-flex h-9 items-center justify-center rounded-full border border-input bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <Download className="mr-1.5 h-3.5 w-3.5 text-primary" />
                  Baixar p/ enviar ao time
                </a>
              </div>
            </div>
          </div>

          {/* Narrativa Editorial & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                De RH para RH • Assista em 45 segundos
              </span>

              <h2 className="font-display text-2xl font-bold leading-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
                Uma conversa sincera sobre saúde mental, NR-1 e o alívio que sua equipe precisa.
              </h2>

              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-muted-foreground">
                Entenda em menos de 1 minuto por que cuidar da saúde financeira é o caminho mais rápido — e humano —
                para destravar foco, proteger o clima organizacional e cumprir a nova NR-1 sem pesar no orçamento do RH.
              </p>
            </div>

            <div className="space-y-3.5">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border bg-card/90 p-4 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm sm:text-base font-bold text-foreground">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTAs de Conversão */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                id="video-cta-signup"
                size="lg"
                className="h-12 rounded-full px-7 text-sm font-semibold shadow-sm w-full sm:w-auto"
                onClick={() => navigate("/signup")}
              >
                Ativar gratuitamente na empresa (R$ 0)
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                id="video-cta-demo"
                variant="outline"
                size="lg"
                className="h-12 rounded-full bg-card px-7 text-sm font-semibold w-full sm:w-auto"
                onClick={() => navigate("/demo")}
              >
                Experimentar o app interativo
              </Button>

              <a
                id="video-cta-whatsapp"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Falar com especialista
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
