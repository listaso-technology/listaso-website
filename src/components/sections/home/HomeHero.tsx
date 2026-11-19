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
      <Container width="wide" className="grid grid-cols-1 items-center gap-8 py-16 sm:gap-12 md:gap-8 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8 lg:py-16 xl:gap-12">
        <div data-reveal="group" className="relative z-10 flex min-w-0 flex-col gap-4 sm:gap-6">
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
              className="w-full sm:w-auto"
              data-analytics-event="cta_demo_click"
              data-analytics-location="hero"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              data-analytics-event="cta_secondary_click"
              data-analytics-location="hero"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
          <ul data-reveal-item className="flex flex-wrap gap-x-4 gap-y-3 text-small text-fg-default sm:gap-x-8 sm:gap-y-2">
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
