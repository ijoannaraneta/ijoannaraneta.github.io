import { profile } from "../data";
import Button from "../components/Button";
import CopyButton from "../components/CopyButton";

export default function Contact() {
  return (
    <section className="section tone-pink fill">
      <div className="shell">
        <h1>Contact me</h1>
        <p className="lead">Email is the best way to reach me about a role or a project.</p>
        <p className="email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <div className="actions">
          <Button href={`mailto:${profile.email}`} variant="solid">
            Send an email
          </Button>
          <CopyButton text={profile.email} label="Copy address" />
        </div>
        <dl className="columns">
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a href={`https://www.${profile.linkedin}`}>{profile.linkedin}</a>
            </dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd>
              <a href={`https://${profile.github}`}>{profile.github}</a>
            </dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
