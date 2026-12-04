import { IMAGES, TESTIMONIALS } from "../data/site";
import { SectionHeading } from "./ui";

export function Proof() {
  return (
    <section id="alunos" className="section" aria-labelledby="alunos-title">
      <div className="shell proof">
        <figure className="proof__feature">
          <img
            src={IMAGES.community}
            alt="Aluna treinando com halteres na área de musculação"
            width={800}
            height={1000}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="proof__coach">
            <blockquote>
              <p>
                A gente não promete o corpo de ninguém. A gente constrói a rotina que faz o
                resultado aparecer.
              </p>
            </blockquote>
            <p className="proof__author">
              <strong>Thiago Leme</strong>
              <span>Head coach da unidade Faria Lima</span>
            </p>
          </figcaption>
        </figure>

        <div className="proof__content">
          <SectionHeading id="alunos-title" title="Quem treina aqui.">
            <p>
              92% dos alunos renovam o plano depois do primeiro ano. Alguns deles contam por quê.
            </p>
          </SectionHeading>

          <ul className="testimonials">
            {TESTIMONIALS.map((item) => (
              <li key={item.name}>
                <figure className="testimonial">
                  <blockquote>
                    <p>{item.quote}</p>
                  </blockquote>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>{item.meta}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
