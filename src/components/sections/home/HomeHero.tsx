import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { hero } from "@/content/home/en";
import backdrops from "../backdrops.module.css";
import { Signature } from "../Signature";
import { Stars } from "./Stars";
import { HomeHeroArtwork } from "./HomeHeroArtwork";

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      data-surface="band"
      data-story-section
      className={`${backdrops.brandMesh} overflow-hidden`}
    >
      <Container width="wide" className="grid items-center gap-12 py-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:py-16 xl:gap-12">
        <div data-reveal="group" className="relative z-10 flex flex-col gap-6">
          <p data-reveal-item className="text-eyebrow font-bold uppercase text-fg-accent">
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" data-reveal="mask" className="overflow-hidden text-display text-balance text-fg-heading">
            <span data-reveal-content className="block">
              <Signature text={hero.title} />
            </span>
          </h1>
          <p data-reveal-item className="max-w-2xl text-lead text-fg-muted">
            {hero.lead}
          </p>
          <div data-reveal-item className="flex flex-wrap gap-4">
            <Button
              href={hero.primaryCta.href}
              size="lg"
              data-analytics-event="cta_demo_click"
              data-analytics-location="hero"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              size="lg"
              data-analytics-event="cta_secondary_click"
              data-analytics-location="hero"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
          <ul data-reveal-item className="flex flex-wrap gap-x-8 gap-y-2 text-small text-fg-default">
            {hero.ratings.map((rating) => (
              <li key={rating.label} className="flex items-center gap-2">
                <Stars />
                <strong className="font-bold">{rating.score}</strong>
                <span>{rating.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <HomeHeroArtwork />
      </Container>
    </section>
  );
}
