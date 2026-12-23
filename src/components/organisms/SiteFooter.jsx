import { FaEnvelope, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { Container } from "@/components/atoms/Container";
import { whatsappUrl } from "@/utils/whatsapp";
import brandLogo from "../../assets/brand logo.png";

export function SiteFooter() {
  const instagramUrl = import.meta.env.VITE_INSTA_URL;

  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid grid grid-cols-3 gap-10 pb-12">
          <div className="footer-brand">
            <a className="brand brand-logo" href="#top" aria-label="Bimba Wellness and Healing home">
            <img src={brandLogo} alt="" />
            <span className="center-type">HOLISTIC CENTRE</span>
          </a>
            <p>Wellness &amp; Healing Center. Sound healing and numerology for a clearer, calmer you.</p>
          </div>
          <div className="footer-column">
            <b>VISIT</b>
            <p>52, 1st Main Rd, Venkateshwara Layout, Near BCC Layout, Chandra Layout, Vijayanagar, Bengaluru, Karnataka 560040<br /> 
            Mobile: 9606851492 <br />
            Monday–Friday: 9:00 AM–8:00 PM <br /> Saturday: 9:00 AM–3:00 PM <br /> Sunday: Holiday</p>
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
              <a href="bimbahealingcenter@gmail.com">
                <FaEnvelope size={24} aria-hidden="true" className="email"/>
                <span>bimbahealingcenter@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Bimba Wellness &amp; Healing Center</div>
      </Container>
    </footer>
  );
}