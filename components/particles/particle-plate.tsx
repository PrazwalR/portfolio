"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";
import { CornerMarks } from "@/components/figures/figure-frame";
import { DESIGN_H, DESIGN_W, shapes, type Role, type ShapeName } from "./shapes";

/**
 * ParticlePlate — a section's emblem drawn in particles (2D canvas).
 *
 * The first time the plate scrolls into view, its particles fly in from a
 * scatter and settle on the shape, left to right. After that the pointer
 * pushes them off their places: a displaced particle takes the hot colour
 * (the adversary) and springs back to its role colour once it is home. A
 * click or tap scatters the whole neighbourhood and lets it reassemble.
 *
 * The loop runs only while the plate is on screen. Reduced motion gets the
 * finished shape as one still frame, with no pointer response. Colours come
 * from the --fx-* theme tokens and follow the light/night toggle.
 */

/** grid spacing of the sampled particles, CSS px */
const STEP = 4;
/** the canvas overhangs the plate by this much so scattered particles are not clipped */
const BLEED = 28;
/** space kept between the shape and the plate's corner marks */
const PAD = 14;
const MAX_PARTICLES = 1600;

const POINTER_RADIUS = 96;
const POINTER_PUSH = 8.5;
const BURST_RADIUS = 190;
const BURST_PUSH = 16;
const SPRING = 0.052;
const DAMPING = 0.84;
/** displacement (px) past which a settled particle reads as disturbed */
const DISTURBED = 4.5;

/**
 * Colour slots: 0 ink, 1 faint, 2..5 the accent gradient (--fx-1 into --fx-2,
 * left to right across the plate), 6 the disturbed colour (--fx-hot). The
 * --fx-* tokens are set per theme in globals.css.
 */
const ROLE_INDEX: Record<Role, number> = { ink: 0, faint: 1, accent: 2 };
const GRADIENT_STEPS = 4;
const ADVERSARY = 2 + GRADIENT_STEPS;
const SLOTS = ADVERSARY + 1;
const BASE_ALPHA = [0.82, 0.6, ...Array(GRADIENT_STEPS).fill(0.95), 0.95];
const SIZE = [1.7, 1.45, ...Array(GRADIENT_STEPS).fill(1.9), 1.9];

type Hsl = [number, number, number];
const parseHsl = (v: string, fallback: Hsl): Hsl => {
  const parts = v.trim().split(/[\s,%]+/).filter(Boolean).map(Number);
  return parts.length >= 3 && parts.every(Number.isFinite) ? [parts[0], parts[1], parts[2]] : fallback;
};
const mixHsl = (a: Hsl, b: Hsl, t: number) =>
  `${(a[0] + (b[0] - a[0]) * t).toFixed(1)} ${(a[1] + (b[1] - a[1]) * t).toFixed(1)}% ${(a[2] + (b[2] - a[2]) * t).toFixed(1)}%`;
const ALPHA_LEVELS = 6;

interface Particles {
  n: number;
  hx: Float32Array;
  hy: Float32Array;
  x: Float32Array;
  y: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  /** time (ms) this particle starts flying in; it is drawn from then on */
  start: Float32Array;
  phase: Float32Array;
  role: Uint8Array;
}

function allocate(n: number): Particles {
  return {
    n,
    hx: new Float32Array(n),
    hy: new Float32Array(n),
    x: new Float32Array(n),
    y: new Float32Array(n),
    vx: new Float32Array(n),
    vy: new Float32Array(n),
    start: new Float32Array(n),
    phase: new Float32Array(n),
    role: new Uint8Array(n),
  };
}

/** Rasterise each layer of the shape and keep one point per filled grid cell. */
function sample(name: ShapeName, w: number, h: number, serif: string) {
  const shape = shapes[name];
  const boxW = w - 2 * (BLEED + PAD);
  const boxH = h - 2 * (BLEED + PAD);
  const scale = Math.min(boxW / DESIGN_W, boxH / DESIGN_H);
  const ox = (w - DESIGN_W * scale) / 2;
  const oy = (h - DESIGN_H * scale) / 2;

  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(w);
  canvas.height = Math.ceil(h);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];

  const points: { x: number; y: number; role: number }[] = [];
  let step = STEP;
  // widen the grid if a large plate would produce too many particles
  for (;;) {
    points.length = 0;
    const cols = Math.ceil(w / step);
    const rows = Math.ceil(h / step);
    const taken = new Uint8Array(cols * rows);
    for (const layer of shape.layers) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "#fff";
      layer.draw({ ctx, serif });
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      for (let gy = 0; gy < rows; gy++) {
        // stagger alternate rows: a hex-ish lattice reads less mechanical
        const shift = gy % 2 ? step / 2 : 0;
        for (let gx = 0; gx < cols; gx++) {
          const cell = gy * cols + gx;
          if (taken[cell]) continue;
          const x = gx * step + step / 2 + shift;
          const y = gy * step + step / 2;
          if (x >= canvas.width || y >= canvas.height) continue;
          if (data[((y | 0) * canvas.width + (x | 0)) * 4 + 3] > 110) {
            taken[cell] = 1;
            points.push({ x, y, role: ROLE_INDEX[layer.role] });
          }
        }
      }
    }
    if (points.length <= MAX_PARTICLES) break;
    step += 1;
  }
  return points;
}

