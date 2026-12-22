import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/atoms/Container";
import { Button } from "@/components/atoms/Button";
import brandLogo from "../../assets/brand logo.png";

const links = [
  ["Services", "/#services"],
  ["Numerology", "/#numerology"],
  ["Packages", "/#pricing"],
  ["Events", "/#events"],
  ["FAQ", "/#faq"],
  ["Why Bimba", "/#why"],
  ["About", "/#about"],
];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Container>
        <div className="nav-wrap">
          <Link className="brand brand-logo" to="/#top" aria-label="Bimba Wellness and Healing home">
            <img src={brandLogo} alt="" />
            <span className="center-type">HOLISTIC CENTRE</span>
            {/* <span className="tagline">HEAL. REALIGN. AWAKEN.</span> */}
          </Link>
          <nav className={open ? "nav-links show" : "nav-links"}>
            {links.map(([label, url]) => (
              <Link key={label} to={url} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="nav-action">
            <Button>Book a session</Button>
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
