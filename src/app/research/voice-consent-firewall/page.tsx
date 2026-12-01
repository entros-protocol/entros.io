import { ProductPreview } from "@/components/sections/product-preview";
import { previewQuickstart } from "@/data/product";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Firewall technical evidence",
  description: "See what Entros has verified in the local preview and what the blind voice evaluation will measure.",
  path: "/research/voice-consent-firewall",
});

export default function FirewallResearch() {
  return (
    <ProductPreview
      title="Technical evidence for the firewall"
      intro="Entros has tested a local approval flow and development audio scoring. A separate blind evaluation will measure how the voice detector performs on unfamiliar inputs."
      sections={[
        {
          title: "Passkey approval",
          body: "A browser test approved a fixed sample action with WebAuthn. The application displayed the requested action and submitted the approval to the firewall.",
        },
        {
          title: "One action and a signed receipt",
          body: "The API consumed the permit once. The sample report appeared, and the SDK verified the receipt signature and checked that it covered the approved action.",
        },
        {
          title: "Audio format checks",
          body: "Local 16 kHz and 8 kHz examples returned signed results. Silent inputs returned insufficient signal, and a separate speech fixture exercised scoring in both formats.",
        },
        {
          title: "Blind voice evaluation",
          body: "The blind study will measure detection and false alarms across audio formats. Production accuracy, latency, and deployment claims remain pending.",
        },
      ]}
      links={[
        { href: previewQuickstart, label: "Read the developer preview setup" },
        { href: "/security", label: "Read the security overview" },
      ]}
    />
  );
}
