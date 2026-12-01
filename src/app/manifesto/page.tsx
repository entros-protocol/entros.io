import { ProductPreview } from "@/components/sections/product-preview";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Manifesto",
  description: "Why Entros is building a firewall that keeps people in control when AI agents act.",
  path: "/manifesto",
});

export default function Manifesto() {
  return (
    <ProductPreview
      title="Keep people in control of agent actions"
      intro="An agent can understand a request and still need someone to approve it. Entros is building that check into the way agents act."
      sections={[
        {
          title: "Ask about the specific action",
          body: "Show the account change, refund, or access request before asking for approval. Give the app a way to check which action the person confirmed.",
        },
        {
          title: "Collect less data",
          body: "Use the call audio to assess the signal. A passkey verifies the credential holder through their device without requiring identity documents.",
        },
        {
          title: "Make the decision checkable",
          body: "Give the company a signed record it can check later. Publish detection results with the conditions and data that support them.",
        },
      ]}
      links={[
        { href: "/technology", label: "See how the firewall works" },
        { href: "/roadmap", label: "See what’s coming" },
      ]}
    />
  );
}
