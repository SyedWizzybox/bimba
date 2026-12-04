import { Container } from "@/components/atoms/Container";
import { Button } from "@/components/atoms/Button";
export function BookingSection() {
  return (
    <section id="book" className="booking-section">
      <Container>
        <div className="booking-card">
          <svg className="booking-rings" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="190" />
            <circle cx="200" cy="200" r="140" />
            <circle cx="200" cy="200" r="90" />
          </svg>
          <div className="booking-copy">
            <h2>Your first session is a conversation, not a commitment.</h2>
            <p>Book a free 15-minute discovery call and we'll find the practice that fits you.</p>
          </div>
          <div className="booking-actions">
            <Button href={import.meta.env.VITE_BOOKING_URL || "mailto:hello@bimba.example"}>Book a free call</Button>
            <Button href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || ""}`} variant="outline-light">WhatsApp us</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
