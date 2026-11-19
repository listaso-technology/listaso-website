import type { EditorialVideo } from "./video";

/** Envato media for /b2b-ecommerce/ (DEC-028). Master: assets/media/masters/envato/b2b-ecommerce/features/. */
export const b2bFeaturesClip = {
  kind: "video",
  src: "/videos/b2b-ecommerce/staff-helps-business-customer-catalog-tablet.mp4",
  poster: "/videos/b2b-ecommerce/staff-helps-business-customer-catalog-tablet-poster.webp",
  width: 1280,
  height: 720,
  label: "a store employee shows a business customer their catalog on a tablet",
  envato: {
    id: "fe0a79a1-6f2e-477f-b685-d03b2d90810f",
    title: "Store Clerk Helping Customer in Grocery Store Aisle",
    author: "Evgeny_Gonchar",
    url: "https://app.envato.com/stock-video/fe0a79a1-6f2e-477f-b685-d03b2d90810f",
    licensedOn: "2026-11-18",
    segment: "3s–11s, 1280×720, no audio",
  },
} as const satisfies EditorialVideo;
