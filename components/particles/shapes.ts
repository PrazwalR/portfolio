/**
 * Particle plate shapes. Each shape is drawn in a 320 × 180 design box with
 * plain canvas strokes and fills, one layer per colour role. ParticlePlate
 * scales the box to fit, rasterises each layer offscreen and drops a particle
 * on every filled grid cell, so a shape is just a drawing.
 *
 * Roles follow the Field Notes rules: `accent` is the system, `ink` its
 * structure, `faint` the scaffolding (rails, faces). The hot colour is never drawn
 * here: particles take it only while the pointer (the adversary) is
 * pushing them off their place.
 */

export type Role = "ink" | "faint" | "accent";

export type ShapeName = "stack" | "merge" | "trophy" | "terminal" | "pilcrow" | "plane";

export interface DrawContext {
  ctx: CanvasRenderingContext2D;
  /** resolved serif family for glyph shapes */
  serif: string;
}

export interface Shape {
  /** layers in priority order: a cell taken by an earlier layer stays its role */
  layers: { role: Role; draw: (d: DrawContext) => void }[];
  /** particles of this role blink (the terminal cursor) */
  blink?: Role;
  /** needs the serif face loaded before rasterising */
  serif?: boolean;
}

export const DESIGN_W = 320;
export const DESIGN_H = 180;

const stroke = (ctx: CanvasRenderingContext2D, width: number) => {
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
};

/** Lucide icon paths are drawn on a 24-unit grid. */
function icon(ctx: CanvasRenderingContext2D, paths: string[], x: number, y: number, size: number, width: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.lineWidth = (width * 24) / size;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const d of paths) ctx.stroke(new Path2D(d));
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* 01 · Work: the stack the projects span, protocol up to agents        */
/* ------------------------------------------------------------------ */

/**
 * A layered stack: the top layer (agents) is a full isometric face, and the
 * three below it (infra, SDK, protocol) show their front edges, as in a
 * layers icon. The top face carries a small lattice of nodes.
 */
const STACK = { cx: 160, hw: 112, hd: 46, top: 48, gap: 29 };

function topFace(ctx: CanvasRenderingContext2D, inset = 0) {
  const { cx, hw, hd, top } = STACK;
  const w = hw - inset * 2.2;
  const d = hd - inset;
  ctx.beginPath();
  ctx.moveTo(cx, top - d);
  ctx.lineTo(cx + w, top);
  ctx.lineTo(cx, top + d);
  ctx.lineTo(cx - w, top);
  ctx.closePath();
}

