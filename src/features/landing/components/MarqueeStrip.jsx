const practices = ["Numerology", "Past Life Regression Therapy","Energy Healing", "Sound Therapy", "Dance Therapy","Chakra Healing","Manifestation","Switch Words","Guided Manifestation", "Guided Meditation","Switch Codes","GenZ Solace","Sigil","Colours"];

export function MarqueeStrip() {
  return (
    <div className="marquee" role="region" aria-label="Bimba wellness practices">
      <div className="marquee-track">
        {Array.from({ length: 5 }, (_, group) => (
          <div className="marquee-group" aria-hidden={group > 0} key={group}>
            {practices.map((practice) => (
              <span className="marquee-item" key={practice}>
                {practice}
                <i aria-hidden="true">✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
