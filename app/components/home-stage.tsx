"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { androidApps } from "@/lib/android-apps";
import { prefersReducedMotion } from "@/lib/route-transition";
import { TransitionLink } from "./transition-link";

/** Kaka waving, with the app icons drifting against the pointer. */
export function HomeStage() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const move = (event: globalThis.PointerEvent) => {
      const element = stage.current;
      if (!element) return;
      const box = element.getBoundingClientRect();
      const clamp = (value: number) => Math.max(-1, Math.min(1, value)).toFixed(3);
      element.style.setProperty("--mx", clamp((event.clientX - box.left - box.width / 2) / (window.innerWidth / 2)));
      element.style.setProperty("--my", clamp((event.clientY - box.top - box.height / 2) / 420));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="stage" ref={stage}>
      <svg className="kaka" viewBox="0 0 300 900" role="img" aria-label="Kaka, waving">
        <ellipse cx="150" cy="872" rx="122" ry="14" fill="#000" opacity=".12" />
        <g stroke="#111" strokeWidth="6" strokeLinejoin="round"><path d="M95 470 L153 470 L147 842 L108 842 Z" fill="#fff" /><path d="M147 470 L205 470 L193 842 L153 842 Z" fill="#fff" /></g>
        <ellipse cx="120" cy="850" rx="36" ry="16" fill="#111" /><ellipse cx="182" cy="850" rx="36" ry="16" fill="#111" />
        <path d="M68 252 Q68 204 118 200 L182 200 Q232 204 232 252 L234 482 L66 482 Z" fill="#111" />
        <g className="wave"><path d="M82 240 L44 150 L50 76" stroke="#111" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx="50" cy="62" r="22" fill="#fff" stroke="#111" strokeWidth="5" /></g>
        <path d="M222 246 L236 420" stroke="#111" strokeWidth="44" strokeLinecap="round" fill="none" />
        <g transform="rotate(8 240 430)" stroke="#111" strokeWidth="5"><rect x="216" y="392" width="46" height="80" rx="9" fill="#fff" /></g>
        <circle cx="238" cy="436" r="17" fill="#fff" stroke="#111" strokeWidth="5" />
        <g stroke="#111" strokeWidth="5"><rect x="135" y="176" width="30" height="34" fill="#fff" /><circle cx="150" cy="120" r="62" fill="#fff" strokeWidth="6" /></g>
        <path d="M86 124 Q80 48 150 50 Q220 48 214 122 Q202 86 150 84 Q100 86 86 124 Z" fill="#111" />
        <g className="eyes"><circle cx="130" cy="128" r="5.5" fill="#111" /><circle cx="170" cy="128" r="5.5" fill="#111" /></g>
        <path d="M128 148 Q150 172 172 148" stroke="#111" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
      {androidApps.map((app, index) => (
        <TransitionLink key={app.id} className={`orb o${index}${app.playUrl ? "" : " soon"}`} href={`/projects/${app.slug}`} app={app}>
          <Image className="icon" data-icon src={app.icon} alt="" width={136} height={136} priority />
          <span>{app.playUrl ? app.name : "Soon"}</span>
        </TransitionLink>
      ))}
    </div>
  );
}
