import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/atoms/Container";
import { ChevronLeft, ChevronRight } from "lucide-react";
import certificate1 from "@/assets/certificates/c1.png";
import certificate2 from "@/assets/certificates/c2.png";
import certificate3 from "@/assets/certificates/c3.png";
import certificate4 from "@/assets/certificates/c4.png";
import certificate5 from "@/assets/certificates/c5.png";

const credentials = [
  { image: certificate1, title: "Sound Healing Teacher Training" },
  { image: certificate2, title: "Special Bath Salt Making Workshop" },
  { image: certificate3, title: "Professional Diploma in Sound Healing" },
  { image: certificate4, title: "Past Life Regression for Wellness" },
  { image: certificate5, title: "Hypnosis Practitioner" },
];

export function AboutSection() {
  const credentialsRef = useRef(null);
  const [autoSlidePaused, setAutoSlidePaused] = useState(false);

  useEffect(() => {
    const track = credentialsRef.current;
    if (!track) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let intervalId;

    const updateAutoSlide = () => {
      window.clearInterval(intervalId);

      if (autoSlidePaused || reducedMotionQuery.matches) return;

      intervalId = window.setInterval(() => {
        const firstSlide = track.querySelector("li");
        if (!firstSlide) return;

        const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
        const step = firstSlide.getBoundingClientRect().width + gap;
        const maxScroll = track.scrollWidth - track.clientWidth;
        const nextLeft = track.scrollLeft + step;

        track.scrollTo({ left: nextLeft > maxScroll + 1 ? 0 : nextLeft });
      }, 4000);
    };

    updateAutoSlide();
    reducedMotionQuery.addEventListener("change", updateAutoSlide);

    return () => {
      window.clearInterval(intervalId);
      reducedMotionQuery.removeEventListener("change", updateAutoSlide);
    };
  }, [autoSlidePaused]);

  function scrollCredentials(direction) {
    const track = credentialsRef.current;
    const firstSlide = track?.querySelector("li");

    if (!track || !firstSlide) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (firstSlide.getBoundingClientRect().width + gap),
    });
  }

  return (
    <section id="about" className="section about-section">
      <Container className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-16">
        <div className="about-art"><span>[ PORTRAIT OF THE HEALER ]</span></div>
        <div className="about-copy">
          <p className="eyebrow">MEET YOUR GUIDE</p>
          <h2>Daashmii Rani C J</h2>
          <div className="about-experience">
            <strong>5</strong>
            <span>Years of experience</span>
          </div>
          <p>Certified sound therapist and numerologist. [Add a short personal story — how the practice began, the moment sound or numbers changed your own life, and who you love to work with.]</p>
          <p>Sessions are held at the Bimba studio in [CITY] and online across time zones.</p>
          <div
            className="credentials-section"
            onMouseEnter={() => setAutoSlidePaused(true)}
            onMouseLeave={() => setAutoSlidePaused(false)}
            onFocusCapture={() => setAutoSlidePaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setAutoSlidePaused(false);
              }
            }}
            onTouchStart={() => setAutoSlidePaused(true)}
            onTouchEnd={() => setAutoSlidePaused(false)}
            onTouchCancel={() => setAutoSlidePaused(false)}
          >
            <div className="credentials-heading-row">
              <p className="credentials-heading">Professional credentials</p>
              <div className="credentials-controls">
                <button
                  className="credentials-control"
                  type="button"
                  aria-label="Previous certificate"
                  aria-controls="credentials-slider"
                  onClick={() => scrollCredentials(-1)}
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button
                  className="credentials-control"
                  type="button"
                  aria-label="Next certificate"
                  aria-controls="credentials-slider"
                  onClick={() => scrollCredentials(1)}
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
            </div>
            <ul
              className="credentials"
              id="credentials-slider"
              ref={credentialsRef}
              aria-label="Professional certificates"
              tabIndex={0}
            >
              {credentials.map(({ image, title }) => (
                <li className="credential-slide" key={image}>
                  <a
                    href={image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${title} certificate full size`}
                  >
                    <img src={image} alt={`${title} certificate`} loading="lazy" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}