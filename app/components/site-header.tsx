"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { TransitionLink } from "./transition-link";

const pages = [
  { href: "/projects", label: "Apps" },
  { href: "/build-log", label: "Build series" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="nav">
      <nav className="nav-in" aria-label="Main">
        <TransitionLink className="me" href="/" aria-label="HeyKakaa home" aria-current={pathname === "/" ? "page" : undefined}>
          <Image src="/assets/kaka-avatar.webp" alt="" width={36} height={36} priority />
          <span>HeyKakaa</span>
        </TransitionLink>
        {pages.map(({ href, label }) => (
          <TransitionLink key={href} href={href} aria-current={pathname.startsWith(href) ? "page" : undefined}>{label}</TransitionLink>
        ))}
      </nav>
    </header>
  );
}
