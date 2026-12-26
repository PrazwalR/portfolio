/**
 * Open-source contributions, mirroring the resume. Each entry links to its PR(s);
 * PRs marked `merged` have landed upstream. Some were closed on GitHub and
 * merged later by the maintainers; Oasis links #2483, where the maintainer
 * merged the commit from the closed #2479. OpenZeppelin #6888 is still in
 * review.
 */
export interface Pr {
  label: string;
  href: string;
  merged?: boolean;
}

export interface Contribution {
  org: string;
  repo: string;
  area: string;
  date: string;
  summary: string;
  /** security-engineering focus chips rendered beside the summary */
  focus: string[];
  prs: Pr[];
}

export const contributions: Contribution[] = [
  {
    org: "OpenZeppelin",
    repo: "OpenZeppelin/openzeppelin-contracts",
    area: "Contracts library · Solidity",
    date: "2026",
    summary:
      "Fixed `GovernorPreventLateQuorum` so it can be deployed before the voting period is set: the applied extension is now capped in `_tallyUpdated`, so the late-quorum bound holds in any construction order.",
    focus: ["Governance safety", "Construction order"],
    prs: [
      {
        label: "#6888",
        href: "https://github.com/OpenZeppelin/openzeppelin-contracts/pull/6888",
      },
    ],
  },
  {
    org: "Foundry",
    repo: "foundry-rs/foundry",
    area: "Ethereum tooling · Rust",
    date: "2026",
    summary:
      "Enabled `forge verify-bytecode` to run without a block explorer, so deployed bytecode can be verified against source in trust-minimized setups.",
    focus: ["Bytecode verification", "Supply-chain trust"],
    prs: [
      {
        label: "#15142",
        href: "https://github.com/foundry-rs/foundry/pull/15142",
        merged: true,
      },
    ],
  },
  {
    org: "Convex",
    repo: "Convex-Dev/convex",
    area: "Decentralised platform · Java",
    date: "2026",
    summary:
      "Hardened the Postgres wire-protocol decoder against malformed pre-auth frames, closing crash paths triggered by untrusted network input.",
    focus: ["Input validation", "Protocol hardening"],
    prs: [
      {
        label: "#596",
        href: "https://github.com/Convex-Dev/convex/pull/596",
        merged: true,
      },
    ],
  },
  {
    org: "Oasis",
    repo: "oasisprotocol/oasis-sdk",
    area: "Confidential runtime · Rust",
    date: "2026",
    summary:
      "Fixed the ROFL scheduler's `domain_verification_token` finalizing into an empty digest — identical tokens across domains — closing a cross-tenant custom-domain takeover and TLS MITM vector.",
    focus: ["Domain verification", "MITM prevention"],
    prs: [
      {
        label: "#2483",
        href: "https://github.com/oasisprotocol/oasis-sdk/pull/2483",
        merged: true,
      },
    ],
  },
  {
    org: "KEDA",
    repo: "kedacore/keda",
    area: "Kubernetes autoscaling · Go",
    date: "2026",
    summary:
      "Made the Solr scaler fail on non-200 responses instead of decoding the error body as an empty queue, which scaled workloads to zero exactly when their backend was down; also guarded a `null` body that panicked the scaler.",
    focus: ["Fail-safe errors", "Availability"],
    prs: [
      {
        label: "#8037",
        href: "https://github.com/kedacore/keda/pull/8037",
        merged: true,
      },
    ],
  },
];
