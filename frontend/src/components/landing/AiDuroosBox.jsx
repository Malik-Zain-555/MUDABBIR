import { aiCard } from "../../data/landingData";
import PhotoCard from "./PhotoCard";

// "AI Content Generation": one wide photo card leading to the duroos and khutbaat.
export default function AiDuroosBox() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-10" aria-label="AI duroos and khutbaat">
      <PhotoCard card={aiCard} wide />
    </section>
  );
}
