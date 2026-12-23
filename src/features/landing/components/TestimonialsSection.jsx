import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/atoms/Container";
import { TestimonialCard } from "@/components/molecules/TestimonialCard";

const quotes = [
  [
    "[Sample review] I walked in carrying weeks of tension and left feeling lighter than I have in years.",
    "A",
    "[Client name]",
    "Sound Bath · [City]",
  ],
  [
    "[Sample review] My life path reading put words to things I had always felt about myself. Truly eye-opening.",
    "R",
    "[Client name]",
    "Life Path Reading",
  ],
  [
    "[Sample review] Our team session was the calmest hour of the quarter. Everyone asked when we could do it again.",
    "S",
    "[Client name]",
    "Corporate Circle",
  ],
];

const QUOTE_GROUP_COUNT = 4;

export function TestimonialsSection() {
  const trackRef = useRef(null);
  const touchStartRef = useRef({ x: null, index: 0 });
  const [interactionActive, setInteractionActive] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let intervalId;

    const updateAutoplay = () => {
      window.clearInterval(intervalId);

      if (!track || interactionActive || !mobileQuery.matches || reducedMotionQuery.matches) {
        return;
      }

      intervalId = window.setInterval(() => {
        const slideWidth = track.clientWidth;

        if (!slideWidth) return;

        const slideCount = quotes.length * QUOTE_GROUP_COUNT;
        const currentIndex = Math.round(track.scrollLeft / slideWidth);
        const nextIndex = (currentIndex + 1) % slideCount;

        if (nextIndex === 0) {
          track.scrollLeft = 0;
        } else {
          track.scrollTo({ left: nextIndex * slideWidth, behavior: "smooth" });
        }
      }, 3000);
    };

    updateAutoplay();
    mobileQuery.addEventListener("change", updateAutoplay);
    reducedMotionQuery.addEventListener("change", updateAutoplay);

    return () => {
      window.clearInterval(intervalId);
      mobileQuery.removeEventListener("change", updateAutoplay);
      reducedMotionQuery.removeEventListener("change", updateAutoplay);
    };
  }, [interactionActive]);

  const handleTouchStart = (event) => {
    const track = trackRef.current;

    touchStartRef.current = {
      x: event.touches[0].clientX,
      index: track ? Math.round(track.scrollLeft / track.clientWidth) : 0,
    };
    setInteractionActive(true);
  };

  const handleTouchEnd = (event) => {
    const track = trackRef.current;
    const touch = event.changedTouches[0];
    const { x, index } = touchStartRef.current;

    if (track && x !== null && touch) {
      const swipeDistance = touch.clientX - x;
      const slideWidth = track.clientWidth;
      const lastSlideIndex = quotes.length * QUOTE_GROUP_COUNT - 1;

      if (Math.abs(swipeDistance) > 40 && slideWidth) {
        if (swipeDistance < 0 && index === lastSlideIndex) {
          track.scrollLeft = 0;
        } else if (swipeDistance > 0 && index === 0) {
          track.scrollLeft = lastSlideIndex * slideWidth;
        }
      }
    }

    touchStartRef.current = { x: null, index: 0 };
    setInteractionActive(false);
  };

  return (
    <section id="stories" className="section stories-section">
      <Container>
        <div className="center">
          <p className="eyebrow">STORIES OF RETURNING</p>
          <h2>Words from our circle</h2>
        </div>
        <div
          className="quotes-grid"
          role="region"
          aria-label="Client testimonials"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => setInteractionActive(false)}
          onFocusCapture={() => setInteractionActive(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setInteractionActive(false);
            }
          }}
        >
          <div className="quotes-track" ref={trackRef}>
            {Array.from({ length: QUOTE_GROUP_COUNT }, (_, groupIndex) => {
              const isDuplicate = groupIndex > 0;

              return (
                <div
                  className="quotes-group"
                  aria-hidden={isDuplicate}
                  key={groupIndex}
                >
                  {quotes.map(([quote, initial, name, meta]) => (
                    <div
                      className="quote-slide"
                      key={`${isDuplicate ? "duplicate-" : ""}${meta}`}
                    >
                      <TestimonialCard
                        quote={quote}
                        initial={initial}
                        name={name}
                        meta={meta}
                      />
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}