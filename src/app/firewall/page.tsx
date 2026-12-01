import { ProductPreview } from "@/components/sections/product-preview";
import { product } from "@/data/product";
import { pageMetadata } from "@/lib/page-metadata";

const page = product[0];

export const metadata = pageMetadata({
  title: page.label,
  description: page.description,
  path: page.path,
});

export default function Firewall() {
  return (
    <ProductPreview
      title={page.title}
      intro={page.description}
      action={{ href: "/technology", label: "See how the firewall works" }}
      sections={[
        {
          title: "Check the audio as the caller speaks",
          body: "The firewall is designed to analyze the audio alongside your voice agent and flag signs of AI-generated or altered speech as the call happens.",
        },
        {
          title: "Decide what happens next",
          body: "Your app can use the audio check to continue, ask for confirmation, or route the call to a person. Your team sets the rules for each action.",
        },
        {
          title: "Protect refunds and account changes",
          body: "If a caller asks for a refund or an account reset, the agent can wait for approval before it makes the change.",
        },
        {
          title: "Check audio without keeping a recording",
          body: "Entros is designing the firewall to check audio during the call without keeping a recording or building a database of callers’ voices.",
        },
      ]}
      links={[
        { href: "/agent-auth", label: "See how people approve actions" },
        { href: "/security", label: "Read about privacy and security" },
      ]}
    />
  );
}
