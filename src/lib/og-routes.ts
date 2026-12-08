import { product } from "@/data/product";
import {
  normalizeOgCardContent,
  OG_DEFAULT_DESCRIPTION,
  OG_DEFAULT_TITLE,
  sanitizeOgPath,
  type OgCardContent,
} from "./og-card";

export interface StaticOgRouteEntry {
  title: string;
  description: string;
}

/**
 * Canonical server-side catalog of every marketing and app route's Open Graph
 * card content. `/api/og` resolves cards exclusively from this catalog and the
 * compiled Fumadocs tree so untrusted query strings cannot mint spoofed cards.
 */
export const STATIC_OG_ROUTES: Readonly<Record<string, StaticOgRouteEntry>> = {
  ...Object.fromEntries(product.map(({ path, label, description }) => [path, { title: label, description }])),
  "/research/voice-consent-firewall": {
    title: "Firewall technical evidence",
    description: "See what Entros has verified in the local preview and what the blind voice evaluation will measure.",
  },
  "/research/devnet-security": {
    title: "Historical browser verification tests",
    description: "Archived security results and references for browser verification on Solana devnet.",
  },
  "/research/devnet-comparison": {
    title: "Archived verification comparison",
    description: "Archived comparison of verification approaches and dated vendor documentation for the Solana devnet era.",
  },
  "/badge-demo": {
    title: "Solana devnet badge demo",
    description: "See how the badge shows a wallet’s stored Trust Score on Solana devnet.",
  },
  "/gate-demo": {
    title: "Solana devnet route gate demo",
    description: "See how a devnet route uses wallet verification history to check access requirements.",
  },
  "/solutions": {
    title: "Use cases",
    description: "See how the Entros firewall is designed to protect account resets, refunds, and sensitive access.",
  },
  "/technology": {
    title: "How the firewall works",
    description: "Follow a sensitive agent request from the live call to an approval and a record your team can check.",
  },
  "/security": {
    title: "Firewall security",
    description: "See how the Entros firewall is designed to handle call audio, uncertain results, and human approvals.",
  },
  "/compare": {
    title: "Compare verification approaches",
    description: "See where live audio checks and action approvals fit alongside the security tools your app already uses.",
  },
  "/paper": {
    title: "Research Paper",
    description:
      "Entros Protocol: Proof-of-Personhood through Temporal Biometric Consistency. Threat model, ZK circuit, on-chain anchoring, and security analysis.",
  },
  "/token": {
    title: "Token",
    description: "On-chain parameters for the $ENTROS Solana SPL mint.",
  },
  "/lab/paired-liveness": {
    title: "Paired Liveness Lab",
    description:
      "Local visual preview of the legacy Solana devnet paired voice, touch, and motion prototype. Live validation services are offline.",
  },
  "/integrate": {
    title: "Integrate Solana devnet verification",
    description: "Use the maintained wallet verification SDK, read a wallet record, or add a devnet badge or gate.",
  },
  "/verify": {
    title: "Verify",
    description:
      "Interactive local preview of the legacy Solana devnet browser verification flow. Live validation services are offline.",
  },
  "/dashboard": {
    title: "Dashboard",
    description:
      "Your Entros Anchor details, Trust Score, verification history, and the agents registered to your wallet.",
  },
  "/agents": {
    title: "Solana devnet agent permits",
    description: "The owner’s wallet can approve one action for an agent in the maintained Solana devnet flow.",
  },
  "/governance": {
    title: "Solana devnet voter-weight plugin",
    description: "A Realms devnet prototype that checks recent wallet verification records when calculating voting eligibility.",
  },
  "/roadmap": {
    title: "Roadmap",
    description: "See what the Entros developer preview covers and what’s coming for live call protection and deployment.",
  },
  "/press": {
    title: "Press kit",
    description: "Company descriptions, brand assets, and product information for the Entros voice and consent firewall.",
  },
  "/manifesto": {
    title: "Manifesto",
    description: "Why Entros is building a firewall that keeps people in control when AI agents act.",
  },
  "/privacy": {
    title: "Privacy",
    description: "How Entros handles data on this website and in the local voice and consent firewall preview.",
  },
  "/privacy/solana-devnet": {
    title: "Solana devnet privacy notice",
    description: "What the browser verification flow and its integration popup send and retain on Solana devnet.",
  },
  "/case-studies/realms": {
    title: "Realms Case Study",
    description:
      "Design study for Entros voter weight on Realms, from the devnet prototype and planned client integration.",
  },
  "/stats": {
    title: "Protocol Stats",
    description:
      "Live on-chain metrics for the Entros Protocol. Total anchors minted, trust scores, and verification activity, queried directly from Solana devnet.",
  },
};

export interface DocPageLookupResult {
  data: {
    title: string;
    description?: string;
  };
}

export type DocPageLookup = (slug: string[]) => DocPageLookupResult | undefined;

export interface ResolvedOgCard {
  matched: boolean;
  card: OgCardContent;
}

const DEFAULT_CARD: OgCardContent = {
  title: OG_DEFAULT_TITLE,
  description: OG_DEFAULT_DESCRIPTION,
  path: null,
};

/**
 * Resolve canonical OG card content from request query parameters.
 *
 * Only the `path` parameter is accepted. Any other query parameter (such as
 * `title` or `description`), duplicate `path`, or unrecognized path returns the
 * neutral default `entros.io` card with `matched: false` so spoofed links
 * cannot render attacker-chosen text or paths.
 */
export function resolveCanonicalOgCard(
  searchParams: URLSearchParams,
  lookupDocPage: DocPageLookup,
): ResolvedOgCard {
  const keys = [...searchParams.keys()];
  if (keys.some((key) => key !== "path") || searchParams.getAll("path").length > 1) {
    return { matched: false, card: DEFAULT_CARD };
  }

  const rawPath = searchParams.get("path");
  if (rawPath === null || rawPath === "" || rawPath === "/") {
    return { matched: true, card: DEFAULT_CARD };
  }

  const safePath = sanitizeOgPath(rawPath);
  if (!safePath) {
    return { matched: false, card: DEFAULT_CARD };
  }

  const staticEntry = STATIC_OG_ROUTES[safePath];
  if (staticEntry) {
    return {
      matched: true,
      card: normalizeOgCardContent({
        title: staticEntry.title,
        description: staticEntry.description,
        path: safePath,
      }),
    };
  }

  if (safePath === "/docs" || safePath.startsWith("/docs/")) {
    const slug =
      safePath === "/docs"
        ? []
        : safePath.slice("/docs/".length).split("/").filter(Boolean);
    const doc = lookupDocPage(slug);
    if (doc) {
      return {
        matched: true,
        card: normalizeOgCardContent({
          title: doc.data.title,
          description: doc.data.description ?? OG_DEFAULT_DESCRIPTION,
          path: safePath,
        }),
      };
    }
  }

  return { matched: false, card: DEFAULT_CARD };
}
