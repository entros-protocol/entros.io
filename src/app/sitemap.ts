import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { source } from "@/lib/source";

// Deterministic fallback date for marketing routes and for docs pages built
// from shallow clones where Git exposes no prior history. Never call
// `new Date()` per request because a moving timestamp is ignored by crawlers.
export const SITE_LAST_MODIFIED = "2026-12-01";

export function formatSitemapDate(
  value?: Date | string | number | null,
): string {
  if (value == null) return SITE_LAST_MODIFIED;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return SITE_LAST_MODIFIED;
  return date.toISOString().slice(0, 10);
}

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  lastModified?: string;
};

const entries: Entry[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/firewall", changeFrequency: "weekly", priority: 0.9 },
  { path: "/agent-auth", changeFrequency: "weekly", priority: 0.9 },
  { path: "/vpc-sidecar", changeFrequency: "monthly", priority: 0.8 },
  { path: "/research/voice-consent-firewall", changeFrequency: "monthly", priority: 0.8 },
  { path: "/solutions", changeFrequency: "weekly", priority: 0.9 },
  { path: "/technology", changeFrequency: "weekly", priority: 0.9 },
  { path: "/security", changeFrequency: "weekly", priority: 0.9 },
  { path: "/compare", changeFrequency: "monthly", priority: 0.8 },
  { path: "/research/devnet-security", changeFrequency: "monthly", priority: 0.4 },
  { path: "/research/devnet-comparison", changeFrequency: "monthly", priority: 0.4 },
  { path: "/paper", changeFrequency: "monthly", priority: 0.8 },
  { path: "/token", changeFrequency: "monthly", priority: 0.7 },
  { path: "/integrate", changeFrequency: "monthly", priority: 0.4 },
  { path: "/verify", changeFrequency: "weekly", priority: 0.4 },
  { path: "/lab/paired-liveness", changeFrequency: "monthly", priority: 0.6 },
  { path: "/dashboard", changeFrequency: "weekly", priority: 0.4 },
  { path: "/agents", changeFrequency: "weekly", priority: 0.4 },
  { path: "/governance", changeFrequency: "weekly", priority: 0.4 },
  { path: "/roadmap", changeFrequency: "monthly", priority: 0.7 },
  { path: "/press", changeFrequency: "monthly", priority: 0.5 },
  { path: "/manifesto", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy", changeFrequency: "monthly", priority: 0.4 },
  { path: "/privacy/solana-devnet", changeFrequency: "monthly", priority: 0.3 },
  { path: "/case-studies/realms", changeFrequency: "monthly", priority: 0.4 },
];

// Docs paths come from the tree, never from a list here. A hand-kept list drops
// a page the moment someone adds one. Keep `entries` free of `/docs` paths: a
// test enforces one url each.
export default function sitemap(): MetadataRoute.Sitemap {
  const docs: Entry[] = source.getPages().map((page) => ({
    path: page.url,
    changeFrequency: "monthly",
    priority: page.url === "/docs" ? 0.8 : 0.6,
    lastModified: formatSitemapDate(page.data.lastModified),
  }));

  return [...entries, ...docs].map(
    ({ path, changeFrequency, priority, lastModified }) => ({
      url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
      lastModified: lastModified ?? SITE_LAST_MODIFIED,
      changeFrequency,
      priority,
    }),
  );
}
