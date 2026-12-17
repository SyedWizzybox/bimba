export function Button({
  children,
  href = "#book",
  variant = "gold",
  type = "button",
  ...props
}) {
  const className = `btn btn-${variant}`;
  return type === "submit" ? (
    <button className={className} type="submit" {...props}>
      {children}
    </button>
  ) : (
    <a className={className} href={href} {...props}>
      {children}
    </a>
  );
}
