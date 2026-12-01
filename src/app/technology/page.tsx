import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "How the firewall works",
  description: "Follow a sensitive agent request from the live call to an approval and a record your team can check.",
  path: "/technology",
});

const steps = [
  {
    title: "Check the call",
    detail: "As a customer speaks, the firewall is designed to check the audio for signs of synthetic speech.",
  },
  {
    title: "Show the action",
    detail: "If the agent needs approval, the app shows the account change and asks the customer to confirm it on their device.",
  },
  {
    title: "Verify and proceed",
    detail: "The app checks that the approval covers that request. It can carry out the action once and keep a signed record.",
  },
];

export default function Technology() {
  return (
    <article>
      <header className="mx-auto max-w-7xl px-6 pt-32 pb-16 md:pt-40 md:pb-20">
        <h1 className="max-w-4xl text-balance font-display text-[clamp(2.5rem,6.5vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.02em]">
          How the firewall fits into your app
        </h1>
        <p className="mt-7 max-w-[50ch] text-base leading-relaxed text-muted md:text-lg">
          Here’s how the planned firewall would handle a customer’s account
          reset, from the call to the approval.
        </p>
      </header>
      <div className="bg-surface">
        <ol className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3 md:py-20" aria-label="Account reset approval flow">
          {steps.map(({ title, detail }) => (
            <li key={title}>
              <h2 className="text-balance font-display text-2xl tracking-[-0.02em]">{title}</h2>
              <p className="mt-3 max-w-[46ch] leading-relaxed text-muted">{detail}</p>
            </li>
          ))}
        </ol>
      </div>
      <nav className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-2 px-6 py-10" aria-label="Further reading">
        <Link href="/security" className="inline-flex min-h-11 items-center gap-2 text-sm text-cyan underline-offset-4 hover:underline">
          <span className="[text-box:trim-both_cap_alphabetic]">Read about security</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link href="/research/voice-consent-firewall" className="inline-flex min-h-11 items-center gap-2 text-sm text-cyan underline-offset-4 hover:underline">
          <span className="[text-box:trim-both_cap_alphabetic]">See the technical evidence</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
