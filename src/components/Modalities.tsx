import { useRef, useState, type KeyboardEvent } from "react";
import { Check, Dumbbell, Flame, HeartPulse, Swords } from "lucide-react";
import { MODALITIES } from "../data/site";
import { cx } from "../utils/cx";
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
  const current = MODALITIES[active];

  const focusTab = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };

  const handleKeys = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = MODALITIES.length - 1;
    const map: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in map)) return;
    event.preventDefault();
    focusTab(map[event.key]);
  };

  return (
    <section id="modalidades" className="section section--dark" aria-labelledby="modalidades-title">
      <div className="shell">
        <SectionHeading id="modalidades-title" title="Quatro modalidades no mesmo endereço." className="section-heading--split">
          <p>
            Musculação está em todos os planos. Cross, lutas e recovery entram a partir do Iron Pro,
            sem custo extra por aula.
          </p>
        </SectionHeading>

        <div className="mod-tabs" role="tablist" aria-label="Modalidades">
          {MODALITIES.map((modality, index) => {
            const Icon = ICONS[modality.icon];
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
                aria-controls="mod-panel"
                tabIndex={selected ? 0 : -1}
                className={cx("mod-tabs__tab", selected && "is-active")}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleKeys(event, index)}
              >
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                {modality.name}
              </button>
            );
          })}
        </div>

        <div
          id="mod-panel"
          className="mod-panel"
          role="tabpanel"
          aria-labelledby={`mod-tab-${current.id}`}
          tabIndex={0}
        >
          <figure className="mod-panel__media">
            <img
              key={current.id}
              src={current.image}
              alt={current.alt}
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="mod-panel__body">
            <h3 className="h3">{current.title}</h3>
            <p className="mod-panel__text">{current.description}</p>

            <dl className="mod-panel__meta">
              <div>
                <dt>Duração</dt>
                <dd>{current.duration}</dd>
              </div>
              <div>
                <dt>Nível</dt>
                <dd>{current.level}</dd>
              </div>
              <div>
                <dt>Horários</dt>
                <dd>{current.schedule}</dd>
              </div>
            </dl>

            <ul className="check-list">
              {current.bullets.map((bullet) => (
                <li key={bullet}>
                  <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="button button--light"
              onClick={() => onFreeTrial(current.name)}
            >
              Agendar aula de {current.name.toLowerCase()}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
