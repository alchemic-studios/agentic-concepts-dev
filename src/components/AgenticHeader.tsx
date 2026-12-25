"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ConceptsHeader, type NavLinkItem } from "@concepts-run/kit/ui";

const NAV_LINKS: readonly NavLinkItem[] = [
  { href: "/", label: "Overview" },
  { href: "/#sandbox", label: "Loop Lab" },
  { href: "/#curriculum", label: "Curriculum" },
];

export function AgenticHeader() {
  const pathname = usePathname();
  return (
    <ConceptsHeader
      site="agentic"
      navLinks={NAV_LINKS}
      currentPath={pathname}
      LinkComponent={Link}
    />
  );
}
