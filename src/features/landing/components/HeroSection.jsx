import { Container } from "@/components/atoms/Container";
import { Button } from "@/components/atoms/Button";

export function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="hero-video-background" aria-hidden="true">
        <iframe
          title="Bimba Wellness background video"
          src="https://www.youtube-nocookie.com/embed/D_Zm2yAcOB4?autoplay=1&mute=1&controls=0&loop=1&playlist=D_Zm2yAcOB4&playsinline=1&rel=0&modestbranding=1&cc_load_policy=0&iv_load_policy=3&start=0&end=30"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
          className="h-[118%] w-[118%] -translate-x-[7.5%] -translate-y-[7.5%]"
        />
      </div>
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
            <p className="eyebrow">SOUND HEALING · NUMEROLOGY · PAST LIFE REGRESSION</p>
            <h1>
              Return to the
              <br />
              <em>Rhythm</em> within you.
            </h1>
            <p className="hero-lede">
              Bimba means <em>reflection</em>. Through the vibration of singing
              bowls, gongs and the quiet language of numbers, we help you see
              yourself clearly — and feel at home in your own frequency.
            </p>
            <div className="hero-actions">
              <Button>Book your first one to one session</Button>
              <a className="btn btn-outline" href="#numerology">
                Find your life path number →
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
