import { useState } from "react";
import { calculateLifePath, lifePathMeanings } from "../utils/lifePath";
import { Button } from "@/components/atoms/Button";

export function NumerologyCalculator() {
  const [date, setDate] = useState("");
  const [number, setNumber] = useState(null);

  function reveal(event) {
    event.preventDefault();
    setNumber(calculateLifePath(date));
  }

  return (
    <div className="numerology-box grid grid-cols-2 items-center gap-14">
      <div className="number-form">
        <p className="eyebrow">FREE MINI READING</p>
        <h2>What is your <em>life path</em> number?</h2>
        <p className="number-intro">Enter your date of birth. Your life path number reveals the lessons and gifts you came here with — a first glimpse before your full reading.</p>
        <form onSubmit={reveal}>
          <label htmlFor="birthdate">DATE OF BIRTH</label>
          <div className="number-input-row">
            <input id="birthdate" type="date" value={date} onChange={(event) => { setDate(event.target.value); setNumber(null); }} required />
            <Button type="submit">Reveal</Button>
          </div>
        </form>
      </div>
      <div className="number-result-panel" aria-live="polite">
        <div className="number-orbit"><span>{number ?? "?"}</span></div>
        <h3>{number ? lifePathMeanings[number]?.split(" — ")[0] : "Your number awaits"}</h3>
        <p>{number ? lifePathMeanings[number] : "Choose your birth date and tap Reveal to receive your life path number and its meaning."}</p>
        <a href="#book">Get your full numerology chart →</a>
      </div>
    </div>
  );
}