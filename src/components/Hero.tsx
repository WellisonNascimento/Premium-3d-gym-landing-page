import {
  ArrowUpRight,
  Asterisk,
  ChevronRight,
  Dumbbell,
  MapPin,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { IMAGES, STATS } from "../data/site";
import { Stars } from "./ui";

export function Hero({ onFreeTrial }: { onFreeTrial: () => void }) {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero__aurora" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="shell hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="pulse-dot" aria-hidden="true" />
            Academia premium · 24 unidades no Brasil
          </p>

          <h1 id="hero-title" className="display hero__title">
            <span className="hero__line">Treine para</span>
            <span className="hero__line hero__line--outline">ser</span>
            <span className="hero__line hero__line--volt">
              imparável<span className="hero__dot">.</span>
            </span>
          </h1>

          <p className="hero__lead">
            Academia premium não é sobre luxo. É sobre evoluir com direção: estrutura de elite,
            coaches de verdade e um plano feito para o seu corpo.{" "}
            <strong>Sua primeira aula é por nossa conta.</strong>
          </p>

          <div className="hero__actions">
            <button type="button" className="btn btn-primary btn--lg" onClick={onFreeTrial}>
              Quero minha aula grátis
              <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden="true" />
            </button>
            <a href="#planos" className="btn btn-ghost btn--lg">
              Ver planos
              <ChevronRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__assurances">
            <span>
              <ShieldCheck size={15} aria-hidden="true" /> Sem taxa de matrícula
            </span>
            <span>
              <Sparkles size={15} aria-hidden="true" /> Avaliação física inclusa
            </span>
            <span>
              <Zap size={15} aria-hidden="true" /> 30 dias de garantia
            </span>
          </div>

          <div className="hero__proof">
            <div className="avatar-stack" aria-hidden="true">
              <span className="avatar avatar--a">RS</span>
              <span className="avatar avatar--b">CM</span>
              <span className="avatar avatar--c">JP</span>
              <span className="avatar avatar--count">+12k</span>
            </div>
            <div>
              <div className="hero__rating">
                <Stars />
                <strong>4,9/5</strong>
              </div>
              <p>Mais de 2.300 alunos avaliaram o clube</p>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <span className="hero__ring hero__ring--outer" aria-hidden="true" />
          <span className="hero__ring hero__ring--inner" aria-hidden="true" />
          <span className="hero__vertical-label mono" aria-hidden="true">
            EST. 2014 — SÃO PAULO
          </span>

          <div className="hero-frame">
            <img
              src={IMAGES.hero}
              alt="Atleta levantando barra em treino de força na unidade IronFit"
              width={900}
              height={1200}
              loading="eager"
              decoding="async"
            />
            <div className="hero-frame__shade" aria-hidden="true" />
            <div className="hero-frame__glare" aria-hidden="true" />

            <div className="hero-frame__top">
              <span className="chip">
                <MapPin size={12} aria-hidden="true" /> Faria Lima · SP
              </span>
              <span className="chip chip--live">
                <span className="pulse-dot" aria-hidden="true" />
                Ao vivo
              </span>
            </div>

            <div className="hero-frame__bottom">
              <p className="mono hero-frame__kicker">Nível 04 · Performance</p>
              <p className="hero-frame__caption">
                O treino muda. <span>A versão também.</span>
              </p>
              <div className="hero-frame__tags">
                <span>Força</span>
                <span>Hipertrofia</span>
                <span>Performance</span>
              </div>
            </div>
          </div>

          <div className="float-card float-card--gauge">
            <div className="gauge">
              <svg viewBox="0 0 80 80" aria-hidden="true">
                <circle className="gauge__track" cx="40" cy="40" r="32" />
                <circle
                  className="gauge__value"
                  cx="40"
                  cy="40"
                  r="32"
                  pathLength={100}
                  strokeDasharray="92 100"
                />
              </svg>
              <span className="gauge__center">
                92<small>%</small>
              </span>
            </div>
            <p>
              dos alunos <strong>batem a meta mensal</strong>
            </p>
          </div>

          <div className="float-card float-card--workout">
            <div className="float-card__head">
              <span className="float-card__icon">
                <Dumbbell size={15} aria-hidden="true" />
              </span>
              <p>Treino de hoje</p>
              <span className="tag tag--lime">Força</span>
            </div>
            <div className="workout-row">
              <span>Agachamento livre</span>
              <strong>4 × 8</strong>
            </div>
            <div className="workout-row">
              <span>Levantamento terra</span>
              <strong>4 × 6</strong>
            </div>
            <div className="workout-row">
              <span>Remada curvada</span>
              <strong>3 × 10</strong>
            </div>
            <div className="workout-progress">
              <div className="workout-progress__meta">
                <span>Progresso da semana</span>
                <strong>68%</strong>
              </div>
              <div className="progress-track" aria-hidden="true">
                <span style={{ width: "68%" }} />
              </div>
            </div>
          </div>

          <div className="float-chip">
            <span className="pulse-dot" aria-hidden="true" />
            1.284 treinando agora
          </div>
        </div>
      </div>

      <div className="shell">
        <dl className="hero__stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <dt className="mono">{stat.label}</dt>
              <dd className="display">
                {stat.value}
                <span>{stat.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "Força",
  "Disciplina",
  "Performance",
  "Comunidade",
  "Ciência",
  "Resultado",
  "Atitude",
];

export function Marquee() {
  return (
    <div className="marquee-wrap" aria-label="Força, disciplina, performance, comunidade, ciência, resultado">
      <div className="marquee">
        <div className="marquee__track">
          {MARQUEE_ITEMS.map((item) => (
            <span key={item} className="marquee__item">
              {item}
              <Asterisk size={20} strokeWidth={2.6} aria-hidden="true" />
            </span>
          ))}
        </div>
        <div className="marquee__track" aria-hidden="true">
          {MARQUEE_ITEMS.map((item) => (
            <span key={`${item}-dup`} className="marquee__item">
              {item}
              <Asterisk size={20} strokeWidth={2.6} aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
