"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ROUTE_TRANSITION_EVENT, prefersReducedMotion, type RouteTransition } from "@/lib/route-transition";

const COVER_MS = 560;
const LEAVE_MS = 520;
const GIVE_UP_MS = 6000;

type Box = { left: number; top: number; width: number };
const pose = (box: Box) => `translate(${box.left}px,${box.top}px) scale(${box.width / 120})`;

/** Page floods, scroll reveals and the stacking app cards. */
export function SiteMotion() {
  const pathname = usePathname();
  const router = useRouter();
  const wipe = useRef<HTMLDivElement>(null);
  const fly = useRef<HTMLImageElement>(null);
  /** Uncovers the new page. Set while the screen is covered. */
  const uncover = useRef<(() => void) | null>(null);

  useEffect(() => {
    let busy = false;
    const timers = new Set<number>();
    const later = (run: () => void, ms: number) => {
      const timer = window.setTimeout(() => { timers.delete(timer); run(); }, ms);
      timers.add(timer);
    };

    const onTransition = (event: Event) => {
      const cover = wipe.current;
      const icon = fly.current;
      if (!cover?.animate || !icon) return;
      event.preventDefault();
      if (busy) return;
      busy = true;

      const { href, x, y, app, iconBox } = (event as CustomEvent<RouteTransition>).detail;
      const { innerWidth: w, innerHeight: h } = window;
      const radius = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
      const middle: Box = { left: w / 2 - 84, top: Math.min(h, 1000) / 2 - 84, width: 168 };
      const running: Animation[] = [];

      cover.className = `wipe t-${app?.id ?? "paper"}`;
      cover.style.visibility = "visible";
      running.push(cover.animate(
        [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${radius}px at ${x}px ${y}px)` }],
        { duration: COVER_MS, easing: "cubic-bezier(.65,0,.2,1)", fill: "both" },
      ));
      if (app) {
        icon.src = app.icon;
        icon.style.visibility = "visible";
        running.push(icon.animate(
          [{ transform: pose(iconBox ?? { left: x - 30, top: y - 30, width: 60 }) }, { transform: pose(middle) }],
          { duration: COVER_MS, easing: "cubic-bezier(.3,1.25,.4,1)", fill: "both" },
        ));
      }

      const reveal = () => {
        if (!uncover.current) return;
        uncover.current = null;
        running.push(cover.animate(
          [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }],
          { duration: LEAVE_MS, easing: "cubic-bezier(.65,0,.2,1)", fill: "both" },
        ));
        const landing = app ? document.querySelector<HTMLElement>("[data-hero-icon]") : null;
        if (landing) {
          landing.style.opacity = "0";
          running.push(icon.animate(
            [{ transform: pose(middle) }, { transform: pose(landing.getBoundingClientRect()) }],
            { duration: COVER_MS, easing: "cubic-bezier(.5,0,.15,1)", fill: "both" },
          ));
        }
        later(() => {
          if (landing) landing.style.opacity = "";
          cover.style.visibility = "hidden";
          icon.style.visibility = "hidden";
          running.forEach((animation) => animation.cancel());
          busy = false;
        }, COVER_MS + 20);
      };

      later(() => {
        uncover.current = reveal;
        router.push(href);
        later(reveal, GIVE_UP_MS);
      }, COVER_MS + 20);
    };

    window.addEventListener(ROUTE_TRANSITION_EVENT, onTransition);
    return () => {
      window.removeEventListener(ROUTE_TRANSITION_EVENT, onTransition);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [router]);

  useEffect(() => {
    const timer = window.setTimeout(() => uncover.current?.(), 110);
    if (prefersReducedMotion()) return () => window.clearTimeout(timer);

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const index = Array.from(target.parentElement?.children ?? []).indexOf(target) % 6;
        const timing: KeyframeAnimationOptions = { duration: 750, delay: index * 70, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" };
        target.animate([{ opacity: 0, transform: "translateY(48px)" }, { opacity: 1, transform: "none" }], timing);
        target.querySelector(".mark")?.animate(
          [{ transform: "scaleX(0)" }, { transform: "none" }],
          { ...timing, delay: 450, pseudoElement: "::before" },
        );
      }
    });
    document.querySelectorAll("[data-rv]").forEach((element) => observer.observe(element));

    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-card]"));
    let frame = 0;
    const paint = () => {
      frame = 0;
      const height = window.innerHeight;
      const still = window.innerWidth <= 980;
      cards.forEach((card, index) => {
        if (still) {
          card.style.setProperty("--f", "1");
          card.style.transform = "";
          return;
        }
        const next = cards[index + 1];
        const open = Math.min(1, Math.max(0, (height - card.getBoundingClientRect().top - 180) / (height * 0.62)));
        const covered = next ? Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - 92) / 640)) : 0;
        card.style.setProperty("--f", (1 - Math.pow(1 - open, 3)).toFixed(3));
        card.style.transform = covered ? `scale(${(1 - covered * 0.07).toFixed(4)})` : "";
      });
    };
    const schedule = () => { frame ||= window.requestAnimationFrame(paint); };
    if (cards.length) {
      paint();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    }

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <>
      <div className="wipe" ref={wipe} aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element -- the source changes with every flight */}
      <img className="fly" ref={fly} alt="" src="/assets/kaka-avatar.webp" />
    </>
  );
}
