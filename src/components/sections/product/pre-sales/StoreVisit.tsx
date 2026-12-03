import { preSalesVisitMedia } from "@/content/media/pre-sales";
import { visit } from "@/content/products/pre-sales";
import { StoryPhoto } from "../../variants/ImageBand";
import { StickyStory, type StoryStep } from "../../variants/StickyStory";

/** "A store visit": the four steps with a sticky Envato photo per step. */
export function StoreVisit() {
  const steps: StoryStep[] = visit.steps.map((step, index) => ({
    ...step,
    media: <StoryPhoto photo={preSalesVisitMedia[index]} />,
  }));

  return <StickyStory id="visit-title" copy={visit} steps={steps} tone="alt" />;
}
