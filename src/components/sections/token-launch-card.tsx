"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { verificationFocusRing } from "@/components/verify/verification-styles";
import {
  TOKEN_MINT_ADDRESS,
  TOKEN_SOLSCAN_URL,
} from "@/data/token-economics";

type CopyState = "idle" | "copied" | "error";

export function TokenLaunchCard() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (!navigator.clipboard?.writeText) {
      setCopyState("error");
      return;
    }

    navigator.clipboard
      .writeText(TOKEN_MINT_ADDRESS)
      .then(() => {
        setCopyState("copied");
        timerRef.current = setTimeout(() => {
          setCopyState("idle");
          timerRef.current = null;
        }, 2500);
      })
      .catch(() => {
        setCopyState("error");
      });
  };

  return (
    <div className="mt-8">
      <div className="flex items-stretch bg-surface forced-colors:border forced-colors:border-[CanvasText]">
        <div className="grid min-w-0 flex-1 content-center gap-1 px-4 py-4 sm:px-5">
          <span className="text-sm font-medium text-muted">Mint address</span>
          <code className="select-all break-all font-mono text-sm text-foreground">
            {TOKEN_MINT_ADDRESS}
          </code>
        </div>

        <button
          type="button"
          onClick={copy}
          aria-label="Copy mint address"
          className={`flex min-h-12 w-12 shrink-0 sm:w-14 items-center justify-center bg-foreground text-background transition-colors duration-150 ease-out hover:bg-foreground/90 motion-reduce:transition-none forced-colors:border forced-colors:border-[ButtonText] ${verificationFocusRing}`}
        >
          {copyState === "copied" ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <Copy className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="mt-2 flex flex-wrap items-baseline gap-x-4">
        <a
          href={TOKEN_SOLSCAN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-6 items-center text-sm font-medium text-[var(--verification-accent-text)] hover:text-foreground ${verificationFocusRing}`}
        >
          View mint on Solscan
        </a>
        <p role="status" className="text-sm text-muted">
          {copyState === "copied"
            ? "Mint address copied."
            : copyState === "error"
              ? "Select the mint address to copy it."
              : ""}
        </p>
      </div>
    </div>
  );
}
