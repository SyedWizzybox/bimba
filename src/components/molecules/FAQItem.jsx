import { ChevronDown, ChevronUp } from "lucide-react";

export function FAQItem({ question, answer, open, onToggle }) {
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span>{question}</span>
        {open ? (
          <ChevronUp size={20} aria-hidden="true" />
        ) : (
          <ChevronDown size={20} aria-hidden="true" />
        )}
      </button>
      {open && <p>{answer}</p>}
    </div>
  );
}