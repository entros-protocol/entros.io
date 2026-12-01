import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Solana devnet badge demo",
  description: "See how the badge shows a wallet’s stored Trust Score on Solana devnet.",
  path: "/badge-demo",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
