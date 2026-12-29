import type { ArtName } from "../types";
import FlightsArt from "./art/FlightsArt";
import LibraryArt from "./art/LibraryArt";
import QuizArt from "./art/QuizArt";
import ShopArt from "./art/ShopArt";
import StatusArt from "./art/StatusArt";

interface Props {
  name: ArtName;
}

const ART = {
  quiz: QuizArt,
  flights: FlightsArt,
  library: LibraryArt,
  status: StatusArt,
  shop: ShopArt,
};

/** Decorative pictures: the words beside them say what the project is */
export default function WorkArt({ name }: Props) {
  const Art = ART[name];
  return (
    <svg className="art" viewBox="0 0 640 420" aria-hidden="true">
      <Art />
    </svg>
  );
}
