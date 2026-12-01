import { ArchiveSectionRedirect } from "@/components/sections/archive-section-redirect";
import { ProductPreview } from "@/components/sections/product-preview";
import {
  COMPARISON_EXPLAINERS,
  MODALITY_ROWS,
  POLICY_BOUNDARIES,
  VENDOR_SCOPE_ROWS,
} from "@/data/comparison";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Compare verification approaches",
  description: "See where live audio checks and action approvals fit alongside the security tools your app already uses.",
  path: "/compare",
});

const archivedSections = [
  "legacy-comparison",
  "modalities",
  "policy-boundaries",
  "vendors",
  "explainers",
  ...[...MODALITY_ROWS, ...POLICY_BOUNDARIES, ...VENDOR_SCOPE_ROWS, ...COMPARISON_EXPLAINERS].map(({ id }) => id),
];

export default function ComparePage() {
  return (
    <>
      <ArchiveSectionRedirect destination="/research/devnet-comparison" sections={archivedSections} />
      <ProductPreview
        title="Where the firewall fits"
        intro="Entros is building a layer that checks call audio and helps people approve sensitive agent actions. It fits alongside the security tools your application already uses."
        sections={[
          { title: "Voice fraud checks", body: "Audio analysis looks for signs that speech was generated or altered. Entros is building this check into the way an agent gets permission to act." },
          { title: "Account sign-in and access", body: "Sign-in gives someone access to an account. A separate approval lets them confirm a specific change, such as a refund." },
          { title: "Browser bot defenses", body: "Browser checks help screen web traffic. The firewall is designed to help once a voice agent or automated tool is about to act." },
          { title: "Identity and personhood checks", body: "These tools can establish identity or enrollment under their own rules. A call audio check tells you about the current signal." },
        ]}
        links={[
          { href: "/technology", label: "See how the firewall works" },
          { href: "/research/devnet-comparison", label: "Read the archived comparison" },
        ]}
      />
    </>
  );
}
