import type { NavItem } from "./types";
import { product } from "@/data/product";

export const mainNav: NavItem[] = [
  { label: "Product", href: "/firewall" },
  { label: "Resources", href: "/technology" },
  { label: "Security", href: "/security" },
];

export const productNav = [
  ...product.map(({ label, path, description }) => ({ label, href: path, description })),
  { label: "Use cases", href: "/solutions", description: "Protect account resets, refunds, and access to sensitive records." },
];

export const resourceNav = [
  { label: "Technical evidence", href: "/research/voice-consent-firewall", description: "See what the preview verifies." },
  { label: "Compare", href: "/compare", description: "See where audio checks and approvals fit." },
  { label: "Roadmap", href: "/roadmap", description: "See what works today and what’s coming." },
];
