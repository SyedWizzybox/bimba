import { Container } from "@/components/atoms/Container";
import { ServiceCard } from "@/components/molecules/ServiceCard";
import { services } from "../data/content";

export function ServicesSection() {
  return (
    <section id="services" className="section services-section">
      <Container>
        <div className="services-heading flex items-end justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow">WAYS TO HEAL</p>
            <h2>Six doorways to <em>stillness</em></h2>
          </div>
          <p>Choose a single session, a guided journey, or combine sound and numerology for a complete reading of body and self.</p>
        </div>
        <div className="service-grid grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          {services.map((item) => <ServiceCard key={item.number} item={item} />)}
        </div>
      </Container>
    </section>
  );
}