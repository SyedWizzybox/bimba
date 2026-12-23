import { useState } from "react";
import { Container } from "@/components/atoms/Container";
import { FAQItem } from "@/components/molecules/FAQItem";
import { whatsappUrl } from "@/utils/whatsapp";
import { faqs } from "../data/content";

const preparation = [
  ["1", "Before", "Eat light, arrive 10 minutes early and set a simple intention."],
  ["2", "During", "Lie back, breathe and let thoughts come and go — there’s no right way to feel."],
  ["3", "After", "Drink water, rest and avoid strenuous exercise for the rest of the day."],
];

const firstFaq = faqs[0]?.questions[0];
const initialOpenFaq = firstFaq ? `${faqs[0].category}:${firstFaq[0]}` : null;

export function FAQSection() {
  const [visibleFaqCount, setVisibleFaqCount] = useState(5);
  const [openFaq, setOpenFaq] = useState(initialOpenFaq);
  const totalFaqCount = faqs.reduce(
    (total, { questions }) => total + questions.length,
    0,
  );
  let remainingFaqs = visibleFaqCount;
  const visibleCategories = faqs
    .map(({ category, questions }) => {
      const visibleQuestions = questions.slice(0, remainingFaqs);
      remainingFaqs -= visibleQuestions.length;
      return { category, questions: visibleQuestions };
    })
    .filter(({ questions }) => questions.length > 0);

  return (
    <section id="faq" className="section faq-section">
      <Container>
        <div className="faq-layout grid grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)] items-start gap-14">
          <div className="faq-content">
            <p className="eyebrow">QUESTIONS</p>
            <h2>Before you <em>arrive</em></h2>
            {visibleCategories.map(({ category, questions }) => (
              <section className="faq-category" key={category}>
                <h3 className="faq-category-heading">{category}</h3>
                <div className="faq-list">
                  {questions.map(([question, answer]) => {
                    const faqKey = `${category}:${question}`;

                    return (
                      <FAQItem
                        key={question}
                        question={question}
                        answer={answer}
                        open={openFaq === faqKey}
                        onToggle={() =>
                          setOpenFaq((current) =>
                            current === faqKey ? null : faqKey,
                          )
                        }
                      />
                    );
                  })}
                </div>
              </section>
            ))}
            {visibleFaqCount < totalFaqCount && (
              <button
                className="faq-load-more"
                type="button"
                onClick={() =>
                  setVisibleFaqCount((count) =>
                    Math.min(count + 5, totalFaqCount),
                  )
                }
              >
                Load more FAQs
              </button>
            )}
          </div>
          <aside className="prep-card">
            <h3>Prepare for your session</h3>
            {preparation.map(([number, title, description]) => (
              <div className="prep-step" key={number}>
                <span>{number}</span>
                <div><h4>{title}</h4><p>{description}</p></div>
              </div>
            ))}
            <a
              href={whatsappUrl || "/#services"}
              target="_blank"
              rel="noopener noreferrer"
            >
              Still unsure? Ask us on WhatsApp →
            </a>
          </aside>
        </div>
      </Container>
    </section>
  );
}