function resolveSerif() {
  const family = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-instrument-serif")
    .trim();
  return family ? `${family}, Georgia, serif` : "Georgia, serif";
}

export function ParticlePlate({
  shape,
  plate,
  caption,
  className,
  plateClassName,
}: {
  shape: ShapeName;
  /** plate number shown in the caption, e.g. "01" */
  plate: string;
  caption: string;
  className?: string;
  /** sizes the plate box (height), e.g. "h-40 lg:h-56" */
  plateClassName?: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!box || !canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const blink = shapes[shape].blink ? ROLE_INDEX[shapes[shape].blink!] : -1;

    let p = allocate(0);
    let w = 0;
    let h = 0;
    let dpr = 1;
    let serif = "Georgia, serif";
    let ready = false; // shape sampled
    let visible = false;
    let assembled = false; // fly-in has been started
    let raf = 0;
    let last = 0;
    let disposed = false;

    // pointer in client coordinates; converted to canvas space every frame
    let pointer: { x: number; y: number } | null = null;

    /* ---------------- colours ---------------- */
    let palette: string[][] = [];
    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      const read = (name: string) => css.getPropertyValue(name).trim() || "0 0% 50%";
      const from = parseHsl(read("--fx-1"), [199, 89, 58]);
      const to = parseHsl(read("--fx-2"), [193, 92, 67]);
      const slots = [
        read("--fx-ink"),
        read("--fx-faint"),
        ...Array.from({ length: GRADIENT_STEPS }, (_, k) => mixHsl(from, to, k / (GRADIENT_STEPS - 1))),
        read("--fx-hot"),
      ];
      palette = slots.map((hsl, c) =>
        Array.from({ length: ALPHA_LEVELS + 1 }, (_, level) =>
          `hsl(${hsl} / ${((BASE_ALPHA[c] * level) / ALPHA_LEVELS).toFixed(3)})`
        )
      );
    };
    readColors();

    /* ---------------- layout ---------------- */
    const resample = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const pts = sample(shape, w, h, serif);
      const next = allocate(pts.length);
      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        next.hx[i] = pt.x + (Math.random() - 0.5) * 1.2;
        next.hy[i] = pt.y + (Math.random() - 0.5) * 1.2;
        // accent particles take a gradient step from where they sit, left to right
        next.role[i] =
          pt.role === ROLE_INDEX.accent
            ? 2 + Math.min(GRADIENT_STEPS - 1, Math.floor((pt.x / w) * GRADIENT_STEPS))
            : pt.role;
        next.phase[i] = Math.random() * Math.PI * 2;
        if (i < p.n && assembled) {
          // keep particles where they are and let them flow to the new layout
          next.x[i] = p.x[i];
          next.y[i] = p.y[i];
          next.start[i] = p.start[i];
        } else {
          next.x[i] = next.hx[i];
          next.y[i] = next.hy[i];
          next.start[i] = assembled ? 0 : Infinity;
        }
      }
      p = next;
      ready = true;
    };

    /* ---------------- fly-in ---------------- */
    const assemble = () => {
      assembled = true;
      const now = performance.now();
      const spread = Math.max(w, h) * 0.45;
      for (let i = 0; i < p.n; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = spread * (0.25 + Math.random() * 0.75);
        p.x[i] = p.hx[i] + Math.cos(a) * r;
        p.y[i] = p.hy[i] + Math.sin(a) * r;
        p.vx[i] = 0;
        p.vy[i] = 0;
        // sweep in from the left, with a little scatter in timing
        p.start[i] = now + (p.hx[i] / w) * 520 + Math.random() * 260;
      }
    };

    /* ---------------- frame ---------------- */
    const buckets = Array.from({ length: SLOTS * (ALPHA_LEVELS + 1) }, () => [] as number[]);

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const b of buckets) b.length = 0;

      const blinkOn = blink < 0 || reduce || Math.floor(now / 530) % 2 === 0;
      for (let i = 0; i < p.n; i++) {
        const t = now - p.start[i];
        if (t < 0) continue;
        const fade = Math.min(t / 420, 1);
        let color = p.role[i];
        // once a particle has arrived, being off its place is a disturbance
        if (t > 700) {
          const dx = p.x[i] - p.hx[i];
          const dy = p.y[i] - p.hy[i];
          if (dx * dx + dy * dy > DISTURBED * DISTURBED) color = ADVERSARY;
        }
        let level = Math.round(fade * ALPHA_LEVELS);
        if (color === blink && !blinkOn) level = Math.round(level * 0.18);
        if (level > 0) buckets[color * (ALPHA_LEVELS + 1) + level].push(i);
      }

      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b];
        if (!list.length) continue;
        const color = Math.floor(b / (ALPHA_LEVELS + 1));
        const level = b % (ALPHA_LEVELS + 1);
        const s = SIZE[color];
        ctx.fillStyle = palette[color][level];
        for (const i of list) ctx.fillRect(p.x[i] - s / 2, p.y[i] - s / 2, s, s);
      }
    };

    const step = (now: number) => {
      const f = Math.min((now - (last || now)) / 16.667, 3);
      last = now;
      const damp = Math.pow(DAMPING, f);

      let px = 0;
      let py = 0;
      const pointerOn = pointer !== null;
      if (pointer) {
        const rect = canvas.getBoundingClientRect();
        px = pointer.x - rect.left;
        py = pointer.y - rect.top;
      }
      const r2 = POINTER_RADIUS * POINTER_RADIUS;

      for (let i = 0; i < p.n; i++) {
        if (now < p.start[i]) continue;
        // a faint drift around home keeps the plate breathing at rest
        const tx = p.hx[i] + Math.sin(now * 0.0011 + p.phase[i]) * 0.6;
        const ty = p.hy[i] + Math.cos(now * 0.0013 + p.phase[i] * 1.3) * 0.6;
        let ax = (tx - p.x[i]) * SPRING;
        let ay = (ty - p.y[i]) * SPRING;
        if (pointerOn) {
          const dx = p.x[i] - px;
          const dy = p.y[i] - py;
          const d2 = dx * dx + dy * dy;
          if (d2 < r2) {
            const d = Math.sqrt(d2) || 1;
            const s = 1 - d / POINTER_RADIUS;
            ax += (dx / d) * s * s * POINTER_PUSH;
            ay += (dy / d) * s * s * POINTER_PUSH;
          }
        }
        p.vx[i] = (p.vx[i] + ax * f) * damp;
        p.vy[i] = (p.vy[i] + ay * f) * damp;
        p.x[i] += p.vx[i] * f;
        p.y[i] += p.vy[i] * f;
      }
    };

    const loop = (now: number) => {
      step(now);
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    const still = () => {
      if (!ready) return;
      for (let i = 0; i < p.n; i++) {
        p.x[i] = p.hx[i];
        p.y[i] = p.hy[i];
        p.start[i] = 0;
      }
      draw(performance.now());
    };

    /* ---------------- input ---------------- */
    const inPlate = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    };
    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
    };
    const onLift = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") pointer = null;
    };
    const onLeave = () => {
      pointer = null;
    };
    const onDown = (e: PointerEvent) => {
      if (!inPlate(e)) return;
      const rect = canvas.getBoundingClientRect();
      const bx = e.clientX - rect.left;
      const by = e.clientY - rect.top;
      for (let i = 0; i < p.n; i++) {
        const dx = p.x[i] - bx;
        const dy = p.y[i] - by;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        if (d > BURST_RADIUS) continue;
        const s = (1 - d / BURST_RADIUS) * BURST_PUSH * (0.6 + Math.random() * 0.8);
        p.vx[i] += (dx / d) * s;
        p.vy[i] += (dy / d) * s;
      }
    };

    const root = document.documentElement;
    const listen = (on: boolean) => {
      if (on) {
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerdown", onDown, { passive: true });
        window.addEventListener("pointerup", onLift);
        window.addEventListener("pointercancel", onLift);
        root.addEventListener("pointerleave", onLeave);
      } else {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onLift);
        window.removeEventListener("pointercancel", onLift);
        root.removeEventListener("pointerleave", onLeave);
      }
    };

    /* ---------------- run / stop ---------------- */
    const run = () => {
      if (!ready || !visible || raf || disposed) return;
      if (reduce) {
        still();
        return;
      }
      if (!assembled) assemble();
      listen(true);
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      pointer = null;
      listen(false);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.3;
        if (visible) run();
        else if (entry.intersectionRatio === 0) stop();
      },
      { threshold: [0, 0.3] }
    );

    let resizeQueued = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeQueued);
      resizeQueued = requestAnimationFrame(() => {
        resample();
        if (reduce) still();
        else run();
      });
    });

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (reduce && visible) still();
    });

    (async () => {
      if (shapes[shape].serif) {
        serif = resolveSerif();
        try {
          await document.fonts.load(`200px ${serif}`);
        } catch {
          /* draw with the fallback face */
        }
      }
      if (disposed) return;
      resample();
      io.observe(box);
      ro.observe(canvas);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
    })();

    return () => {
      disposed = true;
      stop();
      cancelAnimationFrame(resizeQueued);
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
    };
  }, [shape]);

  return (
    <div aria-hidden className={cn("flex flex-col gap-3", className)}>
      <div ref={boxRef} className={cn("relative h-40 lg:h-56", plateClassName)}>
        <CornerMarks />
        {/* sized by the wrapper: an auto-width canvas would keep its 300×150 default */}
        <div className="pointer-events-none absolute" style={{ inset: -BLEED }}>
          <canvas ref={canvasRef} className="block size-full" />
        </div>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-3 font-mono text-[11px] leading-relaxed text-ink-3">
        <span>
          <span className="text-foreground">Plate {plate}</span> · {caption}
        </span>
        <span className="shrink-0 max-sm:hidden [@media(hover:none)]:hidden">move to perturb ⌖</span>
        <span className="hidden shrink-0 sm:[@media(hover:none)]:inline">tap to perturb ⌖</span>
      </div>
    </div>
  );
}
