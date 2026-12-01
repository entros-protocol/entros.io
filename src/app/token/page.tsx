import Link from "next/link";
import { TokenLaunchCard } from "@/components/sections/token-launch-card";
import { verificationFocusRing } from "@/components/verify/verification-styles";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Token",
  description:
    "The $ENTROS mint on Solana and the Entros product roadmap.",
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

      <section aria-labelledby="token-product-roadmap" className="mt-12 md:mt-16">
        <h2
          id="token-product-roadmap"
          className="text-balance font-display text-2xl font-normal text-foreground md:text-3xl"
        >
          Product roadmap
        </h2>
        <dl className="mt-4 grid gap-3 text-sm">
          <div className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)]">
            <dt className="font-medium text-foreground">Developer preview</dt>
            <dd className="text-muted">Approve a sample action and verify its receipt.</dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)]">
            <dt className="font-medium text-foreground">In development</dt>
            <dd className="text-muted">Check live calls for synthetic audio.</dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)]">
            <dt className="font-medium text-foreground">Planned</dt>
            <dd className="text-muted">Offer hosted and private deployment options.</dd>
          </div>
        </dl>
        <Link
          href="/roadmap"
          className={`mt-3 inline-flex min-h-6 items-center text-sm font-medium text-[var(--verification-accent-text)] hover:text-foreground ${verificationFocusRing}`}
        >
          View full product roadmap
        </Link>
      </section>
    </div>
  );
}
