export function FormField({
  id,
  name,
  label,
  type = "text",
  ...inputProps
}) {
  return (
    <div className="form-field">
      {label==="DATE OF BIRTH" &&<label htmlFor={id}>{label}</label>}
      <input id={id} name={name} type={type} {...inputProps} />
    </div>
  );
}
