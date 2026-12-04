import { Container } from "@/components/atoms/Container";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div>
            <a className="brand" href="#top">
              <span className="brand-name">BIMBA</span>
              <span className="brand-subtitle">WELLNESS &amp; HEALING</span>
            </a>
            <p>Wellness &amp; Healing Center. Sound healing and numerology for a clearer, calmer you.</p>
          </div>
          <div><b>VISIT</b><p>[Studio address]<br />[Opening hours]</p></div>
          <div>
            <b>CONNECT</b>
            <p><a href="#book">Instagram</a><br /><a href="#book">WhatsApp</a><br /><a href="mailto:hello@bimba.example">[Email]</a></p>
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Bimba Wellness &amp; Healing Center</div>
      </Container>
    </footer>
  );
}