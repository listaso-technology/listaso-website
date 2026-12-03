/**
 * Accounting system integrations (/quickbooks/, /sage/, /acumatica/, /sap/,
 * /netsuite/, /zoho/, /acctivate/, /accountmate/). Source: start-version/
 * source/build/pages_more.py, erp_page() and integrations_body().
 *
 * The same claims (certified, two-way, real time, GPS, Zoho CRM) are already
 * published on the WordPress pages of these URLs. Sync tables are technical
 * facts: REQUIERE VALIDACIÓN DEV before cutover
 * (docs/content/INTEGRATIONS_CONTENT_CONTRACT.md).
 */
import { customers } from "@/content/home/en";
import type { Feature, ProductHeroContent, SectionCopy } from "@/content/products/types";

export type SyncDirection = "in" | "out" | "both";

export type SyncRow = { item: string; direction: SyncDirection };

export type SystemQuote = { text: string; cite: string };

export type IntegrationSystem = {
  slug: string;
  path: `/${string}/`;
  name: string;
  /** One-line description for the hub card. */
  summary: string;
  metadata: { title: string; description: string };
  hero: ProductHeroContent;
  features: readonly Feature[];
  sync: readonly SyncRow[];
  quote?: SystemQuote;
};

const hero = (name: string, title: ProductHeroContent["title"], lead: string, plan?: string): ProductHeroContent => ({
  breadcrumb: name,
  eyebrow: `${name} integration`,
  title,
  lead,
  plan,
});

