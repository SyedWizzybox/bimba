const practices = ["Singing bowls", "Gong baths", "Chakra tuning", "Life path readings", "Name numerology"];

export function MarqueeStrip() {
  return (
    <div className="marquee">
      <div className="container">
        {practices.map((practice, index) => (
          <span className="marquee-item" key={practice}>
            {index > 0 && <i aria-hidden="true">✦</i>}
            {practice}
          </span>
        ))}
      </div>
    </div>
  );
}
