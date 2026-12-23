"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { recordGuideToToolClick } from "@/lib/telemetry";

interface GuideCtaLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function GuideCtaLink({ href, className, children }: GuideCtaLinkProps) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      className={className}
      onClick={() => recordGuideToToolClick(href, pathname)}
    >
      {children}
    </Link>
  );
}
