/**
 * Products index. Product descriptions come from the approved product catalog.
 * Store destinations were checked against the Listaso, Inc. listings on
 * Apple App Store and Google Play on 27 October 2026.
 *
 * Media briefs describe replaceable frames. Design will provide final assets;
 * the page currently renders an accessible vector illustration in each frame.
 */
import type { ProductSlug } from "./types";
import { productIndex } from "./index";

export const metadata = {
  path: "/products/",
  title: "Products for Distribution Operations | Listaso",
  description:
    "Explore Listaso products for field sales, inventory, delivery, B2B ordering, Back Office, forms, Sami and custom development.",
} as const;

export const hero = {
  eyebrow: "Products",
  title: { emphasis: "From the first order", rest: "to the final delivery" },
  lead: "Explore the Listaso tools for your sales team, warehouse, drivers, customers and office.",
  explore: "Explore products",
  integrations: "See integrations",
} as const;

export const productsOverview = {
  eyebrow: "Products",
  title: { emphasis: "One connected system", rest: "for distribution" },
  lead: "Explore Listaso products for sales, inventory, delivery, customer ordering, and Back Office. Select an icon to learn more about each part of your workflow.",
} as const;

export const explorer = {
  eyebrow: "Explore Listaso",
  title: { emphasis: "Find the tools", rest: "for your operation" },
  lead: "Choose an area to see the products, then open a product page for the details.",
  productLink: "Explore product",
  storeLabel: "Available apps",
  appStore: "App Store",
  googlePlay: "Google Play",
  desktopApp: "Desktop application",
  openDesktopApp: "Open desktop app",
} as const;

const explorerGroups = {
  sami: { id: "ai", label: "AI Assistant" },
  "pre-sales": { id: "sales", label: "Field sales" },
  "direct-sales": { id: "sales", label: "Field sales" },
  "b2b-ecommerce": { id: "customers", label: "Customer ordering" },
  inventory: { id: "operations", label: "Inventory & delivery" },
  delivery: { id: "operations", label: "Inventory & delivery" },
  "back-office": { id: "office", label: "Office & more" },
  forms: { id: "office", label: "Office & more" },
  "custom-development": { id: "office", label: "Office & more" },
} as const;

/** Group adjacent entries without changing the shared navigation order. */
export const productGroups = productIndex.reduce<{ id: string; label: string; products: ProductSlug[] }[]>((groups, product) => {
  const group = explorerGroups[product.slug];
  const previous = groups.at(-1);
  if (previous?.id === group.id) previous.products.push(product.slug);
  else groups.push({ ...group, products: [product.slug] });
  return groups;
}, []);

export type StoreLink = {
  name: string;
  store: "apple" | "google" | "desktop";
  href: string;
};

export const productStoreLinks: Partial<Record<ProductSlug, readonly StoreLink[]>> = {
  "pre-sales": [
    { name: "Listaso Sales", store: "apple", href: "https://apps.apple.com/us/app/listaso-sales/id6739146401" },
    { name: "Listaso Sales", store: "google", href: "https://play.google.com/store/apps/details?id=com.listaso.ListasoSalesRenewed" },
    { name: "Listaso Sales Order & Catalog", store: "apple", href: "https://apps.apple.com/us/app/listaso-sales-order-catalog/id1065999275" },
    { name: "Listaso Sales Order & Catalog", store: "google", href: "https://play.google.com/store/apps/details?id=com.viasql.classic" },
    { name: "Listaso Advanced", store: "apple", href: "https://apps.apple.com/us/app/listaso-advanced/id1625366159" },
  ],
  "direct-sales": [
    { name: "Listaso Van Sales", store: "apple", href: "https://apps.apple.com/us/app/listaso-van-sales/id1071930619" },
    { name: "Listaso Van Sales", store: "google", href: "https://play.google.com/store/apps/details?id=com.listaso.sales" },
  ],
  inventory: [
    { name: "Listaso Warehouse Inventory", store: "google", href: "https://play.google.com/store/apps/details?id=com.listaso.wms&pcampaignid=web_share" },
    { name: "Listaso Advanced Inventory", store: "google", href: "https://play.google.com/store/apps/details?id=com.listaso.wms.advance" },
  ],
  delivery: [
    { name: "Listaso Delivery", store: "google", href: "https://play.google.com/store/apps/details?id=com.listaso.delivery" },
  ],
  "b2b-ecommerce": [
    { name: "Listaso eCommerce", store: "apple", href: "https://apps.apple.com/us/app/listaso-ecommerce/id6615064938" },
    { name: "Listaso eCommerce", store: "google", href: "https://play.google.com/store/apps/details?id=com.listaso.ecommerce" },
    { name: "Listaso B2B Sales", store: "apple", href: "https://apps.apple.com/us/app/listaso-b2b-sales/id1272253789" },
    { name: "Listaso B2B Sales", store: "google", href: "https://play.google.com/store/apps/details?id=com.listaso.ListasoSalesRenewed&pcampaignid=web_share" },
  ],
  sami: [{ name: "Desktop application", store: "desktop", href: "https://login.listaso.com/auth/Account/Login" }],
  "back-office": [{ name: "Desktop application", store: "desktop", href: "https://login.listaso.com/auth/Account/Login" }],
  forms: [{ name: "Desktop application", store: "desktop", href: "https://login.listaso.com/auth/Account/Login" }],
  "custom-development": [{ name: "Desktop application", store: "desktop", href: "https://login.listaso.com/auth/Account/Login" }],
};

export const additionalApp = {
  name: "Listaso Advanced",
  description: "Explore the Listaso Sales app with advanced features.",
  store: "apple",
  href: "https://apps.apple.com/us/app/listaso-advanced/id1625366159",
} as const satisfies StoreLink & { description: string };

export const mediaBriefs: Record<ProductSlug, string> = {
  "pre-sales": "Sales representative taking an order at a store; product screen visible and no customer or third-party branding.",
  "direct-sales": "Driver selling from a stocked truck, with product and invoice context.",
  inventory: "Warehouse worker scanning inventory, showing the workflow rather than a generic warehouse.",
  delivery: "Driver confirming a delivery at the customer location.",
  "b2b-ecommerce": "Customer placing an order in the B2B storefront on mobile.",
  "back-office": "Back Office dashboard or order management screen from the real product.",
  forms: "Store visit with a survey or photo capture screen from the real product.",
  sami: "Sami conversation using approved illustrative business data.",
  "custom-development": "Approved project example or interface created for a specific workflow, without customer data.",
};

export const connection = {
  eyebrow: "Works with your systems",
  title: { emphasis: "Your products", rest: "and your accounting system" },
  lead: "See how Listaso connects with the accounting system you already use, and check the details for each supported system.",
  cta: "Explore integrations",
} as const;
