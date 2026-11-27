import {
  Activity,
  ArrowUpRight,
  Check,
  Clock,
  Dumbbell,
  Gauge,
  MapPin,
  Radio,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { IMAGES } from "../data/site";
import { Reveal, SectionHeading } from "./ui";

const METHOD_POINTS = [
  "Avaliação física e bioimpedância inclusas",
  "Periodização revista a cada 21 dias",
  "Um coach responsável por até 40 alunos",
];

const CHART_BARS = [32, 44, 39, 58, 53, 72, 91];

const STRUCTURE = [
  {
    icon: Dumbbell,
    title: "Equipamento de elite",
    text: "180+ máquinas importadas, áreas livres e estações sem fila.",
  },
  {
    icon: Users,
    title: "Coach por perto",
    text: "Um profissional para cada 40 alunos. Correção não é luxo.",
  },
  {
    icon: Activity,
    title: "Dados no treino",
    text: "App, wearables e histórico de carga integrados no seu dashboard.",
  },
  {
    icon: Clock,
    title: "Horário estendido",
    text: "Das 6h às 23h, todos os dias. Sua rotina não precisa caber no molde.",
  },
];

export function Features() {
  return (
    <section id="clube" className="section section--club">
      <div className="shell">
        <SectionHeading
          eyebrow="O padrão IronFit"
          title={
            <>
              Elite não é aparência.
              <br />
              <span className="text-volt">É método.</span>
            </>
          }
          copy={
            <>
              <p>
                Não vendemos acesso a equipamentos. Entregamos um sistema de evolução com método,
                dados e gente que acompanha cada semana do seu processo.
              </p>
              <p className="section-head__signature mono">
                <Radio size={13} aria-hidden="true" /> Operação completa em 24 unidades
              </p>
            </>
          }
        />

        <div className="bento">
          <Reveal className="bento__main">
            <article className="bento-main">
              <img
                className="bento-main__media"
                src={IMAGES.method}
                alt="Coach da IronFit orientando aluna durante treino com peso livre"
                width={1400}
                height={1000}
                loading="lazy"
                decoding="async"
              />
              <div className="bento-main__shade" aria-hidden="true" />
              <div className="bento-main__top">
                <span className="tag tag--lime">
                  <Zap size={12} aria-hidden="true" /> Método IF·12
                </span>
                <span className="chip chip--glass">
                  <ShieldCheck size={12} aria-hidden="true" /> Padrão verificado
                </span>
              </div>
              <div className="bento-main__body">
                <p className="mono bento-main__kicker">Evolução com direção</p>
                <h3 className="display bento-main__title">
                  O plano é seu.
                  <br />
                  A execução tem método.
                </h3>
                <p className="bento-main__copy">
                  Um programa de 12 semanas construído a partir dos seus números, ajustado pela
                  resposta do seu corpo e conduzido por quem entende de performance — não de
                  sorte.
                </p>
                <ul className="check-list">
                  {METHOD_POINTS.map((point) => (
                    <li key={point}>
                      <span className="check-icon" aria-hidden="true">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          <div className="bento__side">
            <Reveal delay={80}>
              <article className="panel info-card tech-card">
                <div className="info-card__head">
                  <span className="icon-tile">
                    <Activity size={18} aria-hidden="true" />
                  </span>
                  <span className="tag tag--outline">+18% evolução média</span>
                </div>
                <h3>Seu progresso sai do achismo.</h3>
                <p>
                  Carga, volume, recovery e sono em um só painel. O coach decide com dado. Você vê
                  o resultado acontecer.
                </p>
                <div className="tech-chart" aria-hidden="true">
                  <div className="tech-chart__bars">
                    {CHART_BARS.map((height, index) => (
                      <span key={index} style={{ height: `${height}%` }} />
                    ))}
                  </div>
                  <div className="tech-chart__labels mono">
                    <span>SEG</span>
                    <span>TER</span>
                    <span>QUA</span>
                    <span>QUI</span>
                    <span>SEX</span>
                    <span>SÁB</span>
                    <span>DOM</span>
                  </div>
                </div>
                <p className="info-card__foot mono">
                  <Gauge size={13} aria-hidden="true" /> Dashboard IronFit · incluso no plano
                </p>
              </article>
            </Reveal>

            <Reveal delay={160}>
              <article className="panel info-card network-card">
                <div className="info-card__head">
                  <span className="icon-tile">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <span className="tag tag--outline">Rede nacional</span>
                </div>
                <h3>24 unidades. Uma só experiência.</h3>
                <p>
                  Treine em São Paulo, Rio, Belo Horizonte, Curitiba e onde a sua rotina levar. O
                  mesmo padrão, o mesmo acesso.
                </p>
                <div className="city-chips">
                  {["São Paulo", "Rio", "BH", "Curitiba", "Porto Alegre", "+19"].map((city) => (
                    <span key={city}>{city}</span>
                  ))}
                </div>
                <a href="#aula" className="text-link">
                  Encontrar minha unidade
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          </div>

          <Reveal className="bento__strip" delay={200}>
            <ul className="structure-strip">
              {STRUCTURE.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon size={18} aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
