export function TestimonialCard({ quote, initial, name, meta }) {
  return (
    <figure className="quote-card">
      <span className="quote-mark" aria-hidden="true">“</span>
      <blockquote>{quote}</blockquote>
      <figcaption className="person">
        <b>{initial}</b>
        <span><strong>{name}</strong><small>{meta}</small></span>
      </figcaption>
    </figure>
  );
}