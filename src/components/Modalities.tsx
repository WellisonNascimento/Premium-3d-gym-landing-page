import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Dumbbell,
  Flame,
  HeartPulse,
  ShieldCheck,
  Swords,
  Users,
} from "lucide-react";
import { MODALITIES, type Modality } from "../data/site";
import { cn } from "../utils/cn";
import { SectionHeading } from "./ui";

const ICONS = {
  dumbbell: Dumbbell,
  flame: Flame,
  swords: Swords,
  recovery: HeartPulse,
} as const;

export function Modalities({ onFreeTrial }: { onFreeTrial: (modality: string) => void }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current: Modality = MODALITIES[active];
  const Icon = ICONS[current.icon];

  const handleKeys = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = (index + direction + MODALITIES.length) % MODALITIES.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="modalidades" className="section section--modalities">
      <div className="shell">
        <SectionHeading
          eyebrow="Modalidades"
          title={
            <>
              Um clube.
              <br />
              <span className="text-volt">Todos os caminhos.</span>
            </>
          }
          copy={
            <>
              <p>
                Força, condicionamento, luta e recuperação no mesmo endereço. Escolha por onde
                começar — ou combine tudo e deixe o coach montar a semana.
              </p>
              <p className="section-head__signature mono">
                <ShieldCheck size={13} aria-hidden="true" /> Incluso nos planos Iron Pro e Black VIP
              </p>
            </>
          }
        />

        <div className="mod-tabs" role="tablist" aria-label="Modalidades IronFit">
          {MODALITIES.map((modality, index) => {
            const TabIcon = ICONS[modality.icon];
            const selected = index === active;
            return (
              <button
                key={modality.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`mod-tab-${modality.id}`}
                aria-selected={selected}
                aria-controls={`mod-panel-${modality.id}`}
                tabIndex={selected ? 0 : -1}
                className={cn("mod-tab", selected && "is-active")}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleKeys(event, index)}
              >
                <span className="mod-tab__num mono">0{index + 1}</span>
                <TabIcon size={17} aria-hidden="true" />
                <span className="mod-tab__text">
                  <strong>{modality.name}</strong>
                  <small>{modality.en}</small>
                </span>
              </button>
            );
          })}
        </div>

        <div
          key={current.id}
          id={`mod-panel-${current.id}`}
          className="mod-panel"
          role="tabpanel"
          aria-labelledby={`mod-tab-${current.id}`}
        >
          <div className="mod-media">
            <img
              src={current.image}
              alt={current.alt}
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
            />
            <div className="mod-media__shade" aria-hidden="true" />
            <span className="mod-media__number display" aria-hidden="true">
              0{active + 1}
            </span>
            <div className="mod-media__top">
              <span className="tag tag--lime">
                <Icon size={12} aria-hidden="true" /> {current.en}
              </span>
              <span className="chip chip--glass">
                <Clock size={12} aria-hidden="true" /> {current.duration}
              </span>
            </div>
            <div className="mod-media__bottom">
              <div>
                <p className="mono">Próximas turmas</p>
                <div className="mod-times">
                  {current.times.map((time) => (
                    <span key={time}>{time}</span>
                  ))}
                </div>
              </div>
              <span className="mod-spots">
                <span className="pulse-dot" aria-hidden="true" />
                {current.spots} vagas
              </span>
            </div>
          </div>

          <div className="mod-body">
            <p className="eyebrow">
              <span className="eyebrow__bar" aria-hidden="true" />
              {current.name} · {current.level}
            </p>
            <h3 className="display mod-title">{current.title}</h3>
            <p className="mod-description">{current.description}</p>

            <ul className="check-list check-list--lg">
              {current.bullets.map((bullet) => (
                <li key={bullet}>
                  <span className="check-icon" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mod-instructor">
              <div className="avatar-stack avatar-stack--sm" aria-hidden="true">
                <span className="avatar avatar--a">TL</span>
                <span className="avatar avatar--b">MR</span>
                <span className="avatar avatar--c">AN</span>
              </div>
              <div>
                <strong>Equipe técnica certificada</strong>
                <p>Coaches e mestres com experiência de competição</p>
              </div>
              <Users size={18} aria-hidden="true" />
            </div>

            <button
              type="button"
              className="btn btn-primary btn--block"
              onClick={() => onFreeTrial(current.name)}
            >
              Agendar aula de {current.name.toLowerCase()}
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
            <p className="mod-disclaimer mono">
              Aula experimental gratuita · sem compromisso · sujeita à disponibilidade
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
