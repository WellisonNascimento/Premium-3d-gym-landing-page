import { Star } from "lucide-react";
import { IMAGES } from "../data/site";

const FACTS = [
  { value: "24", label: "unidades em 9 cidades" },
  { value: "6h–23h", label: "todos os dias da semana" },
  { value: "1:40", label: "um coach para cada 40 alunos" },
  { value: "4,9", label: "média de 2.300 avaliações no Google", star: true },
];

export function Hero({ onFreeTrial }: { onFreeTrial: () => void }) {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">
            Força se constrói com método.
          </h1>
          <p className="hero__lead">
            Estrutura completa, coach na sala e um plano de treino revisado a cada 21 dias. A
            primeira aula é gratuita e não tem taxa de matrícula.
          </p>
          <div className="hero__actions">
            <button type="button" className="button button--primary button--lg" onClick={onFreeTrial}>
              Agendar aula grátis
            </button>
            <a href="#planos" className="text-link">
              Ver planos e preços
            </a>
          </div>
        </div>

        <figure className="hero__media">
          <img
            src={IMAGES.hero}
            alt="Aluno fazendo levantamento terra na área de peso livre"
            width={1000}
            height={1250}
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>Área de peso livre, unidade Faria Lima</figcaption>
        </figure>
      </div>

      <div className="shell">
        <dl className="facts">
          {FACTS.map((fact) => (
            <div key={fact.label} className="facts__item">
              <dt>{fact.label}</dt>
              <dd>
                {fact.value}
                {fact.star && <Star size={18} strokeWidth={0} fill="currentColor" aria-hidden="true" />}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
