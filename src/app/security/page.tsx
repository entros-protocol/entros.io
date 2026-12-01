import { ArchiveSectionRedirect } from "@/components/sections/archive-section-redirect";
import { ProductPreview } from "@/components/sections/product-preview";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Firewall security",
  description: "See how the Entros firewall is designed to handle call audio, uncertain results, and human approvals.",
  path: "/security",
});

const archivedSections = [
  "devnet-security",
  "threat-model",
  "defense-layers",
  "red-team",
  "measurements",
  "open-source",
  "disclosure",
  "references",
];

export default function Security() {
  return (
    <>
      <ArchiveSectionRedirect destination="/research/devnet-security" sections={archivedSections} />
      <ProductPreview
        title="How the firewall handles audio and approvals"
        intro="Entros is designing the firewall to protect call audio and give your application a way to verify sensitive decisions before an agent acts."
        sections={[
          {
            title: "Check audio in memory",
            body: "The firewall is designed to check audio during the call without keeping a recording or building a database of callers’ voices.",
          },
          {
            title: "Give uncertain calls a safer path",
            body: "If the audio is too unclear to assess, your app can ask the caller to confirm on their device, send the call for human review, or decline the request.",
          },
          {
            title: "Verify what the person approved",
            body: "Your app shows the action first. Before the agent proceeds, the app checks that the approval covers that specific request.",
          },
          {
            title: "Keep a checkable record",
            body: "A signed decision record helps your team check what was approved later. Learn which checks the local preview has verified in the technical evidence.",
          },
        ]}
        links={[
          { href: "/privacy", label: "Read the privacy notice" },
          { href: "/research/voice-consent-firewall", label: "See the technical evidence" },
          { href: "/research/devnet-security", label: "Browse historical tests" },
          { href: "mailto:contact@entros.io", label: "Report a security issue" },
        ]}
      />
    </>
  );
}
