"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { prefersReducedMotion } from "@/lib/route-transition";
import { seriesPhases, seriesVideos, shortDate, videoCover, videoSrc, type SeriesVideo } from "@/lib/series";
import { Play } from "./icons";
import { Modal } from "./modal";
import { TransitionLink } from "./transition-link";

function Reel({ video, onOpen }: { video: SeriesVideo; onOpen: () => void }) {
  const preview = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const enter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
    setHovered(true);
    void preview.current?.play().catch(() => {});
  };
  const leave = () => {
    setHovered(false);
    preview.current?.pause();
  };
  // The link goes to the day's own page. A plain click plays the video here instead.
  const open = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    leave();
    onOpen();
  };

  return (
    <Link className={`reel${hovered ? " on" : ""}`} href={`/build-log/${video.slug}`} prefetch={false} onClick={open} onPointerEnter={enter} onPointerLeave={leave} data-rv>
      <span className="pic">
        <Image src={videoCover(video.slug)} alt="" width={560} height={700} sizes="(max-width: 620px) 50vw, 280px" />
        <video ref={preview} src={videoSrc(video.slug)} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <span className="tri"><Play /></span>
      </span>
      <b>{video.title}</b>
      <small>{video.label} · {shortDate(video.date)}</small>
    </Link>
  );
}

function Player({ index, onChange, onClose }: { index: number; onChange: (index: number) => void; onClose: () => void }) {
  const video = seriesVideos[index];
  const step = (by: number) => onChange((index + by + seriesVideos.length) % seriesVideos.length);
  return (
    <Modal label={`${video.label}: ${video.title}`} onClose={onClose}>
      <div className="player">
        <video key={video.slug} src={videoSrc(video.slug)} poster={videoCover(video.slug)} controls playsInline autoPlay />
        <div>
          <p className="player-date">{video.label} · {shortDate(video.date)} 2026</p>
          <h2>{video.title}</h2>
          <p>{video.summary}</p>
          <div className="row">
            <button type="button" className="btn" onClick={() => step(1)}>Next video</button>
            <button type="button" className="btn ghost" onClick={() => step(-1)}>Back one</button>
          </div>
          <p className="player-read"><Link href={`/build-log/${video.slug}`}>Read the {video.label === "Prologue" ? "prologue" : video.label} notes</Link></p>
        </div>
      </div>
    </Modal>
  );
}

export function ReelStrip() {
  const [playing, setPlaying] = useState<number | null>(null);
  return (
    <>
      <div className="strip" tabIndex={0} role="group" aria-label="Build series videos">
        {seriesVideos.map((video, index) => <Reel key={video.slug} video={video} onOpen={() => setPlaying(index)} />)}
      </div>
      {playing !== null && <Player index={playing} onChange={setPlaying} onClose={() => setPlaying(null)} />}
    </>
  );
}

export function SeriesGrid() {
  const [playing, setPlaying] = useState<number | null>(null);
  return (
    <>
      <div className="row up d2 series-actions">
        <button type="button" className="btn" onClick={() => setPlaying(0)}><Play />Start from the beginning</button>
        <TransitionLink className="btn ghost" href="/projects/rooko" app={{ id: "rooko", icon: "/apps/rooko/icon.webp" }}>
          <Image data-icon src="/apps/rooko/icon.webp" alt="" width={28} height={28} />See the finished app
        </TransitionLink>
      </div>
      {seriesPhases.map((phase) => (
        <section className="phase" key={phase.name}>
          <div>
            <h2>{phase.name}</h2>
            <p className="soft">{phase.text}</p>
          </div>
          <div className="pgrid">
            {seriesVideos.map((video, index) => video.phase === phase.name && <Reel key={video.slug} video={video} onOpen={() => setPlaying(index)} />)}
          </div>
        </section>
      ))}
      {playing !== null && <Player index={playing} onChange={setPlaying} onClose={() => setPlaying(null)} />}
    </>
  );
}
