# Movimiento web en Listaso

Adaptación escrita por Codex el 17 de noviembre de 2026, conservada al instalar
el contenido original. Aplica a UI del sitio (GSAP, CSS, scroll).

This Listaso adaptation is informed by the MIT-licensed
[LottieFiles Motion Design Skill](https://github.com/LottieFiles/motion-design-skill/tree/f9a8a041b85185ee4881b3471d3415e939aac772/skills/motion-design).
The upstream skill is the source for its broad motion-design framework; this
file records the project-specific workflow and constraints. See `SOURCE.md`.

## Workflow

Before implementing motion, answer these questions:

1. What should the visitor understand or feel after the motion?
2. What is the sequence: what changes first, what follows, and where does it
   settle?
3. Which smallest set of properties explains that change?
4. Which duration and easing match the distance and importance?
5. How does the interaction work with keyboard, touch, scrolling, and reduced
   motion?

For Listaso marketing UI, start with a calm, direct, businesslike character.
Use the approved duration/easing tokens and semantic colors. Keep transitions
short and purposeful; avoid adding ambient motion to explain a state change.

## Interaction and scrolling

- Keep native scrolling in control. Do not trap wheel/touch input, force a scroll
  direction, or pin narrative sections unless the task explicitly needs it and
  the content remains reachable without motion.
- Make a scroll-driven state understandable through the static content and
  controls. Provide an equivalent click or keyboard action when the state is
  interactive.
- Keep scroll triggers local to their component, scope selectors, and clean up
  triggers and timelines when the component unmounts or its responsive setup
  changes.
- Respect `prefers-reduced-motion`: preserve state and content while removing
  travel, scaling and nonessential transitions.
- Prefer opacity and transform for short transitions. Avoid layout animation,
  redundant timelines, competing transforms on one element, and continuous
  loops without a user-facing purpose.

## Project precedence

This skill does not authorize new dependencies, product claims, routes,
publishing, or infrastructure changes. Follow `AGENTS.md`, `docs/PROJECT_MASTER.md`,
`docs/DECISIONS.md`, and `listaso-gsap-motion` first. An explicit user request may
authorize a dependency or animation technique for that task; the rest of the
project's accessibility, performance and architectural rules still apply.

## Review

Check the static state, click/keyboard behavior, scroll direction in both
directions, resize/orientation changes, mobile and desktop breakpoints, and
reduced motion. Report any browser checks that could not be run.
