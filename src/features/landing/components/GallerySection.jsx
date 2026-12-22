import { Container } from "@/components/atoms/Container";
const photos = [
  [
    "Gong meditation",
    "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=85",
    "wide",
  ],
  [
    "Crystal bowls",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=85",
    "",
  ],
  [
    "Chakra alignment",
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=700&q=85",
    "",
  ],
  [
    "Lo Shu grid reading",
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=85",
    "",
  ],
  [
    "Group sound journeys & retreats",
    "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1000&q=85",
    "",
  ],
  [
    "Tibetan singing bowl ritual",
    "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=700&q=85",
    "wide",
  ],
  
];
export function GallerySection() {
   const instagramUrl = import.meta.env.VITE_INSTA_URL;
  return (
    <section id="gallery" className="section gallery-section">
      <Container>
        <div className="gallery-head">
          <div>
            <p className="eyebrow">A GLIMPSE WITHIN</p>
            <h2>
              Inside the <em>sanctuary</em>
            </h2>
          </div>
          <a className="text-link" href={instagramUrl}>
            Follow @Bimba on Instagram →
          </a>
        </div>
        <div className="gallery-grid">
          {photos.map(([title, src, size]) => (
            <figure className={size} key={title}>
              <img src={src} alt={title} />
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}