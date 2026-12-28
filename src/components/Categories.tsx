import { ClipboardCheck, PieChart, Sparkles } from "lucide-react";

const steps = [
  {
    step: "ETAPA 01",
    icon: ClipboardCheck,
    title: "RH ativa a empresa em 3 minutos (R$ 0)",
    description:
      "Cadastre sua empresa gratuitamente e libere os colaboradores elegíveis via link corporativo, convite individual ou importação de planilha CSV.",
  },
  {
    step: "ETAPA 02",
    icon: PieChart,
    title: "Colaborador faz Raio-X & Planejamento",
    description:
      "Em ambiente sigiloso, cada funcionário avalia seu nível de estresse, descobre seu Score Financeiro (0–100), organiza o salário no método 50/30/20 e assiste pílulas práticas.",
  },
  {
    step: "ETAPA 03",
    icon: Sparkles,
    title: "Soluções Financeiras Sob Medida",
    description:
      "Quando há ganho matemático real, o plano destrava condições corporativas para trocar dívida cara por consignado barato, financiar imóvel, contratar seguros ou investir.",
  },
];

const Categories = () => {
  return (
    <section id="como-funciona" className="py-16 sm:py-24 bg-secondary/30 border-b">
      <div className="container mx-auto px-4 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            Implantação Lean • Inspirado no Mercado Americano
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            Como o TalentPass funciona na prática
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Baseado no modelo consagrado de plataformas americanas como <em>SoFi at Work</em> e <em>Credit Karma</em>,
            unindo educação isenta e acesso a produtos melhores.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="rounded-xl border bg-card p-6 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-num text-xs font-bold text-primary">{item.step}</span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-foreground">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="text-base font-bold">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
