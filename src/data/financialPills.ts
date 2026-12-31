import gestaoImg from "@/assets/course-gestao.jpg";
import comunicacaoImg from "@/assets/course-comunicacao.jpg";
import vendasImg from "@/assets/course-vendas.jpg";
import tiImg from "@/assets/course-ti.jpg";
import { Course } from "@/data/courses";

export interface DidacticChapter {
  heading: string;
  body: string;
}

export interface DidacticExample {
  title: string;
  scenario: string;
  numbers: {
    label: string;
    value: string;
    tone?: "danger" | "primary" | "neutral";
  }[];
  conclusion: string;
}

export interface DidacticQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DidacticFinancialPill extends Course {
  eyebrow: string;
  hook: string;
  realExample: DidacticExample;
  chapters: DidacticChapter[];
  mythVsTruth: {
    myth: string;
    truth: string;
  };
  actionSteps: string[];
  quiz: DidacticQuiz;
  takeaway: string;
  relatedTab: "plan" | "previdencia" | "offers";
  ctaLabel: string;
}

export const FINANCIAL_WELLNESS_PILLS: DidacticFinancialPill[] = [
  {
    id: "fin-1",
    eyebrow: "Alívio imediato",
    title: "Armadilha do Rotativo: como sair de juros de 400% a.a. sem desespero",
    category: "Alívio de Dívidas",
    duration: "5 min",
    description:
      "Entenda por que pagar o mínimo do cartão cria uma bola de neve invisível e como trocar dívida cara por parcela leve de verdade.",
    hook: "Você sabia que R$ 3.000 no rotativo do cartão podem virar mais de R$ 13.000 em apenas 12 meses — mesmo sem você comprar mais nada?",
    videoUrl: "",
    image: gestaoImg,
    realExample: {
      title: "Na prática: a mesma dívida de R$ 10.000 em 24 meses",
      scenario: "Compare quanto você paga no cartão/crédito pessoal tradicional versus uma troca inteligente por consignado corporativo:",
      numbers: [
        { label: "Cartão / Pessoal (~9,5% a.m.)", value: "24x R$ 1.071", tone: "danger" },
        { label: "Consignado CLT (~1,65% a.m.)", value: "24x R$ 507", tone: "primary" },
        { label: "Alívio real no seu bolso", value: "R$ 13.536 salvos", tone: "primary" },
      ],
      conclusion: "Não é sobre ganhar mais — é sobre parar de entregar metade do seu esforço para juros abusivos.",
    },
    chapters: [
      {
        heading: "1. Por que o 'mínimo da fatura' é a pior armadilha do Brasil",
        body: "Quando você paga só uma parte da fatura, o restante cai no rotativo — onde os juros giram em torno de 12% a 15% ao mês. Na prática, a dívida dobra a cada cinco ou seis meses, sugando sua energia emocional e fazendo parecer que o salário nunca dá.",
      },
      {
        heading: "2. O segredo não é sofrer: é trocar o tipo de dívida",
        body: "Bancos cobram caríssimo quando não têm garantia. Quando você troca o saldo do cartão ou cheque especial por uma linha com taxa corporativa (como consignado CLT), os juros despencam até 80% — e a parcela finalmente cabe na sua vida.",
      },
      {
        heading: "3. Regra de ouro para não voltar para o buraco",
        body: "Ao quitar o cartão à vista com o crédito mais barato, peça o desconto de antecipação das parcelas futuras e reduza temporariamente o limite do cartão para evitar pagar duas contas ao mesmo tempo.",
      },
    ],
    mythVsTruth: {
      myth: "“Fazer um empréstimo para pagar o cartão só aumenta minha dívida.”",
      truth: "Trocar uma dívida de 13% ao mês por uma de 1,65% ao mês reduz drasticamente o valor final e libera caixa já no primeiro mês — desde que você não volte a estourar o cartão.",
    },
    actionSteps: [
      "Anote hoje o valor total e a taxa de juros (CET) de cada dívida em aberto.",
      "Use o simulador na aba 'Orçamento & Dívidas' para ver quanto libera por mês.",
      "Antes de quitar o cartão, ligue no banco e peça desconto para quitação à vista.",
    ],
    quiz: {
      question: "Se você tem R$ 4.000 no rotativo do cartão (13% a.m.) e R$ 4.000 na poupança rendendo 0,5% a.m., o que faz mais sentido matematicamente?",
      options: [
        "Manter o dinheiro na poupança e pagar o mínimo do cartão",
        "Quitar o rotativo imediatamente e reconstruir a reserva depois",
        "Parcelar o cartão em 24 vezes com juros de 9% ao mês",
      ],
      correctIndex: 1,
      explanation: "Perfeito! Nenhum investimento seguro rende 13% ao mês. Quitar uma dívida cara equivale a um investimento garantido com o mesmo retorno dos juros que você deixou de pagar.",
    },
    takeaway: "Quem troca juros caros por taxa justa compra de volta paz mental já no próximo mês.",
    relatedTab: "plan",
    ctaLabel: "Simular minha economia trocando dívidas",
    content: "Guia interativo sobre saída do rotativo e troca inteligente de dívidas.",
    skills: ["Redução de Estresse", "Crédito Inteligente", "Orçamento"],
  },
  {
    id: "fin-2",
    eyebrow: "Leveza no dia a dia",
    title: "Método 50/30/20 de verdade: gaste sem culpa e faça sobrar no fim do mês",
    category: "Orçamento & Leveza",
    duration: "4 min",
    description:
      "Esqueça planilhas com 60 linhas que ninguém preenche. Descubra um jeito simples e humano de dividir seu salário em 3 caixinhas claras.",
    hook: "A maioria das pessoas abandona o controle financeiro na segunda semana porque tenta anotar até o cafezinho — quando o segredo está em só 3 números.",
    videoUrl: "",
    image: comunicacaoImg,
    realExample: {
      title: "Na prática: um salário líquido de R$ 5.000 organizado em 2 minutos",
      scenario: "Veja como o dinheiro ganha destino assim que cai na conta, eliminando aquela sensação de 'para onde foi meu salário?':",
      numbers: [
        { label: "50% Essenciais (casa, contas, mercado)", value: "R$ 2.500", tone: "neutral" },
        { label: "30% Vida & Lazer (sem culpa!)", value: "R$ 1.500", tone: "neutral" },
        { label: "20% Futuro (reserva / metas)", value: "R$ 1.000", tone: "primary" },
      ],
      conclusion: "Se os seus essenciais hoje passam de 50% (ex: 65%), tudo bem! Comece com 65/25/10 e vá ajustando aos poucos sem radicalismo.",
    },
    chapters: [
      {
        heading: "1. Por que cortar tudo o que dá prazer nunca funciona",
        body: "Orçamento radical é igual dieta maluca: você aguenta duas semanas e depois gasta em dobro por cansaço emocional. Reservar uma fatia consciente para lazer e bem-estar é o que mantém o plano vivo o ano inteiro.",
      },
      {
        heading: "2. O truque do 'Dia do Pagamento' (pague-se primeiro)",
        body: "Se você esperar sobrar no dia 30 para guardar, quase nunca vai sobrar. Programe uma transferência automática no mesmo dia em que o salário cai — mesmo que comece com R$ 150 ou R$ 200.",
      },
      {
        heading: "3. Caça aos vazamentos invisíveis",
        body: "Antes de cortar grandes sonhos, olhe 3 faturas passadas e circule assinaturas esquecidas, tarifas de conta e compras por impulso na madrugada. Só essa faxina costuma devolver R$ 200 a R$ 500 por mês.",
      },
    ],
    mythVsTruth: {
      myth: "“Só dá para usar o método 50/30/20 quem ganha muito bem.”",
      truth: "O 50/30/20 é uma bússola, não uma prisão. Começar guardando 5% ou 10% no dia do pagamento já cria o músculo da tranquilidade e evita surpresas no fim do mês.",
    },
    actionSteps: [
      "Ajuste o slider do seu salário na aba 'Orçamento & Dívidas' e veja suas 3 faixas.",
      "Cancele hoje 1 assinatura ou tarifa bancária que você não usa mais.",
      "Agende uma transferência automática para o dia seguinte ao pagamento.",
    ],
    quiz: {
      question: "Qual é o melhor momento do mês para separar o dinheiro da sua reserva ou dos seus sonhos?",
      options: [
        "No dia 30, usando o que sobrou na conta corrente",
        "Logo que o salário cai, como se fosse uma conta prioritária para o seu futuro",
        "Apenas no final do ano, quando entra o 13º salário",
      ],
      correctIndex: 1,
      explanation: "Exato! Quando você separa no dia em que recebe, adapta automaticamente o restante do mês sem sofrimento — esse é o segredo de quem consegue acumular patrimônio.",
    },
    takeaway: "Dinheiro sem destino vira ansiedade; dinheiro com 3 caixinhas vira liberdade.",
    relatedTab: "plan",
    ctaLabel: "Organizar meu salário 50/30/20 agora",
    content: "Guia prático e humano sobre a divisão salarial 50/30/20.",
    skills: ["Método 50/30/20", "Bem-Estar Financeiro", "Hábitos"],
  },
  {
    id: "fin-3",
    eyebrow: "Paz para dormir",
    title: "Reserva de Emergência: o remédio mais barato contra a insônia",
    category: "Reserva & Paz Mental",
    duration: "5 min",
    description:
      "Quanto guardar, onde deixar rendendo todo dia com segurança máxima e por que a reserva muda a forma como você trabalha e decide.",
    hook: "Ter um colchão guardado não serve só para pagar um pneu furado — serve para você nunca precisar aceitar decisões ruins movido pelo medo.",
    videoUrl: "",
    image: tiImg,
    realExample: {
      title: "Na prática: o poder do primeiro marco de R$ 5.000",
      scenario: "Compare deixar R$ 10.000 parados na conta/Poupança versus em liquidez diária segura (100% CDI):",
      numbers: [
        { label: "Parado na conta corrente", value: "R$ 0 de rendimento", tone: "danger" },
        { label: "Na Poupança (~6,2% a.a.)", value: "+ R$ 620 / ano", tone: "neutral" },
        { label: "Tesouro Selic / CDB 100% CDI", value: "+ R$ 1.150 / ano*", tone: "primary" },
      ],
      conclusion: "*Estimativa líquida aproximada. Além de render quase o dobro da poupança, o resgate cai no mesmo dia quando você precisar.",
    },
    chapters: [
      {
        heading: "1. Não precisa mirar 6 meses logo de cara — comece pela Mini-Reserva",
        body: "Muita gente desanima ao ver que 6 meses de custo fixo dá um valor alto. Quebre a meta: primeiro junte R$ 1.500 (resolve pequenos sustos), depois 1 mês de contas, depois 3 meses e então 6 meses.",
      },
      {
        heading: "2. Onde a reserva DEVE ficar (e onde ela NUNCA deve entrar)",
        body: "Reserva tem duas regras inegociáveis: segurança máxima e resgate imediato (D+0). Tesouro Selic e CDBs de bancos sólidos com liquidez diária (100% do CDI) são perfeitos. Nunca coloque reserva em ações, cripto ou títulos travados.",
      },
      {
        heading: "3. O efeito invisível na sua saúde mental",
        body: "Quando existe uma reserva, um imprevisto médico ou conserto em casa vira um 'contratempo chato' — em vez de uma crise emocional que te faz perder o sono e cair no rotativo.",
      },
    ],
    mythVsTruth: {
      myth: "“Poupança é o único lugar seguro onde consigo sacar na hora.”",
      truth: "O Tesouro Selic tem garantia soberana do Governo Federal e CDBs de grandes bancos com liquidez diária têm proteção do FGC até R$ 250 mil — rendendo bem mais que a poupança todos os dias úteis.",
    },
    actionSteps: [
      "Calcule na aba 'Orçamento & Dívidas' quanto representa 1 mês do seu custo essencial.",
      "Separe sua reserva em uma caixinha/conta separada da conta do dia a dia (longe do Pix fácil).",
      "Defina uma meta celebrável para os seus primeiros R$ 2.000 guardados.",
    ],
    quiz: {
      question: "Qual característica é MAIS importante para o dinheiro da sua Reserva de Emergência?",
      options: [
        "Buscar a maior rentabilidade possível na Bolsa de Valores",
        "Segurança alta e liquidez imediata para resgatar no mesmo dia sem perder dinheiro",
        "Deixar travado por 3 anos para não ter tentação de gastar",
      ],
      correctIndex: 1,
      explanation: "Na mosca! A função da reserva não é te deixar rico(a), e sim te dar paz imediata em imprevistos sem precisar recorrer a juros caros.",
    },
    takeaway: "Cada real na reserva compra horas de sono tranquilo e poder de escolha.",
    relatedTab: "plan",
    ctaLabel: "Calcular minha meta de reserva",
    content: "Guia didático sobre reserva de emergência, liquidez diária e paz mental.",
    skills: ["Tesouro Selic", "Reserva de Emergência", "Segurança"],
  },
  {
    id: "fin-4",
    eyebrow: "Dinheiro na mesa",
    title: "PGBL vs. VGBL sem economês: como fazer o Leão do IR trabalhar pra você",
    category: "Previdência & IR",
    duration: "6 min",
    description:
      "Muita gente deixa milhares de reais na mesa todo ano por não entender a diferença entre PGBL e VGBL. Aprenda em 2 minutos de forma cristalina.",
    hook: "Se você faz declaração completa de Imposto de Renda, pode recuperar até 27,5% do que investe na sua aposentadoria — todo santo ano, 100% dentro da lei.",
    videoUrl: "",
    image: vendasImg,
    realExample: {
      title: "Na prática: quem ganha R$ 8.000/mês (R$ 96.000/ano) e declara Completo",
      scenario: "Aportando até 12% da renda bruta anual (R$ 960/mês) em um bom PGBL sem taxas abusivas:",
      numbers: [
        { label: "Aporte anual dedutível (12%)", value: "R$ 11.520 / ano", tone: "neutral" },
        { label: "Restituição / economia de IR (27,5%)", value: "+ R$ 3.168 / ano", tone: "primary" },
        { label: "Em 20 anos reinvestindo o IR", value: "+ R$ 135 mil extras", tone: "primary" },
      ],
      conclusion: "É literalmente o governo ajudando você a acelerar sua liberdade financeira — mas quase ninguém aproveita antes de dezembro.",
    },
    chapters: [
      {
        heading: "1. A regra de 15 segundos para nunca mais confundir PGBL e VGBL",
        body: "Faz declaração COMPLETA do IR e contribui para o INSS? Vá de PGBL (até o limite de 12% da sua renda bruta anual tributável). Faz declaração SIMPLIFICADA, é isento ou quer aportar acima dos 12%? Vá de VGBL.",
      },
      {
        heading: "2. Tabela Regressiva: imposto cai de 35% para apenas 10%",
        body: "Na previdência privada com tabela regressiva, quanto mais tempo o dinheiro fica investido, menos imposto você paga: após 10 anos, a alíquota cai para 10% — menor do que qualquer CDB ou Tesouro Direto (que estacionam em 15%).",
      },
      {
        heading: "3. Cuidado com previdência ruim de bancão",
        body: "Muitos planos antigos cobram taxa de administração de 2% a 3% ao ano e rendem menos que a inflação. Você pode fazer portabilidade gratuita da sua previdência atual para fundos modernos, sem pagar imposto e sem perder o tempo acumulado!",
      },
    ],
    mythVsTruth: {
      myth: "“Previdência privada é tudo igual e rende menos que a poupança.”",
      truth: "Isso era verdade nos planos caros de 15 anos atrás. Hoje existem fundos previdenciários com taxa baixíssima, acesso a Tesouro IPCA+ e benefício fiscal que supera quase qualquer aplicação tradicional no longo prazo.",
    },
    actionSteps: [
      "Abra a aba 'Previdência & IR' aqui no app e simule sua restituição anual.",
      "Confira na sua última declaração do IR se você usou o modelo Completo ou Simplificado.",
      "Se já tem previdência em banco tradicional, verifique a taxa de administração e a rentabilidade dos últimos 24 meses.",
    ],
    quiz: {
      question: "Quem faz a declaração SIMPLIFICADA de Imposto de Renda deve escolher qual modalidade de previdência?",
      options: [
        "PGBL, porque dá desconto de 12% no IR de qualquer jeito",
        "VGBL, porque no resgate o imposto incide apenas sobre o rendimento (e não sobre tudo)",
        "Tanto faz, os dois têm exatamente a mesma tributação no resgate",
      ],
      correctIndex: 1,
      explanation: "Brilhante! Quem faz declaração simplificada não aproveita a dedução do PGBL — por isso o VGBL é muito mais vantajoso, tributando apenas o lucro.",
    },
    takeaway: "Planejamento tributário não é só para milionários — é direito de qualquer CLT bem informado.",
    relatedTab: "previdencia",
    ctaLabel: "Simular minha Previdência & Restituição de IR",
    content: "Guia descomplicado sobre PGBL, VGBL, tabela regressiva e restituição de IR.",
    skills: ["PGBL & VGBL", "Restituição de IR", "Aposentadoria"],
  },
  {
    id: "fin-5",
    eyebrow: "Saúde Mental & NR-1",
    title: "Dinheiro e Ansiedade: por que o cérebro trava quando as contas apertam",
    category: "Saúde Mental",
    duration: "5 min",
    description:
      "A neurociência explica o 'efeito túnel' do estresse financeiro — e 3 atitudes práticas para recuperar clareza emocional sem culpa nem vergonha.",
    hook: "Estudos de Harvard e Princeton mostraram que a preocupação financeira constante consome tanta banda mental quanto passar uma noite inteira sem dormir.",
    videoUrl: "",
    image: comunicacaoImg,
    realExample: {
      title: "O ciclo silencioso (e como quebrá-lo em 1 conversa)",
      scenario: "Por que a maioria das pessoas adia abrir o app do banco quando está no vermelho:",
      numbers: [
        { label: "60% das equipes", value: "Relatam distração financeira", tone: "danger" },
        { label: "Efeito 'avestruz'", value: "Evitar olhar aumenta o medo", tone: "neutral" },
        { label: "Clareza + plano escrito", value: "Reduz ansiedade já no dia 1", tone: "primary" },
      ],
      conclusion: "O cérebro sofre muito mais com o 'monstro no escuro' do que com o número real no papel acompanhado de um plano.",
    },
    chapters: [
      {
        heading: "1. Você não é 'desorganizado(a)' — seu cérebro está sobrecarregado",
        body: "Quando falta dinheiro, o cérebro entra em modo de sobrevivência ('efeito túnel'): ele foca só em apagar o incêndio da semana e perde energia para pensar no médio prazo. Tirar a culpa das costas é o primeiro passo para virar o jogo.",
      },
      {
        heading: "2. Falar sobre dinheiro em sigilo destrava soluções invisíveis",
        body: "Muita gente guarda o sufoco financeiro em segredo por vergonha. Ter uma sessão 1:1 confidencial com alguém que olha seus números sem julgamento — e nunca compartilha nada com o RH — tira um peso enorme do peito.",
      },
      {
        heading: "3. O ritual de 15 minutos da sexta-feira",
        body: "Em vez de pensar em boletos todo dia antes de dormir, escolha um único horário fixo na semana (15 minutos com um café) para olhar suas contas. Nos outros 6 dias, dê permissão à sua mente para descansar.",
      },
    ],
    mythVsTruth: {
      myth: "“Só vou ficar em paz quando quitar 100% das minhas dívidas.”",
      truth: "A paz emocional volta no momento em que você sai do escuro e tem um plano claro com data para terminar — muito antes da última parcela ser paga.",
    },
    actionSteps: [
      "Marque seu nível real de tranquilidade no termômetro da aba 'Orçamento & Dívidas'.",
      "Escolha um horário fixo de 15 minutos na semana para cuidar das finanças — e pare de checar o banco de madrugada.",
      "Se sentir que precisa de ajuda para desembolar tudo, agende sua sessão 1:1 gratuita e sigilosa.",
    ],
    quiz: {
      question: "Por que evitar olhar a fatura do cartão costuma piorar a ansiedade financeira?",
      options: [
        "Porque o cérebro imagina cenários piores no escuro e os juros continuam correndo sem plano de ação",
        "Porque os bancos aumentam o limite automaticamente",
        "Na verdade, não olhar ajuda a dormir melhor no longo prazo",
      ],
      correctIndex: 0,
      explanation: "Isso mesmo! Acender a luz e encarar os números reais — de preferência com apoio sigiloso — quase sempre traz alívio imediato e devolve a sensação de controle.",
    },
    takeaway: "Cuidar do dinheiro sem culpa é uma das formas mais concretas de cuidar da sua saúde mental.",
    relatedTab: "offers",
    ctaLabel: "Agendar sessão 1:1 confidencial gratuita",
    content: "Guia humano sobre neurociência da ansiedade financeira e bem-estar emocional.",
    skills: ["Saúde Emocional", "NR-1", "Autocuidado"],
  },
  {
    id: "fin-6",
    eyebrow: "Moradia & Patrimônio",
    title: "Financiamento Imobiliário e Portabilidade: corte anos da sua dívida",
    category: "Moradia & Proteção",
    duration: "6 min",
    description:
      "Como comparar o Custo Efetivo Total (CET), fazer portabilidade gratuita quando os juros caem e usar FGTS + amortização por prazo com inteligência.",
    hook: "Em um financiamento de 30 anos, amortizar R$ 10.000 no prazo certo pode eliminar até 30 parcelas inteiras lá no final — uma economia de mais de R$ 45.000.",
    videoUrl: "",
    image: vendasImg,
    realExample: {
      title: "Na prática: amortizar pelo PRAZO vs. pela PARCELA",
      scenario: "Ao usar R$ 15.000 do FGTS ou 13º para abater o saldo devedor de um financiamento:",
      numbers: [
        { label: "Reduzindo valor da parcela", value: "Alívio pequeno (~R$ 130/mês)", tone: "neutral" },
        { label: "Reduzindo PRAZO (mantendo parcela)", value: "Elimina 2 a 4 anos de juros!", tone: "primary" },
        { label: "Portabilidade (-1,5% a.a. na taxa)", value: "Economiza R$ 40k a R$ 90k", tone: "primary" },
      ],
      conclusion: "Sempre que o valor da prestação já couber no orçamento, amortizar pelo PRAZO destrói muito mais juros compostos.",
    },
    chapters: [
      {
        heading: "1. Nunca olhe só a taxa nominal — peça o CET",
        body: "Dois bancos podem anunciar '9,9% ao ano', mas um deles embutir seguros (MIP e DFI) e tarifas administrativas bem mais caras. O único número honesto para comparar propostas é o CET (Custo Efetivo Total).",
      },
      {
        heading: "2. Portabilidade: seu direito gratuito de trocar de banco",
        body: "Você não precisa ficar casado(a) 30 anos com o banco que financiou seu imóvel. Se outro banco oferecer taxa menor, você pode migrar seu contrato — e muitas vezes o seu banco atual cobre a oferta na hora só para não te perder.",
      },
      {
        heading: "3. O combo campeão: FGTS a cada 2 anos + amortização no prazo",
        body: "Como o FGTS rende pouco perto dos juros do financiamento, usar o saldo a cada 24 meses para abater o principal costuma transformar um contrato de 30 anos em 12 ou 15 anos na prática.",
      },
    ],
    mythVsTruth: {
      myth: "“Financiamento de 30 anos é uma sentença de 30 anos pagando banco.”",
      truth: "Com amortizações inteligentes usando FGTS/extras no prazo e revisão de taxa via portabilidade, muita gente quita o imóvel em metade do tempo pagando uma fração dos juros originais.",
    },
    actionSteps: [
      "Confira no app do seu banco qual é o CET anual do seu financiamento atual.",
      "Verifique seu saldo de FGTS disponível para amortização ou entrada.",
      "Compare taxas em vários bancos de uma vez pela vitrine do TalentPass sem perder horas em agências.",
    ],
    quiz: {
      question: "Se a parcela atual do seu financiamento cabe no orçamento e você recebeu um dinheiro extra, qual opção economiza MAIS juros no total?",
      options: [
        "Amortizar reduzindo o PRAZO (mantendo o valor da parcela)",
        "Amortizar reduzindo o valor da parcela (mantendo 30 anos)",
        "Deixar o dinheiro parado na conta corrente",
      ],
      correctIndex: 0,
      explanation: "Corretíssimo! Reduzir o prazo corta meses ou anos inteiros de incidência de juros sobre o saldo devedor, gerando uma economia gigantesca.",
    },
    takeaway: "Quem domina CET, portabilidade e amortização por prazo transforma o sonho da casa própria em patrimônio leve.",
    relatedTab: "offers",
    ctaLabel: "Comparar taxas imobiliárias multibancos",
    content: "Guia estratégico de financiamento imobiliário, CET, portabilidade e FGTS.",
    skills: ["Crédito Imobiliário", "FGTS", "Patrimônio"],
  },
  {
    id: "fin-7",
    eyebrow: "Seu dinheiro rendendo",
    title: "Renda Fixa descomplicada: Tesouro Selic, CDB, LCI e o erro da Poupança",
    category: "Investimentos",
    duration: "5 min",
    description:
      "Sem termos complicados: entenda em linguagem humana os 3 investimentos mais seguros do Brasil e como parar de perder dinheiro para a inflação.",
    hook: "Deixar R$ 20.000 na poupança em vez de uma renda fixa simples faz você perder mais de R$ 1.000 por ano — como se rasgasse uma nota de R$ 100 quase todo mês.",
    videoUrl: "",
    image: tiImg,
    realExample: {
      title: "Na prática: guardando R$ 400/mês por 5 anos",
      scenario: "O mesmo esforço mensal, só mudando o lugar onde o dinheiro dorme:",
      numbers: [
        { label: "Total que saiu do seu bolso", value: "R$ 24.000", tone: "neutral" },
        { label: "Na Poupança (~6% a.a.)", value: "R$ 27.900", tone: "neutral" },
        { label: "Em Renda Fixa 100% CDI / IPCA+", value: "R$ 31.600+", tone: "primary" },
      ],
      conclusion: "São quase R$ 3.700 extras em 5 anos — e em 15 anos essa diferença passa de R$ 45.000 sem aumentar 1 centavo do aporte.",
    },
    chapters: [
      {
        heading: "1. Tesouro Direto: você empresta para o país inteiro",
        body: "É considerado o investimento mais seguro do Brasil. O Tesouro Selic é ótimo para reserva e metas de curto prazo; o Tesouro IPCA+ protege seu poder de compra contra a inflação para metas de 5, 10 ou 20 anos.",
      },
      {
        heading: "2. CDB, LCI e LCA: emprestando para bancos com garantia do FGC",
        body: "CDBs pagam um percentual do CDI (procure a partir de 100% do CDI). Já LCI e LCA têm uma vantagem incrível: são ISENTAS de Imposto de Renda para pessoa física! Uma LCI de 90% do CDI rende mais líquido que muitos CDBs de 105%.",
      },
      {
        heading: "3. Casando prazo com objetivo",
        body: "Dinheiro para usar em até 1 ano? Liquidez diária sempre. Dinheiro para daqui a 3–5 anos (trocar carro, viagem grande, entrada de imóvel)? Títulos com vencimento próximo à data pagam taxas bem maiores.",
      },
    ],
    mythVsTruth: {
      myth: "“Investir é complicado e preciso ter muito dinheiro para começar.”",
      truth: "Com R$ 30 você já compra Tesouro Direto pelo celular, e entender apenas 3 produtos (Selic, CDB 100% CDI e IPCA+) resolve 95% da vida financeira de qualquer pessoa.",
    },
    actionSteps: [
      "Brinque com o simulador 'Efeito do Tempo' na aba Orçamento para ver seus aportes multiplicarem.",
      "Separe seus objetivos em 3 prazos: Curto (até 1 ano), Médio (2–5 anos) e Longo (+10 anos).",
      "Se tiver valores parados na poupança hoje, transfira o primeiro lote para liquidez diária 100% CDI.",
    ],
    quiz: {
      question: "Qual é a grande vantagem de uma LCI ou LCA em comparação com um CDB tradicional?",
      options: [
        "LCI e LCA são isentas de Imposto de Renda para pessoa física",
        "LCI e LCA nunca têm prazo de carência",
        "Elas rendem automaticamente o dobro da Bolsa de Valores",
      ],
      correctIndex: 0,
      explanation: "Acertou! Por serem ligadas ao setor imobiliário e do agronegócio, LCI e LCA são isentas de IR — mas fique atento(a) ao prazo de vencimento antes de aplicar.",
    },
    takeaway: "Você não precisa ser especialista em finanças — só precisa tirar o dinheiro da poupança e respeitar o tempo.",
    relatedTab: "offers",
    ctaLabel: "Ver carteira recomendada sem taxa abusiva",
    content: "Guia simples e visual de renda fixa: Tesouro Selic, CDB, LCI/LCA e inflação.",
    skills: ["Renda Fixa", "Juros Compostos", "CDI & IPCA"],
  },
  {
    id: "fin-8",
    eyebrow: "Proteção & Tranquilidade",
    title: "Blindagem Familiar e 13º Inteligente: proteja quem você ama",
    category: "Moradia & Proteção",
    duration: "5 min",
    description:
      "Como garantir que imprevistos médicos ou afastamentos nunca derrubem sua família — pagando tarifa corporativa acessível — e como multiplicar seu 13º.",
    hook: "A maioria das pessoas faz seguro do celular e do carro, mas esquece de proteger o maior gerador de patrimônio que existe: a própria capacidade de gerar renda.",
    videoUrl: "",
    image: gestaoImg,
    realExample: {
      title: "Na prática: protegendo quem depende de você por menos de 1 delivery",
      scenario: "Diferença entre ficar descoberto e ter proteção coletiva bem dimensionada:",
      numbers: [
        { label: "Seguro corporativo sob medida", value: "A partir de R$ 34,90/mês", tone: "primary" },
        { label: "Cobertura em vida (doenças graves / invalidez)", value: "R$ 100k a R$ 300k", tone: "primary" },
        { label: "Inventário em caso de sucessão", value: "Zero (cai livre de ITCMD)", tone: "neutral" },
      ],
      conclusion: "Seguro de vida moderno não é só para ausência — ele te protege EM VIDA diante de diagnósticos graves ou afastamento temporário.",
    },
    chapters: [
      {
        heading: "1. Seguro inteligente protege você EM VIDA",
        body: "Muita gente torce o nariz porque acha que seguro só serve depois da morte. As melhores apólices atuais pagam indenização em vida para doenças graves, cirurgias ou diária por incapacidade temporária — evitando que você precise vender bens ou se endividar.",
      },
      {
        heading: "2. A regra do 13º em 3 terços",
        body: "Em vez de gastar o 13º inteiro em dezembro e começar janeiro sufocado com IPVA, IPTU e material escolar, divida em 3 partes: 1/3 para contas de início de ano, 1/3 para dívidas ou reserva/previdência e 1/3 para curtir com a família sem culpa.",
      },
      {
        heading: "3. Vantagem do coletivo via empresa",
        body: "Por meio de benefícios corporativos como o TalentPass, apólices de proteção familiar costumam custar até 30% menos do que cotações individuais no varejo.",
      },
    ],
    mythVsTruth: {
      myth: "“Seguro de vida é caro e só serve para quem já tem muita idade.”",
      truth: "Quanto mais jovem e saudável você contrata, mais barato fica — frequentemente custando menos que dois cafés por semana para garantir centenas de milhares em proteção.",
    },
    actionSteps: [
      "Responda com sinceridade: se sua renda parasse por 6 meses hoje, quem dependeria de você?",
      "Anote já o total das contas fixas de janeiro (IPVA, IPTU, matrículas) e divida por 12 para não levar susto.",
      "Compare uma proteção familiar com tarifa corporativa sem compromisso na aba Soluções.",
    ],
    quiz: {
      question: "Qual é uma vantagem importante do seguro de vida em relação a bens comuns na sucessão familiar?",
      options: [
        "O valor vai direto para os beneficiários sem entrar em inventário e sem pagar imposto de herança (ITCMD)",
        "Ele precisa passar por 3 anos de inventário judicial",
        "Só pode ser usado para pagar despesas de cartório",
      ],
      correctIndex: 0,
      explanation: "Perfeito! O seguro de vida traz liquidez imediata para a família em momentos delicados, sem ficar travado em inventário.",
    },
    takeaway: "Construir patrimônio é ótimo; garantir que um imprevisto nunca destrua o que você construiu é sabedoria.",
    relatedTab: "offers",
    ctaLabel: "Cotar proteção familiar corporativa",
    content: "Guia humano sobre blindagem familiar, cobertura em vida e 13º salário inteligente.",
    skills: ["Proteção Familiar", "Seguros", "Planejamento Anual"],
  },
];

export const FINANCIAL_PILL_CATEGORIES = [
  "Todos",
  "Alívio de Dívidas",
  "Orçamento & Leveza",
  "Reserva & Paz Mental",
  "Previdência & IR",
  "Saúde Mental",
  "Investimentos",
  "Moradia & Proteção",
] as const;
