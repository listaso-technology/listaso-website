import type { EditorialVideo } from "./video";

/**
 * Envato media for /inventory/ (DEC-028).
 * Masters: assets/media/masters/envato/inventory/{Features,Built for food distribution}/.
 */
const base = "/videos/inventory";
const licensedOn = "2026-11-19";

function clip(
  name: string,
  label: string,
  envato: { id: string; title: string; author: string; segment: string },
): EditorialVideo {
  return {
    kind: "video",
    src: `${base}/${name}.mp4`,
    poster: `${base}/${name}-poster.webp`,
    width: 1280,
    height: 720,
    label,
    envato: { ...envato, url: `https://app.envato.com/stock-video/${envato.id}`, licensedOn },
  };
}

/** Bento clips, in photo-cell order: “Receive from vendors”, “Catch-weight Products”. */
export const inventoryFeatureClips = [
  clip("receiving-clerk-checks-boxes-on-tablet-by-van", "a worker checks incoming boxes against the order on a tablet", {
    id: "40573c00-b124-40a1-8062-51f0127e525f",
    title: "Professional Delivery Driver Using Tablet Beside a White Loading Van",
    author: "YuriArcursPeopleimages",
    segment: "0s–5.4s, 3840×2160 → 1280×720, no audio",
  }),
  clip("driver-reviews-order-weights-tablet-in-van", "a driver reviews an order on a tablet with a box beside her", {
    id: "3a1ef37d-ca17-4eb8-867c-1f8e54fd8ec7",
    title: "Female Delivery Worker Using Digital Tablet inside a Van",
    author: "africaimages",
    segment: "1.8s–8.8s, 4096×2160 center crop 16:9 → 1280×720, no audio",
  }),
] as const;

/** “Built for food distribution” (FreshProduct), next to the plans panel. */
export const inventoryFreshClip = clip(
  "driver-checks-lot-list-tablet-in-van",
  "a driver checks the load list on a tablet with boxes on the passenger seat",
  {
    id: "658af247-9869-4eea-a97b-09f0827f99c1",
    title: "Young Delivery Man Using a Digital Tablet Inside a Van",
    author: "YuriArcursPeopleimages",
    segment: "0s–6s, 4096×2160 center crop 16:9 → 1280×720, no audio",
  },
);
