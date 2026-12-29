import Button from "./Button";

export default function ContactBand() {
  return (
    <section className="section band" aria-labelledby="band-title">
      <div className="shell">
        <h2 id="band-title">Want to talk about a role or a project?</h2>
        <div className="actions">
          <Button to="/contact" variant="solid">
            Contact me
          </Button>
          <Button to="/cv">Download my CV</Button>
        </div>
      </div>
    </section>
  );
}
