import { useRef, useState, type PointerEvent } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Crown,
  Dumbbell,
  LockKeyhole,
  Server,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { PLANS, type CycleId, type Plan } from "../data/site";
import {
  buildCheckoutIntent,
  formatBRL,
  getAnnualSavings,
  getAnnualTotal,
  getDiscountPercent,
  getPlanPrice,
  type CheckoutIntent,
} from "../lib/pricing";
import { cn } from "../utils/cn";
import { AnimatedNumber, Reveal, SectionHeading } from "./ui";

const PLAN_ICONS = {
  start: Dumbbell,
  "iron-pro": Zap,
  "black-vip": Crown,
} as const;

function PlanCard({
  plan,
  cycle,
  onSelect,
}: {
  plan: Plan;
  cycle: CycleId;
  onSelect: (intent: CheckoutIntent) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const Icon = PLAN_ICONS[plan.id];
  const price = getPlanPrice(plan, cycle);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    card.style.setProperty("--ry", `${(x - 0.5) * 11}deg`);
    card.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
    card.style.setProperty("--glow", "1");
  };

  const resetTilt = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--glow", "0");
  };

  const handleSelect = () => {
    // Apenas IDs. Nenhum valor monetário ou dado corporal atravessa esta função.
    onSelect(buildCheckoutIntent(plan.id, cycle));
  };

  return (
    <div className="tilt-stage">
      <article
        ref={cardRef}
        className={cn(
          "plan-card",
          plan.featured && "plan-card--featured",
          plan.id === "black-vip" && "plan-card--vip",
        )}
        data-plan-id={plan.id}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
      >
        <div className="plan-card__glare" aria-hidden="true" />
        <div className="plan-card__grid" aria-hidden="true" />
        {plan.featured && (
          <span className="plan-card__badge">
            <Sparkles size={12} aria-hidden="true" /> Mais escolhido
          </span>
        )}

        <div className="plan-card__head lift">
          <span className="plan-card__icon">
            <Icon size={18} aria-hidden="true" />
          </span>
          <div>
            <p className="mono plan-card__kicker">{plan.kicker}</p>
            <h3 className="display plan-card__name">{plan.name}</h3>
          </div>
        </div>

        <p className="plan-card__summary">{plan.summary}</p>

        <div className="plan-price lift-strong">
          <span className="plan-price__currency">R$</span>
          <AnimatedNumber
            className="plan-price__value"
            value={price}
            duration={480}
            ariaHidden
          />
          <span className="plan-price__period">/mês</span>
          <span className="sr-only">
            {cycle === "annual" ? "no plano anual" : "no plano mensal"}: {formatBRL(price)} por mês
          </span>
        </div>

        {cycle === "annual" ? (
          <div className="plan-price__detail">
            <span>
              {formatBRL(getAnnualTotal(plan))} cobrados 1x/ano
              <span className="plan-price__save">
                economize {formatBRL(getAnnualSavings(plan))}
              </span>
            </span>
            <del>{formatBRL(plan.monthly)}/mês no mensal</del>
          </div>
        ) : (
          <p className="plan-price__detail plan-price__detail--single">
            Sem fidelidade. Cancele quando quiser.
          </p>
        )}

        <button
          type="button"
          className={cn("btn btn--block plan-cta lift", plan.featured ? "btn-primary" : "btn-ghost")}
          onClick={handleSelect}
          aria-label={`Escolher plano ${plan.name}, ${cycle === "annual" ? "anual" : "mensal"}`}
        >
          Escolher {plan.name}
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>

        <p className="plan-card__safe mono">
          <LockKeyhole size={12} aria-hidden="true" /> Valor validado no servidor
        </p>

        <div className="plan-divider" />

        <ul className="plan-features">
          {plan.features.map((feature) => (
            <li key={feature}>
              <span className="check-icon" aria-hidden="true">
                <Check size={11} strokeWidth={3.2} />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="plan-card__stamp" aria-hidden="true">
          <BadgeCheck size={14} /> IF
        </div>
      </article>
    </div>
  );
}

export function Pricing({ onSelectPlan }: { onSelectPlan: (intent: CheckoutIntent) => void }) {
  const [cycle, setCycle] = useState<CycleId>("monthly");
  const maxSaving = Math.max(...PLANS.map((plan) => getAnnualSavings(plan)));

  return (
    <section id="planos" className="section section--plans">
      <div className="shell">
        <div className="plans-intro">
          <SectionHeading
            eyebrow="Planos e investimento"
            title={
              <>
                Escolha o tamanho
                <br />
                da sua <span className="text-volt">evolução.</span>
              </>
            }
            copy={
              <>
                <p>
                  Matrícula zero em todos os planos. Avaliação física inclusa. O único compromisso
                  que pedimos é com você mesmo.
                </p>
                <p className="section-head__signature mono">
                  <ShieldCheck size={13} aria-hidden="true" /> 30 dias de garantia incondicional
                </p>
              </>
            }
          />
        </div>

        <div className="billing-row">
          <div className="billing-switch" role="group" aria-label="Periodicidade do plano">
            <button
              type="button"
              className={cn(cycle === "monthly" && "is-active")}
              aria-pressed={cycle === "monthly"}
              onClick={() => setCycle("monthly")}
            >
              Plano mensal
            </button>
            <button
              type="button"
              className={cn(cycle === "annual" && "is-active")}
              aria-pressed={cycle === "annual"}
              onClick={() => setCycle("annual")}
            >
              Plano anual
              <span className="billing-switch__save">até −{getDiscountPercent(PLANS[2])}%</span>
            </button>
          </div>
          <p className="billing-note">
            <span className="dot" aria-hidden="true" />
            {cycle === "annual"
              ? `Você economiza até ${formatBRL(maxSaving)} por ano no plano anual.`
              : `No anual, você economiza até ${formatBRL(maxSaving)} por ano.`}
          </p>
        </div>

        <div className="plans-grid">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 90} className="plans-grid__cell">
              <PlanCard plan={plan} cycle={cycle} onSelect={onSelectPlan} />
            </Reveal>
          ))}
        </div>

        <ul className="plans-foot">
          <li>
            <ShieldCheck size={17} aria-hidden="true" />
            <span>
              <strong>Garantia de 30 dias</strong>
              Não era para você? Devolvemos seu investimento.
            </span>
          </li>
          <li>
            <Server size={17} aria-hidden="true" />
            <span>
              <strong>Total definido no servidor</strong>
              O navegador nunca envia o preço para o checkout.
            </span>
          </li>
          <li>
            <LockKeyhole size={17} aria-hidden="true" />
            <span>
              <strong>Dados protegidos</strong>
              Pagamento processado fora desta página, em ambiente seguro.
            </span>
          </li>
        </ul>

        <details className="integrity">
          <summary>
            <ShieldCheck size={17} aria-hidden="true" />
            Por que o preço não pode ser adulterado?
            <ChevronDown size={16} className="integrity__chevron" aria-hidden="true" />
          </summary>
          <div className="integrity__body">
            <ol className="integrity__steps">
              <li>
                <span className="mono">01</span>
                <p>
                  Você escolhe um plano. O botão envia <strong>somente</strong> o ID do plano e a
                  periodicidade.
                </p>
              </li>
              <li>
                <span className="mono">02</span>
                <p>
                  O servidor consulta o catálogo oficial e calcula descontos, total e parcelas com
                  regras privadas.
                </p>
              </li>
              <li>
                <span className="mono">03</span>
                <p>
                  A resposta assinada traz o valor final. Alterar o HTML no Inspecionar Elemento
                  não muda a cobrança.
                </p>
              </li>
            </ol>
            <div className="integrity__code">
              <p className="mono">
                <LockKeyhole size={12} aria-hidden="true" /> checkout.intent.json
              </p>
              <pre>
                <code>{`{
  "planId": "iron-pro",
  "cycleId": "annual"
  // sem preço. sem dados corporais.
}`}</code>
              </pre>
              <p className="integrity__code-note">
                <span className="dot" aria-hidden="true" /> servidor responde com o total oficial
              </p>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
