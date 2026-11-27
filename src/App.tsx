import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Check, LockKeyhole, Sparkles, X } from "lucide-react";
import { Header } from "./components/Header";
import { Hero, Marquee } from "./components/Hero";
import { Features } from "./components/Features";
import { Modalities } from "./components/Modalities";
import { Pricing } from "./components/Pricing";
import { Calculator } from "./components/Calculator";
import { Proof } from "./components/Proof";
import { Security } from "./components/Security";
import { LeadForm, type TrialRequest } from "./components/LeadForm";
import { Footer } from "./components/Footer";
import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { Modal } from "./components/ui";
import { getPlanById, type CheckoutIntent } from "./lib/pricing";
import type { CycleId, PlanId } from "./data/site";

interface TrialOverride {
  modality?: string;
  planId?: PlanId;
  cycleId?: CycleId;
}

export default function App() {
  const [trial, setTrial] = useState<TrialRequest | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [toast, setToast] = useState<CheckoutIntent | null>(null);

  const closePrivacy = useCallback(() => setPrivacyOpen(false), []);
  const openPrivacy = useCallback(() => setPrivacyOpen(true), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 6500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const openTrial = (overrides: TrialOverride = {}) => {
    setTrial({ nonce: Date.now() + Math.random(), ...overrides });
    window.setTimeout(() => {
      const target = document.getElementById("aula");
      if (!target) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, 120);
  };

  const handlePlanSelect = (intent: CheckoutIntent) => {
    setToast(intent);
    openTrial(intent);
  };

  const toastPlan = toast ? getPlanById(toast.planId) : null;

  return (
    <div id="top" className="app">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Header onFreeTrial={() => openTrial()} />

      <main id="conteudo">
        <Hero onFreeTrial={() => openTrial()} />
        <Marquee />
        <Features />
        <Modalities onFreeTrial={(modality) => openTrial({ modality })} />
        <Pricing onSelectPlan={handlePlanSelect} />
        <Calculator onFreeTrial={() => openTrial()} />
        <Proof />
        <Security onOpenPrivacy={openPrivacy} />
        <LeadForm trial={trial} onOpenPrivacy={openPrivacy} />
      </main>

      <Footer onOpenPrivacy={openPrivacy} />

      <Modal
        open={privacyOpen}
        onClose={closePrivacy}
        eyebrow="LGPD · Transparência"
        title="Política de Privacidade"
        wide
      >
        <PrivacyPolicy />
      </Modal>

      {toast && toastPlan && (
        <div className="plan-toast" role="status" aria-live="polite">
          <span className="plan-toast__icon" aria-hidden="true">
            <Check size={16} strokeWidth={2.8} />
          </span>
          <div>
            <p>
              Plano <strong>{toastPlan.name}</strong> selecionado ·{" "}
              {toast.cycleId === "annual" ? "anual" : "mensal"}
            </p>
            <span className="mono">
              <LockKeyhole size={11} aria-hidden="true" /> Só planId e cycleId vão ao checkout.
            </span>
          </div>
          <button type="button" onClick={() => setToast(null)} aria-label="Fechar aviso">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="mobile-cta">
        <div>
          <span className="mono">
            <Sparkles size={12} aria-hidden="true" /> Aula experimental
          </span>
          <strong>R$ 0 · sem matrícula</strong>
        </div>
        <button type="button" className="btn btn-primary btn--sm" onClick={() => openTrial()}>
          Quero a minha
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
