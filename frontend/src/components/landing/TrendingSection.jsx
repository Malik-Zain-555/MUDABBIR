import { servicesUi } from "../../data/landingData";
import PhotoCard from "./PhotoCard";

// The two "Our Services" cards. Details live in the hero carousel and on the pages.
export default function TrendingSection() {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 pt-10 md:grid-cols-2" aria-label="Subjects and courses">
      {servicesUi.map((card, i) => (
        <PhotoCard key={card.key} card={card} index={i} />
      ))}
    </section>
  );
}
