import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Solana devnet route gate demo",
  description: "See how a devnet route uses wallet verification history to check access requirements.",
  path: "/gate-demo",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
