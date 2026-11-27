import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  Loader2,
  LockKeyhole,
  MapPin,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Sunset,
  UserCheck,
} from "lucide-react";
import { MODALITIES, PLANS, UNITS, type CycleId, type PlanId } from "../data/site";
import { getPlanName } from "../lib/pricing";
import {
  cleanFirstName,
  createChallenge,
  formatPhoneInput,
  isValidBrazilianPhone,
  isValidChallengeAnswer,
  isValidEmail,
  isValidName,
  makeProtocol,
  sanitizeText,
  type Challenge,
} from "../lib/security";
import { cn } from "../utils/cn";

export interface TrialRequest {
  nonce: number;
  modality?: string;
  planId?: PlanId;
  cycleId?: CycleId;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  unit: string;
  modality: string;
  period: string;
  planId: PlanId | "";
  consent: boolean;
  answer: string;
}

type FormErrors = Partial<Record<keyof FormValues | "form" | "challenge", string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  unit: "",
  modality: "",
  period: "Manhã",
  planId: "",
  consent: false,
  answer: "",
};

const PERIODS = [
  { label: "Manhã", hint: "6h — 12h", icon: Sun },
  { label: "Tarde", hint: "12h — 18h", icon: Sunset },
  { label: "Noite", hint: "18h — 22h", icon: Moon },
];

const BENEFITS = [
  "Avaliação física inicial gratuita",
  "Aula guiada por um coach certificado",
  "Acesso a todas as áreas no dia da visita",
  "Plano de treino de 7 dias para levar",
];

