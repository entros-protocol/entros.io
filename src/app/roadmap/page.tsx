import { ProductPreview } from "@/components/sections/product-preview";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Roadmap",
  description: "See what the Entros developer preview covers and what’s coming for live call protection and deployment.",
  path: "/roadmap",
});

export default function Roadmap() {
  return (
    <ProductPreview
      title="What’s coming for the firewall"
      intro="Entros is building one firewall for companies that use voice and AI agents to make sensitive changes."
      sectionsId="tracks"
      sections={[
        {
          title: "Approvals in the developer preview",
          body: "The local example approves one sample action with a passkey and verifies a signed record. Developers with runtime access can try the flow.",
        },
        {
          title: "Live call protection",
          body: "Entros is building audio checks for live conversations. The team will test them on unfamiliar audio before reporting how well they work.",
        },
        {
          title: "Hosted service and private deployment",
          body: "Entros plans to offer a hosted service and a version that companies can run inside their own network.",
        },
      ]}
      links={[
        { href: "/docs/roadmap/current", label: "Read the detailed status" },
        { href: "/security", label: "Read about privacy and security" },
      ]}
    />
  );
}
