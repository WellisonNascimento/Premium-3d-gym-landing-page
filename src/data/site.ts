/**
 * Conteúdo e catálogo de exibição da landing page.
 *
 * Integridade de preços: os valores abaixo são apenas referência para a
 * interface. O checkout envia somente { planId, cycleId }; o valor oficial é
 * recalculado no servidor a partir do catálogo confiável.
 */

export type CycleId = "monthly" | "annual";
export type PlanId = "start" | "iron-pro" | "black-vip";

/** Contato. Substitua pelos dados reais antes de publicar. */
export const CONTACT = {
  phoneDisplay: "(11) 4002-8922",
  phoneHref: "tel:+551140028922",
  email: "contato@ironfitclub.com.br",
  privacyEmail: "privacidade@ironfitclub.com.br",
  address: "Av. Brigadeiro Faria Lima, 1.500 – São Paulo, SP",
  hours: "Todos os dias, das 6h às 23h",
} as const;

const pexels = (id: number, w: number, h: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const IMAGES = {
  hero: pexels(4720777, 1000, 1250),
  method: pexels(6455906, 1200, 900),
  musculacao: pexels(1552106, 1200, 900),
  cross: pexels(39219683, 1200, 900),
  lutas:
    "https://images.pexels.com/photos/163351/girl-boxer-ring-boxing-pear-163351.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=900",
  recovery: pexels(4804307, 1200, 900),
  community: pexels(13197590, 800, 1000),
} as const;

export const NAV_LINKS = [
  { label: "Método", href: "#metodo" },
  { label: "Modalidades", href: "#modalidades" },
  { label: "Planos", href: "#planos" },
  { label: "Calculadora", href: "#calculadora" },
  { label: "Alunos", href: "#alunos" },
] as const;

export interface Plan {
  id: PlanId;
  name: string;
  kicker: string;
  monthly: number;
  annual: number;
  featured?: boolean;
  features: string[];
}

export const PLANS: Plan[] = [
  {
    id: "start",
    name: "Start",
    kicker: "Musculação e cardio em uma unidade.",
    monthly: 129,
    annual: 99,
    features: [
      "Musculação e cardio",
      "Avaliação física inicial",
      "Treino no app IronFit",
      "Armário diário no vestiário",
      "Acesso a 1 unidade",
    ],
  },
  {
    id: "iron-pro",
    name: "Iron Pro",
    kicker: "Todas as unidades e todas as modalidades.",
    monthly: 189,
    annual: 149,
    featured: true,
    features: [
      "Tudo do Start",
      "Acesso às 24 unidades",
      "Cross, lutas e recovery",
      "2 sessões de recovery por mês",
      "2 convidados por mês",
      "Reserva antecipada de aulas",
    ],
  },
  {
    id: "black-vip",
    name: "Black VIP",
    kicker: "Com personal trainer e nutricionista.",
    monthly: 349,
    annual: 279,
    features: [
      "Tudo do Iron Pro",
      "Personal trainer 2 vezes por mês",
      "Recovery sem limite",
      "Consulta com nutricionista a cada 3 meses",
      "Armário fixo e lounge Black",
      "Convidados sem limite",
    ],
  },
];

export interface Modality {
  id: string;
  name: string;
  icon: "dumbbell" | "flame" | "swords" | "recovery";
  image: string;
  alt: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  schedule: string;
  bullets: string[];
}

export const MODALITIES: Modality[] = [
  {
    id: "musculacao",
    name: "Musculação",
    icon: "dumbbell",
    image: IMAGES.musculacao,
    alt: "Atleta fazendo agachamento com barra",
    title: "Treino de força com carga controlada",
    description:
      "Hipertrofia, força e condicionamento com programa periodizado. Coach na sala o dia todo para corrigir execução e ajustar carga.",
    duration: "45 a 70 min",
    level: "Todos os níveis",
    schedule: "Livre, das 6h às 23h",
    bullets: [
      "Programa individual revisado a cada 21 dias",
      "Mais de 180 equipamentos",
      "Área de peso livre com 800 m²",
    ],
  },
  {
    id: "crosstraining",
    name: "Cross",
    icon: "flame",
    image: IMAGES.cross,
    alt: "Dupla treinando com cordas navais",
    title: "Condicionamento em turmas pequenas",
    description:
      "Treino do dia montado pelo head coach da unidade, com versões para iniciantes e avançados. Uma hora, do aquecimento à mobilidade.",
    duration: "60 min",
    level: "Iniciante ao avançado",
    schedule: "6h30, 12h15 e 19h30",
    bullets: [
      "Turmas de até 12 pessoas",
      "Exercícios adaptados ao seu nível",
      "Box completo com barras, remos e bikes",
    ],
  },
  {
    id: "lutas",
    name: "Lutas",
    icon: "swords",
    image: IMAGES.lutas,
    alt: "Atleta de boxe treinando no saco de pancadas",
    title: "Boxe, muay thai e jiu-jitsu",
    description:
      "Aulas com professores faixa-preta e ex-atletas. Técnica primeiro, contato só quando você estiver pronto.",
    duration: "50 a 60 min",
    level: "Iniciante ao avançado",
    schedule: "7h, 18h e 20h",
    bullets: [
      "Professores com experiência de competição",
      "Luvas e protetores disponíveis",
      "Sparring opcional e supervisionado",
    ],
  },
  {
    id: "recovery",
    name: "Recovery",
    icon: "recovery",
    image: IMAGES.recovery,
    alt: "Atleta usando rolo de liberação miofascial",
    title: "Recuperação guiada por fisioterapeuta",
    description:
      "Sauna infravermelha, banheira de gelo, liberação miofascial e mobilidade em grupo. Para treinar bem na semana seguinte.",
    duration: "30 a 45 min",
    level: "Todos os níveis",
    schedule: "Com agendamento, das 8h às 22h",
    bullets: [
      "Protocolo definido por fisioterapeuta",
      "Sauna infravermelha e banheira de gelo",
      "Mobilidade em grupos de até 8 pessoas",
    ],
  },
];

export const UNITS = [
  "São Paulo – Faria Lima",
  "São Paulo – Pinheiros",
  "São Paulo – Moema",
  "Rio de Janeiro – Barra",
  "Rio de Janeiro – Ipanema",
  "Belo Horizonte – Savassi",
  "Curitiba – Batel",
  "Porto Alegre – Moinhos",
  "Florianópolis – Jurerê",
  "Brasília – Asa Norte",
  "Recife – Boa Viagem",
  "Salvador – Itaigara",
] as const;

export const TESTIMONIALS = [
  {
    name: "Rafael Moreira",
    meta: "Aluno do Iron Pro na Faria Lima há 2 anos",
    quote:
      "Eu já treinava havia anos, mas estava andando em círculos. Com a revisão a cada três semanas, a carga voltou a subir.",
  },
  {
    name: "Camila Souza",
    meta: "Aluna do Black VIP em Pinheiros",
    quote:
      "O que me fez ficar foi o acompanhamento. Ajustaram treino, sono e rotina comigo. Hoje três treinos por semana não são negociáveis.",
  },
  {
    name: "João Prado",
    meta: "Aluno de boxe na Savassi",
    quote:
      "Entrei pelo boxe e fiquei pela turma. Nunca me cobraram um resultado que eu não conseguisse manter.",
  },
] as const;
