import { Check } from "lucide-react";
import { Button } from "@/components/atoms/Button";

export function PricingCard({ item }) {
  return (
    <article className={`price-card ${item.featured ? "featured" : ""}`}>
      {/* {item.featured && <span className="popular">MOST LOVED</span>} */}
      <h3>{item.title}</h3>
      <p>{item.subtitle}</p>
      <div className="price-block">
        <span className="price">{item.price}</span>
        <small>{item.duration}</small>
      </div>
      <ul>{item.features.map((feature) => <li key={feature}><Check size={18} />{feature}</li>)}</ul>
      <Button href="#book" variant={item.featured ? "gold" : "outline"}>{item.cta}</Button>
    </article>
  );
}