"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { emitError } from "@/lib/embed/post-message";
import { secondaryVerificationActionClass } from "@/components/verify/verification-styles";

/**
 * Offline notice for `/embed/verify-popup` while legacy validation services
 * are paused. Emits one structured `network_error` envelope so waiting
 * integrators close cleanly instead of timing out.
 */
export function PopupOffline({
  parentOrigin,
  requestId,
}: {
  parentOrigin: string;
  requestId: string;
}) {
  const notifiedRef = useRef(false);

  useEffect(() => {
    if (notifiedRef.current) return;
    notifiedRef.current = true;
    emitError({ parentOrigin, requestId }, "network_error");
  }, [parentOrigin, requestId]);

  return (
    <div
      role="status"
      className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center"
    >
      <div className="space-y-2.5">
        <h1 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground">
          Live verification is offline
        </h1>
        <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted">
          The legacy Solana devnet verification service is paused while active
          development focuses on the voice and consent firewall. Close this
          window to return to the app.
        </p>
      </div>
      <Link
        href="/verify"
        target="_blank"
        rel="noopener noreferrer"
        className={secondaryVerificationActionClass}
      >
        <span className="[text-box:trim-both_cap_alphabetic]">
          Open visual preview
        </span>
        <ArrowUpRight className="optical-icon-nudge h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
      </Link>
    </div>
  );
}
