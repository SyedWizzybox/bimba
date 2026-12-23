import { CalendarDays } from "lucide-react";

export function FormField({
  id,
  name,
  label,
  type = "text",
  ...inputProps
}) {
  const isDateField = type === "date";

  return (
    <div className={`form-field${isDateField ? " form-field-date" : ""}`}>
      <input id={id} name={name} type={type} aria-label={label} {...inputProps} />
      {isDateField && (
        <>
          <span className="form-field-placeholder" aria-hidden="true">
            {inputProps.placeholder ?? label}
          </span>
          <CalendarDays className="form-field-calendar" aria-hidden="true" />
        </>
      )}
    </div>
  );
}
