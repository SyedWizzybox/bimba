import { Container } from "@/components/atoms/Container";
import { benefits } from "../data/content";
import clientResting from "../../../assets/Client Resting.jpg"

export function BenefitsSection() {
  return (
    <section className="section benefits-section">
      <Container className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-16">
        <div className="benefit-image" aria-label="Illustration of sound waves and energy centers">
          <img src={clientResting} alt="CLIENT RESTING DURING SOUND BATH" />
        </div>
        <div className="benefit-content">
          <p className="eyebrow">WHY SOUND, WHY NUMBERS</p>
          <h2>What you may feel after a session</h2>
          <div className="benefit-grid">
            {benefits.map(([title, desc]) => (
              <div className="benefit-item" key={title}>
                <svg className="benefit-icon" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
                  <circle cx="14" cy="14" r="12" />
                  <circle className="benefit-icon-center" cx="14" cy="14" r="4" />
                </svg>
                <div><h3>{title}</h3><p>{desc}</p></div>
              </div>
            ))}
          </div>
          <small className="disclaimer">Sound healing and numerology are complementary practices and are not a substitute for medical or psychological care.</small>
        </div>
      </Container>
    </section>
  );
}