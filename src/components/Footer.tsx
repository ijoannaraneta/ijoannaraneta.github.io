import type { Profile } from "../types";

interface Props {
  profile: Profile;
}

export default function Footer({ profile }: Props) {
  return (
    <footer className="footer">
      <div className="shell">
        <span>{profile.name}</span>
        <nav aria-label="Elsewhere">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={`https://www.${profile.linkedin}`}>LinkedIn</a>
          <a href={`https://${profile.github}`}>GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
