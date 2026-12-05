"use client";

import type { ReactNode } from "react";

export function PlayStoreLink({
  appName,
  href,
  className,
  ariaLabel,
  tabIndex,
  children,
}: {
  appName: string;
  href: string;
  className?: string;
  ariaLabel?: string;
  tabIndex?: number;
  children: ReactNode;
}) {
  return (
    <a
      className={className}
      aria-label={ariaLabel}
      tabIndex={tabIndex}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        const pagePath = window.location.pathname;
        void import("@/lib/firebase-analytics").then(({ trackGooglePlayClick }) => {
          trackGooglePlayClick(appName, pagePath);
        });
      }}
    >
      {children}
    </a>
  );
}