export function LeadForm({
  trial,
  onOpenPrivacy,
}: {
  trial: TrialRequest | null;
  onOpenPrivacy: () => void;
}) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [honeypot, setHoneypot] = useState("");
  const [challenge, setChallenge] = useState<Challenge>(() => createChallenge());
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [protocol, setProtocol] = useState("");
  const [firstName, setFirstName] = useState("");
  const [selection, setSelection] = useState<{ modality?: string; plan?: string } | null>(null);

  const startedAt = useRef(Date.now());
  const lastSubmitAt = useRef(0);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!trial) return;
    setStatus("idle");
    setProtocol("");
    setErrors({});
    startedAt.current = Date.now();
    setValues((current) => ({
      ...current,
      modality: trial.modality ?? current.modality,
      planId: trial.planId ?? current.planId,
    }));
    setSelection({
      modality: trial.modality,
      plan: trial.planId
        ? `${getPlanName(trial.planId)}${trial.cycleId === "annual" ? " · anual" : trial.cycleId === "monthly" ? " · mensal" : ""}`
        : undefined,
    });
    const focusTimer = window.setTimeout(
      () => nameRef.current?.focus({ preventScroll: true }),
      700,
    );
    return () => window.clearTimeout(focusTimer);
  }, [trial]);

  const update = (key: keyof FormValues, value: string | boolean) => {
    // Estado em memória apenas. Nenhuma persistência local é feita.
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key] && !current.form) return current;
      return { ...current, [key]: undefined, form: undefined };
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors: FormErrors = {};
    const cleanName = sanitizeText(values.name, 80);
    const cleanEmail = sanitizeText(values.email, 254);

    if (!isValidName(cleanName)) {
      nextErrors.name = "Informe seu nome completo, com 2 a 80 letras.";
    }
    if (!isValidEmail(cleanEmail)) {
      nextErrors.email = "Informe um e-mail válido (ex.: voce@email.com).";
    }
    if (!isValidBrazilianPhone(values.phone)) {
      nextErrors.phone = "Informe um WhatsApp válido com DDD (10 ou 11 dígitos).";
    }
    if (!UNITS.some((unit) => unit === values.unit)) {
      nextErrors.unit = "Selecione a unidade de sua preferência.";
    }
    if (!MODALITIES.some((modality) => modality.name === values.modality)) {
      nextErrors.modality = "Selecione a modalidade da sua aula experimental.";
    }
    if (!PERIODS.some((period) => period.label === values.period)) {
      nextErrors.period = "Selecione o melhor período para você.";
    }
    if (!values.consent) {
      nextErrors.consent = "É necessário aceitar a Política de Privacidade para continuar.";
    }
    if (!isValidChallengeAnswer(values.answer, challenge)) {
      nextErrors.challenge = "Resposta incorreta. Resolva a soma para confirmar.";
    }
    if (honeypot.trim().length > 0) {
      nextErrors.form = "Não foi possível validar este envio.";
    }
    if (Date.now() - startedAt.current < 2500) {
      nextErrors.form = "Aguarde alguns segundos e tente novamente.";
    }
    if (Date.now() - lastSubmitAt.current < 15000) {
      nextErrors.form = "Aguarde um instante antes de enviar novamente.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      nameRef.current?.focus({ preventScroll: true });
      return;
    }

    setStatus("sending");
    lastSubmitAt.current = Date.now();

    /**
     * AMBIENTE DE DEMONSTRAÇÃO: nenhum dado é enviado ou armazenado.
     * Em produção, esta etapa deve chamar um endpoint serverless autenticado,
     * que revalida os campos, aplica rate limit e envia o lead ao CRM.
     */
    await new Promise((resolve) => window.setTimeout(resolve, 900));

    setFirstName(cleanFirstName(cleanName));
    setProtocol(makeProtocol());
    setStatus("success");
    setValues(INITIAL_VALUES);
    setHoneypot("");
    setChallenge(createChallenge());
    setSelection(null);
  };

  const handleNewRequest = () => {
    setStatus("idle");
    setProtocol("");
    setErrors({});
    setChallenge(createChallenge());
    startedAt.current = Date.now();
    lastSubmitAt.current = 0;
    window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 80);
  };

  return (
    <section id="aula" className="section section--lead" aria-labelledby="lead-title">
      <div className="lead-aura" aria-hidden="true" />
      <div className="shell lead-grid">
        <div className="lead-copy">
          <p className="eyebrow">
            <span className="eyebrow__bar" aria-hidden="true" />
            Comece agora
          </p>
          <h2 id="lead-title" className="display lead-title">
            Sua primeira aula é por nossa conta.
          </h2>
          <p className="lead-sub">
            Escolha a unidade, a modalidade e o melhor horário. Um coach entra em contato para
            confirmar sua visita. Sem matrícula, sem pressão e sem compromisso.
          </p>

          <ul className="lead-benefits">
            {BENEFITS.map((benefit) => (
              <li key={benefit}>
                <span className="check-icon" aria-hidden="true">
                  <Check size={12} strokeWidth={3} />
                </span>
                {benefit}
              </li>
            ))}
          </ul>

          <div className="trial-card">
            <div className="trial-card__head">
              <span className="tag tag--lime">
                <Sparkles size={12} aria-hidden="true" /> Aula experimental
              </span>
              <span className="trial-card__spots">
                <span className="pulse-dot" aria-hidden="true" /> 7 vagas nesta semana
              </span>
            </div>
            <div className="trial-card__price">
              <span>Valor da visita</span>
              <strong className="display">R$ 0</strong>
            </div>
            <div className="trial-card__meta">
              <span>
                <Clock size={14} aria-hidden="true" /> 60 minutos
              </span>
              <span>
                <UserCheck size={14} aria-hidden="true" /> Coach dedicado
              </span>
              <span>
                <CalendarDays size={14} aria-hidden="true" /> Vagas limitadas
              </span>
            </div>
          </div>

          <div className="lead-contact">
            <p>
              <MapPin size={15} aria-hidden="true" /> 24 unidades no Brasil
            </p>
            <p>
              <Clock size={15} aria-hidden="true" /> Seg a dom · 6h às 23h
            </p>
            <a href="tel:+551140028922">
              <Phone size={15} aria-hidden="true" /> 11 4002-8922
            </a>
          </div>
        </div>

        <div className="lead-card">
          {status === "success" ? (
            <div className="form-success" role="status" aria-live="polite">
              <span className="success-check" aria-hidden="true">
                <Check size={28} strokeWidth={2.6} />
              </span>
              <p className="eyebrow">Solicitação registrada</p>
              <h3 className="display">Boa escolha, {firstName}.</h3>
              <p>
                Sua aula experimental foi registrada nesta sessão. Em produção, um consultor usaria
                o contato informado para confirmar unidade, modalidade e horário.
              </p>
              <div className="protocol">
                <span className="mono">Protocolo</span>
                <strong className="mono">{protocol}</strong>
              </div>
              <p className="form-success__privacy">
                <LockKeyhole size={13} aria-hidden="true" />
                Por privacidade, seus dados não foram gravados no navegador nem transmitidos nesta
                demonstração.
              </p>
              <button type="button" className="btn btn-primary btn--block" onClick={handleNewRequest}>
                Agendar outra aula
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <p className="form-success__demo mono">Ambiente de demonstração · sem envio de dados</p>
            </div>
          ) : (
            <>
              <div className="lead-card__head">
                <div>
                  <p className="mono">Aula experimental · R$ 0</p>
                  <h3 className="display">Reserve seu horário</h3>
                </div>
                <span className="lead-card__time mono">≈ 40 seg</span>
              </div>

              {selection && (selection.plan || selection.modality) && (
                <div className="lead-selection">
                  <Sparkles size={14} aria-hidden="true" />
                  <p>
                    {selection.plan && (
                      <>
                        Plano <strong>{selection.plan}</strong> pré-selecionado.
                      </>
                    )}{" "}
                    {selection.modality && (
                      <>
                        Modalidade <strong>{selection.modality}</strong>.
                      </>
                    )}{" "}
                    O valor final é confirmado no servidor.
                  </p>
                </div>
              )}

              <form className="lead-form" onSubmit={handleSubmit} noValidate>
                <div className="lead-form__grid">
                  <div className="lead-field lead-field--full">
                    <label htmlFor="lead-name">Nome completo</label>
                    <input
                      ref={nameRef}
                      id="lead-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={80}
                      placeholder="Como podemos te chamar?"
                      value={values.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "lead-name-error" : undefined}
                      onChange={(event) => update("name", event.target.value)}
                    />
                    {errors.name && (
                      <p className="field-error" id="lead-name-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="lead-field">
                    <label htmlFor="lead-email">E-mail</label>
                    <input
                      id="lead-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      maxLength={254}
                      placeholder="voce@email.com"
                      value={values.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "lead-email-error" : undefined}
                      onChange={(event) => update("email", event.target.value)}
                    />
                    {errors.email && (
                      <p className="field-error" id="lead-email-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="lead-field">
                    <label htmlFor="lead-phone">WhatsApp</label>
                    <input
                      id="lead-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      maxLength={15}
                      placeholder="(11) 99999-9999"
                      value={values.phone}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "lead-phone-error" : undefined}
                      onChange={(event) => update("phone", formatPhoneInput(event.target.value))}
                    />
                    {errors.phone && (
                      <p className="field-error" id="lead-phone-error" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="lead-field">
                    <label htmlFor="lead-unit">Unidade preferida</label>
                    <div className="select-wrap">
                      <select
                        id="lead-unit"
                        name="unit"
                        value={values.unit}
                        aria-invalid={Boolean(errors.unit)}
                        aria-describedby={errors.unit ? "lead-unit-error" : undefined}
                        onChange={(event) => update("unit", event.target.value)}
                      >
                        <option value="">Selecione a unidade</option>
                        {UNITS.map((unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.unit && (
                      <p className="field-error" id="lead-unit-error" role="alert">
                        {errors.unit}
                      </p>
                    )}
                  </div>

                  <div className="lead-field">
                    <label htmlFor="lead-modality">Modalidade</label>
                    <div className="select-wrap">
                      <select
                        id="lead-modality"
                        name="modality"
                        value={values.modality}
                        aria-invalid={Boolean(errors.modality)}
                        aria-describedby={errors.modality ? "lead-modality-error" : undefined}
                        onChange={(event) => update("modality", event.target.value)}
                      >
                        <option value="">Escolha a modalidade</option>
                        {MODALITIES.map((modality) => (
                          <option key={modality.id} value={modality.name}>
                            {modality.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.modality && (
                      <p className="field-error" id="lead-modality-error" role="alert">
                        {errors.modality}
                      </p>
                    )}
                  </div>

                  <div className="lead-field lead-field--full">
                    <span className="field-label" id="period-label">
                      Melhor período
                    </span>
                    <div className="period-group" role="group" aria-labelledby="period-label">
                      {PERIODS.map(({ label, hint, icon: Icon }) => (
                        <button
                          key={label}
                          type="button"
                          aria-pressed={values.period === label}
                          className={cn(values.period === label && "is-active")}
                          onClick={() => update("period", label)}
                        >
                          <Icon size={16} aria-hidden="true" />
                          <strong>{label}</strong>
                          <span>{hint}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="lead-field">
                    <label htmlFor="lead-plan">Plano de interesse</label>
                    <div className="select-wrap">
                      <select
                        id="lead-plan"
                        name="plan"
                        value={values.planId}
                        onChange={(event) =>
                          update("planId", event.target.value as PlanId | "")
                        }
                      >
                        <option value="">Ainda estou decidindo</option>
                        {PLANS.map((plan) => (
                          <option key={plan.id} value={plan.id}>
                            {plan.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className={cn("antibot", errors.challenge && "has-error")}>
                    <div className="antibot__head mono">
                      <span>
                        <ShieldCheck size={13} aria-hidden="true" /> Verificação anti-bot
                      </span>
                      <span className="antibot__challenge">
                        {challenge.a} + {challenge.b} =
                      </span>
                    </div>
                    <input
                      id="lead-answer"
                      name="answer"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={2}
                      placeholder="?"
                      value={values.answer}
                      aria-label={`Resultado da soma ${challenge.a} mais ${challenge.b}`}
                      aria-invalid={Boolean(errors.challenge)}
                      aria-describedby={errors.challenge ? "lead-challenge-error" : undefined}
                      onChange={(event) => update("answer", event.target.value)}
                    />
                    {errors.challenge && (
                      <p className="field-error" id="lead-challenge-error" role="alert">
                        {errors.challenge}
                      </p>
                    )}
                  </div>

                  <div className="hp-field" aria-hidden="true">
                    <label htmlFor="lead-website">Não preencha este campo</label>
                    <input
                      id="lead-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(event) => setHoneypot(event.target.value)}
                    />
                  </div>
                </div>

                <div className="consent">
                  <label htmlFor="lead-consent">
                    <input
                      id="lead-consent"
                      name="consent"
                      type="checkbox"
                      checked={values.consent}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? "lead-consent-error" : undefined}
                      onChange={(event) => update("consent", event.target.checked)}
                    />
                    <span>
                      Concordo em ser contatado sobre a aula experimental e li a{" "}
                      <strong>Política de Privacidade</strong>.
                    </span>
                  </label>
                  <button type="button" className="inline-link" onClick={onOpenPrivacy}>
                    Ler política
                  </button>
                </div>
                {errors.consent && (
                  <p className="field-error" id="lead-consent-error" role="alert">
                    {errors.consent}
                  </p>
                )}

                {errors.form && (
                  <p className="form-alert" role="alert">
                    {errors.form}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn-primary btn--block btn--lg"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      Registrando sua aula
                      <Loader2 size={17} className="spin" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Garantir minha aula grátis
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="lead-form__privacy">
                  <LockKeyhole size={13} aria-hidden="true" />
                  Seus dados não são salvos no navegador. Processamento em memória e descarte após
                  o envio.
                </p>
                <p className="lead-form__demo mono">
                  Ambiente de demonstração · nenhum dado é transmitido ou armazenado
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
