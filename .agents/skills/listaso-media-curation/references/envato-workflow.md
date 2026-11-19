# Envato workflow

Access: Envato (app.envato.com) with Listaso's premium subscription, signed in
by Erick in the browser used for the task. Never create accounts, buy plans,
or store credentials. If the session is missing, stop and ask Erick to sign in.

## Search

- Build queries from the slot brief: action + context + device, e.g.
  `sales rep tablet grocery store`, `warehouse barcode scanning boxes`,
  `delivery driver signature tablet`, `cold storage pallets produce`.
- Filters: Photos or Stock Video; orientation matching the frame; for video
  prefer 1080p/4K, real footage (not AI), no music needed.
- Try Spanish/Latin context words (`latin`, `hispanic`, `mexico`) when people
  appear. Use Envato's similar/"more from this shoot" to see the series and
  avoid using two shots of the same shoot.
- Prefer Envato's own stock. Ignore AI-generated results unless Erick asks.

## Shortlist format (per slot)

| Slot | Candidate | Envato ID / URL | Author | Type | Score | Fit / risks |

## Licensing and download

1. Download the chosen asset only (one licence per used item).
2. When Envato asks, register the licence to the project **"Listaso website
   (listaso.com / listaso.net)"**. Each download creates one licence; avoid
   repeated downloads of the same item.
3. Keep the licence certificate/ID in the registry; do not commit PDFs with
   personal data.
4. The built-in browser saves downloads to the Mac's `~/Downloads`; the
   signed CDN link is not reachable from the work shells. Move or grant
   access to the downloaded masters before preparing files.
5. Masters are saved outside `public/` (e.g. `~/Listaso-media-masters/`) and
   never committed when large.

## Registry fields (one entry per slot)

`id` (route-section-n), `route`, `section`, `type` (image|video),
`provider` (envato), `providerId`, `url`, `title`, `author`, `licenseId`,
`licensedOn`, `sceneFamily`, `master` (WxH, duration, codec), `files`
(paths, bytes), `crop` (focus per breakpoint), `alt` (EN), `status`
(candidate | approved | licensed | integrated | replaced).
The registry lives in `src/content/media/` next to the consumers.
