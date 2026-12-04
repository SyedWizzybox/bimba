import { Container } from "@/components/atoms/Container";
import { NumerologyCalculator } from "@/features/numerology/components/NumerologyCalculator";

export function NumerologySection() {
  return (
    <section id="numerology" className="section numerology-section">
      <Container><NumerologyCalculator /></Container>
    </section>
  );
}