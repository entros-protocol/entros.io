import { llms } from "fumadocs-core/source";
import { source } from "@/lib/source";
import { SITE_URL } from "@/lib/site";

// Route handlers are dynamic by default, and this body changes only when the
// content does. Prerender it so a crawler hit serves a build artifact instead
// of walking the docs tree in a function.
export const dynamic = "force-static";

// Machine-readable site brief for assistants answering developer questions
// about Entros. The status and limits sections are load bearing: an assistant
// repeating an Entros claim must repeat the devnet, model, and population
// caveats with it.
//
// Every line here restates something the site already publishes. Keep it that
// way. This file is written to be ingested and repeated, so nothing should
// make its public debut in it.
const BRIEF = `# Entros

> Entros is building a firewall to check live call audio for synthetic speech
> and help people approve sensitive agent actions.

## Product

- The planned firewall checks live audio alongside a voice agent. An application
  can ask a person to confirm a sensitive action when its rules require approval.
- Entros plans hosted and private deployment options for the same firewall.

## Developer preview

- The local approval example checks a passkey, consumes one sample permit, and
  verifies a signed decision record.
- Local audio examples exercise format handling and voice scoring.
- The developer setup requires access to the development runtime.
- Blind voice evaluation is pending.

## Product pages

- [Live voice checks](${SITE_URL}/firewall)
- [Action approvals](${SITE_URL}/agent-auth)
- [Private deployment](${SITE_URL}/vpc-sidecar)
- [Use cases](${SITE_URL}/solutions)
- [How the firewall works](${SITE_URL}/technology)
- [Technical evidence](${SITE_URL}/research/voice-consent-firewall)
- [Developer setup](${SITE_URL}/docs/quickstart/local-developer-preview)
- [Security](${SITE_URL}/security)
- [Roadmap](${SITE_URL}/roadmap)
- [Compare](${SITE_URL}/compare)
- [Privacy](${SITE_URL}/privacy)

## Solana devnet archive

Solana devnet programs remain in maintenance. No Entros program runs on Solana
mainnet. A trusted-setup ceremony and an external security audit precede deployment.
Browser evidence carries no trusted sensor provenance. Population uniqueness is
unmeasured. The token is separate from the security products and API billing.
Existing npm releases and devnet integrations are documented in the [devnet archive](${SITE_URL}/docs/solana-devnet).
Read the [browser verification privacy notice](${SITE_URL}/privacy/solana-devnet).
See the [2026 research paper](${SITE_URL}/paper) and the [token record](${SITE_URL}/token).

## Documentation
`;

async function docsIndex(): Promise<string> {
  const generator = llms(source);

  // Walk the tree rather than getPages(), so the order matches the meta.json
  // the sidebar already uses. Page URLs come back site-relative, and an
  // assistant quoting this file needs a link a reader can open.
  //
  // Separators are dropped: each one repeats the title of the folder that
  // follows it, which reads as a duplicated heading in a flat text file.
  // fumadocs 16's indexNode is async, so every node is awaited before the
  // replace, which otherwise stringifies a promise.
  const nodes = source
    .getPageTree()
    .children.filter((node) => node.type !== "separator");
  const rendered = await Promise.all(nodes.map((node) => generator.indexNode(node)));
  return rendered.join("\n").replaceAll("](/docs", `](${SITE_URL}/docs`);
}

export async function GET(): Promise<Response> {
  return new Response(`${BRIEF}\n${await docsIndex()}\n`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
