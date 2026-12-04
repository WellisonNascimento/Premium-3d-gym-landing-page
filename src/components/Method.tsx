import { Clock, Dumbbell, Smartphone, Users } from "lucide-react";
import { IMAGES } from "../data/site";
import { SectionHeading } from "./ui";

const STEPS = [
  {
    title: "Avaliação",
    text: "Bioimpedância, testes de mobilidade e uma conversa sobre rotina, histórico e objetivo.",
  },
  {
    title: "Plano de 12 semanas",
    text: "Seu coach monta o programa a partir dos seus números, e não de uma planilha pronta.",
  },
  {
    title: "Revisão a cada 21 dias",
    text: "Carga, volume e descanso são ajustados de acordo com a resposta do seu corpo.",
  },
];

const STRUCTURE = [
  {
    icon: Dumbbell,
    title: "Mais de 180 equipamentos",
    text: "Peso livre, máquinas e cardio em quantidade para não ter fila no horário de pico.",
  },
  {
    icon: Users,
    title: "Coach na sala",
    text: "Um profissional para cada 40 alunos, presente durante todo o horário de funcionamento.",
  },
  {
    icon: Smartphone,
    title: "Treino no app",
    text: "Séries, cargas e histórico no celular. Seu coach acompanha o que você registra.",
  },
  {
    icon: Clock,
    title: "Aberto das 6h às 23h",
    text: "Todos os dias da semana, com a mesma equipe e estrutura em qualquer horário.",
  },
];

export function Method() {
  return (
    <section id="metodo" className="section" aria-labelledby="metodo-title">
      <div className="shell">
        <div className="method">
          <figure className="method__media">
            <img
              src={IMAGES.method}
              alt="Coach orientando uma aluna durante exercício com halteres"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="method__content">
            <SectionHeading id="metodo-title" title="Um plano que muda junto com você.">
              <p>
                Ninguém treina sozinho por aqui. Desde a primeira semana você tem um coach
                responsável pelo seu programa e uma data marcada para revisá-lo.
              </p>
            </SectionHeading>

            <ol className="steps">
              {STEPS.map((step, index) => (
                <li key={step.title} className="steps__item">
                  <span className="steps__index" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="h4">{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ul className="structure" aria-label="Estrutura das unidades">
          {STRUCTURE.map(({ icon: Icon, title, text }) => (
            <li key={title} className="structure__item">
              <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
              <h3 className="h4">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
