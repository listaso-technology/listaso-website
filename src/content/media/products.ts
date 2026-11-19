/**
 * Temporary photography for the product pages (DEC-009).
 *
 * Same format as `placeholders.ts`. Every file is a self-hosted, optimized
 * Unsplash placeholder (free Unsplash License, never Unsplash+; license
 * checked through the photo's download endpoint on 2026-10-12). They show
 * generic operations and never represent a Listaso customer, employee or
 * documented deployment. Crops avoid visible third-party brands.
 */
export type PhotoSlot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  unsplashUrl: string;
  photographer: string;
  photographerUrl: string;
  downloadedOn: string;
  status: "placeholder" | "requested" | "replaced";
  designBrief: string;
};

/** Licensed stock photo used in the Products hub; source and license stay auditable. */
export type EnvatoPhotoSlot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  envatoUrl: string;
  itemId: string;
  photographer: string;
  downloadedOn: string;
  license: "Envato Elements Lifetime Commercial License";
  status: "placeholder" | "licensed";
  designBrief: string;
};

export const productsHubMedia = {
  inventoryScanner: {
    src: "/images/products/hub/warehouse-inventory-envato.webp",
    width: 1200,
    height: 800,
    alt: "Warehouse worker scanning a pallet with a barcode reader",
    envatoUrl: "https://app.envato.com/search/photos/5b5281f6-1094-470f-941c-223e01340e80",
    itemId: "5b5281f6-1094-470f-941c-223e01340e80",
    photographer: "eakkachaih",
    downloadedOn: "2026-11-17",
    license: "Envato Elements Lifetime Commercial License",
    status: "placeholder",
    designBrief:
      "Generic warehouse staff scanning inventory; stock photography, not a Listaso customer or employee.",
  } satisfies EnvatoPhotoSlot,
};

/**
 * “Explore Listaso” previews on /products/ (DEC-028): one Envato photo per
 * product, unique on the site, pre-cropped to the 8:5 desktop frame
 * (1200×750 WebP); the 4:3 mobile frame trims the sides. Masters live in
 * `assets/media/masters/envato/products/explorer/`.
 */
function explorerPhoto(name: string, itemId: string, photographer: string, alt: string, designBrief: string): EnvatoPhotoSlot {
  return {
    src: `/images/products/hub/explorer/${name}.webp`,
    width: 1200,
    height: 750,
    alt,
    envatoUrl: `https://app.envato.com/photos/${itemId}`,
    itemId,
    photographer,
    downloadedOn: "2026-11-18",
    license: "Envato Elements Lifetime Commercial License",
    status: "licensed",
    designBrief,
  };
}

export const productsExplorerMedia = {
  preSales: explorerPhoto(
    "pre-sales-rep-taking-order-tablet-store-counter",
    "9bc2dc46-d102-4daf-8b42-0648eb85cb68",
    "YuriArcursPeopleimages",
    "A sales rep takes an order on a tablet with a store owner at her shop counter",
    "Field sales visit: rep and store owner building an order on a tablet.",
  ),
  directSales: explorerPhoto(
    "direct-sales-driver-checking-van-inventory-handheld",
    "547e505d-d246-46a6-8d23-ced5c1984034",
    "YuriArcursPeopleimages",
    "A route driver checks the stock loaded in his van on a handheld device before a store stop",
    "Direct store delivery: driver selling and invoicing from the truck inventory.",
  ),
  delivery: explorerPhoto(
    "delivery-driver-confirming-route-by-van",
    "b9383716-fdc9-4a78-a839-81ee88948599",
    "prathanchorruangsak",
    "A delivery driver confirms the next stop on a handheld device beside his loaded van",
    "Route delivery: driver confirming stops next to the van.",
  ),
  backOffice: explorerPhoto(
    "back-office-team-reviewing-operations-computer",
    "738dea87-ffe0-4947-9ecc-b11102da3c44",
    "bernardbodo",
    "An office team reviews daily operations together at a computer",
    "Back office: team managing orders, routes and reports from one screen.",
  ),
  b2bEcommerce: explorerPhoto(
    "b2b-ecommerce-cafe-owner-ordering-online-laptop",
    "f8338cbc-8cbb-4fa9-a8ec-6015018dbf61",
    "Iakobchuk",
    "A café owner places a supply order online from a laptop at his counter",
    "Customer self-service: business buyer ordering online at any time.",
  ),
  forms: explorerPhoto(
    "forms-merchandiser-photographing-produce-shelf",
    "cf23add0-fb77-467b-8cca-93a917e89d01",
    "DragonImages",
    "A merchandiser photographs a fresh produce aisle with a smartphone during a store check",
    "Forms and surveys: shelf photo captured during a store visit.",
  ),
  customDevelopment: explorerPhoto(
    "custom-development-developers-reviewing-code",
    "90966297-e58f-421a-b9ca-e50786b74669",
    "Pressmaster",
    "Two developers review code together on a desktop monitor",
    "Custom development: team building reports and features.",
  ),
} as const;

const downloadedOn = "2026-10-12";

