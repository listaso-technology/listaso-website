/**
 * SAMI (/sami/). Pricing and onboarding terms clarified by Erick on
 * October 22, 2026.
 */
import type { Feature, ProductHeroContent, ProductMetadata, SectionCopy } from "./types";

export const metadata: ProductMetadata = {
  path: "/sami/",
  title: "Sami AI Assistant for Distributors | Listaso",
  description:
    "Meet Sami, your Listaso AI Assistant. Ask about sales, customers, inventory and orders in everyday language. Plans start at $59 per team per month, with a 14-day free trial.",
};

export const hero: ProductHeroContent & {
  logoAlt: string;
  badge: { label?: string };
  price: { prefix: string; amount: string; suffix: string };
} = {
  breadcrumb: "Sami",
  eyebrow: "Sami",
  logoAlt: "Sami AI Assistant, Listaso’s assistant",
  badge: {},
  title: { emphasis: "Ask your business anything.", rest: "Sami has the answers" },
  // Lineamientos Sami v1.0 (Nov 18, 2026): no repeat of the logo tagline,
  // approved support messages only (English or Spanish; BackOffice).
  lead: "Ask about your sales, customers, inventory and orders in everyday language, in English or Spanish. Right from your Listaso BackOffice.",
  price: { prefix: "From", amount: "$59", suffix: "a month" },
};

export const heroCtas = {
  start: { href: "#sami-sales-contact", label: "Start your 14-day free trial" },
  pricing: { href: "#sami-pricing", label: "Pricing" },
} as const;

// Trial notice: the promotion is only for current customers (Erick, Nov 19,
// 2026; guidelines v1.0 wording made explicit).
export const heroStartNote = "Free trial for current Listaso customers only.";

export const promptsNote = "+100 prompts available to use";

// Exact public form URL from the Zoho embed snippet shared by Erick. The form
// slug is a Zoho identifier and does not change when the promotion copy does.
const samiZohoFormUrl =
  "https://forms.zohopublic.com/listaso1/form/StartYour15DaySAMIFreeTrialClient/formperma/Am_TolIi2CRPzMPaM_S2rOYuMLBMfy0dhmHFjea7v60?zf_rszfm=1";

// Parked with SamiTrialForm (not rendered): Zoho rejects this endpoint. Submit endpoint from the HTML embed export of the same Zoho form (Erick's
// Start_Your_14Day_SAMI_Free_Trial.zip). Field names are fixed by Zoho.
const samiZohoSubmitUrl =
  "https://forms.zohopublic.com/listaso1/form/StartYour15DaySAMIFreeTrialClient/formperma/_Q0lNE5gSvD4dkiYOFpH3-NhdI8GgsFT7D7MFlRJAwQ/htmlRecords/submit";

export const salesContact = {
  id: "sami-sales-contact",
  eyebrow: "Sales",
  title: { emphasis: "Let's talk", rest: "about Sami" },
  lead: "Contact our team, whether you're already a Listaso customer or exploring it for your business.",
  audienceTitle: "Sales requests for",
  audiences: [
    {
      id: "existing_customer",
      title: "Current customer",
      description: "I want to add Sami or discuss my account.",
    },
    {
      id: "new_customer",
      title: "New customer",
      description: "I'm interested in Listaso for my business",
    },
  ],
  integrationTitle: "Contact form",
  integrationDescription: "Tell us whether you're a current customer or new to Listaso, then share how we can help.",
  formUrl: samiZohoFormUrl,
  submitUrl: samiZohoSubmitUrl,
  termsUrl: "https://listaso.com/terms-and-conditions/",
  privacyUrl: "https://listaso.com/privacy-policy/",
} as const;

export type SamiConversationExample = {
  label: string;
  name: string;
  tag: string;
  question: string;
  answer: string;
  rows: readonly ({ customer: string; amount: string } | { label: string; value: string })[];
  file?: string;
  followUp?: string;
  inputPlaceholder: string;
};

