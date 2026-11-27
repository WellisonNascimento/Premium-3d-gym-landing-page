/**
 * Conteúdo e catálogo de exibição da landing page.
 *
 * IMPORTANTE (integridade de preços):
 * Os valores abaixo são apenas REFERÊNCIA COMERCIAL para a interface.
 * O checkout envia SOMENTE { planId, cycleId }. O valor oficial, descontos e
 * disponibilidade devem ser recalculados no servidor/backend a partir de um
 * catálogo confiável e devolvidos assinados para o cliente.
 */

export type CycleId = "monthly" | "annual";
export type PlanId = "start" | "iron-pro" | "black-vip";

export const WHATSAPP_NUMBER = "551140028922";
export const SUPPORT_EMAIL = "contato@ironfitclub.com.br";
export const PRIVACY_EMAIL = "privacidade@ironfitclub.com.br";

export const IMAGES = {
  hero: "https://images.pexels.com/photos/4720777/pexels-photo-4720777.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900",
  method:
    "https://images.pexels.com/photos/6455906/pexels-photo-6455906.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1400",
  musculacao:
    "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  cross:
    "https://images.pexels.com/photos/39219683/pexels-photo-39219683.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  lutas:
    "https://images.pexels.com/photos/163351/girl-boxer-ring-boxing-pear-163351.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  recovery:
    "https://images.pexels.com/photos/4804307/pexels-photo-4804307.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  community:
    "https://images.pexels.com/photos/13197590/pexels-photo-13197590.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=800",
} as const;

export const NAV_LINKS = [
  { label: "O clube", href: "#clube" },
  { label: "Modalidades", href: "#modalidades" },
  { label: "Planos", href: "#planos" },
  { label: "Ferramentas", href: "#ferramentas" },
  { label: "Segurança", href: "#seguranca" },
] as const;

export interface Plan {
  id: PlanId;
  name: string;
  kicker: string;
  summary: string;
  monthly: number;
  annual: number;
  featured?: boolean;
  features: string[];
}

export const PLANS: Plan[] = [
  {
    id: "start",
    name: "Start",
    kicker: "Para começar certo",
    summary: "A base que faltava para transformar constância em resultado.",
    monthly: 129,
    annual: 99,
    features: [
      "Musculação e cardio liberados",
      "Avaliação física inicial completa",
      "App IronFit com seu treino",
      "Vestiário premium e armário diário",
      "1 unidade de acesso",
    ],
  },
  {
    id: "iron-pro",
    name: "Iron Pro",
    kicker: "O plano da maioria",
    summary: "Acesso total ao ecossistema IronFit — dentro e fora da unidade.",
    monthly: 189,
    annual: 149,
    featured: true,
    features: [
      "Tudo do Start",
      "Todas as 24 unidades do Brasil",
      "Todas as modalidades incluídas",
      "2 sessões de recovery por mês",
      "2 convites por mês para amigos",
      "Prioridade na grade de aulas",
    ],
  },
  {
    id: "black-vip",
    name: "Black VIP",
    kicker: "Performance sem teto",
    summary: "O nível mais alto de acompanhamento, acesso e exclusividade.",
    monthly: 349,
    annual: 279,
    features: [
      "Tudo do Iron Pro",
      "Personal trainer 2x por mês",
      "Recovery ilimitado",
      "Consultoria nutricional trimestral",
      "Locker exclusivo e lounges Black",
      "Convidado ilimitado",
    ],
  },
];

export interface Modality {
  id: string;
  name: string;
  en: string;
  icon: "dumbbell" | "flame" | "swords" | "recovery";
  image: string;
  alt: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  times: string[];
  bullets: string[];
  spots: number;
}

