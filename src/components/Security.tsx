import {
  ArrowUpRight,
  BotOff,
  Code2,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  Server,
  ShieldCheck,
  ShieldEllipsis,
} from "lucide-react";
import { Reveal, SectionHeading } from "./ui";

const PILLARS = [
  {
    icon: Fingerprint,
    title: "LGPD by design",
    text: "Peso, altura, e-mail e telefone não são gravados no navegador. Os cálculos existem só em memória e o contato serve apenas para confirmar sua visita.",
    tag: "Minimização de dados",
  },
  {
    icon: Server,
    title: "Preço à prova de inspeção",
    text: "O botão de checkout envia apenas planId e cycleId. Total, desconto e cobrança são calculados no servidor a partir do catálogo oficial.",
    tag: "Integridade de preço",
  },
  {
    icon: Code2,
    title: "Texto nunca vira código",
    text: "Entradas são validadas e renderizadas como textContent. Não usamos innerHTML nem dangerouslySetInnerHTML — o vetor clássico de XSS fica fechado.",
    tag: "Anti-XSS",
  },
  {
    icon: BotOff,
    title: "Anti-bot + CSP",
    text: "Content-Security-Policy restritiva, honeypot invisível, tempo mínimo de envio e desafio aritmético. Nenhuma chave de API vive no código cliente.",
    tag: "Proteção de formulário",
  },
];

export function Security({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  return (
    <section id="seguranca" className="section section--security">
      <div className="shell">
        <SectionHeading
          eyebrow="Segurança & privacidade"
          title={
            <>
              Seu treino é público.
              <br />
              <span className="text-volt">Seus dados, não.</span>
            </>
          }
          copy={
            <>
              <p>
                Performance exige confiança. A IronFit trata segurança como parte do produto — não
                como letra miúda no rodapé ou promessa de slide.
              </p>
              <p className="section-head__signature mono">
                <LockKeyhole size={13} aria-hidden="true" /> Privacidade por padrão, em cada fluxo
              </p>
            </>
          }
        />

        <div className="security-grid">
          <div className="security-pillars">
            {PILLARS.map(({ icon: Icon, title, text, tag }, index) => (
              <Reveal key={title} delay={index * 70}>
                <article className="security-card">
                  <span className="security-card__num mono">0{index + 1}</span>
                  <span className="icon-tile">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <span className="security-card__tag mono">
                      <ShieldCheck size={12} aria-hidden="true" /> {tag}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="security-console-wrap" delay={120}>
            <div className="security-console">
              <div className="console-bar">
                <span className="console-bar__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <p className="mono">ironfit / checkout-seguro</p>
                <span className="console-bar__status mono">
                  <span className="pulse-dot" aria-hidden="true" /> CSP ativo
                </span>
              </div>

              <div className="console-body">
                <p className="console-comment mono">// o cliente envia apenas a intenção</p>
                <p className="console-line">
                  <span className="c-method">POST</span>
                  <span className="c-path">/api/checkout</span>
                  <span className="c-dim">HTTP/2</span>
                </p>
                <pre className="console-code">
                  <code>{`{
  "planId": "iron-pro",
  "cycleId": "annual"
}`}</code>
                </pre>
                <p className="console-line console-line--never">
                  <span className="c-never">✕</span>
                  <span className="c-dim">"price"</span>
                  <span className="c-never">nunca enviado pelo cliente</span>
                </p>
                <div className="console-divider" />
                <p className="console-line">
                  <span className="c-ok">200 OK</span>
                  <span className="c-dim">catálogo oficial consultado</span>
                </p>
                <pre className="console-code console-code--response">
                  <code>{`{
  "total": 1788,
  "currency": "BRL",
  "signature": "srv_4f…9a"
}`}</code>
                </pre>

                <ul className="console-badges mono">
                  <li>
                    <ShieldCheck size={12} aria-hidden="true" /> CSP
                  </li>
                  <li>
                    <KeyRound size={12} aria-hidden="true" /> Secrets no servidor
                  </li>
                  <li>
                    <LockKeyhole size={12} aria-hidden="true" /> TLS 1.3
                  </li>
                  <li>
                    <ShieldEllipsis size={12} aria-hidden="true" /> LGPD
                  </li>
                </ul>

                <p className="console-foot mono">
                  <LockKeyhole size={13} aria-hidden="true" />
                  Nenhuma chave, segredo ou preço confiável neste bundle.
                </p>
              </div>
            </div>

            <div className="security-cta">
              <div>
                <strong>Transparência de verdade.</strong>
                <span>Veja como tratamos seus dados e seus direitos.</span>
              </div>
              <button type="button" className="btn btn-ghost btn--sm" onClick={onOpenPrivacy}>
                Política de privacidade
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
