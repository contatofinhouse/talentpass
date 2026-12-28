import { HeartPulse, Scale, FileSpreadsheet, Brain, ShieldAlert, TrendingDown } from "lucide-react";

const Benefits = () => {
  return (
    <section id="nr1-saude-mental" className="py-16 sm:py-24 border-b">
      <div className="container mx-auto px-4 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            Conformidade Trabalhista &amp; Saúde Psicológica
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            A nova legislação obriga sua empresa a agir contra o estresse. O dinheiro é a raiz nº 1 dele.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Não basta oferecer terapia quando o burnout já aconteceu: cuidar da saúde psicológica do colaborador exige
            dar ferramentas concretas para ele sair do sufoco dos juros altos e recuperar a paz fora e dentro do
            expediente.
          </p>
        </div>

        {/* Marco Regulatório */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border bg-card p-6 shadow-sm space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Scale className="h-5 w-5" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wide text-primary">
              Portaria MTE nº 1.419/2024
            </div>
            <h3 className="text-lg font-bold">Nova NR-1 (Riscos Psicossociais)</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              As empresas brasileiras precisam identificar, gerenciar e documentar ações preventivas contra fatores de
              estresse e adoecimento mental no Programa de Gerenciamento de Riscos (PGR/GRO).
            </p>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-sm space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wide text-accent">
              Lei Federal nº 14.831/2024
            </div>
            <h3 className="text-lg font-bold">Empresa Promotora da Saúde Mental</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Reconhece organizações que mantêm programas contínuos de apoio emocional, equilíbrio de vida, campanhas
              educativas e acompanhamento periódico com indicadores transparentes.
            </p>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-sm space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wide text-primary">
              Pronto para Auditoria &amp; SST
            </div>
            <h3 className="text-lg font-bold">Evidência Documental a Custo Zero</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              O Portal do RH do TalentPass emite em 1 clique o relatório agregado e anônimo (LGPD) comprovando a oferta
              ativa de educação, diagnóstico e suporte contra o estresse financeiro.
            </p>
          </div>
        </div>

        {/* Impacto direto na operação */}
        <div className="rounded-2xl border bg-card p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <Brain className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <div>
                <h4 className="text-sm font-bold">Mais foco e segurança psicológica</h4>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Colaboradores com plano claro de quitação de passivos e reserva de emergência perdem até 3h semanais a
                  menos com preocupações financeiras durante o trabalho.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <TrendingDown className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h4 className="text-sm font-bold">Queda em adiantamentos e turnover</h4>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Reduz a pressão sobre o RH por vales emergenciais, acordos informais e pedidos de desligamento apenas
                  para sacar multa e FGTS.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h4 className="text-sm font-bold">Zero passivo ou trabalho operacional</h4>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Sem desconto obrigatório em folha, sem análise manual pelo RH e sem exposição de dados sensíveis do
                  trabalhador.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;