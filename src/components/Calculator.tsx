import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Info } from "lucide-react";
import { formatDecimal } from "../lib/pricing";
import { parseSafeNumber } from "../lib/security";
import { cx } from "../utils/cx";
import { AnimatedNumber, SectionHeading } from "./ui";

type Mode = "imc" | "tdee";
type BmiTone = "low" | "ok" | "warn" | "high";

interface ImcResult {
  bmi: number;
  label: string;
  tone: BmiTone;
  idealMin: number;
  idealMax: number;
}

interface CalResult {
  bmr: number;
  maintenance: number;
  target: number;
  protein: number;
  fat: number;
  carbs: number;
  goal: Goal;
}

const MODES: { id: Mode; label: string }[] = [
  { id: "imc", label: "IMC" },
  { id: "tdee", label: "Gasto calórico" },
];

const ACTIVITY_LEVELS = [
  { value: "1.2", label: "Sedentário: pouco ou nenhum exercício" },
  { value: "1.375", label: "Leve: 1 a 3 treinos por semana" },
  { value: "1.55", label: "Moderado: 3 a 5 treinos por semana" },
  { value: "1.725", label: "Alto: 6 a 7 treinos por semana" },
  { value: "1.9", label: "Atleta: treinos em dois períodos" },
] as const;
type Activity = (typeof ACTIVITY_LEVELS)[number]["value"];

const GOALS = [
  { value: "cut", label: "Emagrecer", result: "Calorias para emagrecer" },
  { value: "maintain", label: "Manter", result: "Calorias para manter o peso" },
  { value: "gain", label: "Ganhar massa", result: "Calorias para ganhar massa" },
] as const;
type Goal = (typeof GOALS)[number]["value"];

const RANGES = {
  weight: { min: 25, max: 300, error: "Informe um peso entre 25 e 300 kg." },
  height: { min: 100, max: 250, error: "Informe uma altura entre 100 e 250 cm." },
  age: { min: 14, max: 99, error: "Informe uma idade entre 14 e 99 anos, sem casas decimais." },
};

function inRange(value: number | null, key: keyof typeof RANGES): value is number {
  return value !== null && Number.isFinite(value) && value >= RANGES[key].min && value <= RANGES[key].max;
}

function classifyBmi(bmi: number): { label: string; tone: BmiTone } {
  if (bmi < 18.5) return { label: "Abaixo do peso", tone: "low" };
  if (bmi < 25) return { label: "Peso adequado", tone: "ok" };
  if (bmi < 30) return { label: "Sobrepeso", tone: "warn" };
  return { label: "Obesidade", tone: "high" };
}

