import { CONTACT, MODALITIES, NAV_LINKS, PLANS } from "../data/site";
import { Logo } from "./ui";

export function Footer({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo onDark />
            <p>Academia com método, coach na sala e 24 unidades no Brasil.</p>
          </div>

          <nav className="site-footer__nav" aria-label="Rodapé">
            <div>
              <h2 className="site-footer__title">Site</h2>
              <ul>
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="site-footer__title">Modalidades</h2>
              <ul>
                {MODALITIES.map((modality) => (
                  <li key={modality.id}>
                    <a href="#modalidades">{modality.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="site-footer__title">Planos</h2>
              <ul>
                {PLANS.map((plan) => (
                  <li key={plan.id}>
                    <a href="#planos">{plan.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="site-footer__title">Atendimento</h2>
              <ul>
                <li>
                  <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </li>
                <li>{CONTACT.hours}</li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} IronFit Club</p>
          <p>{CONTACT.address}</p>
          <button type="button" className="inline-link" onClick={onOpenPrivacy}>
            Política de privacidade
          </button>
        </div>
        <p className="site-footer__demo">
          Projeto demonstrativo. Marca fictícia e fotos ilustrativas do Pexels.
        </p>
      </div>
    </footer>
  );
}
