import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function FAQItem({ question, answer, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        <span>{question}</span>
        {open ? <Minus /> : <Plus />}
      </button>
      {open && <p>{answer}</p>}
    </div>
  );
}