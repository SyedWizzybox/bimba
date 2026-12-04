import { Container } from "@/components/atoms/Container";
import { Button } from "@/components/atoms/Button";
import { reasons } from "../data/content";

export function WhyBimbaSection() {
  return (
    <section id="why" className="section why-section">
      <Container>
        <div className="why-intro">
          <p className="eyebrow">WHY BIMBA</p>
          <h2>Why people <em>choose</em> to heal with us</h2>
          <p>Every session is shaped around you — your energy, your numbers, your intention. No scripts, no rush.</p>
          <Button href="#book">Begin your journey</Button>
        </div>
        <div className="reason-grid">
          {reasons.map(([title, desc], index) => (
            <article key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}