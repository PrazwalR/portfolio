/**
 * Live package facts for the project rows: latest published version and, for
 * npm, all-time downloads. Read at build time and revalidated daily. Every
 * call fails soft (null) so a registry outage never breaks the page.
 */

export interface PackageFacts {
  version: string;
  downloads?: number;
}

const DAY = 60 * 60 * 24;

async function getJson<T>(url: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(url, {
      ...init,
      next: { revalidate: DAY },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function npmFacts(name: string): Promise<PackageFacts | null> {
  const encoded = name.replace("/", "%2F");
  const today = new Date().toISOString().slice(0, 10);
  const [latest, downloads] = await Promise.all([
    getJson<{ version?: string }>(`https://registry.npmjs.org/${encoded}/latest`),
    // the point API caps the range at ~18 months, which covers these packages
    getJson<{ downloads?: number }>(
      `https://api.npmjs.org/downloads/point/2020-01-01:${today}/${name}`
    ),
  ]);
  if (!latest?.version) return null;
  return { version: latest.version, downloads: downloads?.downloads };
}

async function crateFacts(name: string): Promise<PackageFacts | null> {
  const data = await getJson<{ crate?: { max_stable_version?: string; max_version?: string } }>(
    `https://crates.io/api/v1/crates/${name}`,
    // crates.io asks automated clients to identify themselves
    { headers: { "User-Agent": "portfolio-site-build" } }
  );
  const version = data?.crate?.max_stable_version ?? data?.crate?.max_version;
  return version ? { version } : null;
}

export function getPackageFacts(registry: {
  kind: "npm" | "crates";
  name: string;
}): Promise<PackageFacts | null> {
  return registry.kind === "npm" ? npmFacts(registry.name) : crateFacts(registry.name);
}

/** 2635 → "2.6K" */
export function compactNumber(n: number): string {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);
}
