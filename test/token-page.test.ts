import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Roadmap, { metadata as roadmapMetadata } from "@/app/roadmap/page";
import sitemap from "@/app/sitemap";
import { STATIC_OG_ROUTES } from "@/lib/og-routes";

const ROADMAP_PAGE_SOURCE = readFileSync(
  resolve(__dirname, "../src/app/roadmap/page.tsx"),
  "utf8",
);

function visibleText(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
}

describe("/roadmap copy alignment", () => {
  it("lists /roadmap in sitemap and aligns OG catalog metadata", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://entros.io/roadmap");

    expect(roadmapMetadata.description).toBe(
      STATIC_OG_ROUTES["/roadmap"]!.description,
    );
  });



  it("replaces token-runway mainnet funding claims on /roadmap with grant and audit framing", () => {
    const normalized = visibleText(renderToStaticMarkup(createElement(Roadmap)));
    const lower = normalized.toLowerCase();

    expect(lower).not.toContain("the token funds the path to mainnet");
    expect(lower).not.toContain("the token launched to fund the path to mainnet");
    expect(lower).not.toContain("the token funds that work");

    expect(normalized).toContain("zero on-chain verification coupling");
    expect(normalized).toContain(
      "Grants and partner work carry hardening, the ceremony, and the external audit.",
    );
    expect(normalized).toContain(
      "Public grants and open engineering milestones carry that work before mainnet.",
    );
  });

  it("keeps /roadmap copy free of em dashes, banned claims, and internal IDs", () => {
    const combinedText = [
      visibleText(renderToStaticMarkup(createElement(Roadmap))),
    ].join("\n");
    const combinedSource = [
      ROADMAP_PAGE_SOURCE,
    ].join("\n");

    expect(combinedText).not.toContain("\u2014");
    expect(combinedSource).not.toMatch(/#\d+\b/);
    expect(combinedSource).not.toMatch(/Q3\.\d+/);

    const lowerText = combinedText.toLowerCase();
    for (const forbidden of [
      "cost of attack",
      "expensive to fake",
      "raises the cost",
      "slow and expensive",
      "buyback",
      "price target",
      "guarantee",
      "mainnet-ready",
    ]) {
      expect(lowerText).not.toContain(forbidden);
    }
  });
});
