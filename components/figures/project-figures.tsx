/**
 * One figure per project (Fig. 1.1 – 5.1), drawn in the Field Notes grammar:
 * signal blue is the system, amber is only what it has to survive. Every
 * colour is a theme token class, so the figures follow light and night mode.
 *
 * The numbers are taken from the repos: Assay's 100 bp / 1 bp pair is the
 * DynamicPricing integration test, SwapKit's adapters and concurrency come
 * from its quote engine, Apiforge's steps are real step names in pipeline
 * order, agentctl's three checks and verdicts are its guard's evaluate path
 * and AuditAnchor.sol, and LiqX's 1.3 is the agents' CRITICAL_HEALTH_FACTOR default. The
 * LiqX curve itself is illustrative and says so.
 */
import type { ReactElement } from "react";

import type { Project } from "@/content/projects";
import { FigureFrame } from "@/components/figures/figure-frame";

const svgClass = "block h-auto w-full select-none";

function AssayFigure() {
  // tick marks every 24px; the pool (168) and reference (360) get markers instead
  const ticks = Array.from({ length: 19 }, (_, i) => 24 + i * 24).filter(
    (x) => x !== 168 && x !== 360
  );
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="Tick axis with the pool tick and the Chainlink reference tick. A swap from the pool toward the reference, the arbitrage, pays 100 basis points; the same swap away from the reference pays the 1 basis point floor."
      className={svgClass}
    >
      <text x="24" y="40" fontSize="12.5" className="fill-ink-soft font-mono">
        fee = clamp(base + 10% × captured, floor, ceiling)
      </text>

      <g className="draw-fade">
        <text
          x="264"
          y="106"
          fontSize="11.5"
          textAnchor="middle"
          className="fill-muted-foreground font-mono"
        >
          signed gap, in ticks
        </text>
        <path d="M168 128V120H360V128" fill="none" strokeWidth="1.2" className="stroke-ink-3" />
      </g>

      <line
        x1="24"
        y1="176"
        x2="456"
        y2="176"
        strokeWidth="1.2"
        pathLength={1}
        className="draw-in stroke-ink-3"
      />
      <path d={ticks.map((x) => `M${x} 172v8`).join(" ")} className="stroke-rule" />
      <text x="456" y="162" fontSize="10.5" textAnchor="end" className="fill-ink-3 font-mono">
        tick →
      </text>

      <circle cx="168" cy="176" r="6.5" className="fill-accent" />
      <path d="M360 165l11 11-11 11-11-11z" strokeWidth="1.8" className="fill-card stroke-accent" />
      <text x="168" y="206" fontSize="12" textAnchor="middle" className="fill-foreground font-mono">
        pool
      </text>
      <text x="360" y="206" fontSize="12" textAnchor="middle" className="fill-foreground font-mono">
        Chainlink ref.
      </text>

      {/* toward the reference: the arbitrage, charged */}
      <line x1="180" y1="236" x2="342" y2="236" strokeWidth="2" strokeLinecap="round" className="stroke-adversary" />
      <path d="M352 236l-11-5.5v11z" className="fill-adversary" />
      {/* away from it: ordinary flow, the floor */}
      <line x1="156" y1="236" x2="58" y2="236" strokeWidth="2" strokeLinecap="round" className="stroke-accent" />
      <path d="M48 236l11-5.5v11z" className="fill-accent" />

      <text x="264" y="270" fontSize="22" textAnchor="middle" className="fill-adversary font-mono">
        100 bp
      </text>
      <text x="264" y="289" fontSize="12.5" textAnchor="middle" className="fill-muted-foreground font-sans">
        toward the reference
      </text>
      <text x="100" y="270" fontSize="22" textAnchor="middle" className="fill-accent font-mono">
        1 bp
      </text>
      <text x="100" y="289" fontSize="12.5" textAnchor="middle" className="fill-muted-foreground font-sans">
        away: the floor
      </text>
    </svg>
  );
}

