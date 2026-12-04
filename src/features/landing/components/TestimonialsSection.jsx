import { Container } from "@/components/atoms/Container";
import { TestimonialCard } from "@/components/molecules/TestimonialCard";
const quotes=[['[Sample review] I walked in carrying weeks of tension and left feeling lighter than I have in years.','A','[Client name]','Sound Bath · [City]'],['[Sample review] My life path reading put words to things I had always felt about myself. Truly eye-opening.','R','[Client name]','Life Path Reading'],['[Sample review] Our team session was the calmest hour of the quarter. Everyone asked when we could do it again.','S','[Client name]','Corporate Circle']];
export function TestimonialsSection() {
  return (
    <section id="stories" className="section stories-section">
      <Container>
        <div className="center">
          <p className="eyebrow">STORIES OF RETURNING</p>
          <h2>Words from our circle</h2>
        </div>
        <div className="quotes-grid">
          {quotes.map(([quote, initial, name, meta]) => (
            <TestimonialCard key={meta} quote={quote} initial={initial} name={name} meta={meta} />
          ))}
        </div>
      </Container>
    </section>
  );
}