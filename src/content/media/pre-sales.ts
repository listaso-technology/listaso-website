import type { EnvatoPhotoSlot } from "./products";
import type { EditorialVideo } from "./video";

/**
 * Stock photography used only by /pre-sales/. It illustrates generic field
 * sales workflows and never represents a Listaso customer or interface.
 */
export type PreSalesPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  sourceUrl: string;
  photographer: string;
  licenseUrl: string;
  downloadedOn: string;
  status: "replaced";
  designBrief: string;
};

const pexelsLicense = "https://www.pexels.com/license/";
const downloadedOn = "2026-11-10";

function photo(
  src: string,
  width: number,
  height: number,
  alt: string,
  slug: string,
  photographer: string,
  designBrief: string,
): PreSalesPhoto {
  return {
    src,
    width,
    height,
    alt,
    sourceUrl: `https://www.pexels.com/photo/${slug}/`,
    photographer,
    licenseUrl: pexelsLicense,
    downloadedOn,
    status: "replaced",
    designBrief,
  };
}

export const preSalesMedia = {
  hero: photo(
    "/images/products/pre-sales/hero-tablet-store.webp",
    1000,
    1250,
    "Two people reviewing products and an order on a tablet at a store counter",
    "two-women-choosing-product-at-the-store-6925906",
    "Tom Tillhub",
    "A field rep and store customer reviewing a product catalog on a tablet; warm retail context with no visible third-party brands.",
  ),
  catalog: photo(
    "/images/products/pre-sales/catalog-display.webp",
    1280,
    960,
    "A person using a phone to photograph products on a store display",
    "a-person-holding-smartphone-6115031",
    "cottonbro studio",
    "A representative documenting a product display during a store visit.",
  ),
  payment: photo(
    "/images/products/pre-sales/payment-signature.webp",
    1280,
    960,
    "A customer signing on a handheld device after a delivery",
    "customer-signing-in-cellphone-after-receiving-parcel-from-delivery-courier-6721914",
    "Kampus Production",
    "A customer confirming a transaction on a handheld device; no visible third-party branding.",
  ),
  visitOrder: photo(
    "/images/products/pre-sales/visit-order-tablet.webp",
    1280,
    960,
    "Two people using a tablet to review products at a store counter",
    "women-looking-at-products-on-a-tablet-6925907",
    "Tom Tillhub",
    "A sales rep building an order with a customer from a digital catalog.",
  ),
  visitOffice: photo(
    "/images/products/pre-sales/visit-office-orders.webp",
    1280,
    960,
    "An office worker reviewing order documents beside a laptop",
    "black-woman-working-with-documents-in-office-5668879",
    "Sora Shimazaki",
    "Back-office review of order information after a field visit.",
  ),
} as const satisfies Record<string, PreSalesPhoto>;

/** Existing local Pexels clip, used as an illustrative warehouse handoff. */
export const preSalesVideo = {
  src: "/videos/home/warehouse-picking-4292299.mp4",
  sourceUrl: "https://www.pexels.com/video/man-working-inside-the-warehouse-4292299/",
  photographer: "Tiger Lily",
  licenseUrl: pexelsLicense,
  downloadedOn,
  notes: "First seven seconds; loaded only when the final visit step is active and not shown with reduced motion.",
} as const;

/* ------------------------------------------------------------------------
 * Envato media for /pre-sales/ (DEC-028, 18 Nov 2026). Unique on the site.
 * Masters: assets/media/masters/envato/pre-sales/{features,store-visit}/.
 * --------------------------------------------------------------------- */

const envatoLicensedOn = "2026-11-18";

function visitPhoto(name: string, itemId: string, photographer: string, alt: string, designBrief: string): EnvatoPhotoSlot {
  return {
    src: `/images/products/pre-sales/store-visit/${name}.webp`,
    width: 1400,
    height: 1050,
    alt,
    envatoUrl: `https://app.envato.com/photos/${itemId}`,
    itemId,
    photographer,
    downloadedOn: envatoLicensedOn,
    license: "Envato Elements Lifetime Commercial License",
    status: "licensed",
    designBrief,
  };
}

/** “A store visit”, one 4:3 photo per step, in step order. */
export const preSalesVisitMedia = [
  visitPhoto(
    "open-customer-rep-reviews-account-tablet-store",
    "cb9a3b7e-ca9e-4837-b810-c21429bafa08",
    "mstandret",
    "A rep reviews a customer's account on a tablet in the store before the visit",
    "Open the customer: balance, last orders and notes before walking in.",
  ),
  visitPhoto(
    "build-order-rep-and-owner-tablet-grocery",
    "c403bb74-c262-4b31-9c68-9aa78aa8e580",
    "reezky11",
    "A store owner and a rep build an order together on a tablet in a grocery store",
    "Build the order from the catalog with the customer's prices.",
  ),
  visitPhoto(
    "collect-payment-owner-reviews-invoice-tablet-counter",
    "41ddc6bb-e85e-49a8-be1c-8791c35da561",
    "traimakivan",
    "A shop owner reviews an open invoice with a rep at her counter before paying",
    "Collect if needed: record a full or partial payment against open invoices.",
  ),
  visitPhoto(
    "send-order-warehouse-picks-order-tablet",
    "3ca1254a-bbc5-4e72-be79-ec62fd69e984",
    "seventyfourimages",
    "A warehouse worker checks a new order on a tablet while picking from the shelves",
    "Send it: the warehouse sees the order at once.",
  ),
] as const;

const clipBase = "/videos/pre-sales";

/** Bento clips, in photo-cell order: “Photo catalog”, “Payment collection”. */
export const preSalesFeatureClips = [
  {
    kind: "video",
    src: `${clipBase}/photo-catalog-rep-shows-tablet-store-owner.mp4`,
    poster: `${clipBase}/photo-catalog-rep-shows-tablet-store-owner-poster.webp`,
    width: 1280,
    height: 720,
    label: "a rep shows a store owner the product catalog on a tablet",
    envato: {
      id: "1ba15304-6018-44bc-a531-d8d0d7113d0b",
      title: "Man and Woman Discussing Tablet Inside a Store",
      author: "SSTKPresents",
      url: "https://app.envato.com/stock-video/1ba15304-6018-44bc-a531-d8d0d7113d0b",
      licensedOn: envatoLicensedOn,
      segment: "2s–10s, 1280×720, no audio",
    },
  },
  {
    kind: "video",
    src: `${clipBase}/payment-collection-store-owner-pays-card-delivery.mp4`,
    poster: `${clipBase}/payment-collection-store-owner-pays-card-delivery-poster.webp`,
    width: 1280,
    height: 720,
    label: "a store owner pays by card when her order arrives",
    envato: {
      id: "d9a8eedd-23b0-4085-b381-436b85f86ca5",
      title: "Woman Receives Delivery and Pays at Business",
      author: "Tonefotografia",
      url: "https://app.envato.com/stock-video/d9a8eedd-23b0-4085-b381-436b85f86ca5",
      licensedOn: envatoLicensedOn,
      segment: "1.5s–8.5s, 1280×720, no audio",
    },
  },
] as const satisfies readonly EditorialVideo[];