function Box({
  x,
  y,
  w,
  h,
  strong,
  title,
  sub,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  strong?: boolean;
  title: string;
  sub?: string;
}) {
  const cx = x + w / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="2"
        strokeWidth={strong ? 1.5 : 1}
        className={strong ? "fill-background stroke-accent" : "fill-background stroke-rule"}
      />
      <text
        x={cx}
        y={sub ? y + h / 2 - 3 : y + h / 2 + 4.5}
        fontSize="13"
        fontWeight="600"
        textAnchor="middle"
        className="fill-foreground font-sans"
      >
        {title}
      </text>
      {sub ? (
        <text
          x={cx}
          y={y + h / 2 + 13}
          fontSize="10.5"
          textAnchor="middle"
          className="fill-muted-foreground font-mono"
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function SwapKitFigure() {
  const adapters = [
    { y: 64, title: "Uniswap v4", sub: "on-chain tx" },
    { y: 128, title: "1inch Fusion+", sub: "EIP-712 signature" },
    { y: 192, title: "Paraswap", sub: "aggregator tx" },
  ];
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="One swap(intent) call fans out to three adapters, Uniswap v4, 1inch Fusion+ and Paraswap, quoted concurrently. Their quotes converge on a Rust MEV risk simulation, which a sandwich attack feeds into, and come out as routes ranked by net output."
      className={svgClass}
    >
      <text x="24" y="38" fontSize="12.5" className="fill-ink-soft font-mono">
        quote() · swap()
      </text>

      <rect x="24" y="128" width="96" height="44" rx="2" strokeWidth="1.5" className="fill-background stroke-accent" />
      <text x="72" y="154.5" fontSize="12" textAnchor="middle" className="fill-foreground font-mono">
        swap(intent)
      </text>

      {/* fan out */}
      <path
        d="M120 150H136M136 86V214"
        fill="none"
        strokeWidth="1.6"
        className="stroke-accent"
      />
      {adapters.map((a) => (
        <g key={a.title}>
          <line x1="136" y1={a.y + 22} x2="146" y2={a.y + 22} strokeWidth="1.6" className="stroke-accent" />
          <path d={`M152 ${a.y + 22}l-7-4v8z`} className="fill-accent" />
          <Box x={152} y={a.y} w={148} h={44} title={a.title} sub={a.sub} />
          <line x1="300" y1={a.y + 22} x2="316" y2={a.y + 22} strokeWidth="1.6" className="stroke-accent" />
        </g>
      ))}
      <text x="152" y="262" fontSize="10.5" className="fill-ink-3 font-mono">
        quoted concurrently
      </text>

      {/* converge */}
      <path d="M316 86V214M316 150H326" fill="none" strokeWidth="1.6" className="stroke-accent" />
      <path d="M332 150l-7-4v8z" className="fill-accent" />
      <Box x={332} y={118} w={124} h={64} strong title="MEV risk sim" sub="Rust · WASM" />

      {/* the adversary feeds in from above */}
      <rect
        x="350"
        y="44"
        width="88"
        height="24"
        rx="2"
        fill="none"
        strokeDasharray="4 3"
        className="stroke-adversary"
      />
      <text x="394" y="60" fontSize="10.5" letterSpacing="1.2" textAnchor="middle" className="fill-adversary font-mono">
        SANDWICH
      </text>
      <line
        x1="394"
        y1="70"
        x2="394"
        y2="108"
        strokeWidth="1.6"
        strokeDasharray="6 4"
        className="threat-stroke stroke-adversary"
      />
      <path d="M394 116l-4.5-8h9z" className="fill-adversary" />

      {/* output */}
      <line x1="394" y1="182" x2="394" y2="218" strokeWidth="1.6" className="stroke-accent" />
      <path d="M394 226l-4.5-8h9z" className="fill-accent" />
      <rect x="332" y="228" width="124" height="46" rx="2" className="fill-background stroke-rule" />
      <text x="394" y="247" fontSize="11" textAnchor="middle" className="fill-ink-soft font-mono">
        routes ranked
      </text>
      <text x="394" y="263" fontSize="11" textAnchor="middle" className="fill-ink-soft font-mono">
        by net output
      </text>
    </svg>
  );
}

function ApiforgeFigure() {
  const steps = [
    "git-preflight",
    "version-bump",
    "git-push",
    "docker-build",
    "k8s-rollout",
    "health-check",
  ];
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="Six release steps run top to bottom with execute(): git-preflight, version-bump, git-push, docker-build, k8s-rollout, and health-check, which fails. rollback() then runs over the completed steps in reverse, bottom to top. Pushed history is never rewritten; only the release tag is deleted."
      className={svgClass}
    >
      <text x="24" y="34" fontSize="11.5" className="fill-ink-soft font-mono">
        validate() runs on every step before anything mutates
      </text>

      <text x="84" y="70" fontSize="11.5" textAnchor="end" className="fill-accent font-mono">
        execute()
      </text>
      <line
        x1="92"
        y1="54"
        x2="92"
        y2="252"
        strokeWidth="1.8"
        pathLength={1}
        className="draw-in stroke-accent"
      />
      <path d="M92 262l-5-9h10z" className="fill-accent" />

      {steps.map((name, i) => {
        const y = 50 + i * 36;
        const failed = i === steps.length - 1;
        return (
          <g key={name}>
            <rect
              x="108"
              y={y}
              width="200"
              height="28"
              rx="2"
              strokeWidth={failed ? 1.5 : 1}
              className={failed ? "fill-background stroke-adversary" : "fill-background stroke-rule"}
            />
            <text
              x="120"
              y={y + 18.5}
              fontSize="12"
              className={failed ? "fill-adversary font-mono" : "fill-foreground font-mono"}
            >
              {name}
            </text>
            {failed ? (
              <text x="292" y={y + 18.5} fontSize="12" textAnchor="end" className="fill-adversary font-mono">
                ✕
              </text>
            ) : null}
          </g>
        );
      })}

      {/* failure path: unwind the completed steps, bottom to top */}
      <line
        x1="326"
        y1="222"
        x2="326"
        y2="62"
        strokeWidth="1.6"
        strokeDasharray="6 4"
        className="threat-stroke stroke-adversary"
      />
      <path d="M326 54l-4.5 8h9z" className="fill-adversary" />
      <text x="340" y="118" fontSize="11.5" className="fill-adversary font-mono">
        rollback()
      </text>
      <text x="340" y="133" fontSize="11.5" className="fill-adversary font-mono">
        in reverse
      </text>
      <g className="fill-muted-foreground font-sans" fontSize="11.5">
        <text x="340" y="162">Pushed history</text>
        <text x="340" y="177">is never rewritten;</text>
        <text x="340" y="192">only the release</text>
        <text x="340" y="207">tag goes.</text>
      </g>

      <text x="108" y="287" fontSize="10.5" className="fill-foreground font-mono">
        trait Step {"{"} validate · execute · dry_run · rollback {"}"}
      </text>
    </svg>
  );
}

function LiqXFigure() {
  // HF 2.0 → y 72, HF 1.0 → y 232 (160px per unit)
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="Illustrative chart, not measured data. A position's health factor falls toward 1.0, the liquidation threshold. At 1.3 the agent rebalances and the health factor jumps back up; a dashed amber path shows the unattended position crossing the threshold."
      className={svgClass}
    >
      <text x="24" y="30" fontSize="10" letterSpacing="1.2" className="fill-ink-3 font-mono">
        ILLUSTRATIVE · NOT MEASURED DATA
      </text>
      <text x="456" y="30" fontSize="10" letterSpacing="1.2" textAnchor="end" className="fill-ink-3 font-mono">
        ETHEREUM · SOLANA
      </text>

      <path d="M48 52V256H456" fill="none" strokeWidth="1.2" className="stroke-ink-3" />
      <text x="58" y="62" fontSize="10" letterSpacing="1.2" className="fill-ink-3 font-mono">
        HEALTH FACTOR
      </text>
      <g fontSize="10" textAnchor="end" className="fill-ink-3 font-mono">
        <text x="42" y="75.5">2.0</text>
        <text x="42" y="187.5">1.3</text>
        <text x="42" y="235.5">1.0</text>
      </g>

      {/* agent trigger and liquidation threshold */}
      <line x1="48" y1="184" x2="456" y2="184" strokeDasharray="2 4" className="stroke-accent/60" />
      <line x1="48" y1="232" x2="456" y2="232" strokeWidth="1.5" strokeDasharray="7 5" className="stroke-adversary" />
      <text x="58" y="224" fontSize="10" letterSpacing="1.1" className="fill-adversary font-mono">
        LIQUIDATION THRESHOLD
      </text>
      <line x1="300" y1="52" x2="300" y2="256" strokeDasharray="2 4" className="stroke-ink-3" />

      {/* unattended: the same position, crossing the threshold */}
      <path
        d="M300 184C328 198 350 222 372 252"
        fill="none"
        strokeWidth="2"
        strokeDasharray="5 5"
        className="threat-stroke stroke-adversary"
      />
      <text x="380" y="252" fontSize="11" className="fill-adversary font-mono">
        unattended
      </text>

      {/* attended: the agent acts at 1.3 and lifts it back up */}
      <path
        d="M48 88C150 92 240 140 300 184L300 108C360 110 420 112 456 116"
        fill="none"
        strokeWidth="2.5"
        strokeLinejoin="round"
        pathLength={1}
        className="draw-in stroke-accent"
      />
      <circle cx="300" cy="184" r="4.5" strokeWidth="2" className="fill-card stroke-accent" />
      <text x="310" y="98" fontSize="11.5" className="fill-accent font-mono">
        agent rebalances
      </text>
      <text x="200" y="176" fontSize="10.5" textAnchor="end" className="draw-fade fill-accent font-mono">
        acts below 1.3
      </text>

      <text x="456" y="276" fontSize="10.5" textAnchor="end" className="fill-ink-3 font-mono">
        time →
      </text>
    </svg>
  );
}

