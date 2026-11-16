/**
 * Careers (/join-us/). Source: start-version/source/build/pages_company.py,
 * careers_body(). The URL is the existing WordPress route. No stock photo
 * represents Listaso employees.
 */
import type { ProductHeroContent, SectionCopy } from "@/content/products/types";

export const metadata = {
  path: "/join-us/",
  title: "Careers at Listaso",
  description:
    "Work at Listaso: a collaborative culture, professional growth and benefits like health, dental and life insurance, bonuses and a monthly food basket.",
} as const;

export const trail = [{ href: "/about/", label: "About Listaso" }] as const;

export const hero: ProductHeroContent = {
  breadcrumb: "Careers",
  eyebrow: "Careers",
  title: { emphasis: "BUILD YOUR CAREER WITH LISTASO", rest: "" },
  lead: "Join a team where your ideas and skills contribute to building better solutions for the distribution industry.",
};

export const culture: readonly (SectionCopy & { text: string })[] = [
  {
    eyebrow: "Our culture",
    title: { emphasis: "Forward-thinking", rest: "and collaborative" },
    text: "At Listaso, we work together to solve challenges and build better solutions for our customers. Our culture is guided by three core values: putting customers first, striving for excellence, and embracing new challenges.",
  },
  {
    eyebrow: "Professional growth",
    title: { emphasis: "ALWAYS KEEP LEARNING", rest: "" },
    text: "We encourage continuous learning, skill development, and knowledge sharing to help our team grow professionally and take on new challenges.",
  },
];

export const benefits: SectionCopy & { items: readonly string[] } = {
  eyebrow: "Benefits",
  title: { emphasis: "We take care", rest: "of our team" },
  lead: "From health coverage to everyday perks, we offer benefits that support our team's well-being.",
  items: [
    "Anniversary bonus",
    "Health insurance",
    "Dental insurance",
    "Life insurance",
    "Graduation bonus",
    "Monthly food basket",
    "Free snacks and drinks",
    "Breakfast station",
  ],
};

export const openings = {
  title: { emphasis: "Open positions", rest: "" },
  lead: "Explore our latest job opportunities on LinkedIn and find your next role at Listaso.",
  cta: { href: "https://www.linkedin.com/company/listaso/jobs/", label: "See Openings on LinkedIn" },
} as const;
