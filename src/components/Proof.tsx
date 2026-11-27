import { BadgeCheck, Quote, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { IMAGES, TESTIMONIALS } from "../data/site";
import { Reveal, SectionHeading, Stars } from "./ui";

export function Proof() {
  return (
    <section id="resultados" className="section section--proof">
      <div className="shell">
        <SectionHeading
          eyebrow="Resultado real"
          title={
            <>
              Promessa é fácil.
              <br />
              <span className="text-volt">Entrega é o padrão.</span>
            </>
          }
          copy={
            <>
              <p>
                Histórias de quem trocou o “um dia” pelo “hoje”. Resultados individuais variam — e
                é exatamente por isso que o plano também é individual.
              </p>
              <p className="section-head__signature mono">
                <ShieldCheck size={13} aria-hidden="true" /> Avaliações verificadas de alunos ativos
              </p>
            </>
          }
        />

        <div className="proof-grid">
          <Reveal className="proof-media-wrap">
            <figure className="proof-media">
              <img
                src={IMAGES.community}
                alt="Aluna da IronFit treinando com halteres na área de musculação"
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
              />
              <div className="proof-media__shade" aria-hidden="true" />
              <span className="proof-media__tag">
                <BadgeCheck size={13} aria-hidden="true" /> Equipe técnica certificada
              </span>
              <blockquote>
                <Quote size={26} aria-hidden="true" />
                <p>
                  A gente não promete corpo de ninguém. A gente constrói a rotina que torna o
                  resultado inevitável.
                </p>
                <figcaption>
                  <strong>Thiago Leme</strong>
                  <span>Head coach · Unidade Faria Lima</span>
                </figcaption>
              </blockquote>
              <div className="proof-media__float">
                <div className="avatar-stack avatar-stack--sm" aria-hidden="true">
                  <span className="avatar avatar--a">TL</span>
                  <span className="avatar avatar--b">MR</span>
                  <span className="avatar avatar--c">AN</span>
                </div>
                <p>
                  <strong>180+ coaches</strong>
                  <span>certificados em performance</span>
                </p>
                <Users size={18} aria-hidden="true" />
              </div>
            </figure>
          </Reveal>

          <div className="proof-list">
            {TESTIMONIALS.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 90}>
                <article className={testimonial.tint ? "testimonial testimonial--tint" : "testimonial"}>
                  <div className="testimonial__top">
                    <Stars size={12} />
                    <span className="testimonial__result">
                      <TrendingUp size={12} aria-hidden="true" />
                      {testimonial.highlight}
                    </span>
                  </div>
                  <blockquote>“{testimonial.quote}”</blockquote>
                  <div className="testimonial__author">
                    <span className="avatar avatar--dark" aria-hidden="true">
                      {testimonial.initials}
                    </span>
                    <div>
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.meta}</span>
                    </div>
                    <Quote size={20} className="testimonial__quote" aria-hidden="true" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="proof-band">
          <div>
            <strong className="display">4,9</strong>
            <span>
              <Stars size={12} /> no Google
            </span>
          </div>
          <div>
            <strong className="display">2.300+</strong>
            <span>avaliações verificadas</span>
          </div>
          <div>
            <strong className="display">92%</strong>
            <span>renovam o plano</span>
          </div>
          <div>
            <strong className="display">87%</strong>
            <span>indicam a IronFit</span>
          </div>
          <p className="mono">
            Dados internos · 2025 <ShieldCheck size={13} aria-hidden="true" />
          </p>
        </div>
      </div>
    </section>
  );
}
