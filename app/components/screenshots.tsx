"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/route-transition";
import { ArrowLeft, ArrowRight } from "./icons";
import { Modal } from "./modal";

export function Screenshots({ name, shots }: { name: string; shots: string[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const alt = (index: number) => `${name} screenshot ${index + 1} of ${shots.length}`;
  const scroll = (left: number) => row.current?.scrollBy({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  const step = (by: number) => setOpen((index) => ((index ?? 0) + by + shots.length) % shots.length);

  return (
    <section className="screens" id="screens" aria-labelledby="screens-title">
      <div className="wrap screens-head">
        <h2 className="big h2" id="screens-title" data-rv>The screens</h2>
        <div className="row">
          <button type="button" className="arr" onClick={() => scroll(-600)} aria-label="Scroll screenshots left"><ArrowLeft size={22} /></button>
          <button type="button" className="arr" onClick={() => scroll(600)} aria-label="Scroll screenshots right"><ArrowRight size={22} /></button>
        </div>
      </div>
      <div className="shots" ref={row}>
        {shots.map((src, index) => (
          <button type="button" className="shot" key={src} onClick={() => setOpen(index)} data-rv>
            <Image src={src} alt={alt(index)} width={540} height={960} sizes="282px" />
          </button>
        ))}
      </div>
      {open !== null && (
        <Modal label={alt(open)} onClose={() => setOpen(null)}>
          <div className="zoom">
            <button type="button" className="arr l" onClick={() => step(-1)} aria-label="Previous screenshot"><ArrowLeft size={22} /></button>
            <Image src={shots[open]} alt={alt(open)} width={540} height={960} unoptimized />
            <button type="button" className="arr r" onClick={() => step(1)} aria-label="Next screenshot"><ArrowRight size={22} /></button>
          </div>
        </Modal>
      )}
    </section>
  );
}
