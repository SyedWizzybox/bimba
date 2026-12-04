import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/atoms/Container";
import { Button } from "@/components/atoms/Button";
const links = [
  ["Services", "#services"],
  ["Numerology", "#numerology"],
  ["Packages", "#pricing"],
  ["Events", "#events"],
  ["FAQ", "#faq"],
  ["Why Bimba", "#why"],
  ["About", "#about"],
];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Container>
        <div className="nav-wrap">
          <a className="brand" href="#top" aria-label="Bimba Wellness and Healing home">
            <svg className="brand-mark" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
              <circle cx="22" cy="22" r="20" />
              <circle cx="22" cy="22" r="13" />
              <circle className="brand-mark-center" cx="22" cy="22" r="4" />
            </svg>
            <span className="brand-name">BIMBA</span>
            <span className="brand-subtitle">WELLNESS & HEALING</span>
          </a>
          <nav className={open ? "nav-links show" : "nav-links"}>
            {links.map(([label, url]) => (
              <a key={label} href={url} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-action">
            <Button href="#book">Book a session</Button>
          </div>
          <button
            className="menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </Container>
    </header>
  );
}
