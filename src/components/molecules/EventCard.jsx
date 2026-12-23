import { whatsappUrl } from "@/utils/whatsapp";

export function EventCard({ event }) {
  return (
    <article className="event-card">
      <div className="event-date"><b>{event.day}</b><span>{event.month}</span></div>
      <div className="event-info"><h3>{event.title}</h3><p>{event.meta}</p></div>
      <span className="event-status">{event.status}</span>
      <a href={whatsappUrl || "/#services"} target="_blank" rel="noopener noreferrer">
        Reserve →
      </a>
    </article>
  );
}