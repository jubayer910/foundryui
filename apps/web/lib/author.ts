import { SITE, abs } from "./seo";

/**
 * The person who writes the Resources guides. Facts come from the author's own site, maniruzzamanjubayer.com
 * (checked 2026-12-05); keep them in step with it. The Person @id is the one that site already publishes, so Google
 * joins the byline here to the same entity there.
 */
export const AUTHOR = {
  slug: "maniruzzaman-jubayer",
  name: "Maniruzzaman Jubayer",
  short: "Jubayer",
  role: "Design Engineer",
  roleHere: "Founder of Ingot UI",
  site: "https://maniruzzamanjubayer.com",
  personId: "https://maniruzzamanjubayer.com/#person",
  photo: "/authors/maniruzzaman-jubayer.jpg",
  location: "Dhaka, Bangladesh",
  bio: "Maniruzzaman Jubayer is a design engineer who designs web and mobile products for SaaS, fintech and AI founders, then builds them in code. Jubayer started as a freelance UI designer in 2021 and built Ingot UI from dashboards designed and shipped for real products.",
  sameAs: [
    "https://maniruzzamanjubayer.com",
    "https://www.linkedin.com/in/jubayer910",
    "https://x.com/jubayer6910",
    "https://www.behance.net/jubayer10",
    "https://www.producthunt.com/@maniruzzaman_jubayer",
    "https://www.indiehackers.com/jubayer910",
    "https://dev.to/jubayer910",
  ],
  knowsAbout: ["Dashboard UI design", "Design systems", "Product design", "Design engineering", "React and Next.js", "Figma"],
} as const;

export const AUTHOR_PATH = "/authors/" + AUTHOR.slug;

/** Person node for JSON-LD. Uses the author site's own @id, plus the profile page here. */
export function authorLd() {
  return {
    "@type": "Person",
    "@id": AUTHOR.personId,
    name: AUTHOR.name,
    alternateName: AUTHOR.short,
    jobTitle: AUTHOR.role,
    url: abs(AUTHOR_PATH),
    image: abs(AUTHOR.photo),
    description: AUTHOR.bio,
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    sameAs: [...AUTHOR.sameAs],
    knowsAbout: [...AUTHOR.knowsAbout],
    worksFor: { "@id": SITE + "/#organization" },
  };
}
