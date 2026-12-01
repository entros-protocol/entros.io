// @vitest-environment jsdom

import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-themes", () => ({
  useTheme: () => ({
    resolvedTheme: "dark",
    setTheme: () => undefined,
  }),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/token",
}));

vi.mock("@solana/wallet-adapter-react", () => {
  throw new Error("Wallet adapter must not be imported by marketing routes");
});

vi.mock("@/components/providers/pulse-provider", () => {
  throw new Error("PulseProvider must not be imported by marketing routes");
});

import Roadmap, { metadata as roadmapMetadata } from "@/app/roadmap/page";
import sitemap from "@/app/sitemap";
import Token, { metadata as tokenMetadata } from "@/app/token/page";
import { Footer } from "@/components/layout/footer";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Navbar } from "@/components/layout/navbar";
import { STATIC_OG_ROUTES } from "@/lib/og-routes";

const TOKEN_PAGE_PATH = resolve(__dirname, "../src/app/token/page.tsx");
const ROADMAP_DOCS = [
  "current.mdx",
  "near-term.mdx",
  "medium-term.mdx",
  "long-term.mdx",
].map((name) => ({
  name,
  content: readFileSync(
    resolve(__dirname, `../content/docs/roadmap/${name}`),
    "utf8",
  ),
}));

