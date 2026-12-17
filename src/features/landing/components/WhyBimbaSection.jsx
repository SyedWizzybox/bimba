import { Container } from "@/components/atoms/Container";
import { Button } from "@/components/atoms/Button";
import { FaAward, FaGlobe, FaHeart, FaMusic, FaUser, FaWaveSquare } from "react-icons/fa6";
import { reasons } from "../data/content";

const reasonIcons = [FaAward, FaWaveSquare, FaUser, FaMusic, FaGlobe, FaHeart];

export function WhyBimbaSection() {
  return (
    <section id="why" className="section why-section">
      <Container className="grid grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] gap-14">
        <div className="why-intro">
          <p className="eyebrow">WHY BIMBA</p>
          <h2>Why people <em>choose</em> to heal with us</h2>
          <p>Every session is shaped around you — your energy, your numbers, your intention. No scripts, no rush.</p>
          <Button href="#book">Begin your journey</Button>
        </div>
        <div className="reason-grid grid grid-cols-2">
          {reasons.map(([title, desc], index) => {
            const Icon = reasonIcons[index];

            return (
              <article key={title}>
                <div className="ic" aria-hidden="true"><Icon size={28} /></div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}