export const integrationSystems = [
  {
    slug: "quickbooks",
    path: "/quickbooks/",
    name: "QuickBooks",
    summary: "Certified app for QuickBooks Desktop and Online.",
    metadata: {
      title: "QuickBooks Integration for Distributors | Listaso",
      description:
        "Certified QuickBooks Desktop and Online app. Sync customers, items, price levels, inventory, orders, invoices and payments. No double entry for distributors.",
    },
    hero: hero(
      "QuickBooks",
      { emphasis: "QuickBooks", rest: "in every part of your operation" },
      "Sync your QuickBooks customers and products to Listaso in minutes. Take orders anywhere, drop the paper, and get paid faster, from your sales team to the warehouse.",
      "Works with QuickBooks Desktop and QuickBooks Online",
    ),
    features: [
      { icon: "customers", title: "Customer Information", text: "Search and link your QuickBooks customers from the app." },
      { icon: "inventory", title: "Items and Inventory", text: "Your full item list, from one warehouse or many." },
      { icon: "history", title: "Product History", text: "Give your reps access to each product's sales history, including quantities, dates, and prices." },
      { icon: "photo", title: "Visits, Notes and Photos", text: "Log visits, add notes, take photos and tag customers." },
      { icon: "print", title: "Mobile Printing", text: "Print invoices directly from the field using compatible Bluetooth printers." },
      { icon: "invoice", title: "Credit Memos", text: "Reps create credit memos that go back to QuickBooks." },
      { icon: "map", title: "GPS Tracking", text: "Track your sales reps' locations during working hours." },
      { icon: "timeline", title: "Lots and Barcodes", text: "Lot numbers and UPC scanning for precise tracking." },
      { icon: "warehouse", title: "Warehouse Tasks", text: "Pick orders, receive from vendors and move stock between warehouses and trucks." },
    ],
    sync: [
      { item: "Customers", direction: "both" },
      { item: "Product information (custom fields, tax, UPC)", direction: "both" },
      { item: "Price levels", direction: "both" },
      {
        item: "Inventory (Desktop: multiple warehouses, purchase orders, physical counts, adjustments, DSD transfers · Online: product inventory, purchase orders)",
        direction: "both",
      },
      { item: "Units of measure", direction: "both" },
      { item: "Orders, invoices, estimates and credits", direction: "both" },
      { item: "Payments", direction: "both" },
      { item: "Custom developments", direction: "both" },
    ],
  },
  {
    slug: "sage",
    path: "/sage/",
    name: "Sage 100",
    summary: "Two-way sync with Sage 100.",
    metadata: {
      title: "Sage 100 Integration for Distributors | Listaso",
      description:
        "Two-way sync between Listaso and Sage 100: field sales orders, real-time inventory, products and pricing, transfers and adjustments, lots and UPCs.",
    },
    hero: hero(
      "Sage 100",
      { emphasis: "Listaso + Sage 100:", rest: "your whole operation in sync" },
      "Keep your sales, inventory, and warehouse data connected between Listaso and Sage 100. Reduce manual entry and keep your operations running smoothly.",
    ),
    features: [
      { icon: "sync", title: "Two-way Sync", text: "Keep your sales, inventory, and customer data connected between Listaso and Sage 100." },
      { icon: "orders", title: "Orders from the Field", text: "Send orders placed in Listaso directly to Sage 100, reducing manual entry." },
      { icon: "inventory", title: "Live Inventory", text: "Stock changes show up across warehouses and locations." },
      { icon: "price", title: "Products and Pricing", text: "Your team always has the latest products and prices." },
      { icon: "move", title: "Transfers and Adjustments", text: "Warehouse movements in Listaso are recorded in Sage." },
      { icon: "map", title: "GPS Tracking", text: "Track your sales reps' locations during working hours." },
    ],
    sync: [
      { item: "Customers", direction: "in" },
      { item: "Products and pricing", direction: "in" },
      { item: "Sales orders", direction: "out" },
      { item: "Inventory levels", direction: "both" },
      { item: "Transfers and adjustments", direction: "out" },
      { item: "Lots and UPCs", direction: "in" },
    ],
    // Approved Homepage testimonial (DEC-013), the same text as start-version.
    quote: { text: customers.testimonials[0].quote, cite: `${customers.testimonials[0].name} · ${customers.testimonials[0].source}` },
  },
  {
    slug: "acumatica",
    path: "/acumatica/",
    name: "Acumatica",
    summary: "Orders, inventory, lots and serials.",
    metadata: {
      title: "Acumatica Integration for Distributors | Listaso",
      description:
        "Connect Listaso with Acumatica: customers, products and pricing, sales orders, inventory levels, warehouse transfers, adjustments, lots and serials.",
    },
    hero: hero(
      "Acumatica",
      { emphasis: "Listaso + Acumatica:", rest: "one connected workflow" },
      "Keep your sales, inventory, and warehouse data connected between Listaso and Acumatica. Reduce manual entry and keep your operations running smoothly.",
    ),
    features: [
      { icon: "customers", title: "Customer Sync", text: "Reps see up-to-date customer information from Acumatica." },
      { icon: "price", title: "Products and Pricing", text: "Keep product catalogs and pricing consistent with your Acumatica data." },
      { icon: "orders", title: "Sales Orders", text: "Orders created in Listaso arrive in Acumatica automatically." },
      { icon: "inventory", title: "Inventory levels", text: "Keep stock quantities updated across systems to reduce stockouts and overselling." },
      { icon: "move", title: "Warehouse Transfers and Adjustments", text: "Keep warehouse movements and inventory adjustments recorded in Acumatica." },
      { icon: "timeline", title: "Lots and Serials", text: "Lot numbers, serials and expiration dates for perishable goods." },
    ],
    sync: [
      { item: "Customers", direction: "in" },
      { item: "Products and pricing", direction: "in" },
      { item: "Sales orders", direction: "out" },
      { item: "Inventory levels", direction: "both" },
      { item: "Warehouse transfers", direction: "out" },
      { item: "Inventory adjustments", direction: "out" },
      { item: "Lot and serial numbers", direction: "in" },
    ],
  },
  {
    slug: "sap",
    path: "/sap/",
    name: "SAP",
    summary: "Real-time sales and inventory with SAP.",
    metadata: {
      title: "SAP Integration: Sales & Inventory App | Listaso",
      description:
        "Listaso syncs sales, inventory and operations with SAP in real time: orders, customers and pricing, product catalog, warehouse and bin locations, lots and UPCs.",
    },
    hero: hero(
      "SAP",
      { emphasis: "Listaso + SAP:", rest: "sales and inventory in real time" },
      "Connect field sales and warehouse operations with your SAP data. Keep orders and inventory aligned while reducing manual updates.",
    ),
    features: [
      { icon: "sync", title: "Two-way Sync", text: "Keep sales and inventory data aligned between Listaso and SAP, reducing manual updates." },
      { icon: "inventory", title: "Live Inventory", text: "Stock movements synced across warehouses and channels." },
      { icon: "orders", title: "Sales Orders", text: "Orders from the field go straight into SAP." },
      { icon: "customers", title: "Customers and Pricing", text: "Your team works with current data from SAP." },
      { icon: "receive", title: "Purchase Orders and Transfers", text: "Keep warehouse transfers recorded in SAP for accurate stock tracking." },
      { icon: "box", title: "Product Catalog", text: "SKUs, descriptions and prices stay the same everywhere." },
      { icon: "warehouse", title: "Warehouses and Bins", text: "Track inventory by warehouse and storage location for better stock visibility." },
      { icon: "route", title: "Your Workflows", text: "Connect SAP with your DSD, B2B ordering, inventory and warehouse operations." },
      { icon: "timeline", title: "Lots and Barcodes", text: "Lot numbers and UPC scanning." },
    ],
    sync: [
      { item: "Customers", direction: "in" },
      { item: "Products and pricing", direction: "in" },
      { item: "Sales orders", direction: "out" },
      { item: "Inventory levels", direction: "both" },
      { item: "Warehouse transfers", direction: "in" },
      { item: "Inventory adjustments", direction: "out" },
      { item: "Lot and serial tracking", direction: "in" },
    ],
  },
  {
    slug: "netsuite",
    path: "/netsuite/",
    name: "NetSuite",
    summary: "Field sales and finance, connected.",
    metadata: {
      title: "NetSuite Integration for Field Sales & Inventory | Listaso",
      description:
        "Unify field sales and finance: Listaso syncs orders, inventory, products, pricing, warehouse transfers, invoices, lots and serials with NetSuite.",
    },
    hero: hero(
      "NetSuite",
      { emphasis: "Listaso + NetSuite:", rest: "field and finance, together" },
      "Keep your sales, inventory, and warehouse data connected between Listaso and NetSuite. Reduce manual entry and keep your operations aligned.",
    ),
    features: [
      { icon: "sync", title: "Automatic Sync", text: "Keep sales orders and inventory data connected between Listaso and NetSuite." },
      { icon: "orders", title: "Sales orders", text: "Orders from Listaso go straight into NetSuite." },
      { icon: "inventory", title: "Inventory", text: "Adjustments in Listaso update NetSuite across locations." },
      { icon: "price", title: "Products and Pricing", text: "NetSuite products and prices reach your field team." },
      { icon: "move", title: "Warehouse Transfers", text: "Keep warehouse transfers recorded in NetSuite for accurate stock tracking." },
      { icon: "invoice", title: "Invoices and Billing", text: "Keep billing information connected between Listaso and NetSuite." },
    ],
    sync: [
      { item: "Customers", direction: "in" },
      { item: "Product catalog", direction: "in" },
      { item: "Sales orders", direction: "out" },
      { item: "Inventory quantities", direction: "both" },
      { item: "Warehouse transfers", direction: "out" },
      { item: "Inventory adjustments", direction: "out" },
      { item: "Lot, serial and expiration data", direction: "in" },
    ],
  },
  {
    slug: "zoho",
    path: "/zoho/",
    name: "Zoho",
    summary: "Zoho Books and Zoho Inventory.",
    metadata: {
      title: "Zoho Books & Zoho Inventory Integration | Listaso",
      description:
        "Connect field sales to Zoho Books and Zoho Inventory: customers, catalog, price lists, sales orders, invoices, multi-warehouse stock, lots and expiration dates.",
    },
    hero: hero(
      "Zoho",
      { emphasis: "Listaso + Zoho:", rest: "your field team, connected" },
      "Connect your field sales and inventory operations with Zoho. Keep customer information, orders, and stock data aligned while reducing manual entry.",
      "Works with Zoho Books and Zoho Inventory",
    ),
    features: [
      { icon: "customers", title: "Zoho CRM Contacts", text: "Give your sales reps access to customer contact details and account information." },
      { icon: "invoice", title: "Zoho Books Invoices", text: "Invoices created in the field sync to Zoho Books." },
      { icon: "search", title: "Stock Lookup", text: "Check available stock from Zoho while taking orders in the field." },
      { icon: "map", title: "Rep Routes", text: "Daily routes built from customer locations in Zoho." },
      { icon: "edit", title: "Custom Fields", text: "Zoho tags and payment terms carried into Listaso." },
      { icon: "warehouse", title: "Multiple Warehouses", text: "Manage each Zoho Inventory warehouse on its own." },
      { icon: "report", title: "Sales Reporting", text: "Keep orders and customer data connected to your Zoho dashboards." },
      { icon: "timeline", title: "Lots and Barcodes", text: "Track lot numbers and scan product barcodes." },
    ],
    sync: [
      { item: "Customers", direction: "in" },
      { item: "Product catalog", direction: "in" },
      { item: "Price lists", direction: "in" },
      { item: "Sales orders", direction: "out" },
      { item: "Inventory quantities", direction: "both" },
      { item: "Warehouse transfers", direction: "out" },
      { item: "Lot and expiration data", direction: "in" },
    ],
  },
  {
    slug: "acctivate",
    path: "/acctivate/",
    name: "Acctivate",
    summary: "Mobile, DSD and field sales into Acctivate.",
    metadata: {
      title: "Acctivate Integration for Mobile & DSD Sales | Listaso",
      description:
        "Bring mobile, DSD and field sales into Acctivate: offline orders, van stock, invoice status, credit limits, bundles, lots and barcodes.",
    },
    hero: hero(
      "Acctivate",
      { emphasis: "Listaso + Acctivate:", rest: "field sales and inventory in sync" },
      "Connect your field sales, DSD, and warehouse operations with Acctivate. Keep orders and inventory data aligned while reducing manual entry.",
    ),
    features: [
      { icon: "orders", title: "All Sales in One Place", text: "Connect mobile, DSD, and field sales orders with Acctivate." },
      { icon: "sync", title: "Works without Internet", text: "Create orders offline. They sync when you reconnect." },
      { icon: "truck", title: "Van Stock", text: "Track truck inventory and reduce shrinkage." },
      { icon: "invoice", title: "Invoice Status", text: "Reps see what's paid and what's pending." },
      { icon: "lock", title: "Credit Limits", text: "Use Acctivate credit data to help prevent orders over customer limits." },
      { icon: "promotion", title: "Bundles", text: "Give reps access to synced bundle deals and upselling opportunities." },
    ],
    sync: [
      { item: "Customers", direction: "in" },
      { item: "Products and inventory", direction: "in" },
      { item: "Sales orders", direction: "out" },
      { item: "Order status updates", direction: "in" },
      { item: "Warehouse transfers", direction: "out" },
      { item: "Inventory adjustments", direction: "out" },
      { item: "Barcodes and lots", direction: "in" },
    ],
  },
  {
    slug: "accountmate",
    path: "/accountmate/",
    name: "AccountMate",
    summary: "Your AccountMate data on the road.",
    metadata: {
      title: "AccountMate Integration for Distributors | Listaso",
      description:
        "Real-time sync between Listaso and AccountMate: mobile sales orders, inventory updates, products and pricing, warehouse transfers, lots and barcode scanning.",
    },
    hero: hero(
      "AccountMate",
      { emphasis: "Listaso + AccountMate:", rest: "your data on the road" },
      "Keep your sales, inventory, and customer data connected with AccountMate, reducing manual entry across your operations.",
    ),
    features: [
      { icon: "sync", title: "Two-way Sync", text: "Keep inventory data aligned between Listaso and AccountMate, reducing manual updates." },
      { icon: "orders", title: "Mobile Sales Orders", text: "Send orders from the field directly to AccountMate." },
      { icon: "inventory", title: "Live Inventory", text: "Keep stock levels updated across both systems." },
      { icon: "price", title: "Products and Pricing", text: "Updated catalogs come from AccountMate." },
      { icon: "move", title: "Transfers and Adjustments", text: "Maintain accurate stock records across warehouse locations." },
      { icon: "timeline", title: "Lots and Barcodes", text: "Better tracking with fewer errors." },
    ],
    sync: [
      { item: "Customers", direction: "in" },
      { item: "Products and pricing", direction: "in" },
      { item: "Sales orders", direction: "out" },
      { item: "Inventory adjustments", direction: "out" },
      { item: "Inventory transfers", direction: "out" },
      { item: "Inventory levels", direction: "both" },
      { item: "UPC and lot tracking", direction: "in" },
    ],
  },
] as const satisfies readonly IntegrationSystem[];

