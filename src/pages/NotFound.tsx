import Button from "../components/Button";

export default function NotFound() {
  return (
    <section className="section fill">
      <div className="shell">
        <h1>This page doesn’t exist</h1>
        <p className="lead">The link may be old or mistyped.</p>
        <div className="actions">
          <Button to="/" variant="solid">
            Go to the home page
          </Button>
        </div>
      </div>
    </section>
  );
}
