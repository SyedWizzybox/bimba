import { Check } from "lucide-react";
import { Button } from "@/components/atoms/Button";

export function PricingCard({ item }) {
  return (
    <article className={`price-card ${item.featured ? "featured" : ""}`}>
      <h3>{item.title}</h3>
      <div className="price-block">
        <span className="price" aria-label={`${item.price} Indian rupees`}>
          <span className="price-currency" aria-hidden="true">₹</span> {item.price}
        </span>
        <small>Duration: {item.duration}</small>
      </div>
      <ul>{item.features.map((feature) => <li key={feature}><Check size={18} />{feature}</li>)}</ul>
      <Button variant="gold">Book Now</Button>
    </article>
  );
}