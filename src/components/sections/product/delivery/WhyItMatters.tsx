import { Container } from "@/components/layout/Container";
import { EditorialVideo } from "@/components/media/EditorialVideo";
import { deliveryWhyClip } from "@/content/media/delivery";
import { routeExample, whyItMatters } from "@/content/products/delivery";
import backdrops from "../../backdrops.module.css";
import { SectionHeader } from "../../SectionHeader";
import { RouteStory } from "./RouteStory";
import styles from "./WhyItMatters.module.css";

/**
 * Benefit → route stop it illustrates: signed proof → "Signed", returns →
 * "1 return logged", payments → "Paid at the door", routes → "Next stop".
 * The benefits are listed in route order so they light up top to bottom as
 * the truck advances (same approved copy, presentation order only).
 */
const benefitOrder = [0, 1, 3, 2] as const;
const orderedChecks = benefitOrder.map((index) => whyItMatters.checks[index]);
const benefitStops = [0, 1, 2, 3] as const;

/** "Why it matters" on the brand band: benefits linked to an animated day's route over the delivery clip. */
export function WhyItMatters() {
  return (
    <section aria-labelledby="why-title" data-surface="band" data-story-section className={`${backdrops.brandMesh} ${styles.section}`}>
      <span aria-hidden="true" className={styles.grid} />
      <Container width="wide" className={styles.layout}>
        <SectionHeader id="why-title" eyebrow={whyItMatters.eyebrow} title={whyItMatters.title} lead={whyItMatters.lead} />
        <RouteStory
          checks={orderedChecks}
          route={routeExample}
          links={benefitStops}
          photo={<EditorialVideo clip={deliveryWhyClip} className={styles.photoImage} />}
        />
      </Container>
    </section>
  );
}
