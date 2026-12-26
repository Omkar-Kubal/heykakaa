"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { shouldStartNavigationTransition } from "@/lib/navigation-motion";
import { ROUTE_TRANSITION_EVENT, prefersReducedMotion, type RouteTransition } from "@/lib/route-transition";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string; app?: RouteTransition["app"] };

/** A normal Next link that floods the screen with the next page's colour on a plain click. */
export function TransitionLink({ href, app, onClick, ...props }: Props) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const link = event.currentTarget;
    if (prefersReducedMotion() || !shouldStartNavigationTransition({
      href: link.href,
      currentHref: window.location.href,
      target: link.getAttribute("target"),
      hasDownload: link.hasAttribute("download"),
      button: event.button,
      defaultPrevented: event.defaultPrevented,
      metaKey: event.metaKey,
      ctrlKey: event.ctrlKey,
      shiftKey: event.shiftKey,
      altKey: event.altKey,
    })) return;

    const box = link.getBoundingClientRect();
    const icon = (link.closest("[data-card]") ?? link).querySelector("[data-icon]");
    const detail: RouteTransition = {
      href,
      app,
      x: event.clientX || box.left + box.width / 2,
      y: event.clientY || box.top + box.height / 2,
      iconBox: icon?.getBoundingClientRect(),
    };
    // SiteMotion cancels the event when it takes over. If it doesn't, the link navigates as usual.
    if (!window.dispatchEvent(new CustomEvent(ROUTE_TRANSITION_EVENT, { detail, cancelable: true }))) event.preventDefault();
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
