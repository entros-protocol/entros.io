import Link from "next/link";
import { VerifyFlow } from "@/components/sections/verify-flow";
import { VerifyDemoFlow } from "@/components/verify/verify-demo-flow";
import { LIVE_VERIFICATION_OPEN } from "@/lib/live-verification";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Paired Liveness Lab",
  description:
    "Local visual preview of the legacy Solana devnet paired voice, touch, and motion prototype. Live validation services are offline.",
  path: "/lab/paired-liveness",
});

export default function PairedLivenessLab() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-7xl px-6 pt-24 pb-6 text-center md:pt-28 md:pb-8">
          <h1 className="font-display text-4xl font-normal leading-[1.04] tracking-[-0.02em] text-foreground text-balance md:text-5xl lg:text-6xl">
            Paired Liveness Lab
            <span className="text-[var(--verification-accent-text)]">.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-balance text-base leading-relaxed text-muted md:text-lg">
            {LIVE_VERIFICATION_OPEN
              ? "One-shot browser liveness prototype on Solana devnet. Secondary R&D surface running three paired rounds of voice, touch, and motion, then one wallet signature."
              : "Legacy one-shot voice, touch, and motion prototype on Solana devnet."}
          </p>

          <div
            role="note"
            className="mx-auto mt-5 max-w-xl bg-surface px-5 py-3.5 text-left text-sm leading-relaxed text-muted forced-colors:border forced-colors:border-[CanvasText]"
          >
            {LIVE_VERIFICATION_OPEN ? (
              <p>
                <Link
                  href="/verify"
                  className="font-medium text-[var(--verification-accent-text)] transition-colors duration-150 hover:text-foreground motion-reduce:transition-none"
                >
                  /verify
                </Link>{" "}
                and{" "}
                <code className="font-mono text-[13px] text-foreground [overflow-wrap:anywhere]">
                  /embed/verify-popup
                </code>{" "}
                stay live for{" "}
                <code className="font-mono text-[13px] text-foreground [overflow-wrap:anywhere]">
                  @entros/verify@0.7.0
                </code>{" "}
                and{" "}
                <code className="font-mono text-[13px] text-foreground [overflow-wrap:anywhere]">
                  @entros/pulse-sdk@4.18.1
                </code>{" "}
                compatibility. See the{" "}
                <Link
                  href="/roadmap"
                  className="font-medium text-[var(--verification-accent-text)] transition-colors duration-150 hover:text-foreground motion-reduce:transition-none"
                >
                  Roadmap
                </Link>{" "}
                for active engineering on the live human-presence and consent
                firewall for Voice-AI and autonomous agents.
              </p>
            ) : (
              <p>
                <span className="font-medium text-foreground">
                  Live verification is offline.
                </span>{" "}
                Backend validation is paused while work focuses on the voice and
                consent firewall.{" "}
                <Link
                  href="/verify"
                  className="font-medium text-[var(--verification-accent-text)] transition-colors duration-150 hover:text-foreground motion-reduce:transition-none"
                >
                  /verify
                </Link>{" "}
                renders the same local preview. See the{" "}
                <Link
                  href="/roadmap"
                  className="font-medium text-[var(--verification-accent-text)] transition-colors duration-150 hover:text-foreground motion-reduce:transition-none"
                >
                  Roadmap
                </Link>{" "}
                for current progress.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-32">
        {LIVE_VERIFICATION_OPEN ? <VerifyFlow /> : <VerifyDemoFlow />}
      </section>
    </>
  );
}
