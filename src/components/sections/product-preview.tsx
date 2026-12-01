import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  buttonArrowClass,
  primaryButtonClass,
} from "@/components/ui/button-styles";

type PreviewLink = { href: string; label: string };
type PreviewSection = { title: string; body: string };

export function ProductPreview({
  title,
  intro,
  sections,
  sectionsId,
  action,
  links,
}: {
  title: string;
  intro: string;
  sections: readonly PreviewSection[];
  sectionsId?: string;
  action?: PreviewLink;
  links?: readonly PreviewLink[];
}) {
  return (
    <article>
      <header className="mx-auto max-w-7xl px-6 pt-32 pb-16 md:pt-40 md:pb-24">
        <h1 className="max-w-4xl text-balance font-display text-[clamp(2.5rem,6.5vw,4.5rem)] font-normal leading-[1.04] tracking-[-0.02em]">
          {title}
        </h1>
        <p className="mt-7 max-w-[50ch] text-base leading-relaxed text-muted md:text-lg">
          {intro}
        </p>
        {action && (
          <Link className={`mt-8 ${primaryButtonClass}`} href={action.href}>
            <span className="[text-box:trim-both_cap_alphabetic]">{action.label}</span>
            <ArrowRight className={buttonArrowClass} aria-hidden="true" />
          </Link>
        )}
      </header>

      <div id={sectionsId} className="scroll-mt-24 bg-surface">
        <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-10 px-6 py-14 md:grid-cols-2 md:py-20">
          {sections.map(({ title, body }) => (
            <section key={title}>
              <h2 className="text-balance font-display text-2xl leading-tight tracking-[-0.02em]">
                {title}
              </h2>
              <p className="mt-3 max-w-[50ch] text-base leading-relaxed text-muted">
                {body}
              </p>
            </section>
          ))}
        </div>
      </div>

      {links && (
        <nav className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-2 px-6 py-10" aria-label="Related pages">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="inline-flex min-h-11 items-center gap-2 text-sm text-cyan underline-offset-4 hover:underline">
              <span className="[text-box:trim-both_cap_alphabetic]">{label}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      )}
    </article>
  );
}
