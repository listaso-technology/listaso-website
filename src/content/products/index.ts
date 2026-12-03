import type { ProductSlug } from "./types";

/** Approved product navigation order and helper copy, 17 November 2026. */
export const productIndex = [
  { slug: "sami", href: "/sami/", label: "Sami", description: "Get answers from your business data with AI" },
  { slug: "pre-sales", href: "/pre-sales/", label: "Pre-sales", description: "Take customer orders in the field" },
  { slug: "direct-sales", href: "/direct-sales/", label: "Direct Store Delivery", description: "Sell and create invoices from the truck" },
  { slug: "b2b-ecommerce", href: "/b2b-ecommerce/", label: "B2B e-Commerce", description: "Let customers order online at any time" },
  { slug: "inventory", href: "/inventory/", label: "Inventory", description: "Manage stock in warehouses and trucks" },
  { slug: "delivery", href: "/delivery/", label: "Delivery", description: "Plan routes, confirm delivery and collect payments" },
  { slug: "back-office", href: "/back-office/", label: "BackOffice", description: "Manage your operation from one place" },
  { slug: "forms", href: "/forms/", label: "Forms and Surveys", description: "Capture information at every visit" },
  { slug: "custom-development", href: "/custom-development/", label: "Custom Development", description: "Build reports and features for your operation" },
] as const satisfies readonly { slug: ProductSlug; href: `/${ProductSlug}/`; label: string; description: string }[];
