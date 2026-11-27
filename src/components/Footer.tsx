import {
  Briefcase,
  Camera,
  LockKeyhole,
  Mail,
  MapPin,
  Play,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "./ui";

const COLUMNS = [
  {
    title: "O clube",
    links: [
      { label: "Sobre a IronFit", href: "#clube" },
      { label: "Método IF·12", href: "#clube" },
      { label: "Nossas unidades", href: "#aula" },
      { label: "Trabalhe conosco", href: "#aula" },
    ],
  },
  {
    title: "Treinos",
    links: [
      { label: "Musculação", href: "#modalidades" },
      { label: "CrossTraining", href: "#modalidades" },
      { label: "Lutas", href: "#modalidades" },
      { label: "Recovery", href: "#modalidades" },
    ],
  },
  {
    title: "Planos",
    links: [
      { label: "Start", href: "#planos" },
      { label: "Iron Pro", href: "#planos" },
      { label: "Black VIP", href: "#planos" },
      { label: "Corporativo", href: "#aula" },
    ],
  },
];

export function Footer({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>
              Não é academia. É um padrão. Estrutura de elite, método e uma comunidade que não deixa
              ninguém desistir.
            </p>
            <ul className="footer-badges mono">
              <li>
                <ShieldCheck size={13} aria-hidden="true" /> LGPD
              </li>
              <li>
                <LockKeyhole size={13} aria-hidden="true" /> Dados não armazenados
              </li>
              <li>
                <ShieldCheck size={13} aria-hidden="true" /> CSP ativa
              </li>
            </ul>
            <div className="socials">
              <a href="#top" aria-label="Instagram da IronFit">
                <Camera size={17} aria-hidden="true" />
              </a>
              <a href="#top" aria-label="YouTube da IronFit">
                <Play size={17} aria-hidden="true" />
              </a>
              <a href="#top" aria-label="LinkedIn da IronFit">
                <Briefcase size={17} aria-hidden="true" />
              </a>
              <a href="mailto:contato@ironfitclub.com.br" aria-label="Enviar e-mail para a IronFit">
                <Mail size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Links do rodapé">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3>Ajuda</h3>
              <ul>
                <li>
                  <a href="tel:+551140028922">11 4002-8922</a>
                </li>
                <li>
                  <a href="mailto:contato@ironfitclub.com.br">Fale com a gente</a>
                </li>
                <li>
                  <button type="button" onClick={onOpenPrivacy}>
                    Privacidade
                  </button>
                </li>
                <li>
                  <a href="#planos">Cancelamento</a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <p className="footer-wordmark display" aria-hidden="true">
          Iron<span>Fit</span>
        </p>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} IronFit Club. Todos os direitos reservados.</p>
          <p className="footer-address mono">
            <MapPin size={13} aria-hidden="true" /> Av. Brigadeiro Faria Lima, 1.500 — São Paulo/SP ·
            CNPJ 00.000.000/0001-00
          </p>
          <div className="footer-legal">
            <button type="button" onClick={onOpenPrivacy}>
              Política de privacidade
            </button>
            <button type="button" onClick={onOpenPrivacy}>
              Preferências de dados
            </button>
            <a href="#seguranca">Segurança</a>
          </div>
        </div>
        <p className="footer-demo mono">
          Projeto demonstrativo de front-end · Nenhum dado é transmitido ou armazenado · Imagens
          ilustrativas
        </p>
      </div>
    </footer>
  );
}