function visibleText(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function parseHtml(html: string): HTMLDivElement {
  const host = document.createElement("div");
  host.innerHTML = html;
  return host;
}

describe("/token factual record, navigation cleanup, and /roadmap alignment", () => {
  let mountNode: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    mountNode = document.createElement("div");
    document.body.append(mountNode);
    root = createRoot(mountNode);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    mountNode.remove();
  });

  it("lists /token, /roadmap, and /lab/paired-liveness in sitemap and aligns OG catalog metadata", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://entros.io/token");
    expect(urls).toContain("https://entros.io/roadmap");
    expect(urls).toContain("https://entros.io/lab/paired-liveness");

    expect(tokenMetadata.title).toBe("Token");
    expect(tokenMetadata.description).toBe(
      "The $ENTROS mint on Solana and the Entros product roadmap.",
    );
    expect(STATIC_OG_ROUTES["/token"]).toEqual({
      title: "Token",
      description:
        "The $ENTROS mint on Solana and the Entros product roadmap.",
    });

    expect(roadmapMetadata.title).toBe("Roadmap");
    expect(roadmapMetadata.description).toBe(
      "See what the Entros developer preview covers and what’s coming for live call protection and deployment.",
    );
    expect(STATIC_OG_ROUTES["/roadmap"]).toEqual({
      title: "Roadmap",
      description:
        "See what the Entros developer preview covers and what’s coming for live call protection and deployment.",
    });
  });

  it("keeps /token outside the (app) route group and executes with zero wallet-adapter runtime imports", () => {
    expect(existsSync(TOKEN_PAGE_PATH)).toBe(true);
    expect(TOKEN_PAGE_PATH).not.toContain("/(app)/");

    const html = renderToStaticMarkup(createElement(Token));
    expect(parseHtml(html).querySelector("h1")?.textContent).toBe("$ENTROS token");
  });

  it("renders the mint and product roadmap without the retired introduction or lock section", () => {
    const html = renderToStaticMarkup(createElement(Token));
    const page = parseHtml(html);
    const text = visibleText(html);

    expect(page.querySelector("h1")?.textContent).toBe("$ENTROS token");
    expect(text).not.toContain("Entros began with human verification on Solana.");
    expect(text).not.toContain("Streamflow locks");
    expect(text).not.toContain("View withdrawal");
    expect(page.querySelector("code")?.textContent).toBe(
      "fc7hPCHtpNezg7cAp6UoUksHU6Sy98hEGswf8SSEASY",
    );
    expect(page.querySelector('button[aria-label="Copy mint address"]')).not.toBeNull();
    expect(page.querySelector('a[href="https://solscan.io/token/fc7hPCHtpNezg7cAp6UoUksHU6Sy98hEGswf8SSEASY"]')).not.toBeNull();
    expect(text).not.toContain("Founder sales to date");
    expect(text).not.toContain("On-chain parameters");
    expect(text).not.toMatch(/decoupl|founder bought tokens/i);
    expect(text).toContain("Mint and freeze authorities Revoked");
    const roadmap = page.querySelector('section[aria-labelledby="token-product-roadmap"]');
    expect(roadmap?.querySelector('a[href="/roadmap"]')).not.toBeNull();
    expect([...roadmap?.querySelectorAll("dt") ?? []].map((stage) => stage.textContent)).toEqual([
      "Developer preview", "In development", "Planned",
    ]);
    expect(html).not.toContain('href="/verify"');
  });

  it("renders zero SEC-risky copy, dead launchpad links, placeholders, or em dashes on /token", () => {
    const html = renderToStaticMarkup(createElement(Token));
    const combined = `${html}\n${visibleText(html)}`;
    const lower = combined.toLowerCase();

    expect(combined).not.toContain("\u2014");

    for (const forbidden of [
      "flywheel",
      "revenue distribution",
      "value from utility",
      "buyback",
      "fee share",
      "kickstart.easya.io",
      "[new_lock_url]",
      "[new_streamflow_id]",
      "[exact_relocked_net]",
      "[new_unlock_date]",
      "re-locked 100%",
      "the economic layer of verified humanity",
      "built to secure human verification",
      "utility expands with decentralization",
      "slashing and incentive design",
    ]) {
      expect(lower).not.toContain(forbidden);
    }
  });

  it("keeps the footer focused on the firewall and developer docs", () => {
    const footerHtml = renderToStaticMarkup(createElement(Footer));
    const rootEl = parseHtml(footerHtml);
    const columns = [...rootEl.querySelectorAll('nav[aria-label="Footer"] > div')];

    const linksByColumn = new Map<string, Array<{ text: string; href: string }>>();
    for (const col of columns) {
      const heading = col.querySelector("p")?.textContent?.trim() ?? "";
      const links = [...col.querySelectorAll("a")].map((a) => ({
        text: a.textContent?.trim() ?? "",
        href: a.getAttribute("href") ?? "",
      }));
      linksByColumn.set(heading, links);
    }

    const productHrefs = (linksByColumn.get("Product") ?? []).map((l) => l.href);
    expect(productHrefs).not.toContain("/verify");
    expect(productHrefs).not.toContain("/dashboard");
    expect(productHrefs).not.toContain("/token");

    expect(productHrefs).toEqual(["/firewall", "/agent-auth", "/vpc-sidecar", "/security"]);
    const footerHrefs = Array.from(rootEl.querySelectorAll("a"), (link) =>
      link.getAttribute("href"),
    );
    expect(footerHrefs).toContain("/docs");
    expect(footerHrefs).not.toContain("/docs/solana-devnet");
    expect(footerHrefs).not.toContain("/paper");
    expect(footerHrefs).not.toContain("/token");
  });

  it("renders Navbar and interactive MobileNav with B2B routes and zero /verify, /token, or /dashboard links", async () => {
    const navbarHtml = renderToStaticMarkup(createElement(Navbar));
    const navEl = parseHtml(navbarHtml);
    const desktopHrefs = [...navEl.querySelectorAll("a")].map(
      (a) => a.getAttribute("href") ?? "",
    );

    expect(desktopHrefs).toContain("/security");
    expect(desktopHrefs).toContain("/docs");
    expect(desktopHrefs).toContain("/technology");
    expect(desktopHrefs).toContain("/roadmap");
    expect(desktopHrefs).toContain("/firewall");
    expect(desktopHrefs).toContain("/agent-auth");
    expect(desktopHrefs).toContain("/vpc-sidecar");
    expect(desktopHrefs).not.toContain("/docs/solana-devnet");
    expect(desktopHrefs).not.toContain("/verify");
    expect(desktopHrefs).not.toContain("/token");
    expect(desktopHrefs).not.toContain("/dashboard");

    await act(async () => {
      root.render(createElement(MobileNav));
    });

    const trigger = mountNode.querySelector<HTMLButtonElement>(
      'button[aria-label="Open menu"]',
    );
    expect(trigger).not.toBeNull();

    await act(async () => {
      trigger?.click();
    });

    const mobileHrefs = [...mountNode.querySelectorAll("a")].map(
      (a) => a.getAttribute("href") ?? "",
    );
    expect(mobileHrefs).toContain("/security");
    expect(mobileHrefs).toContain("/docs");
    expect(mobileHrefs).toContain("/technology");
    expect(mobileHrefs).toContain("/firewall");
    expect(mobileHrefs).toContain("/agent-auth");
    expect(mobileHrefs).toContain("/vpc-sidecar");
    expect(mobileHrefs).not.toContain("/docs/solana-devnet");
    expect(mobileHrefs).not.toContain("/verify");
    expect(mobileHrefs).not.toContain("/token");
    expect(mobileHrefs).not.toContain("/dashboard");
  });

  it("renders /roadmap and keeps roadmap docs accurate on live status, paused Solana mainnet, and hygiene", () => {
    const roadmapHtml = renderToStaticMarkup(createElement(Roadmap));
    const roadmapText = visibleText(roadmapHtml);
    const docsJoined = ROADMAP_DOCS.map((doc) => doc.content).join("\n");
    const combined = `${roadmapText}\n${docsJoined}`;
    const lower = combined.toLowerCase();

    expect(roadmapText).toContain("Live call protection");
    expect(roadmapText).toContain("Approvals in the developer preview");
    expect(roadmapText).toContain("Hosted service and private deployment");
    expect(roadmapHtml).toContain('href="/docs/roadmap/current"');
    expect(roadmapHtml).not.toContain('href="/lab/paired-liveness"');
    expect(roadmapHtml).not.toContain('href="/token"');

    const currentDoc = ROADMAP_DOCS.find((doc) => doc.name === "current.mdx")!;
    expect(currentDoc.content).toContain("v2 AASIST-L");
    expect(currentDoc.content).toContain("@entros/verify@0.7.0");
    expect(currentDoc.content).toContain("@entros/pulse-sdk@4.18.1");
    expect(currentDoc.content).toContain("remain paused");
    expect(currentDoc.content).toContain("T1 through T4b");
    expect(currentDoc.content).toContain("](/research/devnet-security)");
    expect(currentDoc.content).not.toContain("T1 through T5");
    expect(roadmapText).not.toMatch(/131\.0 ms|495\.5 MB|61\.84%/);

    expect(combined).not.toContain("\u2014");
    expect(combined).not.toMatch(/#\d+\b/);
    expect(combined).not.toMatch(/\bSprint\s+\d+/i);
    expect(combined).not.toMatch(/Q3\.\d+/);

    for (const forbidden of [
      "devnet today. mainnet next.",
      "the road to mainnet.",
      "fee share",
      "the token funds the path to mainnet",
      "the token launched to fund the path to mainnet",
      "the token funds that work",
      "mechanism map",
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
      expect(lower).not.toContain(forbidden);
    }
  });
});
