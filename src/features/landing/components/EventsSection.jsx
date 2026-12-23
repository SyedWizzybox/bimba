import { Container } from "@/components/atoms/Container";
import { EventCard } from "@/components/molecules/EventCard";
import { whatsappUrl } from "@/utils/whatsapp";
import { events } from "../data/content";

const learning = [
  ["LEVEL 1", "Sound Healing Foundations", "Learn to play singing bowls, hold a safe space and give your first sound bath.", "[X] days · Certificate"],
  ["BEGINNER", "Numerology Made Simple", "Calculate and read core numbers for yourself, family and friends.", "[X] weeks · Online"],
  ["PRIVATE", "Mentorship for Healers", "One-to-one guidance to start or grow your own healing practice.", "On request"],
];

export function EventsSection() {
  return (
    <section id="events" className="section events-section">
      <Container>
        <div className="events-layout grid grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)] gap-14">
          <div className="events-column">
            <p className="eyebrow">UPCOMING CIRCLES</p>
            <h2>Gather &amp; <em>resonate</em></h2>
            <div className="events-list">{events.map((event) => <EventCard key={event.title} event={event} />)}</div>
            <a
              className="events-calendar-link"
              href={whatsappUrl || "/#services"}
              target="_blank"
              rel="noopener noreferrer"
            >
              See the full calendar →
            </a>
          </div>
          <div className="learning">
            <p className="eyebrow">LEARN WITH BIMBA</p>
            <h2>Become the healer</h2>
            <div className="learning-grid">
              {learning.map(([tag, title, description, meta]) => (
                <article key={title}>
                  <span>{tag}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div>
                    <small>{meta}</small>
                    <a
                      href={whatsappUrl || "/#services"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Enquire →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}