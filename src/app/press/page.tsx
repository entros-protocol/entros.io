import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2, Download, Mail } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import {
  buttonArrowClass,
  primaryButtonClass,
} from "@/components/ui/button-styles";

export const metadata = pageMetadata({
  title: "Press kit",
  description:
    "Company descriptions, brand assets, and product information for the Entros voice and consent firewall.",
  path: "/press",
});

const assets = [
  {
    name: "Primary mark",
    file: "/logos/Entros.png",
    format: "PNG · 500 × 500",
    note: "The mark on its black tile, as used for the favicon and the share image.",
    previewClass: "bg-foreground/[0.04]",
  },
  {
    name: "Wordmark",
    file: "/logos/wordmark.svg",
    format: "SVG · scalable",
    note: "Text wordmark. Inherits currentColor: drop it on any background and set the parent text color.",
    previewClass: "bg-foreground/[0.04]",
  },
  {
    name: "Social card",
    file: "/api/og",
    format: "PNG · 1200 × 630",
    note: "Open Graph card for sharing on X, LinkedIn, and link-preview platforms.",
    previewClass: "bg-foreground/[0.04]",
  },
];

const blurbs = [
  {
    length: "Short",
    chars: "1 sentence",
    text: "Entros is building a voice and consent firewall for AI agents.",
  },
  {
    length: "Medium",
    chars: "2 sentences",
    text: "Entros is building a firewall for companies that use voice and AI agents. It will check live call audio for synthetic speech and help people approve sensitive actions.",
  },
  {
    length: "Long",
    chars: "3 sentences",
    text: "Entros is building a firewall for companies that use voice and AI agents. It is designed to check call audio for synthetic speech and let people confirm actions such as account resets or refunds. The product is in development.",
  },
];

const artifacts = [
  { label: "The firewall", value: "Live voice checks and action approvals", href: "/firewall" },
  { label: "How it works", value: "An account reset approval", href: "/technology" },
  { label: "Technical evidence", value: "Verified preview checks and next tests", href: "/research/voice-consent-firewall" },
  { label: "Developer documentation", value: "Preview setup and technical reference", href: "/docs" },
];

export default function Press() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-7xl px-6 pt-32 pb-16 md:pt-40 md:pb-24">
          <h1 className="text-balance font-display text-5xl font-normal leading-[1.02] tracking-[-0.02em] text-foreground md:text-6xl lg:text-7xl">
            Entros press kit
          </h1>
          <p className="mt-7 max-w-[50ch] text-base leading-relaxed text-muted md:text-lg">
            Company descriptions, logos, and material about the voice and
            consent firewall.
          </p>
          <Link href="#assets" className={`mt-8 ${primaryButtonClass}`}>
            <span className="[text-box:trim-both_cap_alphabetic]">Download brand assets</span>
            <ArrowRight className={buttonArrowClass} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <h2 className="max-w-2xl font-display text-3xl font-normal tracking-tight text-foreground md:text-5xl md:leading-[1.05]">
            About Entros
          </h2>

          <div className="mt-14 space-y-4">
            {blurbs.map((blurb) => (
              <div
                key={blurb.length}
                className="grid grid-cols-1 gap-x-12 gap-y-4 bg-background p-8 forced-colors:border forced-colors:border-[CanvasText] md:grid-cols-[14rem_1fr] md:p-10"
              >
                <div>
                  <p className="font-display text-lg font-medium tracking-tight text-foreground md:text-xl">
                    {blurb.length}
                  </p>
                  <p className="mt-2 text-sm font-medium text-muted">
                    {blurb.chars}
                  </p>
                </div>
                <p className="max-w-[48ch] text-base leading-relaxed text-foreground/80 md:text-lg">
                  {blurb.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="assets">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <h2 className="max-w-2xl font-display text-3xl font-normal tracking-tight text-foreground md:text-5xl md:leading-[1.05]">
            Brand assets
          </h2>

          <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-muted md:text-lg">
            Hold the wordmark&apos;s aspect ratio. Pair the cyan accent
            (#22D3E6) with the void or the cream. Skip colored or
            photographic backgrounds.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
            {assets.map((asset) => (
              <div
                key={asset.name}
                className="flex flex-col bg-surface p-6 forced-colors:border forced-colors:border-[CanvasText] md:p-8"
              >
                <div
                  className="flex h-48 items-center justify-center bg-background"
                >
                  <Image
                    src={asset.file}
                    alt={asset.name}
                    width={140}
                    height={140}
                    unoptimized
                    className="max-h-[60%] max-w-[60%] object-contain"
                  />
                </div>

                <h3 className="mt-8 font-display text-xl font-medium tracking-tight text-foreground">
                  {asset.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-muted">
                  {asset.format}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {asset.note}
                </p>

                <a
                  href={asset.file}
                  download
                  className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground underline decoration-cyan/60 underline-offset-4 transition-colors duration-150 hover:decoration-cyan motion-reduce:transition-none"
                >
                  Download
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <h2 className="max-w-2xl font-display text-3xl font-normal tracking-tight text-foreground md:text-5xl md:leading-[1.05]">
            Product and evidence
          </h2>

          <ul className="mt-14 divide-y divide-border bg-background forced-colors:border forced-colors:border-[CanvasText]">
            {artifacts.map((artifact) => (
              <li
                key={artifact.label}
                className="grid grid-cols-1 items-center gap-x-12 gap-y-3 px-6 py-6 md:grid-cols-[14rem_1fr_auto] md:px-8"
              >
                <p className="text-sm font-medium text-muted">
                  {artifact.label}
                </p>
                <p className="font-mono text-sm text-foreground/85 md:text-base">
                  {artifact.value}
                </p>
                <Link
                  href={artifact.href}
                  aria-label={`Open ${artifact.label.toLowerCase()}`}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground underline decoration-cyan/60 underline-offset-4 transition-colors duration-150 hover:decoration-cyan motion-reduce:transition-none"
                >
                  Open
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-6 py-24 md:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5 lg:flex lg:flex-col lg:justify-center">
              <div className="lg:relative">
                <h2 className="font-display text-3xl font-normal tracking-tight text-foreground md:text-5xl md:leading-[1.05] lg:mt-0">
                  Press contact
                </h2>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-border bg-surface forced-colors:border forced-colors:border-[CanvasText]">
                <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-[auto_1fr] md:gap-8 md:p-8">
                  <Mail
                    className="h-5 w-5 text-cyan"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-display text-base font-medium tracking-tight text-foreground md:text-lg">
                      Press inquiries
                    </p>
                    <div className="mt-2">
                      <a
                        href="mailto:contact@entros.io"
                        className="font-mono text-sm text-cyan transition-colors duration-150 hover:text-foreground motion-reduce:transition-none md:text-base"
                      >
                        contact@entros.io
                      </a>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-[auto_1fr] md:gap-8 md:p-8">
                  <Code2
                    className="h-5 w-5 text-cyan"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-display text-base font-medium tracking-tight text-foreground md:text-lg">
                      Engineering
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                      File issues, ask code questions, and start
                      integrations on GitHub. The client and program
                      code is public.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
