import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { CONTACT, NAV_LINKS } from "../data/site";
import { cx } from "../utils/cx";
import { Logo } from "./ui";

export function Header({ onFreeTrial }: { onFreeTrial: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    // React ignora setState com o mesmo valor: só re-renderiza ao cruzar o limite.
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.classList.add("is-locked");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 960) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.classList.remove("is-locked");
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const handleTrial = () => {
    setMenuOpen(false);
    onFreeTrial();
  };

  return (
    <header className={cx("site-header", scrolled && "is-scrolled", menuOpen && "is-open")}>
      <div className="shell site-header__bar">
        <Logo />

        <nav className="site-nav" aria-label="Principal">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={cx("site-nav__link", isActive && "is-active")}
                aria-current={isActive ? "location" : undefined}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <a className="site-header__phone" href={CONTACT.phoneHref}>
            <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </a>
          <button type="button" className="button button--primary button--sm site-header__cta" onClick={handleTrial}>
            Agendar aula grátis
          </button>
          <button
            type="button"
            className="icon-button site-header__toggle"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!menuOpen}>
        <nav className="shell mobile-menu__nav" aria-label="Menu">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="shell mobile-menu__foot">
          <button type="button" className="button button--primary button--block" onClick={handleTrial}>
            Agendar aula grátis
          </button>
          <a className="mobile-menu__phone" href={CONTACT.phoneHref}>
            <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
