/**
 * Camada de validação e segurança do cliente (defense in depth).
 *
 * Regras aplicadas nesta landing page:
 * 1. Todo número passa por parse estrito + Number.isFinite.
 * 2. Nenhum campo é inserido como HTML. Em React, todo texto é renderizado
 *    como nó de texto (equivalente a textContent); não usamos innerHTML nem
 *    dangerouslySetInnerHTML em nenhum ponto do projeto.
 * 3. Nenhum dado corporal/contato é gravado em localStorage, sessionStorage,
 *    IndexedDB ou cookies.
 * 4. Validação no cliente é somente UX. O backend DEVE repetir todas as regras,
 *    incluindo anti-bot, rate limit e integridade de preços.
 */

const CONTROL_CHARS = /[\u0000-\u001F\u007F]+/g;
const DECIMAL_INPUT = /^\d{1,3}(?:[.,]\d{1,2})?$/;

/**
 * Normaliza um texto vindo do usuário antes de exibi-lo.
 * Não "escapa HTML": a saída nunca é injetada como markup, apenas como
 * textContent via JSX. Também remove caracteres de controle.
 */
export function sanitizeText(raw: string, maxLength = 120): string {
  return raw
    .replace(CONTROL_CHARS, " ")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, Math.max(0, maxLength));
}

/**
 * Aceita apenas números decimais simples em formato pt-BR (ex.: 82,5).
 * Bloqueia notação científica, sinais, "Infinity", "NaN", HTML e strings vazias.
 */
export function parseSafeNumber(raw: string): number | null {
  const value = raw.trim().replace(/\s/g, "");
  if (!value || !DECIMAL_INPUT.test(value)) return null;
  const parsed = Number(value.replace(",", "."));
  if (!Number.isFinite(parsed)) return null;
  return parsed;
}

export function digitsOnly(raw: string): string {
  return raw.replace(/\D/g, "");
}

export function formatPhoneInput(raw: string): string {
  const digits = digitsOnly(raw).slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function isValidName(raw: string): boolean {
  const value = sanitizeText(raw, 80);
  return /^[\p{L}\p{M}][\p{L}\p{M}' .-]{1,79}$/u.test(value);
}

export function isValidEmail(raw: string): boolean {
  const value = sanitizeText(raw, 254).toLowerCase();
  return (
    value.length <= 254 &&
    /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9-]{1,190}(?:\.[a-z0-9-]{1,63})+$/.test(
      value,
    )
  );
}

export function isValidBrazilianPhone(raw: string): boolean {
  const digits = digitsOnly(raw);
  if (digits.length !== 10 && digits.length !== 11) return false;
  const ddd = Number(digits.slice(0, 2));
  if (!Number.isFinite(ddd) || ddd < 11 || ddd > 99) return false;
  return !/^(\d)\1+$/.test(digits);
}

export interface Challenge {
  a: number;
  b: number;
  id: string;
}

/** Desafio anti-bot leve. O backend deve aplicar rate limit e verificação real. */
export function createChallenge(): Challenge {
  const random = (min: number, max: number) => {
    const range = max - min + 1;
    if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
      const buffer = new Uint32Array(1);
      crypto.getRandomValues(buffer);
      return min + (buffer[0] % range);
    }
    return min + Math.floor(Math.random() * range);
  };
  const a = random(2, 9);
  const b = random(2, 9);
  return { a, b, id: `${a}-${b}` };
}

export function isValidChallengeAnswer(raw: string, challenge: Challenge): boolean {
  if (!/^\d{1,2}$/.test(raw.trim())) return false;
  const answer = Number(raw.trim());
  if (!Number.isFinite(answer)) return false;
  return answer === challenge.a + challenge.b;
}

export function makeProtocol(): string {
  let suffix = "";
  if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
    const buffer = new Uint32Array(2);
    crypto.getRandomValues(buffer);
    suffix = Array.from(buffer)
      .map((n) => n.toString(16).padStart(8, "0"))
      .join("")
      .slice(0, 8)
      .toUpperCase();
  } else {
    suffix = Date.now().toString(36).slice(-8).toUpperCase();
  }
  return `IF-${suffix}`;
}

/**
 * Texto não confiável só pode chegar ao DOM como textContent.
 * Este componente existe para tornar essa regra explícita.
 */
export function cleanFirstName(raw: string): string {
  const [first = ""] = sanitizeText(raw, 80).split(" ");
  return first.slice(0, 40);
}