export type IntegrationSlug = (typeof integrationSystems)[number]["slug"];

export function getIntegrationSystem(slug: IntegrationSlug): IntegrationSystem {
  const system = integrationSystems.find((entry) => entry.slug === slug);
  if (!system) throw new Error(`Unknown integration: ${slug}`);
  return system;
}

/** Copy shared by every system page. */
export const systemPageCopy = {
  trail: [{ href: "/integrations/", label: "Integrations" }],
  features: (name: string): SectionCopy => ({
    eyebrow: "Features",
    title: { emphasis: "What you get", rest: `with Listaso and ${name}` },
  }),
  sync: (name: string): SectionCopy => ({
    eyebrow: "Sync details",
    title: { emphasis: `How the ${name} sync`, rest: "works" },
  }),
  table: {
    item: "What syncs",
    direction: "Direction",
    both: "Both ways",
    to: "to",
  },
  more: {
    eyebrow: "More integrations",
    title: { emphasis: "Other systems", rest: "we connect to" },
  } satisfies SectionCopy,
  moreCta: { href: "/integrations/", label: "All Integrations" },
  /** Hero example: the first rows of the sync table. */
  exampleLabel: (name: string) => `Example of data syncing between Listaso and ${name}`,
  exampleTitle: "Sync",
  exampleStatus: "No double entry",
} as const;

