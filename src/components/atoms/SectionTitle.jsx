import { Eyebrow } from "./Eyebrow";

export function SectionTitle({ eyebrow, title, children, center = false }) {
  return (
    <div className={`section-title ${center ? "center" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
