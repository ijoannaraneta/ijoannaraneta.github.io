import type { ReactNode } from "react";
import { Link } from "../router";

interface Props {
  /** A page on this site */
  to?: string;
  /** Any other address, such as another website or an email */
  href?: string;
  variant?: "solid" | "outline";
  children: ReactNode;
}

export default function Button({ to, href, variant = "outline", children }: Props) {
  const className = `button button-${variant}`;
  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
