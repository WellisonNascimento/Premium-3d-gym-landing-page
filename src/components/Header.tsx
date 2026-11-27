import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { NAV_LINKS } from "../data/site";
import { cn } from "../utils/cn";
import { Logo } from "./ui";

export function Header({ onFreeTrial }: { onFreeTrial: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(top > 24);
      setProgress(height > 0 ? Math.min(100, (top / height) * 100) : 0);
    };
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
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleTrial = () => {
    setMenuOpen(false);
    onFreeTrial();
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <header className={cn("site-header", scrolled && "is-scrolled")}>
        <div className="offer-bar">
          <div className="shell offer-bar__inner">
            <p>
              <span className="offer-bar__dot" aria-hidden="true" />
              Matrícula zero + aula experimental grátis
            </p>
            <p className="mono offer-bar__meta">
              <span>Vagas limitadas por unidade</span>
              <span className="offer-bar__sep" aria-hidden="true">
                /
              </span>
              <span className="offer-bar__secure">
                <ShieldCheck size={13} aria-hidden="true" /> Ambiente seguro
              </span>
            </p>
          </div>
        </div>

        <div className="nav-bar">
          <div className="shell nav-bar__inner">
            <Logo />

            <nav className="nav-desktop" aria-label="Navegação principal">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn("nav-link", active === link.href.slice(1) && "is-active")}
                  aria-current={active === link.href.slice(1) ? "true" : undefined}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="nav-actions">
              <a className="nav-phone" href="tel:+551140028922">
                <Phone size={14} aria-hidden="true" /> 11 4002-8922
              </a>
              <button type="button" className="btn btn-primary btn--sm" onClick={handleTrial}>
                Aula grátis
                <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="nav-mobile-toggle"
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        <div id="mobile-nav" className={cn("mobile-menu", menuOpen && "is-open")} hidden={!menuOpen}>
          <nav className="mobile-menu__links" aria-label="Navegação mobile">
            {NAV_LINKS.map((link, index) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                <span className="mono">0{index + 1}</span>
                {link.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="mobile-menu__foot">
            <p>
              <MapPin size={15} aria-hidden="true" /> 24 unidades no Brasil
            </p>
            <button type="button" className="btn btn-primary btn--block" onClick={handleTrial}>
              Quero minha aula grátis
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
            <p className="mobile-menu__secure">
              <ShieldCheck size={13} aria-hidden="true" /> Seus dados não são armazenados neste navegador.
            </p>
          </div>
        </div>
      </header>
    </>
  );
}
