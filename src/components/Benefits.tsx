import { Heart, ShieldCheck, FileText } from "lucide-react";

const pillars = [
  {
    icon: Heart,
    eyebrow: "Cuidado Genuíno",
    title: "Menos ansiedade dentro e fora do trabalho",
    description:
      "Preocupações financeiras são a maior fonte de insônia e sobrecarga mental para quem equilibra carreira, saúde e família. Clareza financeira devolve foco e tranquilidade.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Nova NR-1 • Portaria 1.419/24",
    title: "Ação preventiva contra riscos psicossociais",
    description:
      "A legislação trabalhista exige medidas reais e contínuas para proteger a saúde psicológica nas organizações. O TalentPass entrega prevenção ativa sem burocracia.",
  },
  {
    icon: FileText,
    eyebrow: "Lei 14.831/24 • Saúde Mental",
    title: "Evidência pronta para o RH em 1 clique",
    description:
      "Emita relatórios agregados e 100% anônimos (LGPD) comprovando o programa de bem-estar da sua empresa para auditorias, PGR e certificações.",
  },
];

const Benefits = () => {
  return (
    <section id="nr1-saude-mental" className="scroll-mt-20 py-14 sm:py-22 border-b border-border/70">
      <div className="container mx-auto space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Saúde Psicológica &amp; Conformidade Legal
          </p>
          <h2 className="font-display text-2xl font-bold sm:text-4xl">
            Saúde mental também é saber que o salário constrói estabilidade e futuro.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Cumpra as novas exigências da NR-1 oferecendo uma ferramenta elegante, humana e livre de julgamentos para
            cada colaborador(a).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border bg-card p-6 sm:p-7 shadow-sm space-y-3.5 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {item.eyebrow}
                </div>
                <h3 className="font-display text-xl font-semibold leading-snug">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;