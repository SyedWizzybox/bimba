import { useState } from "react";
import { Container } from "@/components/atoms/Container";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section className="newsletter">
      <Container className="grid grid-cols-2 items-center gap-8">
        <div>
          <h2>Your monthly <em>number</em>, in your inbox</h2>
          <p>A short guide to the month's universal number, plus first access to circles and workshops.</p>
        </div>
        <form onSubmit={submit}>
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <button type="submit">Subscribe</button>
          {sent && <small role="status">Thank you — newsletter signup is ready for backend integration.</small>}
        </form>
      </Container>
    </section>
  );
}