export const examples: SectionCopy & { questions: readonly SamiConversationExample[] } = {
  eyebrow: "What you can ask Sami",
  title: { emphasis: "Ask your business anything.", rest: "Sami has the answers" },
  questions: [
    {
      label: "Illustrative Sami response about customer balances",
      name: "Sami",
      tag: "Illustrative purposes only",
      question: "How much do my customers owe me?",
      answer: "Your customers owe $7,845 across 3 open invoices:",
      rows: [
        { customer: "Customer 1", amount: "$4,210" },
        { customer: "Customer 2", amount: "$2,360" },
        { customer: "Customer 3", amount: "$1,275" },
      ],
      file: "customer-balances.xlsx",
      followUp: "Export the open invoice balances to Excel.",
      inputPlaceholder: "Type your question…",
    },
    {
      label: "Illustrative Sami response about customers who stopped buying",
      name: "Sami",
      tag: "Illustrative purposes only",
      question: "Which customers have stopped buying?",
      answer: "These 3 customers ordered in the previous 60 days, but not in the last 60:",
      rows: [
        { customer: "Customer 1", amount: "Last order 74 days ago" },
        { customer: "Customer 2", amount: "Last order 83 days ago" },
        { customer: "Customer 3", amount: "Last order 106 days ago" },
      ],
      file: "inactive-customers.xlsx",
      followUp: "Export this customer list to Excel.",
      inputPlaceholder: "Type your question…",
    },
    {
      label: "Illustrative Sami response about overdue invoices",
      name: "Sami",
      tag: "Illustrative purposes only",
      question: "Which invoices are overdue, and by how many days?",
      answer: "These 3 invoices are overdue:",
      rows: [
        { label: "INV-2048 · Customer 1", value: "$1,280 · 42 days overdue" },
        { label: "INV-2051 · Customer 2", value: "$940 · 36 days overdue" },
        { label: "INV-2057 · Customer 3", value: "$615 · 31 days overdue" },
      ],
      file: "overdue-invoices.pdf",
      followUp: "Prepare an overdue invoice report as a PDF.",
      inputPlaceholder: "Type your question…",
    },
    {
      label: "Illustrative Sami response about product gross margins",
      name: "Sami",
      tag: "Illustrative purposes only",
      question: "Which products generate the highest gross margins?",
      answer: "These 3 products have the highest gross margins in this sample:",
      rows: [
        { label: "Product 1", value: "38% gross margin" },
        { label: "Product 2", value: "34% gross margin" },
        { label: "Product 3", value: "31% gross margin" },
      ],
      file: "product-gross-margins.xlsx",
      followUp: "Export the product margin comparison to Excel.",
      inputPlaceholder: "Type your question…",
    },
    {
      label: "Illustrative Sami response about customers buying less",
      name: "Sami",
      tag: "Illustrative purposes only",
      question: "Which customers are buying less than before?",
      answer: "These 3 customers ordered less than in the previous 90-day period:",
      rows: [
        { customer: "Customer 1", amount: "Down 28%" },
        { customer: "Customer 2", amount: "Down 19%" },
        { customer: "Customer 3", amount: "Down 12%" },
      ],
      file: "customer-order-trends.xlsx",
      followUp: "Export the customer order comparison to Excel.",
      inputPlaceholder: "Type your question…",
    },
  ],
};

export const included: SectionCopy & { items: readonly Feature[] } = {
  eyebrow: "Features",
  title: { emphasis: "Get the answers", rest: "you need" },
  lead: "Spend less time digging through reports and more time making informed decisions. Sami gives you direct access to your data through simple questions.",
  items: [
    { icon: "ai", title: "AI Assistant", text: "Ask questions about your business in everyday language and get clear answers based on your Listaso data." },
    { icon: "report", title: "Excel and PDF Reports", text: "Generate downloadable reports from your business data, ready to review or share with your team." },
    { icon: "link", title: "Works with Claude, ChatGPT and Copilot", text: "Connect your Listaso data to supported AI assistants and work with the tools you're already familiar with." },
    { icon: "customers", title: "Shared Team Usage", text: "Give your team access to a shared monthly usage allowance based on your Sami plan." },
  ],
};

