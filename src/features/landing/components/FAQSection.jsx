import { Container } from "@/components/atoms/Container";
import { FAQItem } from "@/components/molecules/FAQItem";
import { whatsappUrl } from "@/utils/whatsapp";
import { faqs } from "../data/content";

const preparation = [
  ["1", "Before", "Eat light, arrive 10 minutes early and set a simple intention."],
  ["2", "During", "Lie back, breathe and let thoughts come and go — there’s no right way to feel."],
  ["3", "After", "Drink water, rest and avoid strenuous exercise for the rest of the day."],
];

export function FAQSection() {
  return (
    <section id="faq" className="section faq-section">
      <Container>
        <div className="faq-layout grid grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)] items-start gap-14">
          <div className="faq-content">
            <p className="eyebrow">QUESTIONS</p>
            <h2>Before you <em>arrive</em></h2>
            <div className="faq-list">{faqs.map(([question, answer], index) => <FAQItem key={question} question={question} answer={answer} defaultOpen={index === 0} />)}</div>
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
              href={whatsappUrl || "#book"}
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