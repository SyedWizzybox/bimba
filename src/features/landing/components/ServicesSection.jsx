import { Container } from "@/components/atoms/Container";
import { ServiceCard } from "@/components/molecules/ServiceCard";
import { services } from "../data/content";

export function ServicesSection() {
  return (
    <section id="services" className="section services-section">
      <Container>
        <div className="services-heading">
          <div>
            <p className="eyebrow">WAYS TO HEAL</p>
            <h2>Six doorways to <em>stillness</em></h2>
          </div>
          <p>Choose a single session, a guided journey, or combine sound and numerology for a complete reading of body and self.</p>
        </div>
        <div className="service-grid">
          {services.map((item) => <ServiceCard key={item.number} item={item} />)}
        </div>
      </Container>
    </section>
  );
}