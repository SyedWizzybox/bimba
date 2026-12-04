# Bimba Wellness & Healing Center — React implementation

This is a component-based React recreation of the supplied Bimba landing-page reference. The page is built from JSX components; it does **not** inject or render the source HTML through `dangerouslySetInnerHTML`.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open the Vite URL printed in the terminal (normally http://localhost:5173). Run commands from this folder, the one containing this `package.json`.

## Build

```bash
npm run build
npm run preview
```

## Architecture

- `src/components/atoms` — Button, Container, Eyebrow, SectionTitle
- `src/components/molecules` — service, pricing, event, testimonial and FAQ UI
- `src/components/organisms` — site header and footer
- `src/components/templates` — shared marketing layout
- `src/features/landing` — homepage sections and landing content data
- `src/features/numerology` — life-path calculation and calculator UI
- `src/features/booking` — booking CTA
- `src/features/newsletter` — newsletter signup UI
- `src/services` — Axios client and endpoint constants
- `src/hooks`, `src/utils`, `src/styles`, `src/pages`, `src/app` — shared application code

## Two-developer split

- Developer A: `features/landing` sections, content and visual refinement.
- Developer B: `features/numerology`, `features/booking`, `features/newsletter`, API integration and shared UI.
- Both can use the shared atoms/molecules and should agree before changing shared component contracts.

## Content that still needs the business owner

The supplied reference itself contains editorial placeholders such as `[PRICE]`, `[DATE]`, `[VENUE]`, `[Healer's Name]`, `[Studio address]`, sample reviews and certification details. These are intentionally retained rather than invented. Replace them in `src/features/landing/data/content.js` and the About/Footer components. Booking and newsletter forms currently provide front-end interactions; connect them to your backend endpoints before production.

## Notes

The free mini reading reduces date digits and preserves master numbers 11, 22 and 33. Sound healing/numerology copy is presented as in the reference and includes its disclaimer. Images in the gallery are remote Unsplash assets and require internet access.
