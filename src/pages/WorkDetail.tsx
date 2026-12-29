import { work } from "../data";
import type { Work } from "../types";
import Button from "../components/Button";
import TagList from "../components/TagList";
import WorkArt from "../components/WorkArt";
import WorkCard from "../components/WorkCard";

interface Props {
  item: Work;
}

export default function WorkDetail({ item }: Props) {
  const next = work[(work.indexOf(item) + 1) % work.length];

  return (
    <article className="section">
      <div className="shell">
        <p className="context">{item.context}</p>
        <h1>{item.title}</h1>
        <div className={`panel tone-${item.tone}`}>
          <WorkArt name={item.art} />
        </div>
        <div className="split">
          <div>
            <h2>In short</h2>
            <p className="lead">{item.brief}</p>
          </div>
          <div>
            <h2>What I did</h2>
            <ul className="bullets">
              {item.contribution.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <h2>Built with</h2>
            <TagList items={item.tech} />
            {item.codeUrl && (
              <div className="actions">
                <Button href={item.codeUrl} variant="solid">
                  View the code on GitHub
                </Button>
              </div>
            )}
          </div>
        </div>
        <section className="next" aria-labelledby="next-title">
          <h2 id="next-title">Next project</h2>
          <WorkCard item={next} featured />
        </section>
      </div>
    </article>
  );
}
