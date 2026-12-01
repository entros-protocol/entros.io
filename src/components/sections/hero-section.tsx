import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SignalArtwork } from "@/components/sections/signal-artwork";
import {
  buttonArrowClass,
  primaryButtonClass,
} from "@/components/ui/button-styles";

export function HeroSection() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 pt-28 pb-16 md:pt-36 md:pb-24 lg:min-h-[min(48rem,calc(100svh-4rem))] lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-16 lg:pt-28">
      <div className="max-w-2xl">
        <h1 className="text-balance font-display text-[clamp(2rem,5vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.02em] text-foreground">
          A firewall for live calls and <span className="whitespace-nowrap">AI agent</span> actions
        </h1>

        <p className="mt-7 max-w-[48ch] text-base leading-relaxed text-foreground/70 md:text-lg">
          Entros is building a layer that checks live call audio for AI-generated
          or altered speech. Your company can use those checks to decide when
          someone needs to approve a refund or account reset.
        </p>

        <div className="mt-8 flex flex-col items-stretch sm:flex-row sm:items-center">
          <Link href="/technology" className={primaryButtonClass}>
            <span className="[text-box:trim-both_cap_alphabetic]">Explore the firewall</span>
            <ArrowRight className={buttonArrowClass} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <SignalArtwork />
    </section>
  );
}
