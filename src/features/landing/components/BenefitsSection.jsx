import { Container } from "@/components/atoms/Container";
import { benefits } from "../data/content";
import clientResting from "../../../assets/Client Resting.jpg"

export function BenefitsSection() {
  return (
    <section className="section benefits-section">
      <Container className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-16">
        <div className="benefit-image" aria-label="Illustration of sound waves and energy centers">
          {/* <svg viewBox="0 0 400 400" aria-hidden="true">
            <g className="benefit-waves">
              <path d="M0 200 Q25 120 50 200 T100 200 T150 200 T200 200 T250 200 T300 200 T350 200 T400 200" />
              <path d="M0 200 Q25 150 50 200 T100 200 T150 200 T200 200 T250 200 T300 200 T350 200 T400 200" />
              <path d="M0 200 Q25 175 50 200 T100 200 T150 200 T200 200 T250 200 T300 200 T350 200 T400 200" />
            </g>
            <g className="benefit-centers">
              <circle cx="200" cy="60" r="7" />
              <circle cx="200" cy="100" r="7" />
              <circle cx="200" cy="140" r="7" />
              <circle cx="200" cy="260" r="7" />
              <circle cx="200" cy="300" r="7" />
              <circle cx="200" cy="340" r="7" />
              <circle className="benefit-center" cx="200" cy="200" r="12" />
            </g>
          </svg> */}
          <img src={clientResting} alt="CLIENT RESTING DURING SOUND BATH" />
          {/* <span>[ PHOTO · CLIENT RESTING DURING SOUND BATH ]</span> */}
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