function AgentctlFigure() {
  const checks = [
    { y: 64, title: "policy", sub: "caps · allowlist" },
    { y: 128, title: "behavioral", sub: "anomaly score" },
    { y: 192, title: "intent", sub: "LLM reconciliation" },
  ];
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="An AI agent's x402 payment, which a prompt injection may have hijacked, passes three checks before any signature: spend policy, a behavioral anomaly score and an LLM intent check. They combine into one verdict, allow, escalate or block. Only an allowed payment reaches the wallet, and every verdict is written to the audit log and anchored on Base."
      className={svgClass}
    >
      <text x="24" y="38" fontSize="12.5" className="fill-ink-soft font-mono">
        guard.evaluate() · before signing
      </text>

      {/* the adversary: an injected instruction steering the agent */}
      <rect
        x="24"
        y="58"
        width="92"
        height="24"
        rx="2"
        fill="none"
        strokeDasharray="4 3"
        className="stroke-adversary"
      />
      <text x="70" y="74" fontSize="10.5" letterSpacing="1.2" textAnchor="middle" className="fill-adversary font-mono">
        INJECTION
      </text>
      <line
        x1="70"
        y1="84"
        x2="70"
        y2="120"
        strokeWidth="1.6"
        strokeDasharray="6 4"
        className="threat-stroke stroke-adversary"
      />
      <path d="M70 128l-4.5-8h9z" className="fill-adversary" />

      <Box x={24} y={128} w={92} h={44} title="AI agent" sub="x402 call" />

      {/* fan out to the three checks */}
      <path d="M116 150H132M132 86V214" fill="none" strokeWidth="1.6" className="stroke-accent" />
      {checks.map((c) => (
        <g key={c.title}>
          <line x1="132" y1={c.y + 22} x2="142" y2={c.y + 22} strokeWidth="1.6" className="stroke-accent" />
          <path d={`M148 ${c.y + 22}l-7-4v8z`} className="fill-accent" />
          <Box x={148} y={c.y} w={136} h={44} title={c.title} sub={c.sub} />
          <line x1="284" y1={c.y + 22} x2="296" y2={c.y + 22} strokeWidth="1.6" className="stroke-accent" />
        </g>
      ))}

      {/* converge on one verdict */}
      <path d="M296 86V214M296 150H302" fill="none" strokeWidth="1.6" className="stroke-accent" />
      <path d="M308 150l-7-4v8z" className="fill-accent" />
      <rect x="308" y="118" width="156" height="64" rx="2" strokeWidth="1.5" className="fill-background stroke-accent" />
      <text x="386" y="147" fontSize="13" fontWeight="600" textAnchor="middle" className="fill-foreground font-sans">
        verdict
      </text>
      {/* set a touch smaller than Box's sub line so the three verdicts fit */}
      <text x="386" y="164" fontSize="9.5" textAnchor="middle" className="fill-muted-foreground font-mono">
        allow · escalate · block
      </text>

      {/* only an allowed payment reaches the wallet */}
      <line x1="386" y1="118" x2="386" y2="102" strokeWidth="1.6" className="stroke-accent" />
      <path d="M386 94l-4.5 8h9z" className="fill-accent" />
      <rect x="316" y="50" width="140" height="44" rx="2" className="fill-background stroke-rule" />
      <text x="386" y="69" fontSize="11" textAnchor="middle" className="fill-ink-soft font-mono">
        wallet signs
      </text>
      <text x="386" y="85" fontSize="10" textAnchor="middle" className="fill-ink-3 font-mono">
        on allow only
      </text>

      {/* every verdict is recorded and anchored */}
      <line x1="386" y1="182" x2="386" y2="220" strokeWidth="1.6" className="stroke-accent" />
      <path d="M386 228l-4.5-8h9z" className="fill-accent" />
      <rect x="316" y="228" width="140" height="46" rx="2" className="fill-background stroke-rule" />
      <text x="386" y="247" fontSize="11" textAnchor="middle" className="fill-ink-soft font-mono">
        hash-chained log
      </text>
      <text x="386" y="263" fontSize="10" textAnchor="middle" className="fill-ink-3 font-mono">
        Merkle root on Base
      </text>
    </svg>
  );
}

const figures: Record<Project["slug"], () => ReactElement> = {
  assay: AssayFigure,
  swapkit: SwapKitFigure,
  apiforge: ApiforgeFigure,
  agentctl: AgentctlFigure,
  liqx: LiqXFigure,
};

export function ProjectFigure({
  project,
  n,
  className,
}: {
  project: Project;
  n: string;
  className?: string;
}) {
  const Figure = figures[project.slug];
  return (
    <FigureFrame
      n={n}
      caption={project.figure.caption}
      source={project.figure.source}
      illustrative={project.figure.illustrative}
      className={className}
    >
      <Figure />
    </FigureFrame>
  );
}
