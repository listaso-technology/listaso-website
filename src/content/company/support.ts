/**
 * Support (/support/). Source: start-version/source/build/pages_company.py,
 * support_body(). New route (DEC-011). Response times, hours, scores and the
 * review reuse the approved Homepage support copy (src/content/home/en.ts,
 * DEC-013) so both pages always match.
 */
import { customers, support as homeSupport } from "@/content/home/en";
import { contact } from "@/content/site/navigation";
import type { ProductHeroContent, SectionCopy, Step } from "@/content/products/types";

export const metadata = {
  path: "/support/",
  title: "Customer Support in English & Spanish | Listaso",
  description:
    "Real people on a bilingual team. Urgent issues answered in 15 minutes. Monday to Friday 8 am to 8 pm Eastern, weekend emergencies. Rated 4.7 on Google.",
} as const;

export const hero: ProductHeroContent = {
  breadcrumb: "Support",
  eyebrow: "Support",
  title: { emphasis: "Real people.", rest: "In your language. With fast answers." },
  lead: "Get support from a bilingual team that understands your operations. Find the right contact information, support hours, and response times all in one place.",
};

export const responseTimes = {
  eyebrow: "Response times",
  title: { emphasis: "How fast", rest: "we answer" },
  columns: homeSupport.table.columns,
  rows: homeSupport.table.rows,
  // The Homepage shortened the weekday line on 19 October 2026 (DEC-020). This
  // page keeps its published wording until its own copy is reviewed.
  hours: [
    { label: "Monday through Friday:", value: "8:00 a.m. to 8:00 p.m. Eastern Time" },
    ...homeSupport.hours.slice(1),
  ],
} as const satisfies SectionCopy & Record<string, unknown>;

export const reach = {
  title: "How to reach us",
  channels: [
    { label: "Phone", value: `${contact.phone.label}, option 1`, href: "tel:+13059127770,1" },
    { label: "Support email", value: contact.emails.support, href: `mailto:${contact.emails.support}` },
    {
      label: "Urgent, after hours and weekends",
      value: contact.emails.urgent,
      href: `mailto:${contact.emails.urgent}`,
    },
  ],
  scores: homeSupport.scores,
} as const;

export const urgent: SectionCopy & { steps: readonly Step[] } = {
  eyebrow: "When something is urgent",
  title: { emphasis: "If you can't sell,", rest: "we drop everything" },
  lead: "Here's what happens when you report that you can't take orders, deliver or collect.",
  steps: [
    { title: "We answer within 15 minutes", text: "A real person, in English or Spanish." },
    { title: "We escalate your issue immediately", text: "Urgent issues receive priority attention from our technical team." },
    { title: "We keep you updated", text: "You get an update every 15 minutes until it's fixed." },
    { title: "We explain what happened", text: "After the fix, we tell you the cause and what we did about it." },
  ],
};

export const voices: SectionCopy & { quotes: typeof customers.testimonials } = {
  eyebrow: "What customers say",
  title: { emphasis: "Trusted", rest: "by the people we serve" },
  quotes: customers.testimonials,
};
