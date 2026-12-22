import { Link } from "react-router-dom";
import { Container } from "@/components/atoms/Container";
import { ServiceCard } from "@/components/molecules/ServiceCard";
import { services } from "@/features/landing/data/content";

export function ServicesPage() {
  const remainingServices = services.slice(6);

  return (
    <section className="section services-section services-list-page">
      <Container>
        <div className="services-heading">
          <div>
            <p className="eyebrow">MORE WAYS TO HEAL</p>
            <h1>Explore our <em>services</em></h1>
          </div>
          <p>Discover more ways to support your wellbeing and personal growth.</p>
        </div>
        <div className="service-grid grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-7">
          {remainingServices.map((item) => (
            <ServiceCard key={item.slug} item={item} />
          ))}
        </div>
        <Link className="services-back-link" to="/#services">
          ← Back to featured services
        </Link>
      </Container>
    </section>
  );
}
