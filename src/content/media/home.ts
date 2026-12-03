/** Home media. Stock photos never represent actual Listaso customers or software. */

/**
 * Envato photo for a Home slot (DEC-028). Optimized copies live in `base`
 * (`-640`, `-960`, `-1440` WebP, 3:2); the licensed master is kept outside
 * the build in `assets/media/masters/envato/home/capabilities/`.
 */
export type HomePhoto = {
  base: string;
  alt: string;
  /** CSS object-position that keeps the subject inside narrow/portrait crops. */
  position: string;
  envato: { id: string; title: string; author: string; url: string; licensedOn: string };
};

const envatoLicence = {
  type: "Envato lifetime commercial licence, Listaso website project",
  licensedOn: "2026-11-18",
} as const;

function envatoPhoto(
  name: string,
  id: string,
  title: string,
  author: string,
  alt: string,
  position: string,
): HomePhoto {
  return {
    base: `/images/home/capabilities/${name}`,
    alt,
    position,
    envato: { id, title, author, url: `https://app.envato.com/photos/${id}`, licensedOn: envatoLicence.licensedOn },
  };
}

export const homeMediaLicense = envatoLicence;

/**
 * “One connected distribution workflow” artwork, in step order. Composites
 * supplied by Marketing (photo + illustrative Listaso UI cards) on a
 * transparent background, trimmed to a shared 962×1255 canvas so the layers
 * stay aligned while they crossfade. Responsive widths: 480, 720 and 962.
 */
export type WorkflowArtwork = {
  base: string;
  alt: string;
};

export const workflowArtworkSize = { width: 962, height: 1255, widths: [480, 720, 962] } as const;

export const workflowArtworkSource = {
  supplier: "Listaso Marketing",
  receivedOn: "2026-11-18",
  notes: "Marketing composites for Home; not Envato stock. Transparent WebP, alpha preserved.",
} as const;

export const homeWorkflowMedia = [
  {
    base: "/images/home/workflow/sales-rep-tablet-order-store-aisle",
    alt: "A sales rep and a store buyer review an order on a rugged tablet in a beverage aisle, next to a product card with price and quantity",
  },
  {
    base: "/images/home/workflow/warehouse-picker-barcode-scan-pallet",
    alt: "A warehouse worker scans the barcode on a pallet of bottled products while a pick ticket shows the order as fulfilled",
  },
  {
    base: "/images/home/workflow/driver-delivery-signature-tablet-store",
    alt: "A store customer signs for a delivery on the driver’s rugged tablet, with the delivery route showing two stops",
  },
  {
    base: "/images/home/workflow/back-office-sales-dashboard-laptop",
    alt: "An office manager reviews a sales dashboard with revenue and profit by order on a laptop overlooking the warehouse",
  },
] as const satisfies readonly WorkflowArtwork[];

/** Capability cards, in card order: B2B e-Commerce, Forms, Integrations, Industries. */
export const homeCapabilityMedia = [
  envatoPhoto(
    "b2b-ecommerce-store-employee-ordering-grocery-aisle",
    "45e1d67a-7871-48fd-baf1-e205396b46fd",
    "Person Taking Notes in Supermarket Aisle",
    "LightFieldStudios",
    "A grocery store employee in an apron writes down a product order beside a refrigerated aisle",
    "58% 45%",
  ),
  envatoPhoto(
    "forms-field-rep-photographing-store-shelf",
    "3e3766e2-d151-4091-ae2f-a9ee1346d2ff",
    "Woman Smiling and Taking Picture in Grocery Store",
    "DC_Studio",
    "A field rep photographs a fresh produce display with her phone during a store visit",
    "62% 40%",
  ),
  envatoPhoto(
    "integrations-operations-manager-invoices-laptop",
    "79b48c5a-0530-48f4-9850-629fe2a6e711",
    "Man in Manufacturing Workplace with Laptop and Paperwork",
    "drazenphoto",
    "An operations manager checks invoices against a laptop at a distribution facility workstation",
    "32% 50%",
  ),
  envatoPhoto(
    "industries-beverage-distribution-inventory-tablet",
    "e0958497-1e4a-489a-8830-9a280ee14984",
    "Man Inspects Orange Juice Inventory with Tablet in Warehouse",
    "WBMUL",
    "A supervisor checks pallets of bottled juice on a tablet in a beverage distribution warehouse",
    "72% 45%",
  ),
] as const;