function NumberField({
  id,
  label,
  unit,
  value,
  onChange,
  error,
  placeholder,
  maxLength = 6,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder: string;
  maxLength?: number;
}) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div className={cx("field__control field__control--unit", error && "has-error")}>
        <input
          id={id}
          name={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
        <span className="field__unit" aria-hidden="true">
          {unit}
        </span>
      </div>
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function Calculator({ onFreeTrial }: { onFreeTrial: () => void }) {
  const [mode, setMode] = useState<Mode>("imc");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [imcForm, setImcForm] = useState({ weight: "", height: "" });
  const [imcErrors, setImcErrors] = useState<{ weight?: string; height?: string }>({});
  const [imcResult, setImcResult] = useState<ImcResult | null>(null);

  const [calForm, setCalForm] = useState({
    sex: "female" as "female" | "male",
    age: "",
    weight: "",
    height: "",
    activity: "1.55" as Activity,
    goal: "maintain" as Goal,
  });
  const [calErrors, setCalErrors] = useState<{ age?: string; weight?: string; height?: string }>({});
  const [calResult, setCalResult] = useState<CalResult | null>(null);

  const handleTabKeys = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home" ? 0 : event.key === "End" ? MODES.length - 1 : (index + 1) % MODES.length;
    setMode(MODES[next].id);
    tabRefs.current[next]?.focus();
  };

  const handleImc = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const weight = parseSafeNumber(imcForm.weight);
    const heightCm = parseSafeNumber(imcForm.height);
    const nextErrors: typeof imcErrors = {};
    if (!inRange(weight, "weight")) nextErrors.weight = RANGES.weight.error;
    if (!inRange(heightCm, "height")) nextErrors.height = RANGES.height.error;
    setImcErrors(nextErrors);
    if (!inRange(weight, "weight") || !inRange(heightCm, "height")) {
      setImcResult(null);
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    if (!Number.isFinite(bmi) || bmi <= 0) {
      setImcResult(null);
      return;
    }
    setImcResult({
      bmi,
      ...classifyBmi(bmi),
      idealMin: 18.5 * heightM * heightM,
      idealMax: 24.9 * heightM * heightM,
    });
  };

  const handleCalories = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const age = parseSafeNumber(calForm.age);
    const weight = parseSafeNumber(calForm.weight);
    const heightCm = parseSafeNumber(calForm.height);
    const activity = ACTIVITY_LEVELS.find((level) => level.value === calForm.activity);
    const ageOk = inRange(age, "age") && Number.isInteger(age);

    const nextErrors: typeof calErrors = {};
    if (!ageOk) nextErrors.age = RANGES.age.error;
    if (!inRange(weight, "weight")) nextErrors.weight = RANGES.weight.error;
    if (!inRange(heightCm, "height")) nextErrors.height = RANGES.height.error;
    setCalErrors(nextErrors);
    if (!ageOk || age === null || !inRange(weight, "weight") || !inRange(heightCm, "height") || !activity) {
      setCalResult(null);
      return;
    }

    // Mifflin-St Jeor + fator de atividade. Processado somente em memória.
    const bmr = 10 * weight + 6.25 * heightCm - 5 * age + (calForm.sex === "male" ? 5 : -161);
    const maintenance = bmr * Number(activity.value);
    const factor = calForm.goal === "cut" ? 0.85 : calForm.goal === "gain" ? 1.1 : 1;
    const target = maintenance * factor;
    if (![bmr, maintenance, target].every((value) => Number.isFinite(value) && value > 0)) {
      setCalResult(null);
      return;
    }

    const protein = 1.8 * weight;
    const fat = (target * 0.25) / 9;
    const carbs = Math.max(0, (target - protein * 4 - fat * 9) / 4);
    setCalResult({ bmr, maintenance, target, protein, fat, carbs, goal: calForm.goal });
  };

  const markerPosition = imcResult
    ? Math.min(98, Math.max(2, ((imcResult.bmi - 15) / (40 - 15)) * 100))
    : 0;

  const macroTotal = calResult ? calResult.protein * 4 + calResult.fat * 9 + calResult.carbs * 4 : 1;
  const macros = calResult
    ? [
        { label: "Proteína", grams: calResult.protein, kcal: calResult.protein * 4 },
        { label: "Carboidrato", grams: calResult.carbs, kcal: calResult.carbs * 4 },
        { label: "Gordura", grams: calResult.fat, kcal: calResult.fat * 9 },
      ]
    : [];

  return (
    <section id="calculadora" className="section section--concrete" aria-labelledby="calculadora-title">
      <div className="shell">
        <SectionHeading id="calculadora-title" title="Calcule seu IMC e seu gasto diário." className="section-heading--split">
          <p>
            Uma referência para a primeira conversa com o coach. O cálculo acontece no seu navegador
            e nenhum dado é salvo ou enviado.
          </p>
        </SectionHeading>

        <div className="calc">
          <div className="calc__form">
            <div className="tabs" role="tablist" aria-label="Tipo de cálculo">
              {MODES.map((item, index) => (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`calc-tab-${item.id}`}
                  aria-selected={mode === item.id}
                  aria-controls={`calc-panel-${item.id}`}
                  tabIndex={mode === item.id ? 0 : -1}
                  className={cx("tabs__tab", mode === item.id && "is-active")}
                  onClick={() => setMode(item.id)}
                  onKeyDown={(event) => handleTabKeys(event, index)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {mode === "imc" ? (
              <form
                id="calc-panel-imc"
                role="tabpanel"
                aria-labelledby="calc-tab-imc"
                onSubmit={handleImc}
                noValidate
              >
                <div className="field-grid">
                  <NumberField
                    id="imc-weight"
                    label="Peso"
                    unit="kg"
                    placeholder="72,5"
                    value={imcForm.weight}
                    onChange={(weight) => setImcForm((current) => ({ ...current, weight }))}
                    error={imcErrors.weight}
                  />
                  <NumberField
                    id="imc-height"
                    label="Altura"
                    unit="cm"
                    placeholder="175"
                    value={imcForm.height}
                    onChange={(height) => setImcForm((current) => ({ ...current, height }))}
                    error={imcErrors.height}
                  />
                </div>
                <div className="calc__actions">
                  <button type="submit" className="button button--primary">
                    Calcular IMC
                  </button>
                  {imcResult && (
                    <button
                      type="button"
                      className="button button--ghost"
                      onClick={() => {
                        setImcForm({ weight: "", height: "" });
                        setImcErrors({});
                        setImcResult(null);
                      }}
                    >
                      Limpar
                    </button>
                  )}
                </div>
              </form>
            ) : (
              <form
                id="calc-panel-tdee"
                role="tabpanel"
                aria-labelledby="calc-tab-tdee"
                onSubmit={handleCalories}
                noValidate
              >
                <div className="field-grid">
                  <fieldset className="field field--full">
                    <legend className="field__label">Sexo biológico</legend>
                    <div className="segmented segmented--fill">
                      {(["female", "male"] as const).map((sex) => (
                        <button
                          key={sex}
                          type="button"
                          aria-pressed={calForm.sex === sex}
                          className={cx(calForm.sex === sex && "is-active")}
                          onClick={() => setCalForm((current) => ({ ...current, sex }))}
                        >
                          {sex === "female" ? "Feminino" : "Masculino"}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <NumberField
                    id="cal-age"
                    label="Idade"
                    unit="anos"
                    placeholder="32"
                    maxLength={2}
                    value={calForm.age}
                    onChange={(age) => setCalForm((current) => ({ ...current, age }))}
                    error={calErrors.age}
                  />
                  <NumberField
                    id="cal-weight"
                    label="Peso"
                    unit="kg"
                    placeholder="72,5"
                    value={calForm.weight}
                    onChange={(weight) => setCalForm((current) => ({ ...current, weight }))}
                    error={calErrors.weight}
                  />
                  <NumberField
                    id="cal-height"
                    label="Altura"
                    unit="cm"
                    placeholder="175"
                    value={calForm.height}
                    onChange={(height) => setCalForm((current) => ({ ...current, height }))}
                    error={calErrors.height}
                  />
                  <div className="field">
                    <label className="field__label" htmlFor="cal-activity">
                      Atividade na semana
                    </label>
                    <div className="field__control field__control--select">
                      <select
                        id="cal-activity"
                        name="cal-activity"
                        value={calForm.activity}
                        onChange={(event) =>
                          setCalForm((current) => ({ ...current, activity: event.target.value as Activity }))
                        }
                      >
                        {ACTIVITY_LEVELS.map((level) => (
                          <option key={level.value} value={level.value}>
                            {level.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <fieldset className="field field--full">
                    <legend className="field__label">Objetivo</legend>
                    <div className="segmented segmented--fill">
                      {GOALS.map((goal) => (
                        <button
                          key={goal.value}
                          type="button"
                          aria-pressed={calForm.goal === goal.value}
                          className={cx(calForm.goal === goal.value && "is-active")}
                          onClick={() => setCalForm((current) => ({ ...current, goal: goal.value }))}
                        >
                          {goal.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
                <div className="calc__actions">
                  <button type="submit" className="button button--primary">
                    Calcular gasto diário
                  </button>
                  {calResult && (
                    <button
                      type="button"
                      className="button button--ghost"
                      onClick={() => {
                        setCalForm((current) => ({ ...current, age: "", weight: "", height: "" }));
                        setCalErrors({});
                        setCalResult(null);
                      }}
                    >
                      Limpar
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          <div className="calc__result" aria-live="polite">
            {mode === "imc" && imcResult && (
              <>
                <p className="calc__label">Seu IMC</p>
                <p className="calc__number">
                  <AnimatedNumber value={imcResult.bmi} decimals={1} />
                  <span>kg/m²</span>
                </p>
                <p className={cx("bmi-badge", `bmi-badge--${imcResult.tone}`)}>{imcResult.label}</p>

                <div className="bmi-scale" aria-hidden="true">
                  <div className="bmi-scale__bar">
                    <span className="bmi-scale__marker" style={{ left: `${markerPosition}%` }} />
                  </div>
                  <div className="bmi-scale__labels">
                    <span>18,5</span>
                    <span>25</span>
                    <span>30</span>
                  </div>
                </div>

                <p className="calc__detail">
                  Para a sua altura, a faixa de peso adequado vai de{" "}
                  <strong>
                    {formatDecimal(imcResult.idealMin)} a {formatDecimal(imcResult.idealMax)} kg
                  </strong>
                  .
                </p>
              </>
            )}

            {mode === "tdee" && calResult && (
              <>
                <p className="calc__label">{GOALS.find((goal) => goal.value === calResult.goal)?.result}</p>
                <p className="calc__number">
                  <AnimatedNumber value={calResult.target} />
                  <span>kcal por dia</span>
                </p>

                <dl className="calc__pairs">
                  <div>
                    <dt>Metabolismo basal</dt>
                    <dd>
                      <AnimatedNumber value={calResult.bmr} /> kcal
                    </dd>
                  </div>
                  <div>
                    <dt>Manutenção</dt>
                    <dd>
                      <AnimatedNumber value={calResult.maintenance} /> kcal
                    </dd>
                  </div>
                </dl>

                <p className="calc__label calc__label--sub">Divisão sugerida de macronutrientes</p>
                <ul className="macros">
                  {macros.map((macro) => (
                    <li key={macro.label}>
                      <span>{macro.label}</span>
                      <strong>{Math.round(macro.grams)} g</strong>
                      <span className="macros__bar" aria-hidden="true">
                        <span style={{ width: `${Math.min(100, (macro.kcal / macroTotal) * 100)}%` }} />
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {((mode === "imc" && !imcResult) || (mode === "tdee" && !calResult)) && (
              <div className="calc__empty">
                <p className="h4">O resultado aparece aqui.</p>
                <p>
                  {mode === "imc"
                    ? "Preencha peso e altura para ver seu IMC e a faixa de peso adequado para a sua altura."
                    : "Preencha seus dados para estimar o gasto diário e uma divisão inicial de macronutrientes."}
                </p>
              </div>
            )}

            <p className="calc__note">
              <Info size={16} strokeWidth={1.75} aria-hidden="true" />
              {mode === "imc"
                ? "O IMC é uma triagem, não um diagnóstico. Composição corporal e histórico contam mais."
                : "Estimativa pela equação de Mifflin-St Jeor. Não substitui uma avaliação nutricional."}
            </p>

            <button type="button" className="text-link" onClick={onFreeTrial}>
              Levar esses números para um coach
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
