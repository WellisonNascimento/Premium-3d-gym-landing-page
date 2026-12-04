import { useCallback, useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Method } from "./components/Method";
import { Modalities } from "./components/Modalities";
import { Pricing } from "./components/Pricing";
import { Calculator } from "./components/Calculator";
import { Proof } from "./components/Proof";
import { LeadForm, type TrialRequest } from "./components/LeadForm";
import { Footer } from "./components/Footer";
import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { Modal } from "./components/ui";
import { getPlanById, type CheckoutIntent } from "./lib/pricing";
import type { CycleId, PlanId } from "./data/site";
import { cx } from "./utils/cx";

interface TrialOverride {
  modality?: string;
  planId?: PlanId;
  cycleId?: CycleId;
}

/** Mostra a barra fixa do celular só entre o fim do hero e o início do formulário. */
function useStickyCta() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("inicio");
    const lead = document.getElementById("aula");
    if (!hero || !lead || !("IntersectionObserver" in window)) return;
    const state = { heroVisible: true, leadVisible: false };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === hero) state.heroVisible = entry.isIntersecting;
        if (entry.target === lead) state.leadVisible = entry.isIntersecting;
      });
      setVisible(!state.heroVisible && !state.leadVisible);
    });
    observer.observe(hero);
    observer.observe(lead);
    return () => observer.disconnect();
  }, []);
  return visible;
}

export default function App() {
  const [trial, setTrial] = useState<TrialRequest | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [toast, setToast] = useState<CheckoutIntent | null>(null);
  const stickyCta = useStickyCta();

  const closePrivacy = useCallback(() => setPrivacyOpen(false), []);
  const openPrivacy = useCallback(() => setPrivacyOpen(true), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 6000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const openTrial = (overrides: TrialOverride = {}) => {
    setTrial({ nonce: Date.now() + Math.random(), ...overrides });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("aula")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const handlePlanSelect = (intent: CheckoutIntent) => {
    setToast(intent);
    openTrial(intent);
  };

  const toastPlan = toast ? getPlanById(toast.planId) : null;

  return (
    <div id="top">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Header onFreeTrial={() => openTrial()} />

      <main id="conteudo">
        <Hero onFreeTrial={() => openTrial()} />
        <Method />
        <Modalities onFreeTrial={(modality) => openTrial({ modality })} />
        <Pricing onSelectPlan={handlePlanSelect} />
        <Calculator onFreeTrial={() => openTrial()} />
        <Proof />
        <LeadForm trial={trial} onOpenPrivacy={openPrivacy} />
      </main>

      <Footer onOpenPrivacy={openPrivacy} />

      <Modal open={privacyOpen} onClose={closePrivacy} title="Política de privacidade">
        <PrivacyPolicy />
      </Modal>

      <div className="toast-region" role="status" aria-live="polite">
        {toast && toastPlan && (
          <div className="toast">
            <Check size={18} strokeWidth={2.25} aria-hidden="true" />
            <p>
              Plano {toastPlan.name} {toast.cycleId === "annual" ? "anual" : "mensal"} selecionado.
              Agende a aula experimental para continuar.
            </p>
            <button type="button" className="icon-button" onClick={() => setToast(null)} aria-label="Fechar aviso">
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div className={cx("sticky-cta", stickyCta && "is-visible")} aria-hidden={!stickyCta}>
        <p>
          <strong>Aula experimental grátis</strong>
          <span>Sem taxa de matrícula</span>
        </p>
        <button
          type="button"
          className="button button--primary button--sm"
          tabIndex={stickyCta ? 0 : -1}
          onClick={() => openTrial()}
        >
          Agendar
        </button>
      </div>
    </div>
  );
}
