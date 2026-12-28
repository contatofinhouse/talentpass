const steps = [
  {
    num: "01",
    title: "O RH libera o acesso em 3 minutos",
    description:
      "Cadastre a empresa gratuitamente e compartilhe o link exclusivo ou suba sua lista em Excel/CSV. Zero integração complexa.",
  },
  {
    num: "02",
    title: "Cada colaborador(a) monta seu plano",
    description:
      "Em um espaço seguro e privado, cada pessoa organiza o orçamento 50/30/20, simula sua previdência e aprende em pílulas leves de 5 minutos.",
  },
  {
    num: "03",
    title: "Conquistas com taxas corporativas",
    description:
      "Quando faz sentido matemático, o app destrava soluções institucionais: troca de dívida cara, imóvel, proteção familiar, previdência PGBL/VGBL e investimentos.",
  },
];

const Categories = () => {
  return (
    <section id="como-funciona" className="scroll-mt-20 py-14 sm:py-22 bg-secondary/45 border-b border-border/70">
      <div className="container mx-auto space-y-10">
        <div className="max-w-xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Simples, Leve &amp; Sem Burocracia
          </p>
          <h2 className="font-display text-2xl font-bold sm:text-4xl">
            Três passos para transformar a relação com o dinheiro
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.num} className="rounded-3xl bg-card border p-6 sm:p-7 space-y-3 shadow-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {s.num}
              </span>
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
