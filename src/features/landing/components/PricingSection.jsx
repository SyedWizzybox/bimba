import { useState } from "react";
import { Container } from "@/components/atoms/Container";
import { SectionTitle } from "@/components/atoms/SectionTitle";
import { PricingCard } from "@/components/molecules/PricingCard";
import { packages } from "../data/content";

export function PricingSection() {
  const [showAllPackages, setShowAllPackages] = useState(false);
  const visiblePackages = showAllPackages ? packages : packages.slice(0, 3);

  return (
    <section id="pricing" className="section pricing-section">
      <Container>
        <SectionTitle
          eyebrow="PACKAGES"
          title={
            <>
              Choose the depth of your <em>journey</em>
            </>
          }
        >
          Clear prices, no wallet top-ups and no per-minute billing. Pay once,
          receive fully.
        </SectionTitle>
        <div className="pricing-grid grid grid-cols-3 items-stretch gap-7">
          {visiblePackages.map((item, index) => (
            <PricingCard key={`${item.title}-${index}`} item={item} />
          ))}
        </div>
        {!showAllPackages && visiblePackages.length < packages.length && (
          <div className="pricing-load-more">
            <button
              className="btn btn-gold"
              onClick={() => setShowAllPackages(true)}
              type="button"
            >
              Load more
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}