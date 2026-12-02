---
name: listaso-media-curation
description: Curate, license, prepare and register stock photos and videos (Envato first) for a Listaso page or section. Use when choosing, replacing or auditing editorial media, writing a slot brief, searching Envato, deciding image vs video vs motion graphic, cropping/encoding assets, or fixing repeated or non-playing media.
---

# Listaso Media Curation

Authority: `docs/PROJECT_MASTER.md`, DEC-012 and DEC-028 (Envato). This skill
filters and prepares media; it never invents product facts, customers or
metrics, and it does not authorize production, `main`, deploys or new
dependencies.

## Workflow (one page at a time, Erick reviews the result)

1. **Inventory the page.** List every section in render order with its current
   media, frame ratio (desktop and mobile), component and props. Note
   duplicates with other routes and media that never plays. Use
   `docs/quality/MEDIA_AUDIT_2026-11-18.md` as the starting point and the
   current code as the source of truth.
2. **Decide the medium per slot** with `references/visual-direction.md`:
   real photo, stock video, Listaso UI/motion graphic (internal production),
   authentic material (people, offices, customers) or no media. Section
   changes are allowed when they make the story clearer; record them.
3. **Write the slot brief**: message of the copy next to it, subject, action,
   must-show, must-avoid, ratio, crop focus, light/colour.
4. **Search Envato** with `references/envato-workflow.md` using the section's
   keywords (heading, lead, copy). Compare 2–3 candidates internally with the
   rubric; check the full photo or whole clip, not the thumbnail.
5. **Decide and implement the best fit.** Erick asked (18 Nov 2026) not to be
   given options: pick the winner, implement it and report what was chosen
   and why in one line per slot. Ask only when nothing in the library fits.
6. **Download, license and register.** Pages in Home and other routes also
   need SEO-grade alt text (subject + action + context, no "image of",
   ≤ 140 characters, no keyword stuffing) and descriptive kebab-case file
   names. Register the licence to the Listaso
   website project, then fill the registry fields
   (`references/envato-workflow.md`).
7. **Prepare files** with `references/export-specs.md`: crops per breakpoint,
   WebP/AVIF, MP4 H.264 + poster, budgets. Masters stay outside `public/`.
8. **Integrate** through the existing media consumers; Server Components by
   default, playback logic only in the shared client video component.
9. **Verify**: lint, typecheck, build, `docs:check`, `git diff --check`; visual
   QA at 390/768/1440 in light and dark; playback, pause control, reduced
   motion, no layout shift. Update WORKLOG and the media audit.

## Hard rules

- Never reuse the same asset, or a near-identical shot from the same shoot,
  on two slots or two routes. Responsive variants of one slot are fine.
- Stock never represents a named customer, employee, office, testimonial,
  partner, or the Listaso interface. Screens in stock must be blurred,
  generic or unreadable.
- No visible third-party brands, logos, readable signage or software UI.
- No watermarked previews, thumbnails or hotlinks in the site. Self-host.
- A video is only done when it actually plays (`currentTime` advances) and has
  a poster, pause control and reduced-motion fallback.
- About, Join us, Listaso Impact and Contact need authentic material for
  people/offices; stock only for neutral context, never captioned as Listaso.
- Product demos (UI, flows) are internal production or motion graphics, not
  stock. Stock video is contextual B-roll.
- Report skipped checks as pending, never as passed.

## References

- `references/visual-direction.md` — brand look, selection rubric, rejects.
- `references/envato-workflow.md` — search, licensing, registry fields.
- `references/export-specs.md` — ratios, budgets, sharp/ffmpeg recipes.
- Brand palette and imagery basics:
  `../listaso-design-system/references/brand-foundations.md` and
  `../listaso-design-system/references/imagery-and-icons.md`.
- Performance: `../listaso-web-performance/SKILL.md`. Motion graphics:
  `../motion-design/` and `../listaso-gsap-motion/`.
