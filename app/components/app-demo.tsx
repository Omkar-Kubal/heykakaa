"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { AppId } from "@/lib/android-apps";
import { prefersReducedMotion } from "@/lib/route-transition";
import { Check } from "./icons";

const messages = [
  { text: "Rs.249.00 debited from A/c XX1234 via UPI to CORNER CAFE. Ref 4021", merchant: "Corner Café", kind: "Food · UPI", amount: 249 },
  { text: "Rs.86.00 debited from A/c XX1234 via UPI to CITY METRO. Ref 4022", merchant: "City Metro", kind: "Transport · UPI", amount: 86 },
  { text: "Rs.1,250.00 spent on card XX5678 at FRESHMART", merchant: "FreshMart", kind: "Groceries · Debit card", amount: 1250 },
];

function SpendDemo() {
  const [sent, setSent] = useState(0);
  const [shown, setShown] = useState(0);
  const total = messages.slice(0, sent).reduce((sum, message) => sum + message.amount, 0);

  useEffect(() => {
    if (total === 0 || prefersReducedMotion()) {
      setShown(total);
      return;
    }
    let frame = 0;
    let from: number | undefined;
    const started = performance.now() + 450;
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - started) / 480));
      setShown((current) => {
        from ??= current;
        return Math.round(from + (total - from) * (1 - Math.pow(1 - progress, 3)));
      });
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [total]);

  return (
    <div className="demo">
      <div className="cap"><span>Spent today</span><span>Sample data</span></div>
      <div className="sum">₹{shown.toLocaleString("en-IN")}</div>
      <div className="pair" aria-live="polite">
        {messages.slice(0, sent).slice(-2).map((message) => (
          <div className="pair" key={message.text}>
            <div className="sms pop">{message.text}</div>
            <div className="exp pop"><span>{message.merchant}<small>{message.kind}</small></span><span>₹{message.amount.toLocaleString("en-IN")}</span></div>
          </div>
        ))}
      </div>
      {sent === 0 && <p className="demo-intro">Pretend you just paid for coffee. Your bank sends the SMS.</p>}
      <div className="act">
        <button type="button" onClick={() => setSent((sent + 1) % (messages.length + 1))}>
          {sent === 0 ? "Send the bank SMS" : sent < messages.length ? "Spend again" : "Start over"}
        </button>
      </div>
    </div>
  );
}

const tasks = [["07:00", "Morning run"], ["09:10", "Water the plants"], ["11:00", "Send the invoice"], ["13:00", "Call Mum"]] as const;

function TasksDemo() {
  const [done, setDone] = useState([true, false, false, false]);
  const [printed, setPrinted] = useState(false);
  const count = done.filter(Boolean).length;

  return (
    <div className="demo">
      <div className="cap"><span>Today</span><span>{count} of 4 done</span></div>
      <div>
        {tasks.map(([, name], index) => (
          <button type="button" key={name} className={`tk${done[index] ? " on" : ""}`} aria-pressed={done[index]} onClick={() => setDone(done.map((value, i) => i === index ? !value : value))}>
            <i><Check size={14} width={4} /></i><span>{name}</span>
          </button>
        ))}
      </div>
      <div className="slot" />
      <div className="rclip">
        <div className={`rcpt${printed ? "" : " off"}`} aria-hidden={!printed}>
          <b>SYNCTASKS</b>
          {tasks.map(([time, name], index) => done[index] && <div key={name}><span>{time}</span><span>{name}</span></div>)}
          <div className="rtotal"><span>TOTAL</span><span>{count} DONE</span></div>
          <div className="bars" />
        </div>
      </div>
      <div className="act"><button type="button" onClick={() => setPrinted(!printed)}>{printed ? "Tear it off" : "Print my receipt"}</button></div>
    </div>
  );
}

const moods = ["bright", "locked in", "glazed", "drifting", "in a spiral"];