export const productMedia = {
  preSalesTablet: {
    src: "/images/products/presales-tablet-order.webp",
    width: 1000,
    height: 1250,
    alt: "A person reviewing a list of orders on a tablet",
    unsplashUrl: "https://unsplash.com/photos/37UYj2pnRac",
    photographer: "Björn Antonissen",
    photographerUrl: "https://unsplash.com/@bjornftw",
    downloadedOn,
    status: "placeholder",
    designBrief:
      "Sales rep with a tablet inside a customer's store, reviewing the catalog with the owner; warm light, no visible third-party brands.",
  },
  dsdCrates: {
    src: "/images/products/dsd-produce-crates.webp",
    width: 1000,
    height: 1250,
    alt: "Workers unloading crates of fresh produce from a truck",
    unsplashUrl: "https://unsplash.com/photos/txJVNc4sBIU",
    photographer: "Ali Nuredini",
    photographerUrl: "https://unsplash.com/@alinuredini",
    downloadedOn,
    status: "placeholder",
    designBrief:
      "Route driver delivering product from the truck straight to a store, with a handheld printer or phone in view.",
  },
  inventoryFloor: {
    src: "/images/products/inventory-warehouse-floor.webp",
    width: 1000,
    height: 1250,
    alt: "Warehouse staff walking between rows of pallet racks",
    unsplashUrl: "https://unsplash.com/photos/c_4eaGRDSVU",
    photographer: "Adrian Sulyok",
    photographerUrl: "https://unsplash.com/@sulyok_imaging",
    downloadedOn,
    status: "placeholder",
    designBrief:
      "Distribution warehouse with a picker scanning product; deep aisle perspective, food and beverage stock.",
  },
  inventoryForklift: {
    src: "/images/products/inventory-forklift.webp",
    width: 640,
    height: 800,
    alt: "A forklift parked inside a clean warehouse",
    unsplashUrl: "https://unsplash.com/photos/HbUhHmGCB-w",
    photographer: "Homa Appliances",
    photographerUrl: "https://unsplash.com/@homaappliances",
    downloadedOn,
    status: "placeholder",
    designBrief:
      "Cold storage or fresh product area with labeled lots and expiration dates, without readable brand packaging.",
  },
  deliveryHandTruck: {
    src: "/images/products/delivery-hand-truck.webp",
    width: 1000,
    height: 1250,
    alt: "A delivery worker moving a stack of boxes on a hand truck",
    unsplashUrl: "https://unsplash.com/photos/GgmZ23grWNY",
    photographer: "Richard Stachmann",
    photographerUrl: "https://unsplash.com/@stachmann",
    downloadedOn,
    status: "placeholder",
    designBrief:
      "Driver completing a delivery at a store's back door, capturing the customer's signature on a phone.",
  },
  deliveryDriver: {
    src: "/images/products/delivery-driver-van.webp",
    width: 880,
    height: 660,
    alt: "A smiling driver at the wheel of a delivery van",
    unsplashUrl: "https://unsplash.com/photos/zxsh85YyplA",
    photographer: "Polina Kuzovkova",
    photographerUrl: "https://unsplash.com/@p_kuzovkova",
    downloadedOn,
    status: "placeholder",
    designBrief: "Delivery driver on route, phone mounted in the cab showing the day's stops.",
  },
  backOfficeDashboards: {
    src: "/images/products/backoffice-dashboards.webp",
    width: 1000,
    height: 1250,
    alt: "A person working on a laptop that shows sales charts",
    unsplashUrl: "https://unsplash.com/photos/KNQUEQwTCY4",
    photographer: "Apex Virtual Education",
    photographerUrl: "https://unsplash.com/@apexvirtualeducation",
    downloadedOn,
    status: "placeholder",
    designBrief:
      "Distributor's office team reviewing the Listaso Back Office on a desktop screen; real workspace, no staged meeting.",
  },
  formsShelf: {
    src: "/images/products/forms-produce-shelf.webp",
    width: 640,
    height: 800,
    alt: "Fresh produce on refrigerated store shelves",
    unsplashUrl: "https://unsplash.com/photos/sn4P-PL79ow",
    photographer: "Hanz Dela Cruz",
    photographerUrl: "https://unsplash.com/@hanz_dc",
    downloadedOn,
    status: "placeholder",
    designBrief:
      "Rep photographing a shelf during a store visit; product placement visible, no readable third-party packaging.",
  },
  customWhiteboard: {
    src: "/images/products/custom-whiteboard.webp",
    width: 1200,
    height: 900,
    alt: "Two people sketching a screen design on a whiteboard",
    unsplashUrl: "https://unsplash.com/photos/26MJGnCM0Wc",
    photographer: "Kaleidico",
    photographerUrl: "https://unsplash.com/@kaleidico",
    downloadedOn,
    status: "placeholder",
    designBrief:
      "Listaso team and a distributor mapping a custom report or workflow together; collaborative, not a staged meeting.",
  },
} as const satisfies Record<string, PhotoSlot>;

export type ProductMediaId = keyof typeof productMedia;
