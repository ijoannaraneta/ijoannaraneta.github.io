import { profile, roles, skillGroups } from "../data";
import Button from "../components/Button";
import ContactBand from "../components/ContactBand";
import TagList from "../components/TagList";

export default function About() {
  return (
    <>
      <section className="section">
        <div className="shell split">
          <h1>About me</h1>
          <div className="prose">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section tone-pink" aria-labelledby="skills-title">
        <div className="shell">
          <h2 id="skills-title">What I work with</h2>
          <div className="columns">
            {skillGroups.map((group) => (
              <div key={group.name}>
                <h3>{group.name}</h3>
                <TagList items={group.skills} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="roles-title">
        <div className="shell">
          <h2 id="roles-title">Where I’ve worked</h2>
          <div className="columns">
            {roles.map((role) => (
              <div key={role.dates}>
                <h3>{role.organisation}</h3>
                <p>{role.title}</p>
                <p>{role.dates}</p>
              </div>
            ))}
          </div>
          <div className="actions">
            <Button to="/cv">See the detail in my CV</Button>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
