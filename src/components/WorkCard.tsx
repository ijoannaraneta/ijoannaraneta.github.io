import { Link } from "../router";
import type { Work } from "../types";
import WorkArt from "./WorkArt";

interface Props {
  item: Work;
  /** Shows the card at full width, with the words beside the picture */
  featured?: boolean;
}

export default function WorkCard({ item, featured = false }: Props) {
  return (
    <Link to={`/work/${item.slug}`} className={featured ? "work-card featured" : "work-card"}>
      <div className={`panel tone-${item.tone}`}>
        <WorkArt name={item.art} />
      </div>
      <div className="work-words">
        <p className="context">{item.context}</p>
        <h3>{item.title}</h3>
        <p>{item.teaser}</p>
      </div>
    </Link>
  );
}
