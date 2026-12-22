import { Container } from "@/components/atoms/Container";
import certificate1 from "@/assets/certificates/c1.png";
import certificate2 from "@/assets/certificates/c2.png";
import certificate3 from "@/assets/certificates/c3.jpeg";
import certificate4 from "@/assets/certificates/c4.jpeg";
import certificate5 from "@/assets/certificates/c5.jpeg";

const credentials = [
  { image: certificate1, title: "Sound Healing Teacher Training" },
  { image: certificate2, title: "Special Bath Salt Making Workshop" },
  { image: certificate3, title: "Professional Diploma in Sound Healing" },
  { image: certificate4, title: "Past Life Regression for Wellness" },
  { image: certificate5, title: "Hypnosis Practitioner" },
];

export function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <Container className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-16">
        <div className="about-art"><span>[ PORTRAIT OF THE HEALER ]</span></div>
        <div className="about-copy">
          <p className="eyebrow">MEET YOUR GUIDE</p>
          <h2>Daashmii Rani C J</h2>
          <p>Certified sound therapist and numerologist. [Add a short personal story — how the practice began, the moment sound or numbers changed your own life, and who you love to work with.]</p>
          <p>Sessions are held at the Bimba studio in [CITY] and online across time zones.</p>
          <div className="credentials-section">
            <p className="credentials-heading">Professional credentials</p>
            <ul className="credentials">
              {credentials.map(({ image, title }) => (
                <li key={image}>
                  <a
                    href={image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${title} certificate full size`}
                  >
                    <img src={image} alt={`${title} certificate`} loading="lazy" />
                    <span>{title}</span>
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