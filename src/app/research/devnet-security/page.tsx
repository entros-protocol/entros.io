import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ThreatModel } from "@/app/security/sections/ThreatModel";
import { DefenseLayers } from "@/app/security/sections/DefenseLayers";
import { RedTeamProgram } from "@/app/security/sections/RedTeamProgram";
import { LatestResults } from "@/app/security/sections/LatestResults";
import { OpenSourcePosture } from "@/app/security/sections/OpenSourcePosture";
import { ResponsibleDisclosure } from "@/app/security/sections/ResponsibleDisclosure";
import { References } from "@/app/security/sections/References";
import { pageMetadata } from "@/lib/page-metadata";
import {
  buttonArrowClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Historical browser verification tests",
  description:
    "Archived security results and references for browser verification on Solana devnet.",
  path: "/research/devnet-security",
});

type RungState = "published" | "open" | "planned";

const ladder: { tier: string; state: RungState }[] = [
  { tier: "T1", state: "published" },
  { tier: "T2", state: "published" },
  { tier: "T3", state: "published" },
  { tier: "T4a", state: "published" },
  { tier: "T4b", state: "published" },
  { tier: "T5", state: "open" },
  { tier: "T6", state: "planned" },
  { tier: "T7", state: "planned" },
  { tier: "T8", state: "planned" },
];

const STATE_LABEL: Record<RungState, string> = {
  published: "result published",
  open: "open at time of record",
  planned: "planned",
};

export default function HistoricalSecurity() {
  return (
    <>
      <section id="devnet-security" className="scroll-mt-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pt-32 pb-20 md:pt-40 md:pb-28 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-9 lg:content-center lg:items-center lg:gap-16 lg:pt-24 lg:pb-24">
          <div className="lg:col-span-5">
            <h1 className="font-display text-5xl font-normal leading-[1.02] tracking-[-0.02em] text-foreground md:text-6xl lg:text-7xl">
              Historical browser verification tests<span className="text-cyan">.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-foreground/70 md:mt-8 md:text-lg">
              This archive covers the earlier browser verifier on Solana
              devnet. Each published test includes its scope, attempt count,
              and observed pass rate.
            </p>

            <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link href="#measurements" className={primaryButtonClass}>
                <span className="[text-box:trim-both_cap_alphabetic]">
                  Latest measurements
                </span>
                <ArrowRight className={buttonArrowClass} aria-hidden="true" />
              </Link>
              <Link href="/paper" className={secondaryButtonClass}>
                <span className="[text-box:trim-both_cap_alphabetic]">
                  Read the paper
                </span>
                <ArrowRight className={buttonArrowClass} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Campaign ladder: one square per attack tier, filled where a
              campaign result is published, framed with an active inner square
              where testing is open, and neutral framed where planned. */}
          <div className="lg:col-span-4">
            <p className="font-display text-6xl font-normal tracking-[-0.02em] text-foreground md:text-7xl">
              17,000<span className="text-cyan">+</span>
            </p>
            <p className="mt-3 text-sm text-muted">
              published attack attempts, T1 to T4b
            </p>

            <ol className="mt-12 grid grid-cols-9 gap-1.5 sm:gap-2">
              {ladder.map((rung) => (
                <li key={rung.tier} className="flex flex-col items-center gap-3">
                  <span
                    aria-hidden
                    className={cn(
                      "relative block aspect-square w-full",
                      rung.state === "published" &&
                        "bg-cyan forced-colors:border forced-colors:border-[Highlight] forced-colors:bg-[Highlight]",
                      rung.state === "open" &&
                        "border border-cyan forced-colors:border-[Highlight]",
                      rung.state === "planned" &&
                        "border border-control-border forced-colors:border-[CanvasText]",
                    )}
                  >
                    {rung.state === "open" && (
                      <span className="absolute inset-[28%] bg-cyan forced-colors:bg-[Highlight]" />
                    )}
                  </span>
                  <span
                    className={cn(
                      "font-display text-xs tabular-nums sm:text-sm",
                      rung.state === "planned" ? "text-muted" : "text-foreground",
                    )}
                  >
                    {rung.tier}
                  </span>
                  <span className="sr-only">{STATE_LABEL[rung.state]}</span>
                </li>
              ))}
            </ol>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
              <li className="inline-flex items-center gap-2">
                <span
                  aria-hidden
                  className="size-2.5 bg-cyan forced-colors:border forced-colors:border-[Highlight] forced-colors:bg-[Highlight]"
                />
                Published
              </li>
              <li className="inline-flex items-center gap-2">
                <span
                  aria-hidden
                  className="relative inline-block size-2.5 border border-cyan forced-colors:border-[Highlight]"
                >
                  <span className="absolute inset-[2px] bg-cyan forced-colors:bg-[Highlight]" />
                </span>
                Testing now
              </li>
              <li className="inline-flex items-center gap-2">
                <span
                  aria-hidden
                  className="size-2.5 border border-control-border forced-colors:border-[CanvasText]"
                />
                Planned
              </li>
            </ul>
          </div>
        </div>
      </section>

      <ThreatModel />
      <DefenseLayers />
      <RedTeamProgram />
      <LatestResults />
      <OpenSourcePosture />
      <ResponsibleDisclosure />
      <References />

      {/* Footer CTA */}
      <section>
        <div className="mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
          <h2 className="font-display text-4xl font-normal tracking-tight text-foreground md:text-6xl md:leading-[1.05]">
            Built to keep pace with AI<span className="text-cyan">.</span>
          </h2>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/paper" className={primaryButtonClass}>
              <span className="[text-box:trim-both_cap_alphabetic]">
                Read the paper
              </span>
              <ArrowRight className={buttonArrowClass} aria-hidden="true" />
            </Link>
            <Link href="/docs/solana-devnet" className={secondaryButtonClass}>
              <span className="[text-box:trim-both_cap_alphabetic]">
                Read the browser verification archive
              </span>
              <ArrowRight className={buttonArrowClass} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