function RookoDemo() {
  const demo = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(34);
  const mood = Math.min(4, Math.floor(count / 50));

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const move = (event: globalThis.PointerEvent) => {
      const element = demo.current;
      if (!element) return;
      const box = element.getBoundingClientRect();
      const x = (event.clientX - box.left - box.width / 2) / (window.innerWidth / 5);
      const y = (event.clientY - box.top - box.height / 2) / 420;
      const length = Math.max(1, Math.hypot(x, y));
      element.style.setProperty("--ex", (x / length).toFixed(3));
      element.style.setProperty("--ey", (y / length).toFixed(3));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const eye = <div className="eye"><div className="pup" /><div className="lid" /></div>;
  return (
    <div className="demo" ref={demo}>
      <div className="cap"><span>Reels and Shorts today</span><span>Rook is {moods[mood]}</span></div>
      <div className={`eyesx m${mood}`} role="img" aria-label="Rook’s eyes">{eye}{eye}</div>
      <div className="sum rook-count">{count}</div>
      <label className="rook-range"><span>Drag to scroll through your day</span><input type="range" min={0} max={250} value={count} onChange={(event) => setCount(Number(event.target.value))} /></label>
      <div className="act"><button type="button" onClick={() => setCount(Math.min(250, count + 1))}>Just one more</button></div>
    </div>
  );
}

const nags = [
  { time: "7:00", say: "Bins, please.", bird: "calm", note: "Go on, swipe. See what happens." },
  { time: "7:05", say: "The bins. Again.", bird: "annoyed", note: "It came back. It always comes back." },
  { time: "7:10", say: "BINS. NOW.", bird: "furious", note: "You know there is only one way out." },
];

function NagDemo() {
  const [level, setLevel] = useState(0);
  const [reps, setReps] = useState(0);
  const quiet = reps >= 5;
  const nag = nags[level];
  const push = () => {
    if (quiet) setLevel(0);
    setReps(quiet ? 0 : reps + 1);
  };

  return (
    <div className="demo">
      <div className="cap"><span>Reminder: take out the bins</span><span>{nag.time}</span></div>
      <div className={`alarm ${quiet ? "ok" : `a${level}`}`} aria-live="polite">
        <b>{quiet ? "Fine. Accepted." : nag.say}</b>
        <Image className={!quiet && level === 2 ? "shake" : undefined} src={`/apps/nagbird/${quiet ? "calm" : nag.bird}.svg`} alt="" width={132} height={132} unoptimized />
      </div>
      <div>
        <p className="reps-title">Proof: 5 push-ups</p>
        <div className="reps">{[0, 1, 2, 3, 4].map((rep) => <i key={rep} className={rep < reps ? "on" : undefined} />)}</div>
      </div>
      <p className="nag-note">{quiet ? "Quiet, until tomorrow." : nag.note}</p>
      <div className="act">
        <button type="button" onClick={push}>{quiet ? "Ring again" : "Do a push-up"}</button>
        {!quiet && <button type="button" className="alt2" onClick={() => setLevel(Math.min(2, level + 1))}>Swipe it away</button>}
      </div>
    </div>
  );
}

function DogDemo() {
  const [minutes, setMinutes] = useState(25);
  const [running, setRunning] = useState(false);
  const [bones, setBones] = useState(0);
  const finished = minutes === 0;

  useEffect(() => {
    if (!running) return;
    if (minutes === 0) {
      setRunning(false);
      setBones((earned) => earned + 25);
      return;
    }
    const timer = window.setTimeout(() => setMinutes(minutes - 1), 240);
    return () => window.clearTimeout(timer);
  }, [running, minutes]);

  const toggle = () => {
    setMinutes(25);
    setRunning(!running);
  };

  return (
    <div className={`demo${running ? " dim" : ""}`}>
      <div className="cap"><span>{running ? "Focusing, sped up for you" : finished ? "Good dog. Good you." : "Ready when you are"}</span><span>{bones} bones</span></div>
      <div className="room">
        <div className="clock">{String(minutes).padStart(2, "0")}:00</div>
        <div className="couch">
          <Image src="/apps/dog-on-couch/chair.webp" alt="A mustard armchair beside a plant" width={792} height={684} sizes="340px" />
          <div className={`pup2${running || finished ? "" : " away"}`}><Image className={running ? "breathe" : undefined} src="/apps/dog-on-couch/nap.webp" alt="" width={792} height={684} sizes="340px" /></div>
          {running && <><span className="zz" aria-hidden="true">z</span><span className="zz z2" aria-hidden="true">z</span></>}
        </div>
      </div>
      <div className="act act-mid"><button type="button" onClick={toggle}>{running ? "Cancel" : finished ? "Go again" : "Start"}</button></div>
    </div>
  );
}

function RockDemo() {
  const yard = useRef<HTMLDivElement>(null);
  const rock = useRef<HTMLButtonElement>(null);
  const band = useRef<SVGPathElement>(null);
  const distance = useRef<HTMLDivElement>(null);
  const pull = useRef<{ x: number; y: number; dx: number; dy: number } | null>(null);
  const rolling = useRef(false);
  const cleanup = useRef<() => void>(() => {});
  const [best, setBest] = useState(0);

  useEffect(() => () => cleanup.current(), []);

  const drawBand = (dx: number, dy: number) => {
    const { clientWidth: width = 0, clientHeight: height = 0 } = yard.current ?? {};
    const x = width * 0.23 + 8;
    const y = height - 140;
    band.current?.setAttribute("d", dx || dy ? `M${x} ${y} L${width * 0.09 + 20 + dx} ${height - 104 + dy} L${x} ${y + 44}` : "");
  };

  const launch = (power: number, dx = -60, dy = 10) => {
    const field = yard.current;
    const ball = rock.current;
    const label = distance.current;
    if (rolling.current || !field || !ball || !label) return;
    const metres = Math.round(90 + power * 1210 + Math.random() * 60);
    if (prefersReducedMotion()) {
      label.textContent = `${metres} m`;
      setBest((value) => Math.max(value, metres));
      return;
    }

    rolling.current = true;
    const width = field.clientWidth;
    const far = width * (0.35 + power * 0.75);
    const duration = 1500;
    const crates = Array.from(field.querySelectorAll<HTMLElement>("[data-hit]"));
    ball.animate([
      { transform: `translate(${dx}px,${dy}px)` },
      { transform: `translate(${far * 0.3}px,-46px)`, offset: 0.22 },
      { transform: `translate(${far * 0.5}px,0)`, offset: 0.4 },
      { transform: `translate(${far}px,0)` },
    ], { duration, easing: "cubic-bezier(.2,.6,.5,1)", fill: "forwards" });
    ball.firstElementChild?.animate([{ transform: "rotate(0)" }, { transform: `rotate(${360 + power * 900}deg)` }], { duration, easing: "ease-out" });
    crates.forEach((crate, index) => {
      const at = (crate.offsetLeft - width * 0.09 - 80) / far;
      if (at > 1) return;
      crate.animate([
        { transform: "none", opacity: 1 },
        { transform: `translate(${60 + index * 34}px,${-120 - index * 26}px) rotate(${200 + index * 90}deg)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${120 + index * 40}px,60px) rotate(420deg)`, opacity: 0 },
      ], { duration: 800, delay: Math.max(0, at) * duration * 0.62, easing: "ease-out", fill: "forwards" });
    });
    field.querySelector("[data-coin]")?.animate([
      { opacity: 0, transform: "translateY(60px) scale(.4)" },
      { opacity: 1, transform: "none", offset: 0.4 },
      { opacity: 0, transform: "translateY(-60px)" },
    ], { duration: 900, delay: 620 });

    let frame = 0;
    const started = performance.now();
    const count = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - started) / duration));
      label.textContent = `${Math.round(metres * (1 - Math.pow(1 - progress, 2)))} m`;
      if (progress < 1) frame = requestAnimationFrame(count);
    };
    frame = requestAnimationFrame(count);
    const reset = window.setTimeout(() => {
      [ball, ...crates].forEach((element) => {
        element.getAnimations().forEach((animation) => animation.cancel());
        element.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "none" }], { duration: 340, easing: "cubic-bezier(.3,1.6,.5,1)" });
      });
      rolling.current = false;
      setBest((value) => Math.max(value, metres));
    }, 2300);
    cleanup.current = () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(reset);
    };
  };

  const grab = (event: PointerEvent<HTMLButtonElement>) => {
    if (rolling.current) return;
    pull.current = { x: event.clientX, y: event.clientY, dx: 0, dy: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const drag = (event: PointerEvent<HTMLButtonElement>) => {
    const start = pull.current;
    if (!start) return;
    start.dx = Math.max(-90, Math.min(10, event.clientX - start.x));
    start.dy = Math.max(-40, Math.min(34, event.clientY - start.y));
    event.currentTarget.style.transform = `translate(${start.dx}px,${start.dy}px)`;
    drawBand(start.dx, start.dy);
  };
  const release = (event: PointerEvent<HTMLButtonElement>, shoot: boolean) => {
    const start = pull.current;
    if (!start) return;
    pull.current = null;
    drawBand(0, 0);
    event.currentTarget.style.transform = "";
    if (!shoot) return;
    const power = Math.min(1, Math.hypot(start.dx, start.dy) / 90);
    if (power < 0.12) launch(0.55);
    else launch(power, start.dx, start.dy);
  };

  const crate = "/apps/hard-as-rock/crate.webp";
  return (
    <div className="demo">
      <div className="cap"><span>Drag the rock back, then let go</span><span>Best {best} m</span></div>
      <div className="yard" ref={yard}>
        <div className="dist" ref={distance}>0 m</div>
        <div className="post" />
        <svg className="band" aria-hidden="true"><path ref={band} fill="none" stroke="#18A9A0" strokeWidth="9" strokeLinecap="round" /></svg>
        <Image className="crate c0" data-hit src={crate} alt="" width={74} height={74} />
        <Image className="crate c1" data-hit src={crate} alt="" width={74} height={74} />
        <Image className="crate c2" data-hit src={crate} alt="" width={74} height={74} />
        <Image className="crate c3" data-hit src="/apps/hard-as-rock/barricade.webp" alt="" width={110} height={110} />
        <Image className="coin" data-coin src="/apps/hard-as-rock/coin.webp" alt="" width={44} height={44} />
        <button type="button" className="rockb" ref={rock} aria-label="Launch the rock" onPointerDown={grab} onPointerMove={drag} onPointerUp={(event) => release(event, true)} onPointerCancel={(event) => release(event, false)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); launch(0.9); } }}>
          <Image src="/apps/hard-as-rock/rock.webp" alt="" width={104} height={104} draggable={false} />
        </button>
      </div>
      <div className="act"><button type="button" onClick={() => launch(0.9)}>Launch it for me</button></div>
    </div>
  );
}

/* Not released yet, so there is nothing to try: show the store banner. */
function SlotDemo() {
  return (
    <div className="demo banner">
      <Image src="/apps/dayslotter/banner.webp" alt="Dayslotter: see your free time, then fill it" width={1024} height={500} sizes="(max-width: 900px) 100vw, 600px" priority />
    </div>
  );
}

const demos: Record<AppId, () => React.JSX.Element> = { spend: SpendDemo, tasks: TasksDemo, rooko: RookoDemo, nag: NagDemo, dog: DogDemo, rock: RockDemo, slot: SlotDemo };

export function AppDemo({ id }: { id: AppId }) {
  const Demo = demos[id];
  return <Demo />;
}
