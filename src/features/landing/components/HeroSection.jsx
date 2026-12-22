import { Container } from "@/components/atoms/Container";
import { Button } from "@/components/atoms/Button";

export function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="hero-video-background" aria-hidden="true">
        <iframe
          title="Bimba Wellness background video"
          src="https://www.youtube-nocookie.com/embed/D_Zm2yAcOB4?autoplay=1&mute=1&controls=0&loop=1&playlist=D_Zm2yAcOB4&playsinline=1&rel=0&modestbranding=1&start=0&end=30"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
        />
      </div>
      {/* Video opacity */}
      <div className="hero-video-overlay" aria-hidden="true" />
      <svg className="hero-rings" viewBox="0 0 800 800" aria-hidden="true">
        <circle className="ring" cx="400" cy="400" r="300" />
        <circle className="ring ring-purple" cx="400" cy="400" r="300" />
        <circle className="ring ring-delayed" cx="400" cy="400" r="300" />
        <circle className="ring-inner" cx="400" cy="400" r="150" />
        <circle className="ring-outer" cx="400" cy="400" r="230" />
      </svg>
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">SOUND HEALING · NUMEROLOGY · ENERGY WORK</p>
            <h1>
              Return to the
              <br />
              <em>rhythm</em> within you.
            </h1>
            <p className="hero-lede">
              Bimba means <em>reflection</em>. Through the vibration of singing
              bowls, gongs and the quiet language of numbers, we help you see
              yourself clearly — and feel at home in your own frequency.
            </p>
            <div className="hero-actions">
              <Button>Book your first sound bath</Button>
              <a className="btn btn-outline" href="#numerology">
                Find your life path number →
              </a>
            </div>
          </div>
          {/* <div className="hero-art">
            <div className="hero-image">
              <svg className="bowl-illustration" viewBox="0 0 200 200" aria-hidden="true">
                <ellipse cx="100" cy="150" rx="80" ry="14" />
                <path d="M24 92 Q100 92 176 92 Q168 150 100 152 Q32 150 24 92Z" />
                <ellipse cx="100" cy="92" rx="76" ry="12" />
                <ellipse className="bowl-center" cx="100" cy="92" rx="60" ry="8" />
                <path className="bowl-ring" d="M30 60 Q100 30 170 60" />
                <path className="bowl-ring bowl-ring-faint" d="M44 40 Q100 14 156 40" />
              </svg>
              <span className="hero-image-caption">[ PHOTO · HIMALAYAN BOWL ]</span>
            </div>
            <div className="hero-tile hero-event">
              <span>NEXT GROUP SOUND BATH</span>
              <strong>Full Moon Circle</strong>
              <span>[DATE] · [VENUE]</span>
            </div>
            <div className="hero-tile hero-number">
              <strong>7</strong>
              <span>THE SEEKER</span>
            </div>
          </div> */}
        </div>
      </Container>
    </section>
  );
}
