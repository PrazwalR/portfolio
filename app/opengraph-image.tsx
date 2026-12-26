import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { projects } from "@/content/projects";
import { site, SITE_URL } from "@/content/site";

/**
 * Plate 00: the share card, drawn in the Field Notes plate style (corner
 * marks, ruled header, serif display name, and the hero's threat model in
 * miniature) from the same content files the page uses.
 */
export const alt = `${site.name} · ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const c = {
  ground: "#0b0c0f",
  card: "#0f1115",
  rule: "#21242c",
  ruleStrong: "#2e333d",
  ink: "#e7ebef",
  quiet: "#8f9cae",
  ink3: "#7d8899",
  signal: "#35b7f3",
  amber: "#f2a54a",
};

async function font(file: string) {
  return readFile(join(process.cwd(), "assets/fonts", file));
}

export default async function OpenGraphImage() {
  const [serif, grotesk, mono] = await Promise.all([
    font("InstrumentSerif-Regular.ttf"),
    font("SpaceGrotesk-Regular.ttf"),
    font("SpaceMono-Regular.ttf"),
  ]);
  const host = new URL(SITE_URL).hostname.toUpperCase();

  const corner = (pos: Record<string, number>, sides: Record<string, string>) => (
    <div style={{ position: "absolute", width: 16, height: 16, ...pos, ...sides }} />
  );
  const mark = `1.5px solid ${c.signal}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          backgroundColor: c.ground,
          backgroundImage: `linear-gradient(to right, rgba(143,156,174,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(143,156,174,0.05) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          color: c.ink,
          fontFamily: "Grotesk",
          padding: "44px 64px",
        }}
      >
        {corner({ left: 24, top: 24 }, { borderLeft: mark, borderTop: mark })}
        {corner({ right: 24, top: 24 }, { borderRight: mark, borderTop: mark })}
        {corner({ right: 24, bottom: 24 }, { borderRight: mark, borderBottom: mark })}
        {corner({ left: 24, bottom: 24 }, { borderLeft: mark, borderBottom: mark })}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "Mono",
            fontSize: 13,
            letterSpacing: 1.8,
            color: c.quiet,
            paddingBottom: 22,
            borderBottom: `1px solid ${c.rule}`,
          }}
        >
          <div style={{ display: "flex" }}>
            <span style={{ color: c.signal }}>{"//"}</span>
            <span style={{ marginLeft: 10 }}>{host} · FIELD NOTES</span>
          </div>
          <span>PLATE 00</span>
        </div>

        <div style={{ display: "flex", flex: 1, marginTop: 40, gap: 56 }}>
          <div style={{ display: "flex", flexDirection: "column", width: 470 }}>
            <div style={{ fontFamily: "Serif", fontSize: 104, lineHeight: 0.98, letterSpacing: -1 }}>
              {site.name}
            </div>
            <div style={{ fontFamily: "Mono", fontSize: 18, color: c.signal, marginTop: 22 }}>
              {site.role}
            </div>
            <div style={{ fontSize: 21, lineHeight: 1.45, color: c.quiet, marginTop: 26 }}>
              {site.tagline}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontFamily: "Mono",
                fontSize: 14,
                color: c.ink,
                marginTop: "auto",
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: 8, backgroundColor: "#34d399", marginRight: 12 }} />
              {site.status} · {site.location}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              backgroundColor: c.card,
              border: `1px solid ${c.rule}`,
              padding: "18px 24px",
            }}
          >
            <div style={{ display: "flex", fontFamily: "Mono", fontSize: 11, letterSpacing: 1.5, color: c.quiet, marginBottom: 6 }}>
              FIG. 0 · THREAT MODEL OF THE WORK
            </div>
            {projects.map((p, i) => (
              <div
                key={p.slug}
                style={{
                  display: "flex",
                  alignItems: "center",
                  // five rows have to fit the 630px card
                  height: 72,
                  borderTop: i === 0 ? "none" : `1px dashed ${c.rule}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    width: 168,
                    height: 50,
                    padding: "0 14px",
                    border: `1.5px solid ${c.signal}`,
                    backgroundColor: c.ground,
                  }}
                >
                  <div style={{ fontFamily: "Serif", fontSize: 23, lineHeight: 1 }}>{p.name}</div>
                  <div style={{ fontFamily: "Mono", fontSize: 9.5, letterSpacing: 0.8, color: c.quiet, marginTop: 4 }}>
                    {p.kind.toUpperCase()}
                  </div>
                </div>
                <div style={{ width: 3, height: 56, backgroundColor: c.signal, marginLeft: 16 }} />
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", flex: 1, marginLeft: 6 }}>
                  <div style={{ fontFamily: "Mono", fontSize: 11, letterSpacing: 0.8, color: c.amber }}>
                    {p.threat.name.toUpperCase()}
                  </div>
                  <svg width="300" height="12" viewBox="0 0 300 12" style={{ marginTop: 4, marginBottom: 4 }}>
                    <line x1="12" y1="6" x2="300" y2="6" stroke={c.amber} strokeWidth="1.5" strokeDasharray="6 4" />
                    <path d="M0 6L11 1V11Z" fill={c.amber} />
                  </svg>
                  <div style={{ fontSize: 13, color: c.quiet }}>{p.threat.answer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Serif", data: serif, weight: 400, style: "normal" },
        { name: "Grotesk", data: grotesk, weight: 400, style: "normal" },
        { name: "Mono", data: mono, weight: 400, style: "normal" },
      ],
    }
  );
}
