/**
 * Site-wide content + identity. Editable single source for name, copy, links.
 * (Public-facing contact shows both emails per the owner's choice.)
 */

/** Production domain — canonical URLs, sitemap/robots/RSS, and JSON-LD all read this. */
export const SITE_URL = "https://prazwal.xyz";

export const site = {
  name: "Prazwal Ratti",
  role: "Web3 & Backend Engineer",
  location: "Chennai, India",
  /** hero status pill (matches the "Open to roles" line in Contact) */
  status: "Open to roles",

  // Hero
  tagline:
    "I build at the systems layer: decentralized protocols, DeFi infrastructure, and the backends that keep them honest.",
  /** the closing phrase of the tagline, set in signal-blue italic in the hero */
  taglineEmphasis: "keep them honest.",

  // About
  bio: "Engineer working close to the systems layer: decentralized protocols, DeFi infrastructure, and the backend services that hold them up. I care more about how a system behaves under load and adversaries than which language it happens to be written in, and I pick up new stacks as the work demands. Active open-source contributor across the ecosystem, from low-level language tooling to core DeFi protocols, and currently researching how to remove liquidations from decentralized lending entirely.",

  /** About card "Now" line */
  now: "Researching how to remove liquidations from decentralized lending entirely.",

  education: {
    school: "Vellore Institute of Technology (VIT), Chennai",
    degree: "B.Tech, Computer Science (Core)",
    period: "2023 – 2027",
  },

  resumeUrl: "/resume.pdf",

  email: {
    primary: "prazwalr07@gmail.com",
    secondary: "ratti.prazwal2023@vitstudent.ac.in",
  },
  phone: "+91 93925 85884",

  socials: {
    github: "https://github.com/PrazwalR",
    x: "https://x.com/RattiPrazwal",
    linkedin: "https://www.linkedin.com/in/prazwalratti/",
  },
} as const;

/** Anchor nav used by the sticky header. */
export const nav = [
  { label: "Work", href: "#work" },
  { label: "Open Source", href: "#open-source" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
] as const;
