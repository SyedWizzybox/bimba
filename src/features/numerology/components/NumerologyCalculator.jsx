import { Button } from "@/components/atoms/Button";
import { FormField } from "@/components/molecules/FormField";

export function NumerologyCalculator() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <div className="numerology-box grid grid-cols-2 items-center gap-14">
      <div className="number-form">
        <p className="eyebrow">PERSONALIZED NUMEROLOGY READING</p>
        <h2>
          Begin your <em>numerology</em> journey
        </h2>
        <p className="number-intro">
          Share a few details to get started with your personalized reading.
        </p>
      </div>
      <div className="numerology-form-panel">
        <form
          className="numerology-form"
          aria-label="Numerology reading details"
          onSubmit={handleSubmit}
        >
          <div className="numerology-fields">
            <FormField
              id="full-name"
              name="fullName"
              label="FULL NAME"
              autoComplete="name"
              placeholder="Fullname with initials"
              required
            />
            <FormField
              id="personal-mobile"
              name="personalMobile"
              label="PERSONAL MOBILE NUMBER"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="Personal mobile number"
              required
            />
            <FormField
              id="official-mobile"
              name="officialMobile"
              label="OFFICIAL MOBILE NUMBER"
              type="tel"
              autoComplete="work tel"
              inputMode="tel"
              placeholder="Official mobile number"
              required
            />
            <FormField
              id="email"
              name="email"
              label="EMAIL"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              required
            />
            <FormField
              id="birthdate"
              name="birthdate"
              label="DATE OF BIRTH"
              type="date"
              placeholder="Date of birth"
              required
            />
          </div>
          <Button type="submit">Reveal</Button>
        </form>
      </div>
    </div>
  );
}
