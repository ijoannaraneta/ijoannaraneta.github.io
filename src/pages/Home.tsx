import { profile, work } from "../data";
import Button from "../components/Button";
import ContactBand from "../components/ContactBand";
import HangingMobile from "../components/HangingMobile";
import WorkCard from "../components/WorkCard";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell">
          <div>
            <h1>{profile.headline}</h1>
            <p>{profile.intro}</p>
            <div className="actions">
              <Button href="#work" variant="solid">
                See my work
              </Button>
              <Button to="/cv">View my CV</Button>
            </div>
          </div>
          <HangingMobile />
        </div>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <div className="shell">
          <h2 id="work-title">Things I’ve worked on</h2>
          <div className="work-grid">
            {work.map((item, i) => (
              <WorkCard key={item.slug} item={item} featured={i === 0} />
            ))}
          </div>
          <p className="note">The pictures are my own illustrations, not screenshots of client work.</p>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
