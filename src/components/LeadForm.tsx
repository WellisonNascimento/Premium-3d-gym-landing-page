import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check, Loader2, Phone } from "lucide-react";
import { CONTACT, MODALITIES, PLANS, UNITS, type CycleId, type PlanId } from "../data/site";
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
import { cx } from "../utils/cx";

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

type FieldKey = keyof FormValues;
type FormErrors = Partial<Record<FieldKey | "form", string>>;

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
  { label: "Manhã", hint: "6h às 12h" },
  { label: "Tarde", hint: "12h às 18h" },
  { label: "Noite", hint: "18h às 23h" },
];

const BENEFITS = [
  "Avaliação física com bioimpedância",
  "Uma hora de treino com um coach",
  "Acesso a todas as áreas da unidade no dia",
  "Um treino de 7 dias para levar para casa",
];

const FIELD_ORDER: FieldKey[] = ["name", "email", "phone", "unit", "modality", "period", "answer", "consent"];

function Field({
  id,
  label,
  error,
  full,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  full?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cx("field", full && "field--full")}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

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

  const startedAt = useRef(Date.now());
  const lastSubmitAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!trial) return;
    setStatus("idle");
    setErrors({});
    startedAt.current = Date.now();
    setValues((current) => ({
      ...current,
      modality: trial.modality ?? current.modality,
      planId: trial.planId ?? current.planId,
    }));
    const timer = window.setTimeout(
      () => formRef.current?.querySelector<HTMLInputElement>("#lead-name")?.focus({ preventScroll: true }),
      700,
    );
    return () => window.clearTimeout(timer);
  }, [trial]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const update = (key: FieldKey, value: string | boolean) => {
    // Estado apenas em memória. Nada é persistido no navegador.
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => (current[key] || current.form ? { ...current, [key]: undefined, form: undefined } : current));
  };

  const describedBy = (key: FieldKey) => (errors[key] ? `lead-${key}-error` : undefined);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors: FormErrors = {};
    const cleanName = sanitizeText(values.name, 80);
    const cleanEmail = sanitizeText(values.email, 254);

    if (!isValidName(cleanName)) nextErrors.name = "Informe seu nome, com pelo menos 2 letras.";
    if (!isValidEmail(cleanEmail)) nextErrors.email = "Informe um e-mail válido, como voce@email.com.";
    if (!isValidBrazilianPhone(values.phone)) nextErrors.phone = "Informe o WhatsApp com DDD.";
    if (!UNITS.some((unit) => unit === values.unit)) nextErrors.unit = "Escolha uma unidade.";
    if (!MODALITIES.some((modality) => modality.name === values.modality)) {
      nextErrors.modality = "Escolha uma modalidade.";
    }
    if (!PERIODS.some((period) => period.label === values.period)) nextErrors.period = "Escolha um período.";
    if (!isValidChallengeAnswer(values.answer, challenge)) {
      nextErrors.answer = `Resultado incorreto. Quanto é ${challenge.a} + ${challenge.b}?`;
    }
    if (!values.consent) nextErrors.consent = "Para continuar, aceite ser contatado sobre a aula.";

    const now = Date.now();
    if (honeypot.trim()) nextErrors.form = "Não foi possível validar o envio. Recarregue a página e tente de novo.";
    else if (now - startedAt.current < 2500 || now - lastSubmitAt.current < 15000) {
      nextErrors.form = "Aguarde alguns segundos e envie de novo.";
    }

    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((key) => nextErrors[key]);
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }
    if (nextErrors.form) return;

    setStatus("sending");
    lastSubmitAt.current = now;

    /**
     * Demonstração: nenhum dado é enviado ou armazenado.
     * Em produção, esta etapa chama um endpoint que revalida os campos,
     * aplica rate limit e envia o contato ao CRM.
     */
    await new Promise((resolve) => window.setTimeout(resolve, 900));

    setFirstName(cleanFirstName(cleanName));
    setProtocol(makeProtocol());
    setStatus("success");
    setValues(INITIAL_VALUES);
    setHoneypot("");
    setChallenge(createChallenge());
  };

  const handleNewRequest = () => {
    setStatus("idle");
    setErrors({});
    setChallenge(createChallenge());
    startedAt.current = Date.now();
    lastSubmitAt.current = 0;
    window.setTimeout(() => formRef.current?.querySelector<HTMLInputElement>("#lead-name")?.focus(), 50);
  };

  return (
    <section id="aula" className="section section--dark lead" aria-labelledby="lead-title">
      <div className="shell lead__grid">
        <div className="lead__copy">
          <h2 id="lead-title" className="h2">
            Agende sua aula experimental.
          </h2>
          <p className="lead__intro">
            Escolha unidade, modalidade e período. Um coach entra em contato pelo WhatsApp em até um
            dia útil para confirmar o horário. A visita é gratuita e não obriga a nada.
          </p>

          <h3 className="lead__subtitle">O que está incluído</h3>
          <ul className="check-list">
            {BENEFITS.map((benefit) => (
              <li key={benefit}>
                <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>

          <p className="lead__contact">
            Prefere falar com alguém?{" "}
            <a href={CONTACT.phoneHref}>
              <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
              {CONTACT.phoneDisplay}
            </a>
            <br />
            {CONTACT.hours}.
          </p>
        </div>

        <div className="lead__card">
          {status === "success" ? (
            <div className="lead__success" role="status">
              <span className="lead__success-icon" aria-hidden="true">
                <Check size={26} strokeWidth={2.5} />
              </span>
              <h3 ref={successRef} tabIndex={-1} className="h3">
                Pedido recebido, {firstName}.
              </h3>
              <p>
                Em produção, um coach usaria o seu contato para confirmar unidade, modalidade e
                horário. Guarde o número do pedido.
              </p>
              <p className="lead__protocol">
                Pedido <strong>{protocol}</strong>
              </p>
              <button type="button" className="button button--outline button--block" onClick={handleNewRequest}>
                Agendar outra aula
              </button>
              <p className="lead__fine">Demonstração: nenhum dado foi enviado ou armazenado.</p>
            </div>
          ) : (
            <form ref={formRef} className="lead__form" onSubmit={handleSubmit} noValidate>
              <div className="field-grid">
                <Field id="lead-name" label="Nome" error={errors.name} full>
                  <div className={cx("field__control", errors.name && "has-error")}>
                    <input
                      id="lead-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={80}
                      value={values.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={describedBy("name")}
                      onChange={(event) => update("name", event.target.value)}
                    />
                  </div>
                </Field>

                <Field id="lead-email" label="E-mail" error={errors.email}>
                  <div className={cx("field__control", errors.email && "has-error")}>
                    <input
                      id="lead-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      maxLength={254}
                      value={values.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={describedBy("email")}
                      onChange={(event) => update("email", event.target.value)}
                    />
                  </div>
                </Field>

                <Field id="lead-phone" label="WhatsApp" error={errors.phone}>
                  <div className={cx("field__control", errors.phone && "has-error")}>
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
                      aria-describedby={describedBy("phone")}
                      onChange={(event) => update("phone", formatPhoneInput(event.target.value))}
                    />
                  </div>
                </Field>

                <Field id="lead-unit" label="Unidade" error={errors.unit}>
                  <div className={cx("field__control field__control--select", errors.unit && "has-error")}>
                    <select
                      id="lead-unit"
                      name="unit"
                      value={values.unit}
                      aria-invalid={Boolean(errors.unit)}
                      aria-describedby={describedBy("unit")}
                      onChange={(event) => update("unit", event.target.value)}
                    >
                      <option value="">Escolha</option>
                      {UNITS.map((unit) => (
                        <option key={unit} value={unit}>
                          {unit}
                        </option>
                      ))}
                    </select>
                  </div>
                </Field>

                <Field id="lead-modality" label="Modalidade" error={errors.modality}>
                  <div className={cx("field__control field__control--select", errors.modality && "has-error")}>
                    <select
                      id="lead-modality"
                      name="modality"
                      value={values.modality}
                      aria-invalid={Boolean(errors.modality)}
                      aria-describedby={describedBy("modality")}
                      onChange={(event) => update("modality", event.target.value)}
                    >
                      <option value="">Escolha</option>
                      {MODALITIES.map((modality) => (
                        <option key={modality.id} value={modality.name}>
                          {modality.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </Field>

                <fieldset className="field field--full">
                  <legend className="field__label">Melhor período</legend>
                  <div className="segmented segmented--fill">
                    {PERIODS.map((period) => (
                      <button
                        key={period.label}
                        type="button"
                        name="period"
                        aria-pressed={values.period === period.label}
                        className={cx(values.period === period.label && "is-active")}
                        onClick={() => update("period", period.label)}
                      >
                        {period.label}
                        <small>{period.hint}</small>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <Field id="lead-plan" label="Plano de interesse (opcional)">
                  <div className="field__control field__control--select">
                    <select
                      id="lead-plan"
                      name="planId"
                      value={values.planId}
                      onChange={(event) => update("planId", event.target.value as PlanId | "")}
                    >
                      <option value="">Ainda não sei</option>
                      {PLANS.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </Field>

                <Field id="lead-answer" label={`Quanto é ${challenge.a} + ${challenge.b}?`} error={errors.answer}>
                  <div className={cx("field__control", errors.answer && "has-error")}>
                    <input
                      id="lead-answer"
                      name="answer"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={2}
                      value={values.answer}
                      aria-invalid={Boolean(errors.answer)}
                      aria-describedby={errors.answer ? "lead-answer-error" : "lead-answer-hint"}
                      onChange={(event) => update("answer", event.target.value)}
                    />
                  </div>
                  {!errors.answer && (
                    <p className="field__hint" id="lead-answer-hint">
                      Confirma que o envio foi feito por uma pessoa.
                    </p>
                  )}
                </Field>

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
                <input
                  id="lead-consent"
                  name="consent"
                  type="checkbox"
                  checked={values.consent}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={describedBy("consent")}
                  onChange={(event) => update("consent", event.target.checked)}
                />
                <label htmlFor="lead-consent">
                  Aceito ser contatado sobre a aula experimental, conforme a{" "}
                  <button type="button" className="inline-link" onClick={onOpenPrivacy}>
                    política de privacidade
                  </button>
                  .
                </label>
              </div>
              {errors.consent && (
                <p className="field__error" id="lead-consent-error">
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
                className="button button--primary button--block button--lg"
                disabled={status === "sending"}
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={18} className="spin" aria-hidden="true" />
                    Enviando
                  </>
                ) : (
                  "Agendar aula grátis"
                )}
              </button>

              <p className="lead__fine">
                Demonstração: o formulário valida os dados, mas não envia nem armazena nada.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
