import { Link } from "react-router-dom";
import { whatsappUrl } from "@/utils/whatsapp";

export function Button({
  children,
  href = whatsappUrl || "/#services",
  to,
  variant = "gold",
  type = "button",
  ...props
}) {
  const className = `btn btn-${variant}`;
  return type === "submit" ? (
    <button className={className} type="submit" {...props}>
      {children}
    </button>
  ) : to ? (
    <Link className={className} to={to} {...props}>
      {children}
    </Link>
  ) : (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );
}
