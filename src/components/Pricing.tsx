import { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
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
import { cx } from "../utils/cx";
import { AnimatedNumber, SectionHeading } from "./ui";

const MAX_DISCOUNT = Math.max(...PLANS.map(getDiscountPercent));

function PlanCard({
  plan,
  cycle,
  onSelect,
}: {
  plan: Plan;
  cycle: CycleId;
  onSelect: (intent: CheckoutIntent) => void;
}) {
  const price = getPlanPrice(plan, cycle);
  const titleId = `plan-${plan.id}`;

  return (
    <article className={cx("plan", plan.featured && "plan--featured")} aria-labelledby={titleId}>
      <div className="plan__head">
        <h3 id={titleId} className="plan__name">
          {plan.name}
        </h3>
        {plan.featured && <span className="plan__badge">Mais escolhido</span>}
      </div>
      <p className="plan__kicker">{plan.kicker}</p>

      <p className="plan__price">
        <span className="plan__currency" aria-hidden="true">
          R$
        </span>
        <AnimatedNumber className="plan__amount" value={price} />
        <span className="plan__period" aria-hidden="true">
          /mês
        </span>
        <span className="sr-only"> reais por mês</span>
      </p>
      <p className="plan__billing">
        {cycle === "annual"
          ? `${formatBRL(getAnnualTotal(plan))} por ano. Você economiza ${formatBRL(getAnnualSavings(plan))}.`
          : "Sem fidelidade. Cancele quando quiser."}
      </p>

      <button
        type="button"
        className={cx("button button--block", plan.featured ? "button--light" : "button--outline")}
        onClick={() => onSelect(buildCheckoutIntent(plan.id, cycle))}
      >
        Escolher {plan.name}
      </button>

      <ul className="plan__features">
        {plan.features.map((feature) => (
          <li key={feature}>
            <Check size={16} strokeWidth={2.25} aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Pricing({ onSelectPlan }: { onSelectPlan: (intent: CheckoutIntent) => void }) {
  const [cycle, setCycle] = useState<CycleId>("monthly");

  return (
    <section id="planos" className="section" aria-labelledby="planos-title">
      <div className="shell">
        <div className="pricing__top">
          <SectionHeading id="planos-title" title="Planos sem taxa de matrícula.">
            <p>
              Todos incluem avaliação física e o app com seu treino. No plano anual, a mensalidade
              fica até {MAX_DISCOUNT}% menor.
            </p>
          </SectionHeading>

          <div className="segmented" role="group" aria-label="Forma de cobrança">
            <button
              type="button"
              aria-pressed={cycle === "monthly"}
              className={cx(cycle === "monthly" && "is-active")}
              onClick={() => setCycle("monthly")}
            >
              Mensal
            </button>
            <button
              type="button"
              aria-pressed={cycle === "annual"}
              className={cx(cycle === "annual" && "is-active")}
              onClick={() => setCycle("annual")}
            >
              Anual
            </button>
          </div>
        </div>

        <div className="plans">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} cycle={cycle} onSelect={onSelectPlan} />
          ))}
        </div>

        <div className="pricing__notes">
          <p className="pricing__guarantee">
            <ShieldCheck size={20} strokeWidth={1.75} aria-hidden="true" />
            <span>
              <strong>Garantia de 30 dias.</strong> Se não for para você, devolvemos o valor pago.
            </span>
          </p>
          <p className="pricing__fine">
            Valores de referência. O total é confirmado no checkout, em ambiente de pagamento
            seguro.
          </p>
        </div>
      </div>
    </section>
  );
}
