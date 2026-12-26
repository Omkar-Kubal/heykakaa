import type { AppId } from "./android-apps";

export type RouteTransition = {
  href: string;
  x: number;
  y: number;
  /** The app being opened. Without one, the page floods in the paper colour. */
  app?: { id: AppId; icon: string };
  /** Where the flying icon starts, when the link shows one. */
  iconBox?: DOMRect;
};

export const ROUTE_TRANSITION_EVENT = "heykakaa:route-transition";

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
