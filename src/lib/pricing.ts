import { PLANS, type CycleId, type Plan, type PlanId } from "../data/site";

/** Intenção de checkout: NUNCA inclui preço, total ou dados corporais. */
export interface CheckoutIntent {
  readonly planId: PlanId;
  readonly cycleId: CycleId;
}

const VALID_CYCLES: readonly CycleId[] = ["monthly", "annual"];

export function getPlanById(planId: PlanId): Plan {
  const plan = PLANS.find((item) => item.id === planId);
  if (!plan) {
    // Falha fechada: um ID desconhecido não vira uma compra.
    throw new Error("PLANO_INVALIDO");
  }
  return plan;
}

/**
 * Monta o ÚNICO payload permitido no fluxo de checkout.
 * O servidor consulta o catálogo oficial por planId/cycleId e devolve o valor.
 * Se alguém alterar o preço no Inspecionar Elemento, a requisição não muda.
 */
export function buildCheckoutIntent(planId: PlanId, cycleId: CycleId): CheckoutIntent {
  if (!PLANS.some((plan) => plan.id === planId)) {
    throw new Error("PLANO_INVALIDO");
  }
  if (!VALID_CYCLES.includes(cycleId)) {
    throw new Error("PERIODICIDADE_INVALIDA");
  }
  return Object.freeze({ planId, cycleId });
}

export function getPlanPrice(plan: Plan, cycle: CycleId): number {
  return cycle === "annual" ? plan.annual : plan.monthly;
}

export function getAnnualSavings(plan: Plan): number {
  return Math.max(0, (plan.monthly - plan.annual) * 12);
}

export function getAnnualTotal(plan: Plan): number {
  return plan.annual * 12;
}

export function getDiscountPercent(plan: Plan): number {
  return Math.round(((plan.monthly - plan.annual) / plan.monthly) * 100);
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDecimal(value: number, digits = 1): string {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function getPlanName(planId: PlanId | ""): string {
  if (!planId) return "";
  return PLANS.find((plan) => plan.id === planId)?.name ?? "";
}
