import { Link } from "react-router-dom";

export function ServiceCard({ item }) {
  return (
    <Link className="service-card tile" to={`/services/${item.slug}`}>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <div className="card-bottom">
        <div className="service-card-details">
          <span>{item.duration}</span>
          {item.price && (
            <span className="service-price" aria-label={`Price: ${item.price} Indian rupees`}>
              <span aria-hidden="true">₹</span> {item.price}
            </span>
          )}
        </div>
        <span aria-hidden="true">Explore service →</span>
      </div>
    </Link>
  );
}