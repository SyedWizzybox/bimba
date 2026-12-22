import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { services } from "@/features/landing/data/content";

export function ServiceDetailsPage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  return (
    <section className="section services-section service-detail-section">
      <Container>
        {service ? (
          <article className="service-detail-card">
            <Link className="services-back-link" to="/services">
              ← All services
            </Link>
            <p className="eyebrow">{service.type}</p>
            <h1>{service.title}</h1>
            <p className="service-detail-description">{service.description}</p>
            <p className="service-detail-duration">
              {service.duration}
              {service.price && (
                <span className="service-price" aria-label={`Price: ${service.price} Indian rupees`}>
                  {" · "}
                  <span aria-hidden="true">₹</span> {service.price}
                </span>
              )}
            </p>
            <Button>Enquire about this service</Button>
          </article>
        ) : (
          <div className="service-detail-card">
            <p className="eyebrow">SERVICE NOT FOUND</p>
            <h1>We couldn’t find that service.</h1>
            <p className="service-detail-description">
              Browse our services to find the right experience for you.
            </p>
            <Button to="/services">Browse services</Button>
          </div>
        )}
      </Container>
    </section>
  );
}
