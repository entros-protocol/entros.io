import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";

const PAGE = readFileSync(resolve(__dirname, "../src/app/privacy/page.tsx"), "utf8");
const DEVNET_PAGE = readFileSync(resolve(__dirname, "../src/app/privacy/solana-devnet/page.tsx"), "utf8");
const CONTACT = readFileSync(resolve(__dirname, "../src/app/privacy/privacy-contact.tsx"), "utf8");
const FOOTER = readFileSync(
  resolve(__dirname, "../src/components/layout/footer.tsx"),
  "utf8",
);

describe("privacy notice", () => {
  it("is linked from the footer and listed in the sitemap", () => {
    expect(FOOTER).toContain('href="/privacy"');
    expect(PAGE).toContain('href="/privacy/solana-devnet"');
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://entros.io/privacy");
    expect(urls).toContain("https://entros.io/privacy/solana-devnet");
  });

  it("names a working contact and a dated revision", () => {
    expect(CONTACT).toContain('"contact@entros.io"');
    expect(PAGE).toContain("<PrivacyContact />");
    expect(DEVNET_PAGE).toContain("<PrivacyContact />");
    expect(PAGE).toMatch(/const UPDATED = "\d{1,2} [A-Z][a-z]+ \d{4}"/);
  });

  it("keeps the Solana verification disclosures in their own notice", () => {
    expect(PAGE).not.toContain("Nobody can delete");
    expect(PAGE).not.toContain("Trust Score");
    expect(DEVNET_PAGE).toContain("Nobody can delete");
    expect(DEVNET_PAGE).toContain("Trust Score");
  });

  /**
   * The notice states facts about data handling. A legal classification or a
   * compliance claim needs a review this page has not had, and the absolute
   * privacy phrases overstate what the request carries.
   */
  it("makes no legal or absolute privacy claim", () => {
    const body = `${PAGE}\n${DEVNET_PAGE}`.toLowerCase();

    for (const banned of [
      "gdpr",
      "ccpa",
      "comply",
      "compliant",
      "lawful basis",
      "not biometric",
      "anonymous",
      "no data leaves",
      "zero personal",
      "never collect",
    ]) {
      expect(body).not.toContain(banned);
    }
  });
});
