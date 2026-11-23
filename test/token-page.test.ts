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
const ROADMAP_DOCS_SOURCES = [
  "current.mdx",
  "near-term.mdx",
  "medium-term.mdx",
  "long-term.mdx",
].map((name) =>
  readFileSync(resolve(__dirname, `../content/docs/roadmap/${name}`), "utf8"),
);

function visibleText(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

describe("/roadmap copy alignment", () => {
  it("lists /roadmap in sitemap and aligns OG catalog metadata", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://entros.io/roadmap");

    expect(roadmapMetadata.title).toBe(STATIC_OG_ROUTES["/roadmap"]!.title);
    expect(roadmapMetadata.description).toBe(
      STATIC_OG_ROUTES["/roadmap"]!.description,
    );
  });




  it("updates /roadmap and roadmap docs to active voice-defense and AgentPermit tracks with paused Solana mainnet", () => {
    const roadmapHtml = renderToStaticMarkup(createElement(Roadmap));
    const roadmapText = visibleText(roadmapHtml);
    const roadmapCombinedLower = [
      roadmapText,
      ROADMAP_PAGE_SOURCE,
      ...ROADMAP_DOCS_SOURCES,
    ]
      .join("\n")
      .toLowerCase();

    for (const removed of [
      "devnet today. mainnet next.",
      "the road to mainnet.",
      "fee share",
      "the token funds the path to mainnet",
      "the token launched to fund the path to mainnet",
      "the token funds that work",
      "mechanism map",
    ]) {
      expect(roadmapCombinedLower).not.toContain(removed);
    }

    expect(roadmapText).toContain("v2 AASIST-L");
    expect(roadmapText).toContain("131.0 ms");
    expect(roadmapText).toContain("495.5 MB");
    expect(roadmapText).toContain("61.84%");
    expect(roadmapText).toContain("@entros/verify@0.7.0");
    expect(roadmapText).toContain("@entros/pulse-sdk@4.18.1");
    expect(roadmapText).toContain("webrtc_16k");
    expect(roadmapText).toContain("telephony_8k");
    expect(roadmapText).toContain("AgentPermit v2");
    expect(roadmapText).toContain("paused");
    expect(roadmapHtml).toContain('href="/lab/paired-liveness"');
    expect(roadmapHtml).toContain('href="/token"');
  });

  it("keeps /roadmap and roadmap docs free of em dashes, banned claims, and internal IDs", () => {
    const combinedText = [
      visibleText(renderToStaticMarkup(createElement(Roadmap))),
      ...ROADMAP_DOCS_SOURCES,
    ].join("\n");
    const combinedSource = [
      ROADMAP_PAGE_SOURCE,
      ...ROADMAP_DOCS_SOURCES,
    ].join("\n");

    expect(combinedText).not.toContain("\u2014");
    expect(combinedSource).not.toContain("\u2014");
    expect(combinedSource).not.toMatch(/#\d+\b/);
    expect(combinedSource).not.toMatch(/\bSprint\s+\d+/i);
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
      "unspoofable",
      "sybil-proof",
    ]) {
      expect(lowerText).not.toContain(forbidden);
    }
  });
});
