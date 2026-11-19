# Media masters

Source files for editorial photos and videos. They are **not** served by the
site: the build only uses the optimized copies in `public/images/` and
`public/videos/`, generated from these masters.

```text
assets/media/masters/<provider>/<route>/<section>/<descriptive-name>.<ext>
```

- `masters/` is ignored by Git (originals are large). Each master is listed
  with provider ID, author and licence in `src/content/media/` next to the
  slot that uses it, so it can be downloaded again from the provider.
- Envato items are licensed to the Listaso website project (DEC-028).
- Optimized web files: `public/images/<route>/<section>/<name>-<width>.webp`.

Workflow and specs: `.agents/skills/listaso-media-curation/`.