export type SamiPlan = {
  name: string;
  users: string;
  limits: string;
  price: string;
  onboarding: string;
  features: readonly string[];
  featured?: boolean;
};

export const pricing: SectionCopy & {
  id: string;
  perTeam: string;
  trialNote: string;
  trialNoteLabel: string;
  onboardingNote: string;
  featuredTag: string;
  cta: { href: string; label: string };
  plans: readonly SamiPlan[];
  addon: { title: string; text: string; logoAlt: string };
} = {
  id: "sami-pricing",
  eyebrow: "Pricing",
  title: { emphasis: "One price per team.", rest: "Sami included." },
  lead: "Connecting Claude or ChatGPT doesn't have an extra fee.",
  trialNoteLabel: "Free trial and onboarding",
  trialNote: "Try any plan for a 14-day free trial. Onboarding is free through December 31, 2026.",
  onboardingNote: "Onboarding covers your QuickBooks connection, history import, data check and team training. It’s free for teams that sign up by December 31, 2026, and always free when you pay annually. Need more Sami in a busy month? Add a $10 Sami Credit. Multiple company files or data cleanup are quoted separately.",
  perTeam: "a month",
  featuredTag: "Most popular",
  cta: { href: "#sami-sales-contact", label: "Start your 14-day free trial" },
  plans: [
    {
      name: "Starter",
      users: "1 user",
      limits: "Up to 500 customers and 250 items",
      price: "$59",
      onboarding: "$199 one time. Free through Dec 31, 2026 or with annual billing.",
      features: ["Sami, with AI usage included", "1 year of history", "Data refreshed daily", "Email support"],
    },
    {
      name: "Professional",
      users: "Up to 3 users",
      limits: "Up to 1,000 customers and 1,000 items",
      price: "$159",
      onboarding: "$299 one time. Free through Dec 31, 2026 or with annual billing.",
      features: ["Sami, with AI usage included", "Up to 3 years of history", "Data refreshed daily", "Setup and training session"],
      featured: true,
    },
    {
      name: "Business",
      users: "Up to 10 users",
      limits: "1,000+ customers and items",
      price: "$299",
      onboarding: "$499 one time. Free through Dec 31, 2026 or with annual billing.",
      features: ["Sami, with AI usage included", "Up to 3 years of history", "Data refreshed daily", "Priority phone support and a monthly check-in"],
    },
  ],
  addon: {
    title: "Need more?",
    text: "A $10 Sami Credit adds extra use for your whole team in a busy month.",
    logoAlt: "",
  },
};

export const faq: SectionCopy & { items: readonly { question: string; answer: string }[] } = {
  eyebrow: "Frequently Asked Questions",
  title: { emphasis: "Sami,", rest: "explained simply" },
  items: [
    {
      question: "Do I need to know about AI or technology?",
      answer:
        "Not at all. Simply ask Sami a question in everyday language, just like you would ask someone on your team. No technical knowledge required.",
    },
    {
      question: "Does Sami work in Spanish?",
      answer: "Yes. You can ask Sami questions in English or Spanish and receive answers in the same language.",
    },
    {
      question: "Where does Sami get its answers?",
      answer: "Sami uses your business data from Listaso, including sales, customers, products, inventory, and orders, to provide relevant answers to your questions.",
    },
    {
      question: "How is Sami priced?",
      answer: "Sami is priced per team, not per seat. Choose a plan with Sami usage included and try it free for 14 days. Connecting Claude or ChatGPT costs nothing extra.",
    },
    {
      question: "What does “use included” mean?",
      answer:
        "Each plan includes Sami usage for your team. If you need more in a busy month, add a $10 Sami Credit.",
    },
    {
      question: "Can I use my Listaso data in Claude or ChatGPT?",
      answer: "Yes. Connecting Claude or ChatGPT costs nothing extra. Your Sami plan is priced per team.",
    },
  ],
};
