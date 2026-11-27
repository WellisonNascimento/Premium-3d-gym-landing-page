import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Calculator as CalculatorIcon,
  Flame,
  Info,
  LockKeyhole,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { formatDecimal } from "../lib/pricing";
import { parseSafeNumber } from "../lib/security";
import { cn } from "../utils/cn";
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
  goal: "cut" | "maintain" | "gain";
}

const ACTIVITY_LEVELS = [
  { value: "1.2", label: "Sedentário", hint: "Pouco ou nenhum exercício" },
  { value: "1.375", label: "Leve", hint: "1 a 3 treinos por semana" },
  { value: "1.55", label: "Moderado", hint: "3 a 5 treinos por semana" },
  { value: "1.725", label: "Alto", hint: "6 a 7 treinos por semana" },
  { value: "1.9", label: "Atleta", hint: "Treinos em dois períodos" },
] as const;

const GOALS = [
  { value: "cut", label: "Emagrecer" },
  { value: "maintain", label: "Manter" },
  { value: "gain", label: "Ganhar massa" },
] as const;

function classifyBmi(bmi: number): { label: string; tone: BmiTone } {
  if (bmi < 18.5) return { label: "Abaixo do peso", tone: "low" };
  if (bmi < 25) return { label: "Peso saudável", tone: "ok" };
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
  hint,
  maxLength = 6,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  maxLength?: number;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={cn("input-wrap", error && "has-error")}>
        <input
          id={id}
          name={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          maxLength={maxLength}
          placeholder="Ex.: 82,5"
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-help${error ? ` ${id}-error` : ""}`}
          onChange={(event) => onChange(event.target.value)}
        />
        <span className="input-unit">{unit}</span>
      </div>
      {error ? (
        <p className="field-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : (
        <p className="field-hint" id={`${id}-help`}>
          {hint ?? "Somente números"}
        </p>
      )}
    </div>
  );
}

export function Calculator({ onFreeTrial }: { onFreeTrial: () => void }) {
  const [mode, setMode] = useState<Mode>("imc");

  const [imcForm, setImcForm] = useState({ weight: "", height: "" });
  const [imcErrors, setImcErrors] = useState<{ weight?: string; height?: string }>({});
  const [imcResult, setImcResult] = useState<ImcResult | null>(null);

  const [calForm, setCalForm] = useState({
    sex: "female" as "female" | "male",
    age: "",
    weight: "",
    height: "",
    activity: "1.55" as (typeof ACTIVITY_LEVELS)[number]["value"],
    goal: "maintain" as (typeof GOALS)[number]["value"],
  });
  const [calErrors, setCalErrors] = useState<{
    age?: string;
    weight?: string;
    height?: string;
  }>({});
  const [calResult, setCalResult] = useState<CalResult | null>(null);

  const resetImc = () => {
    setImcForm({ weight: "", height: "" });
    setImcErrors({});
    setImcResult(null);
  };

  const resetCal = () => {
    setCalForm((current) => ({ ...current, age: "", weight: "", height: "" }));
    setCalErrors({});
    setCalResult(null);
  };

  const handleImc = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const weight = parseSafeNumber(imcForm.weight);
    const heightCm = parseSafeNumber(imcForm.height);
    const nextErrors: typeof imcErrors = {};

    if (weight === null || !Number.isFinite(weight) || weight < 25 || weight > 300) {
      nextErrors.weight = "Informe um peso válido entre 25 e 300 kg.";
    }
    if (heightCm === null || !Number.isFinite(heightCm) || heightCm < 100 || heightCm > 250) {
      nextErrors.height = "Informe uma altura válida entre 100 e 250 cm.";
    }
    setImcErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || weight === null || heightCm === null) {
      setImcResult(null);
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    if (!Number.isFinite(bmi) || bmi <= 0) {
      setImcResult(null);
      return;
    }
    const classification = classifyBmi(bmi);
    setImcResult({
      bmi,
      label: classification.label,
      tone: classification.tone,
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
    const nextErrors: typeof calErrors = {};

    if (
      age === null ||
      !Number.isFinite(age) ||
      !Number.isInteger(age) ||
      age < 14 ||
      age > 99
    ) {
      nextErrors.age = "Informe uma idade inteira entre 14 e 99 anos.";
    }
    if (weight === null || !Number.isFinite(weight) || weight < 25 || weight > 300) {
      nextErrors.weight = "Informe um peso válido entre 25 e 300 kg.";
    }
    if (heightCm === null || !Number.isFinite(heightCm) || heightCm < 100 || heightCm > 250) {
      nextErrors.height = "Informe uma altura válida entre 100 e 250 cm.";
    }
    setCalErrors(nextErrors);
    if (
      Object.keys(nextErrors).length > 0 ||
      age === null ||
      weight === null ||
      heightCm === null ||
      !activity
    ) {
      setCalResult(null);
      return;
    }

    // Mifflin-St Jeor + fator de atividade. Processado somente em memória.
    const bmr = 10 * weight + 6.25 * heightCm - 5 * age + (calForm.sex === "male" ? 5 : -161);
    const maintenance = bmr * Number(activity.value);
    const target =
      calForm.goal === "cut" ? maintenance * 0.85 : calForm.goal === "gain" ? maintenance * 1.1 : maintenance;

    if (![bmr, maintenance, target].every((value) => Number.isFinite(value) && value > 0)) {
      setCalResult(null);
      return;
    }

    const protein = 1.8 * weight;
    const fat = (target * 0.25) / 9;
    const carbs = Math.max(0, (target - protein * 4 - fat * 9) / 4);

    setCalResult({
      bmr,
      maintenance,
      target,
      protein,
      fat,
      carbs,
      goal: calForm.goal,
    });
  };

  const goalLabel =
    calResult?.goal === "cut"
      ? "Déficit para emagrecer"
      : calResult?.goal === "gain"
        ? "Superávit para ganhar massa"
        : "Calorias de manutenção";

  const markerPosition = imcResult
    ? Math.min(98, Math.max(2, ((imcResult.bmi - 14) / (40 - 14)) * 100))
    : 0;

  const macroTotal = calResult
    ? calResult.protein * 4 + calResult.fat * 9 + calResult.carbs * 4
    : 1;

  return (
    <section id="ferramentas" className="section section--tools">
      <div className="shell">
        <SectionHeading
          eyebrow="Ferramentas IronFit"
          title={
            <>
              Conheça seus números.
              <br />
              <span className="text-volt">Direcione o treino.</span>
            </>
          }
          copy={
            <>
              <p>
                Ponto de partida não é sentença. Descubra seu IMC ou uma estimativa de gasto
                calórico diário e use isso para conversar com um coach — com dados, não com
                suposição.
              </p>
              <p className="section-head__signature mono">
                <LockKeyhole size={13} aria-hidden="true" /> Cálculo 100% local · nada é salvo
              </p>
            </>
          }
        />

        <div className="tool-panel">
          <div className="tool-tabs" role="tablist" aria-label="Ferramentas de cálculo">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "imc"}
              className={cn(mode === "imc" && "is-active")}
              onClick={() => setMode("imc")}
            >
              <Scale size={17} aria-hidden="true" />
              Calculadora de IMC
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "tdee"}
              className={cn(mode === "tdee" && "is-active")}
              onClick={() => setMode("tdee")}
            >
              <Flame size={17} aria-hidden="true" />
              Gasto calórico
            </button>
            <span className="tool-tabs__tag mono">
              <ShieldCheck size={13} aria-hidden="true" /> Privado por padrão
            </span>
          </div>

          <div className="tool-body">
            <div className="calc-form-wrap" key={mode}>
              <div className="calc-form-head">
                <span className="icon-tile">
                  {mode === "imc" ? (
                    <Scale size={18} aria-hidden="true" />
                  ) : (
                    <Flame size={18} aria-hidden="true" />
                  )}
                </span>
                <div>
                  <h3>{mode === "imc" ? "Qual é o seu IMC?" : "Quanto você gasta por dia?"}</h3>
                  <p>
                    {mode === "imc"
                      ? "Uma triagem rápida do seu índice de massa corporal."
                      : "Estimativa de gasto energético total com base no seu nível de atividade."}
                  </p>
                </div>
              </div>

              {mode === "imc" ? (
                <form onSubmit={handleImc} noValidate>
                  <div className="field-grid">
                    <NumberField
                      id="imc-weight"
                      label="Peso"
                      unit="kg"
                      value={imcForm.weight}
                      onChange={(weight) => setImcForm((current) => ({ ...current, weight }))}
                      error={imcErrors.weight}
                      hint="De 25 a 300 kg"
                    />
                    <NumberField
                      id="imc-height"
                      label="Altura"
                      unit="cm"
                      value={imcForm.height}
                      onChange={(height) => setImcForm((current) => ({ ...current, height }))}
                      error={imcErrors.height}
                      hint="De 100 a 250 cm"
                    />
                  </div>

                  <div className="calc-actions">
                    <button type="submit" className="btn btn-primary">
                      Calcular meu IMC
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                    <button type="button" className="btn btn-quiet" onClick={resetImc}>
                      <RotateCcw size={14} aria-hidden="true" /> Limpar
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleCalories} noValidate>
                  <div className="field-grid">
                    <div className="field field--full">
                      <span className="field-label" id="sex-label">
                        Sexo biológico
                      </span>
                      <div className="segmented" role="group" aria-labelledby="sex-label">
                        <button
                          type="button"
                          aria-pressed={calForm.sex === "female"}
                          className={cn(calForm.sex === "female" && "is-active")}
                          onClick={() => setCalForm((current) => ({ ...current, sex: "female" }))}
                        >
                          Feminino
                        </button>
                        <button
                          type="button"
                          aria-pressed={calForm.sex === "male"}
                          className={cn(calForm.sex === "male" && "is-active")}
                          onClick={() => setCalForm((current) => ({ ...current, sex: "male" }))}
                        >
                          Masculino
                        </button>
                      </div>
                      <p className="field-hint">Usado apenas na fórmula metabólica, em memória.</p>
                    </div>
                    <NumberField
                      id="cal-age"
                      label="Idade"
                      unit="anos"
                      value={calForm.age}
                      onChange={(age) => setCalForm((current) => ({ ...current, age }))}
                      error={calErrors.age}
                      hint="De 14 a 99 anos"
                      maxLength={2}
                    />
                    <NumberField
                      id="cal-weight"
                      label="Peso"
                      unit="kg"
                      value={calForm.weight}
                      onChange={(weight) => setCalForm((current) => ({ ...current, weight }))}
                      error={calErrors.weight}
                      hint="De 25 a 300 kg"
                    />
                    <NumberField
                      id="cal-height"
                      label="Altura"
                      unit="cm"
                      value={calForm.height}
                      onChange={(height) => setCalForm((current) => ({ ...current, height }))}
                      error={calErrors.height}
                      hint="De 100 a 250 cm"
                    />
                    <div className="field">
                      <label htmlFor="cal-activity">Nível de atividade</label>
                      <div className="select-wrap">
                        <select
                          id="cal-activity"
                          name="cal-activity"
                          value={calForm.activity}
                          onChange={(event) =>
                            setCalForm((current) => ({
                              ...current,
                              activity: event.target.value as (typeof ACTIVITY_LEVELS)[number]["value"],
                            }))
                          }
                        >
                          {ACTIVITY_LEVELS.map((level) => (
                            <option key={level.value} value={level.value}>
                              {level.label} — {level.hint}
                            </option>
                          ))}
                        </select>
                      </div>
                      <p className="field-hint">Considere uma semana típica.</p>
                    </div>
                    <div className="field field--full">
                      <span className="field-label" id="goal-label">
                        Seu objetivo hoje
                      </span>
                      <div className="segmented segmented--three" role="group" aria-labelledby="goal-label">
                        {GOALS.map((goal) => (
                          <button
                            key={goal.value}
                            type="button"
                            aria-pressed={calForm.goal === goal.value}
                            className={cn(calForm.goal === goal.value && "is-active")}
                            onClick={() => setCalForm((current) => ({ ...current, goal: goal.value }))}
                          >
                            {goal.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="calc-actions">
                    <button type="submit" className="btn btn-primary">
                      Calcular gasto diário
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                    <button type="button" className="btn btn-quiet" onClick={resetCal}>
                      <RotateCcw size={14} aria-hidden="true" /> Limpar
                    </button>
                  </div>
                </form>
              )}

              <p className="calc-form__privacy">
                <LockKeyhole size={13} aria-hidden="true" />
                Peso, altura e idade ficam apenas na memória desta aba. Não salvamos nada no
                navegador e não enviamos esses dados a servidores.
              </p>
            </div>

            <aside className="calc-result" aria-live="polite">
              <div className="calc-result__head">
                <p className="mono">
                  <Target size={13} aria-hidden="true" /> {mode === "imc" ? "Resultado IMC" : "Resultado energético"}
                </p>
                <span className="tag tag--outline">Estimativa</span>
              </div>

              {mode === "imc" ? (
                imcResult ? (
                  <div className="result-content">
                    <p className="result-eyebrow mono">Seu índice de massa corporal</p>
                    <div className="result-number">
                      <AnimatedNumber value={imcResult.bmi} decimals={1} />
                      <span>kg/m²</span>
                    </div>
                    <span className={cn("result-badge", `result-badge--${imcResult.tone}`)}>
                      <span className="dot" aria-hidden="true" />
                      {imcResult.label}
                    </span>

                    <div className="bmi-scale">
                      <div className="bmi-scale__bar" aria-hidden="true">
                        <span style={{ left: `${markerPosition}%` }} />
                      </div>
                      <div className="bmi-scale__labels mono">
                        <span>&lt; 18,5</span>
                        <span>18,5–24,9</span>
                        <span>25–29,9</span>
                        <span>30+</span>
                      </div>
                    </div>

                    <div className="result-info">
                      <div>
                        <p className="mono">Faixa de referência</p>
                        <strong>
                          {formatDecimal(imcResult.idealMin)} – {formatDecimal(imcResult.idealMax)} kg
                        </strong>
                        <span>para a sua altura</span>
                      </div>
                      <Scale size={22} aria-hidden="true" />
                    </div>

                    <p className="result-note">
                      <Info size={14} aria-hidden="true" /> O IMC é uma triagem, não um diagnóstico.
                      Composição corporal, histórico e performance importam mais do que um número
                      isolado.
                    </p>
                  </div>
                ) : (
                  <div className="result-empty">
                    <span className="result-empty__icon">
                      <CalculatorIcon size={26} aria-hidden="true" />
                    </span>
                    <p className="display">Seu ponto de partida</p>
                    <p>
                      Preencha peso e altura para ver seu IMC, a classificação e a faixa de peso de
                      referência.
                    </p>
                    <ul>
                      <li>
                        <Sparkles size={13} aria-hidden="true" /> Sem cadastro
                      </li>
                      <li>
                        <LockKeyhole size={13} aria-hidden="true" /> Nada é armazenado
                      </li>
                    </ul>
                  </div>
                )
              ) : calResult ? (
                <div className="result-content">
                  <p className="result-eyebrow mono">{goalLabel}</p>
                  <div className="result-number">
                    <AnimatedNumber value={calResult.target} />
                    <span>kcal / dia</span>
                  </div>

                  <div className="result-mini-grid">
                    <div>
                      <span className="mono">Metabolismo basal</span>
                      <strong>
                        <AnimatedNumber value={calResult.bmr} /> kcal
                      </strong>
                    </div>
                    <div>
                      <span className="mono">Manutenção</span>
                      <strong>
                        <AnimatedNumber value={calResult.maintenance} /> kcal
                      </strong>
                    </div>
                  </div>

                  <div className="macros">
                    <p className="mono">Distribuição sugerida de macros</p>
                    <div className="macro">
                      <div className="macro__head">
                        <span>Proteína</span>
                        <strong>{Math.round(calResult.protein)} g</strong>
                      </div>
                      <div className="macro__bar">
                        <span
                          className="macro__bar--protein"
                          style={{ width: `${Math.min(100, ((calResult.protein * 4) / macroTotal) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <div className="macro">
                      <div className="macro__head">
                        <span>Carboidrato</span>
                        <strong>{Math.round(calResult.carbs)} g</strong>
                      </div>
                      <div className="macro__bar">
                        <span
                          className="macro__bar--carbs"
                          style={{ width: `${Math.min(100, ((calResult.carbs * 4) / macroTotal) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <div className="macro">
                      <div className="macro__head">
                        <span>Gordura</span>
                        <strong>{Math.round(calResult.fat)} g</strong>
                      </div>
                      <div className="macro__bar">
                        <span
                          className="macro__bar--fat"
                          style={{ width: `${Math.min(100, ((calResult.fat * 9) / macroTotal) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <p className="result-note">
                    <Info size={14} aria-hidden="true" /> Estimativa pela equação Mifflin–St Jeor.
                    Não substitui avaliação nutricional individual.
                  </p>
                </div>
              ) : (
                <div className="result-empty">
                  <span className="result-empty__icon">
                    <Flame size={26} aria-hidden="true" />
                  </span>
                  <p className="display">Energia com intenção</p>
                  <p>
                    Informe seus dados para estimar o gasto diário, a manutenção e uma divisão
                    inicial de macronutrientes.
                  </p>
                  <ul>
                    <li>
                      <Zap size={13} aria-hidden="true" /> Resultado imediato
                    </li>
                    <li>
                      <LockKeyhole size={13} aria-hidden="true" /> Processamento local
                    </li>
                  </ul>
                </div>
              )}

              <button type="button" className="calc-result__cta" onClick={onFreeTrial}>
                Levar esses números para um coach
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
