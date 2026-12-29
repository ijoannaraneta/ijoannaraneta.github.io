import { Link } from "../router";

interface Props {
  name: string;
  path: string;
}

const LINKS = [
  { to: "/", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/cv", label: "CV" },
  { to: "/contact", label: "Contact" },
];

export default function Header({ name, path }: Props) {
  return (
    <header className="header">
      <div className="shell">
        <Link to="/" className="brand">
          {name}
        </Link>
        <nav aria-label="Main">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              current={path === link.to || (link.to === "/" && path.startsWith("/work/"))}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
