"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { conceptBase } from "@/lib/concepts";

// next/link that keeps a visitor inside the design preview they are viewing.
export default function SiteLink({ href, ...props }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  const base = conceptBase(usePathname());
  let to = href;
  if (base && href.startsWith("/") && !href.startsWith("/services/") && href !== "/privacy") {
    if (href === "/") to = base;
    else if (href.startsWith("/#")) to = base + href.slice(1);
    else to = base + href;
  }
  return <NextLink href={to} {...props} />;
}
