import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { ServiceCard } from "@/components/molecules/ServiceCard";
import { services } from "../data/content";

export function ServicesSection() {
  const featuredServices = services.slice(0, 6);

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
        <div className="service-grid grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-7">
          {featuredServices.map((item) => <ServiceCard key={item.slug} item={item} />)}
        </div>
        {services.length > featuredServices.length && (
          <div className="services-more">
            <Button to="/services" variant="outline">
              Load more services <span aria-hidden="true">→</span>
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}