/** Badge and exact wording supplied by Erick on 18 November 2026. */
export const quickBooksCredential = {
  title: "Certified ProAdvisor",
  edition: "QuickBooks Online",
  image: "/brand/integrations/quickbooks-certified-proadvisor.webp",
  width: 1364,
  height: 1812,
} as const;

/** QuickBooks only: certified app listings and an App Store review. */
export const quickBooksCertified: SectionCopy & {
  listings: readonly { href: string; label: string }[];
  quote: SystemQuote;
  rating: { score: string; label: string };
} = {
  eyebrow: "Certified partner",
  title: { emphasis: "Find us", rest: "in the QuickBooks App Store" },
  lead: "Listaso is a certified integration in both versions, backed by customer reviews and years of experience connecting distribution operations.",
  listings: [
    { href: "https://desktop.apps.com/apps/140500/sales-app#!overview", label: "QuickBooks Desktop" },
    { href: "https://quickbooks.intuit.com/app/apps/appdetails/listaso/", label: "QuickBooks Online" },
  ],
  quote: {
    text: "“Listaso has been the all-in-one solution we were looking for. The integration with QuickBooks is seamless and has significantly simplified our entire workflow.”",
    cite: "AH, Quickchoice · QuickBooks App Store review",
  },
  rating: { score: "5.0", label: "on QuickBooks App Store" },
};
