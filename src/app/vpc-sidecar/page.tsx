import { ProductPreview } from "@/components/sections/product-preview";
import { product } from "@/data/product";
import { pageMetadata } from "@/lib/page-metadata";

const page = product[2];

export const metadata = pageMetadata({
  title: page.label,
  description: page.description,
  path: page.path,
});

export default function PrivateDeployment() {
  return (
    <ProductPreview
      title={page.title}
      intro={page.description}
      sections={[
        {
          title: "Run next to your voice application",
          body: "The planned private deployment will check audio on servers you control. It is designed to run on standard CPUs.",
        },
        {
          title: "Use it in a contact center or help desk",
          body: "Teams will be able to check calls before an agent changes account details, resets access, or issues a refund.",
        },
        {
          title: "Control where audio goes",
          body: "Your team controls the call pipeline and its recording settings. The firewall is designed to check the audio in memory.",
        },
        {
          title: "Validate phone audio before rollout",
          body: "Entros will check how the firewall handles different call formats before offering a production deployment.",
        },
      ]}
      links={[
        { href: "/firewall", label: "Explore live voice checks" },
        { href: "/roadmap", label: "See deployment plans" },
      ]}
    />
  );
}
