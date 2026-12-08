// @vitest-environment jsdom

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LIVE_VERIFICATION_OPEN } from "../src/lib/live-verification";
import { VerifyDemoFlow } from "../src/components/verify/verify-demo-flow";
import { PopupOffline } from "../src/components/embed/popup-offline";

let container: HTMLDivElement;
let root: Root;
let fetchMock: ReturnType<typeof vi.fn<typeof fetch>>;

function mockMatchMedia(reduced: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion") ? reduced : false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  });
}

function findButton(label: string): HTMLButtonElement {
  const button = Array.from(container.querySelectorAll("button")).find((el) =>
    el.textContent?.includes(label),
  );
  if (!button) {
    throw new Error(`Button containing "${label}" not found`);
  }
  return button;
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  mockMatchMedia(true);
  fetchMock = vi.fn<typeof fetch>(async () => {
    throw new Error("Offline preview must never call fetch");
  });
  vi.stubGlobal("fetch", fetchMock);
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("offline legacy verification preview", () => {
  it("keeps live verification disabled while backend services are offline", () => {
    expect(LIVE_VERIFICATION_OPEN).toBe(false);
  });

  it("walks all five demo steps locally with waypoint tracing and zero network calls", async () => {
    await act(async () => root.render(<VerifyDemoFlow />));
    expect(container.textContent).toContain("Visual preview of the legacy flow");
    expect(container.textContent).not.toContain("Select Wallet");

    await act(async () => findButton("Start visual demo").click());

    const rounds = [
      { index: 1, word: "harbor", nextLabel: "Next round" },
      { index: 2, word: "lantern", nextLabel: "Next round" },
      { index: 3, word: "copper", nextLabel: "Continue to proof" },
    ] as const;

    for (const round of rounds) {
      expect(container.textContent).toContain(`Round ${round.index} of 3`);
      expect(container.textContent).toContain(round.word);
      const nextButton = findButton(round.nextLabel);
      expect(nextButton.disabled).toBe(true);

      // Clicking before finishing the trace stays on the current round.
      await act(async () => nextButton.click());
      expect(container.textContent).toContain(`Round ${round.index} of 3`);

      for (let point = 1; point <= 4; point += 1) {
        const btn = container.querySelector<HTMLButtonElement>(
          `button[aria-label="Trace sample point ${point} of 4"]`,
        );
        expect(btn).not.toBeNull();
        await act(async () => btn!.click());
        expect(findButton(round.nextLabel).disabled).toBe(point < 4);
      }

      expect(container.textContent).toContain(
        `Sample trace ${round.index} complete locally`,
      );
      await act(async () => findButton(round.nextLabel).click());
    }
    expect(container.textContent).toContain("Sample proof pipeline");

    await act(async () => findButton("Continue to sign").click());
    expect(container.textContent).toContain("Sample signature prompt");
    expect(container.textContent).toContain("Not requested (preview)");

    await act(async () => findButton("Preview completion").click());
    expect(container.textContent).toContain("Preview complete");
    expect(container.textContent).toContain("Sample preview, not verified");

    await act(async () => findButton("Replay demo").click());
    expect(container.textContent).toContain("Visual preview of the legacy flow");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("emits one structured network_error message from PopupOffline without network calls", async () => {
    const postMessage = vi.fn();
    Object.defineProperty(window, "opener", {
      configurable: true,
      value: { postMessage },
    });

    await act(async () =>
      root.render(
        <PopupOffline parentOrigin="https://partner.example" requestId="req-42" />,
      ),
    );

    expect(container.textContent).toContain("Live verification is offline");
    expect(postMessage).toHaveBeenCalledTimes(1);
    expect(postMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        version: 1,
        source: "entros",
        type: "entros/error",
        request_id: "req-42",
        payload: { reason: "network_error" },
      }),
      "https://partner.example",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("removes whole-panel background hover light-ups on capability and trust boxes", () => {
    const homeSource = readFileSync(
      resolve(__dirname, "../src/app/page.tsx"),
      "utf8",
    );
    const trustSource = readFileSync(
      resolve(__dirname, "../src/components/sections/trust-signals-section.tsx"),
      "utf8",
    );
    expect(homeSource).not.toContain("hover:bg-surface-hover");
    expect(trustSource).not.toContain("hover:bg-surface-hover");
  });
});
