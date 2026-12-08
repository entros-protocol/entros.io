import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/sections/hero-section";

const capabilities = [
  {
    href: "/firewall",
    title: "Check live call audio",
    description:
      "The firewall is designed to flag AI-generated or altered speech while a call is in progress.",
  },
  {
    href: "/agent-auth",
    title: "Confirm sensitive actions",
    description:
      "Show people the exact change an agent wants to make and wait for confirmation.",
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />
      <section id="capabilities" aria-label="Firewall capabilities" className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid gap-2.5 md:grid-cols-2">
            {capabilities.map(({ href, title, description }) => (
              <Link
                key={href}
                href={href}
                className="group flex min-h-44 flex-col justify-between gap-6 bg-background p-6 forced-colors:border forced-colors:border-[CanvasText]"
              >
                <div>
                  <h2 className="font-display text-xl text-foreground transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-cyan motion-reduce:transition-none">
                    {title}
                  </h2>
                  <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-muted">
                    {description}
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  className="text-cyan transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-16 md:grid-cols-2 md:py-24">
        <h2 className="max-w-md text-balance font-display text-3xl leading-tight tracking-[-0.02em] md:text-4xl">
          Before an agent resets an account
        </h2>
        <div>
          <p className="max-w-[52ch] leading-relaxed text-muted">
            A customer calls your help desk to reset an account. Entros is
            designed to check the audio as they speak. If the reset needs
            approval, your app can show the request and ask the customer to
            confirm it on their device before the agent proceeds.
          </p>
          <Link href="/solutions" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-cyan underline-offset-4 hover:underline">
            <span className="[text-box:trim-both_cap_alphabetic]">Explore use cases</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
