import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Container } from "@/components/atoms/Container";
import {
  FaBolt,
  FaBrain,
  FaCode,
  FaFaceSmile,
  FaHashtag,
  FaHeart,
  FaMusic,
  FaOm,
  FaPalette,
  FaPenNib,
  FaPersonWalking,
  FaQuoteLeft,
  FaSpa,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import { services } from "../data/content";

const serviceIcons = {
  "sound-therapy": FaMusic,
  numerology: FaHashtag,
  "chakra-healing": FaOm,
  manifestation: FaWandMagicSparkles,
  "guided-meditation": FaSpa,
  "past-life-regression-therapy": FaBrain,
  "dance-therapy": FaPersonWalking,
  "switch-words": FaQuoteLeft,
  "switch-codes": FaCode,
  "genz-solace": FaFaceSmile,
  sigil: FaPenNib,
  colours: FaPalette,
  "sound-healing-therapy": FaMusic,
  "energy-healing": FaBolt,
};

export function ServicesSection() {
  const [showAllServices, setShowAllServices] = useState(false);
  const [expandedService, setExpandedService] = useState(null);
  const visibleServices = showAllServices ? services : services.slice(0, 6);

  return (
    <section id="services" className="section services-section">
      <Container>
        <div className="services-heading flex items-end justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow">WAYS TO HEAL</p>
            <h2>What we <em>do</em> ?</h2>
          </div>
          <p>Choose a single session, a guided journey, or combine sound and numerology to reconnect with yourself.</p>
        </div>
        <div className="services-directory" id="services-directory">
          {visibleServices.map((item) => {
            const isExpanded = expandedService === item.slug;
            const Icon = serviceIcons[item.slug] ?? FaSpa;

            return (
              <article
                className={`service-row${isExpanded ? " is-expanded" : ""}`}
                key={item.slug}
              >
                <span className="service-row-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div className="service-row-info">
                  <span className="service-row-category">{item.type}</span>
                  <h3>{item.title}</h3>
                </div>
                <div className="service-row-meta">
                  <span>{item.duration}</span>
                  {item.price && <span>₹ {item.price}</span>}
                </div>
                <button
                  className="service-row-toggle"
                  type="button"
                  aria-label={`${isExpanded ? "Hide" : "Show"} details for ${item.title}`}
                  aria-expanded={isExpanded}
                  aria-controls={`service-details-${item.slug}`}
                  onClick={() =>
                    setExpandedService(isExpanded ? null : item.slug)
                  }
                >
                  {isExpanded ? (
                    <ChevronUp size={20} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={20} aria-hidden="true" />
                  )}
                </button>
                <div
                  className="service-row-details"
                  id={`service-details-${item.slug}`}
                >
                  <div className="service-row-details-inner">
                    <p>{item.description}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {services.length > 6 && (
          <div className="services-more">
            <button
              className="btn btn-outline"
              type="button"
              aria-expanded={showAllServices}
              aria-controls="services-directory"
              onClick={() => setShowAllServices((showAll) => !showAll)}
            >
              {showAllServices ? "Show fewer services" : "Load more services"}
              <span aria-hidden="true">{showAllServices ? " ↑" : " ↓"}</span>
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}