export const MODALITIES: Modality[] = [
  {
    id: "musculacao",
    name: "Musculação",
    en: "Strength",
    icon: "dumbbell",
    image: IMAGES.musculacao,
    alt: "Atleta realizando agachamento com barra em academia com iluminação escura",
    title: "Força que sustenta tudo.",
    description:
      "Hipertrofia e performance com treino periodizado, controle real de carga e equipamentos que não te fazem esperar.",
    duration: "45–70 min",
    level: "Todos os níveis",
    times: ["06h — 23h", "Coach na sala", "Livre"],
    bullets: [
      "Programa individual revisado a cada 21 dias",
      "Mais de 180 equipamentos importados",
      "Área free weights de 800 m²",
    ],
    spots: 8,
  },
  {
    id: "crosstraining",
    name: "CrossTraining",
    en: "Conditioning",
    icon: "flame",
    image: IMAGES.cross,
    alt: "Dupla treinando com cordas navais em box de cross training",
    title: "Intensidade em comunidade.",
    description:
      "WODs diários, boxes completos e turmas pequenas. Sessenta minutos que colocam à prova tudo o que você construiu.",
    duration: "60 min",
    level: "Intermediário",
    times: ["06h30", "12h15", "19h30"],
    bullets: [
      "WOD planejado por head coach da unidade",
      "Turmas de até 12 pessoas",
      "Escalonamentos para iniciantes e avançados",
    ],
    spots: 5,
  },
  {
    id: "lutas",
    name: "Lutas",
    en: "Combat",
    icon: "swords",
    image: IMAGES.lutas,
    alt: "Atleta de boxe treinando em saco de pancadas com iluminação dramática",
    title: "Técnica. Respeito. Combate.",
    description:
      "Boxe, Muay Thai e Jiu-Jitsu com mestres faixa-preta. Coordenação, condicionamento e confiança que vão além do ringue.",
    duration: "50–60 min",
    level: "Iniciante ao avançado",
    times: ["07h", "18h", "20h"],
    bullets: [
      "Mestres faixa-preta e ex-atletas",
      "Equipamento de proteção disponível",
      "Sparring supervisionado por faixa",
    ],
    spots: 6,
  },
  {
    id: "recovery",
    name: "Recovery",
    en: "Recovery",
    icon: "recovery",
    image: IMAGES.recovery,
    alt: "Atleta usando rolo de liberação miofascial na área de recovery",
    title: "Recuperar também é treinar.",
    description:
      "Crioterapia, sauna infravermelha, liberação miofascial e mobilidade guiada. Seu corpo entrega o que a recuperação permite.",
    duration: "30–45 min",
    level: "Todos os níveis",
    times: ["08h — 22h", "Com agendamento", "Sessões guiadas"],
    bullets: [
      "Protocolo guiado por fisioterapeuta",
      "Sauna infravermelha e banheira de gelo",
      "Mobilidade em grupo de até 8 pessoas",
    ],
    spots: 4,
  },
];

export const STATS = [
  { value: "24", label: "unidades no Brasil", suffix: "" },
  { value: "12,4", label: "mil alunos ativos", suffix: "k" },
  { value: "180", label: "coaches certificados", suffix: "+" },
  { value: "4,9", label: "de 5 no Google", suffix: "/5" },
] as const;

export const UNITS = [
  "São Paulo · Faria Lima",
  "São Paulo · Pinheiros",
  "São Paulo · Moema",
  "Rio de Janeiro · Barra",
  "Rio de Janeiro · Ipanema",
  "Belo Horizonte · Savassi",
  "Curitiba · Batel",
  "Porto Alegre · Moinhos",
  "Florianópolis · Jurerê",
  "Brasília · Asa Norte",
  "Recife · Boa Viagem",
  "Salvador · Itaigara",
] as const;

export const TESTIMONIALS = [
  {
    initials: "RM",
    name: "Rafael M.",
    meta: "34 · Faria Lima · Iron Pro",
    quote:
      "Eu já treinava há anos, mas estava andando em círculos. Em cinco meses com o método IronFit, evoluí mais do que nos últimos três.",
    highlight: "+40 kg no total",
    tint: true,
  },
  {
    initials: "CS",
    name: "Camila S.",
    meta: "29 · Pinheiros · Black VIP",
    quote:
      "A estrutura impressiona, mas o que me fez ficar foi ser vista de verdade. Ajustaram treino, sono e rotina comigo. Hoje, três vezes por semana é inegociável.",
    highlight: "−14 kg em 7 meses",
    tint: false,
  },
  {
    initials: "JP",
    name: "João P.",
    meta: "41 · Savassi · Iron Pro",
    quote:
      "Cheguei por causa do boxe e fiquei pela comunidade. Nunca fui cobrado por um resultado que não fosse sustentável de manter.",
    highlight: "1º campeonato estadual",
    tint: false,
  },
] as const;
