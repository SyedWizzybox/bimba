import { FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { Container } from "@/components/atoms/Container";

export function SiteFooter() {
  const instagramUrl = import.meta.env.VITE_INSTA_URL;
  const whatsappDigits = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const whatsappNumber = whatsappDigits.length === 10 ? `91${whatsappDigits}` : whatsappDigits;
  const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "";

  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid grid grid-cols-3 gap-10 pb-12">
          <div className="footer-brand">
            <a className="brand footer-brand-link" href="#top">
              <span className="brand-name">BIMBA</span>
              <span className="brand-subtitle">WELLNESS &amp; HEALING</span>
            </a>
            <p>Wellness &amp; Healing Center. Sound healing and numerology for a clearer, calmer you.</p>
          </div>
          <div className="footer-column">
            <b>VISIT</b>
            <p>52, 1st Main Rd, Venkateshwara Layout, Near BCC Layout, Chandra Layout, Vijayanagar, Bengaluru, Karnataka 560040<br />Monday–Friday: 6:00 PM–9:00 PM Saturday: 5:00 PM–10:00 PM</p>
          </div>
          <div className="footer-column">
            <b>CONNECT</b>
            <div className="footer-social-links">
              {instagramUrl && (
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                  <FaInstagram size={24} aria-hidden="true" className="instagram" />
                  <span>Instagram</span>
                </a>
              )}
              {whatsappUrl && (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp size={24} aria-hidden="true" className="whatsapp" />
                  <span>WhatsApp</span>
                </a>
              )}
              <a href="mailto:hello@bimba.example">hello@bimba.example</a>
            </div>
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Bimba Wellness &amp; Healing Center</div>
      </Container>
    </footer>
  );
}