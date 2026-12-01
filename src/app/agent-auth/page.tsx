import { ProductPreview } from "@/components/sections/product-preview";
import { product } from "@/data/product";
import { pageMetadata } from "@/lib/page-metadata";

const page = product[1];

export const metadata = pageMetadata({
  title: page.label,
  description: page.description,
  path: page.path,
});

export default function AgentAuthorization() {
  return (
    <ProductPreview
      title={page.title}
      intro={page.description}
      action={{ href: "/technology", label: "See the approval flow" }}
      sections={[
        {
          title: "Show the exact request",
          body: "Before an agent changes a payment, resets an account, or opens a sensitive record, your app can show the person what will happen.",
        },
        {
          title: "Confirm with a passkey",
          body: "A passkey is a digital key you use by unlocking your phone or computer, for example with your device PIN.",
        },
        {
          title: "Apply the approval once",
          body: "An approval for a $50 refund covers that refund once. The agent needs a new approval for a different amount.",
        },
        {
          title: "Keep a record of the decision",
          body: "Your system can keep a signed record it can check later. The same approval flow can work for agents that operate in the background.",
        },
      ]}
      links={[
        { href: "/solutions", label: "Explore approval use cases" },
        { href: "/research/voice-consent-firewall", label: "See what the preview verifies" },
      ]}
    />
  );
}
