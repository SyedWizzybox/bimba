import { whatsappUrl } from "@/utils/whatsapp";

export function ServiceCard({ item }) {
  const enquiryUrl = whatsappUrl
    ? `${whatsappUrl}?text=${encodeURIComponent(`Hello, I'm interested in ${item.title}.`)}`
    : "/#services";

  return (
    <a
      className="service-card tile"
      href={enquiryUrl}
      target={whatsappUrl ? "_blank" : undefined}
      rel={whatsappUrl ? "noopener noreferrer" : undefined}
    >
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
        <span aria-hidden="true">Enquire via WhatsApp →</span>
      </div>
    </a>
  );
}