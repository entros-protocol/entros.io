import { TokenLaunchCard } from "@/components/sections/token-launch-card";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Token",
  description: "On-chain parameters for the $ENTROS Solana SPL mint.",
  path: "/token",
});

export default function Token() {
  return (
    <div className="mx-auto max-w-4xl px-6 pb-20 pt-32 md:pb-24 md:pt-40">
      <h1 className="text-balance font-display text-4xl font-normal leading-[1.04] tracking-[-0.02em] text-foreground md:text-6xl">
        $ENTROS token
      </h1>
      <TokenLaunchCard />
      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-muted">Network</dt>
          <dd className="mt-1 text-foreground">Solana</dd>
        </div>
        <div>
          <dt className="text-muted">Supply</dt>
          <dd className="mt-1 text-foreground">Fixed</dd>
        </div>
        <div>
          <dt className="text-muted">Decimals</dt>
          <dd className="mt-1 text-foreground">6</dd>
        </div>
        <div>
          <dt className="text-muted">Mint and freeze authorities</dt>
          <dd className="mt-1 text-foreground">Revoked</dd>
        </div>
      </dl>
      <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">
        The $ENTROS mint is a standalone Solana SPL token. Entros verification
        products, API billing, and product roadmaps do not require or use
        $ENTROS.
      </p>
    </div>
  );
}
