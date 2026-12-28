import gestaoImg from "@/assets/course-gestao.jpg";
import comunicacaoImg from "@/assets/course-comunicacao.jpg";
import vendasImg from "@/assets/course-vendas.jpg";
import tiImg from "@/assets/course-ti.jpg";
import { Course } from "@/data/courses";

export const FINANCIAL_WELLNESS_PILLS: Course[] = [
  {
    id: "fin-1",
    title: "Como Sair do Rotativo e Trocar Dívida Cara por Juros Baixos",
    category: "Alívio de Dívidas",
    duration: "5 min",
    description:
      "Entenda a matemática dos juros compostos contra você e como usar linhas corporativas consignadas para reduzir sua parcela mensal pela metade.",
    videoUrl: "",
    image: gestaoImg,
    content: `**Por que dívidas caras destroem sua paz mental:**
- O cartão de crédito rotativo e o cheque especial passam facilmente de 12% ao mês (mais de 300% ao ano).
- Tentar pagar apenas o mínimo mantém o saldo devedor crescendo mesmo com esforço mensal.

**Passo a passo da Troca Inteligente:**
- Liste o Custo Efetivo Total (CET) de todas as dívidas atuais.
- Solicite uma linha com garantia em folha (Consignado Corporativo) ou garantia real (Home Equity), onde os juros caem para a faixa de 1% a 1,8% ao mês.
- Quite a dívida cara à vista pedindo desconto de antecipação ao banco credor.
- Bloqueie temporariamente o limite rotativo para não acumular duas parcelas.`,
    skills: ["Redução de Estresse", "Crédito Inteligente", "Orçamento"],
  },
  {
    id: "fin-2",
    title: "Método 50/30/20 na Prática: Organizando Salário sem Planilha Complexa",
    category: "Orçamento & Saúde Mental",
    duration: "4 min",
    description:
      "Um sistema simples inspirado no mercado americano para saber exatamente quanto pode gastar sem culpa e quanto separar assim que o salário cai.",
    videoUrl: "",
    image: comunicacaoImg,
    content: `**A regra que elimina a ansiedade do fim do mês:**
- **50% Essenciais:** Moradia, condomínio, mercado, transporte, saúde e contas básicas.
- **30% Estilo de Vida:** Lazer, restaurantes, assinaturas e compras pessoais sem culpa.
- **20% Futuro & Liberdade:** Quitação acelerada de dívidas, reserva de emergência e investimentos.

**Regra de ouro de execução:**
- Pague o seu "eu do futuro" no dia em que o salário entra na conta (transferência automática), e não com o que sobrar no dia 30.`,
    skills: ["Método 50/30/20", "Bem-Estar Financeiro", "Hábitos"],
  },
  {
    id: "fin-3",
    title: "Reserva de Emergência: Seu Escudo Contra a Ansiedade",
    category: "Reserva & Investimentos",
    duration: "5 min",
    description:
      "Quanto guardar, onde aplicar com segurança máxima e liquidez diária (Tesouro Selic e CDBs 100% CDI) e o que nunca fazer com a reserva.",
    videoUrl: "",
    image: tiImg,
    content: `**O que muda psicologicamente quando você tem reserva:**
- Pesquisas mostram que ter ao menos 3 meses de custo fixo guardado reduz drasticamente sintomas de insônia e estresse ocupacional.

**Onde deixar o dinheiro da reserva:**
- **Segurança e Liquidez Diária** vêm antes de rentabilidade máxima.
- Boas opções: Tesouro Selic ou CDB de banco sólido rendendo 100% do CDI com resgate imediato (D+0).
- Evite ações, fundos imobiliários ou títulos travados para este objetivo.`,
    skills: ["Tesouro Selic", "Reserva de Emergência", "Segurança"],
  },
  {
    id: "fin-4",
    title: "Financiamento Imobiliário e Portabilidade: Como Economizar Anos",
    category: "Moradia & Patrimônio",
    duration: "6 min",
    description:
      "Quando vale financiar, como funciona a portabilidade gratuita quando os juros caem e como usar o FGTS de forma estratégica.",
    videoUrl: "",
    image: vendasImg,
    content: `**3 alavancas que pouca gente usa no financiamento imobiliário:**
- **Comparar o CET, não só a taxa nominal:** Seguros obrigatórios (MIP/DFI) e taxas administrativas variam muito entre bancos.
- **Portabilidade de Crédito Imobiliário:** Se você financiou em época de juros altos, pode transferir gratuitamente seu contrato para outro banco com taxa menor.
- **Amortização por Prazo com FGTS e 13º:** Usar recursos extras a cada 2 anos para abater saldo devedor corta dezenas de parcelas finais cheias de juros.`,
    skills: ["Crédito Imobiliário", "FGTS", "Patrimônio"],
  },
  {
    id: "fin-5",
    title: "Blindagem Familiar: Seguro de Vida, Renda Protegida e Dedução de IR",
    category: "Proteção & Longo Prazo",
    duration: "5 min",
    description:
      "Como proteger dependentes contra imprevistos graves gastando pouco por mês e como pagar menos Imposto de Renda usando Previdência eficiente.",
    videoUrl: "",
    image: gestaoImg,
    content: `**Planejamento financeiro começa pela proteção contra ruína:**
- Quem tem filhos ou cônjuge dependente da renda precisa dimensionar cobertura para invalidez, doenças graves e sucessão (que não entra em inventário).
- Pelo vínculo corporativo, apólices coletivas custam uma fração das individuais.

**Eficiência Tributária (PGBL para quem declara IR Completo):**
- Aportes de até 12% da renda bruta tributável anual em um bom plano PGBL (sem taxa de carregamento e com taxa de administração baixa) geram restituição/diferimento imediato no Imposto de Renda.`,
    skills: ["Proteção Familiar", "Seguros", "Planejamento Fiscal"],
  },
];
