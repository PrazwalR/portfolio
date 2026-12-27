/**
 * Featured projects. `stack` entries render as chips.
 *
 * Each project also carries what the Field Notes figures need: its layer of
 * the stack, the adversarial input it is built to survive (Fig. 0, the hero
 * threat model), and its own figure's caption and source. Numbers here are
 * checked against the project repos.
 */
export type Layer = "Protocol" | "SDK" | "Infra" | "Agents";

export interface Project {
  /** anchor id (#project-<slug>) and figure key */
  slug: "assay" | "swapkit" | "apiforge" | "agentctl";
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  href: string;
  year: string;
  layer: Layer;
  /** what it is, shown under the name in Fig. 0 */
  kind: string;
  /** the failure the system is built to survive, and how it answers */
  threat: { name: string; answer: string };
  /** caption under the project's own figure, and where its numbers come from */
  figure: { caption: string; source: string; illustrative?: boolean };
  /** optional external badge, e.g. npm / crates.io */
  published?: { label: string; href: string };
  /** optional second link: a related product on sale elsewhere */
  product?: { label: string; href: string };
  /** registry package to read the live version (and downloads) from */
  registry?: { kind: "npm" | "crates"; name: string };
}

export const projects: Project[] = [
  {
    slug: "assay",
    name: "Assay",
    tagline: "Per-swap adverse-selection pricing for Uniswap v4",
    description:
      "A Uniswap v4 hook that prices adverse selection per swap rather than per pool: fee scales with how much of a live Chainlink/pool price gap that specific swap closes, so arbitrage is charged and ordinary flow is quoted near the base fee. Reference-deviation cap and sequencer-halt detection guard the oracle path; 201 tests spanning unit, invariant, and live-fork suites against the deployed contract. Source-verified on Base Sepolia, unaudited.",
    stack: ["Solidity", "Uniswap v4", "Foundry", "TypeScript", "Chainlink"],
    href: "https://github.com/PrazwalR/Assay",
    year: "2026",
    layer: "Protocol",
    kind: "Uniswap v4 hook",
    threat: {
      name: "Arbitrage on a stale price",
      answer: "priced by the gap each swap closes",
    },
    figure: {
      caption: "Same pool, same block, same drift. Priced by which way you trade.",
      source: "test/integration/DynamicPricing.t.sol",
    },
    published: {
      label: "Live · assay.prazwal.xyz",
      href: "https://assay.prazwal.xyz/",
    },
  },
  {
    slug: "swapkit",
    name: "SwapKit",
    tagline: "Intent-based liquidity SDK",
    description:
      "One swap(intent) call that abstracts 1inch Fusion+, Uniswap v4 hooks, and Paraswap. Routing engine with MEV-risk simulation, cross-chain execution, and gas optimization. 220+ tests.",
    stack: ["TypeScript", "Rust", "Solidity", "Uniswap v4", "MEV"],
    href: "https://github.com/PrazwalR/SwapKit",
    year: "2026",
    layer: "SDK",
    kind: "Intent SDK",
    threat: {
      name: "Sandwich attacks",
      answer: "sandwich loss priced into every quote",
    },
    figure: {
      caption: "Three incompatible transaction models behind one call.",
      source: "packages/core/src/quote/engine.ts",
    },
    registry: { kind: "npm", name: "@swap-kit/core" },
    published: {
      label: "npm · @swap-kit/core",
      href: "https://www.npmjs.com/package/@swap-kit/core",
    },
  },
  {
    slug: "apiforge",
    name: "Apiforge",
    tagline: "Production-grade API release CLI",
    description:
      "Automates the full release pipeline: version bump → Docker → Kubernetes → health checks, with automatic rollback, dry-run, and audit logging. Integrates AWS ECR, Docker Hub, GitHub Releases & Slack.",
    stack: ["Rust", "CLI", "Docker", "Kubernetes", "AWS ECR"],
    href: "https://github.com/PrazwalR/Apiforge",
    year: "2026",
    layer: "Infra",
    kind: "Release CLI",
    threat: {
      name: "A step fails mid-release",
      answer: "completed steps roll back in reverse",
    },
    figure: {
      caption: "Fail fast before mutation; unwind in reverse after it.",
      source: "src/orchestrator/mod.rs",
    },
    registry: { kind: "crates", name: "apiforge" },
    published: {
      label: "crates.io · apiforge",
      href: "https://crates.io/crates/apiforge",
    },
  },
  {
    slug: "agentctl",
    name: "agentctl",
    tagline: "Safety & audit layer for AI agents that pay with x402",
    description:
      "Sits between an AI agent and its wallet and checks each payment in three ways: spending rules, unusual behaviour, and whether the payment matches the agent's task. It then allows it, blocks it or asks a human. Limits hold across parallel payments, crashes and restarts, and every decision goes into a tamper-evident log anchored on the Base Sepolia test network. Built in TypeScript, Python, Rust and Solidity, with 489 automated tests. Its companion skill, Agent Spend Crash Test, is published on Agensi: it runs a developer's own payment code against loops, retries and restarts with pretend money, adds a hard spending limit, and tests again to show that it holds.",
    stack: ["TypeScript", "Python", "Rust", "Solidity", "x402"],
    href: "https://github.com/PrazwalR/agentct1",
    year: "2026",
    layer: "Agents",
    kind: "Agent payment guard",
    threat: {
      name: "A hijacked agent overspends",
      answer: "every payment checked before signing",
    },
    figure: {
      caption: "Three checks between the agent and its wallet; every verdict is anchored.",
      source: "packages/core/src/index.ts",
    },
    published: {
      label: "Base Sepolia · AuditAnchor",
      href: "https://sepolia.basescan.org/address/0xbf41b6eb9349999c6687a360dc26c9227f962047",
    },
    product: {
      label: "Agensi · Agent Spend Crash Test",
      href: "https://www.agensi.io/skills/agent-spend-crash-test-find-and-stop-overspending",
    },
  },
];
