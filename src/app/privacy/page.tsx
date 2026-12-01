import Link from "next/link";
import { ArchiveSectionRedirect } from "@/components/sections/archive-section-redirect";
import { ProseSection as Section } from "@/components/ui/prose-section";
import { pageMetadata } from "@/lib/page-metadata";
import { PrivacyContact } from "./privacy-contact";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "How Entros handles data on this website and in the local voice and consent firewall preview.",
  path: "/privacy",
});

const UPDATED = "1 December 2026";

const archivedSections = [
  "legacy-privacy",
  "device",
  "sent",
  "kept",
  "on-chain",
  "browser",
  "sharing",
  "study",
  "requests",
];

export default function Privacy() {
  return (
    <>
      <ArchiveSectionRedirect destination="/privacy/solana-devnet" sections={archivedSections} />
      <header className="mx-auto max-w-3xl px-6 pt-32 pb-12 md:pt-40 md:pb-16">
        <h1 className="font-display text-5xl font-normal leading-[1.02] tracking-[-0.02em] text-foreground md:text-6xl">
          Privacy
        </h1>
        <p className="mt-7 max-w-[50ch] text-base leading-relaxed text-muted md:mt-8 md:text-lg">
          How Entros handles data on this website and in the firewall preview.
        </p>
        <p className="mt-6 text-sm text-muted">Updated {UPDATED}</p>
      </header>

      <Section id="who" title="This website">
        <p>
          Entros Protocol runs entros.io. Your theme choice is saved in your
          browser. The public product pages set no cookies and run no analytics
          or advertising scripts.
        </p>
        <p>Send privacy questions and requests to <PrivacyContact />.</p>
      </Section>

      <Section id="developer-preview" title="Firewall developer preview">
        <p>
          The preview runs on your machine with a sample action and sample audio.
          The local server holds the passkey public key and signed decision record
          in memory. The browser or security key keeps the passkey.
        </p>
      </Section>

      <Section id="call-audio" title="Call audio in the planned firewall">
        <p>
          Entros is designing the firewall to check audio in memory without keeping
          call recordings or creating a database of callers’ voices. Companies
          control any separate call recordings made by their applications.
        </p>
      </Section>

      <Section id="separate-notice" title="Browser verification">
        <p>
          Privacy details for the earlier browser verification tools and their
          integration popup are in the{" "}
          <Link href="/privacy/solana-devnet" className="text-cyan underline underline-offset-4">
            Solana devnet privacy notice
          </Link>.
        </p>
      </Section>

      <Section id="changes" title="Changes">
        <p>When the way Entros handles this data changes, this notice and its date change.</p>
      </Section>
    </>
  );
}
