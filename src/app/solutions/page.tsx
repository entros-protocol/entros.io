import { ProductPreview } from "@/components/sections/product-preview";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Use cases",
  description: "See how the Entros firewall is designed to protect account resets, refunds, and sensitive access.",
  path: "/solutions",
});

export default function Solutions() {
  return (
    <ProductPreview
      title="Protect the actions you trust agents to take"
      intro="Entros is building the firewall for teams that let voice agents or automated tools make sensitive changes."
      sections={[
        {
          title: "Account resets",
          body: "A help desk agent can check the call audio before resetting access and ask the customer to confirm the reset on their device.",
        },
        {
          title: "Refunds and payment changes",
          body: "A support agent can show the refund amount or payment change and wait for approval before submitting it.",
        },
        {
          title: "Sensitive records",
          body: "An agent that needs access to a private record can pause and ask an authorized person to confirm the specific request.",
        },
        {
          title: "Calls that need human review",
          body: "If call audio is hard to assess, your team can route the caller to a person or ask for another way to confirm the request.",
        },
      ]}
      links={[
        { href: "/firewall", label: "Explore live voice checks" },
        { href: "/agent-auth", label: "Explore action approvals" },
        { href: "/compare", label: "Compare verification approaches" },
      ]}
    />
  );
}
