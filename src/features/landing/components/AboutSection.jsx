import { Container } from "@/components/atoms/Container";

export function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <Container>
        <div className="about-art"><span>[ PORTRAIT OF THE HEALER ]</span></div>
        <div className="about-copy">
          <p className="eyebrow">MEET YOUR GUIDE</p>
          <h2>[Healer's Name]</h2>
          <p>Certified sound therapist and numerologist. [Add a short personal story — how the practice began, the moment sound or numbers changed your own life, and who you love to work with.]</p>
          <p>Sessions are held at the Bimba studio in [CITY] and online across time zones.</p>
          <div className="credentials">
            <span>[Certification 1]</span><span>[Certification 2]</span><span>[Years] years of practice</span>
          </div>
        </div>
      </Container>
    </section>
  );
}