const stack: Shape = {
  layers: [
    {
      role: "accent",
      draw: ({ ctx }) => {
        topFace(ctx);
        stroke(ctx, 5.5);
      },
    },
    {
      role: "ink",
      draw: ({ ctx }) => {
        const { cx, hw, hd, top, gap } = STACK;
        ctx.beginPath();
        for (let i = 1; i <= 3; i++) {
          const y = top + i * gap;
          ctx.moveTo(cx - hw, y);
          ctx.lineTo(cx, y + hd);
          ctx.lineTo(cx + hw, y);
        }
        stroke(ctx, 4.5);
        // nodes on the top face, on an isometric grid
        const { cx: x0 } = STACK;
        for (const [u, v] of [
          [0, -1],
          [-1, 0],
          [1, 0],
          [0, 1],
          [0, 0],
        ]) {
          ctx.beginPath();
          ctx.arc(x0 + u * 44, top + v * 20, u === 0 && v === 0 ? 8 : 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
      },
    },
    {
      role: "faint",
      draw: ({ ctx }) => {
        // links between the nodes
        const { cx, top } = STACK;
        ctx.beginPath();
        ctx.moveTo(cx - 44, top);
        ctx.lineTo(cx + 44, top);
        ctx.moveTo(cx, top - 20);
        ctx.lineTo(cx, top + 20);
        stroke(ctx, 2.5);
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 02 · Open source: branches that leave main and merge back           */
/* ------------------------------------------------------------------ */

const MAIN_Y = 112;

const merge: Shape = {
  layers: [
    {
      role: "accent",
      draw: ({ ctx }) => {
        // feature branch: leaves main, two commits, merges back
        ctx.beginPath();
        ctx.moveTo(88, MAIN_Y);
        ctx.bezierCurveTo(118, MAIN_Y, 112, 46, 146, 46);
        ctx.lineTo(206, 46);
        ctx.bezierCurveTo(240, 46, 234, MAIN_Y, 250, MAIN_Y);
        stroke(ctx, 6);
        for (const x of [150, 200]) {
          ctx.beginPath();
          ctx.arc(x, 46, 9.5, 0, Math.PI * 2);
          ctx.fill();
        }
        // the merge commit
        ctx.beginPath();
        ctx.arc(262, MAIN_Y, 13, 0, Math.PI * 2);
        stroke(ctx, 6);
      },
    },
    {
      role: "ink",
      draw: ({ ctx }) => {
        ctx.beginPath();
        ctx.moveTo(14, MAIN_Y);
        ctx.lineTo(250, MAIN_Y);
        ctx.moveTo(274, MAIN_Y);
        ctx.lineTo(306, MAIN_Y);
        stroke(ctx, 5);
        for (const x of [40, 88, 150, 210]) {
          ctx.beginPath();
          ctx.arc(x, MAIN_Y, 9.5, 0, Math.PI * 2);
          ctx.fill();
        }
      },
    },
    {
      role: "faint",
      draw: ({ ctx }) => {
        // a second, smaller fix branching below
        ctx.beginPath();
        ctx.moveTo(150, MAIN_Y);
        ctx.bezierCurveTo(170, MAIN_Y, 166, 156, 190, 156);
        ctx.lineTo(196, 156);
        ctx.bezierCurveTo(220, 156, 214, MAIN_Y, 234, MAIN_Y);
        stroke(ctx, 3.5);
        ctx.beginPath();
        ctx.arc(193, 156, 6, 0, Math.PI * 2);
        ctx.fill();
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 03 · Experience: the hackathon trophy                               */
/* ------------------------------------------------------------------ */

const TROPHY_CUP = ["M18 2H6v7a6 6 0 0 0 12 0V2Z"];
const TROPHY_REST = [
  "M6 9H4.5a2.5 2.5 0 0 1 0-5H6",
  "M18 9h1.5a2.5 2.5 0 0 0 0-5H18",
  "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",
  "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",
  "M4 22h16",
];

function sparkle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x + r, y);
  ctx.moveTo(x, y - r);
  ctx.lineTo(x, y + r);
  stroke(ctx, 3);
}

const trophy: Shape = {
  layers: [
    { role: "accent", draw: ({ ctx }) => icon(ctx, TROPHY_CUP, 94, 2, 176, 7) },
    { role: "ink", draw: ({ ctx }) => icon(ctx, TROPHY_REST, 94, 2, 176, 6) },
    {
      role: "faint",
      draw: ({ ctx }) => {
        sparkle(ctx, 62, 40, 11);
        sparkle(ctx, 262, 30, 8);
        sparkle(ctx, 276, 104, 12);
        sparkle(ctx, 48, 122, 7);
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 04 · Skills: a shell prompt with a blinking cursor                  */
/* ------------------------------------------------------------------ */

const terminal: Shape = {
  blink: "ink",
  layers: [
    {
      role: "accent",
      draw: ({ ctx }) => {
        ctx.beginPath();
        ctx.moveTo(70, 46);
        ctx.lineTo(126, 90);
        ctx.lineTo(70, 134);
        stroke(ctx, 11);
      },
    },
    {
      role: "ink",
      draw: ({ ctx }) => {
        ctx.fillRect(152, 120, 78, 14);
      },
    },
    {
      role: "faint",
      draw: ({ ctx }) => {
        // window chrome: frame and the three dots
        ctx.beginPath();
        ctx.roundRect(18, 6, 284, 168, 8);
        ctx.moveTo(18, 26);
        ctx.lineTo(302, 26);
        stroke(ctx, 3);
        for (const x of [34, 48, 62]) {
          ctx.beginPath();
          ctx.arc(x, 16, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 06 · Writing: a pilcrow beside lines of text                        */
/* ------------------------------------------------------------------ */

const pilcrow: Shape = {
  serif: true,
  layers: [
    {
      role: "accent",
      draw: ({ ctx, serif }) => {
        ctx.font = `200px ${serif}`;
        ctx.textBaseline = "alphabetic";
        ctx.fillText("¶", 26, 156);
      },
    },
    {
      role: "faint",
      draw: ({ ctx }) => {
        const lines = [
          [150, 52, 300],
          [150, 78, 288],
          [150, 104, 300],
          [150, 130, 244],
        ] as const;
        ctx.beginPath();
        for (const [x0, y, x1] of lines) {
          ctx.moveTo(x0, y);
          ctx.lineTo(x1, y);
        }
        stroke(ctx, 4);
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 07 · Contact: a paper plane and the trail behind it                 */
/* ------------------------------------------------------------------ */

const PLANE = [
  "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
  "m21.854 2.147-10.94 10.939",
];

const plane: Shape = {
  layers: [
    { role: "accent", draw: ({ ctx }) => icon(ctx, PLANE, 168, 6, 136, 7) },
    {
      role: "faint",
      draw: ({ ctx }) => {
        ctx.beginPath();
        ctx.setLineDash([3, 9]);
        ctx.moveTo(14, 168);
        ctx.bezierCurveTo(70, 172, 96, 108, 140, 126);
        ctx.bezierCurveTo(170, 138, 168, 106, 186, 98);
        stroke(ctx, 4);
        ctx.setLineDash([]);
      },
    },
  ],
};

export const shapes: Record<ShapeName, Shape> = {
  stack,
  merge,
  trophy,
  terminal,
  pilcrow,
  plane,
};
