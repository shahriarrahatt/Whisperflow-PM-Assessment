import { useEffect, useRef, useState } from "react";
import { hash } from "../lib/util";

const cache = new Map<string, number[]>();
async function peaksFor(url: string, n = 120): Promise<number[]> {
  if (cache.has(url)) return cache.get(url)!;
  try {
    const buf = await (await fetch(url)).arrayBuffer();
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC(); const audio = await ctx.decodeAudioData(buf); ctx.close();
    const d = audio.getChannelData(0); const step = Math.floor(d.length / n); const out: number[] = [];
    for (let i = 0; i < n; i++) { let m = 0; for (let j = 0; j < step; j += 40) m = Math.max(m, Math.abs(d[i * step + j] || 0)); out.push(m); }
    const mx = Math.max(...out, 0.001); const norm = out.map((v) => v / mx); cache.set(url, norm); return norm;
  } catch {
    const seed = hash(url); const out = Array.from({ length: n }, (_, i) => 0.25 + 0.6 * Math.abs(Math.sin((i + seed % 7) * 0.37) * Math.cos(i * 0.11)));
    cache.set(url, out); return out;
  }
}

export function Player({ src, label, onPlayed }: { src: string; label: string; onPlayed?: () => void }) {
  const au = useRef<HTMLAudioElement>(null); const cv = useRef<HTMLCanvasElement>(null);
  const [peaks, setPeaks] = useState<number[]>([]); const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0); const [dur, setDur] = useState(0); const [rate, setRate] = useState(1);
  useEffect(() => { let on = true; setPeaks([]); setT(0); setPlaying(false); peaksFor(src).then((p) => on && setPeaks(p)); return () => { on = false; }; }, [src]);
  useEffect(() => { if (au.current) au.current.playbackRate = rate; }, [rate, src]);
  useEffect(() => {
    const c = cv.current; if (!c) return; const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth, h = c.clientHeight; c.width = w * dpr; c.height = h * dpr;
    const g = c.getContext("2d")!; g.scale(dpr, dpr); g.clearRect(0, 0, w, h);
    const style = getComputedStyle(document.documentElement); const on = style.getPropertyValue("--brand").trim() || "#0b6e8a"; const off = style.getPropertyValue("--line-strong").trim() || "#c7d0d6";
    const n = peaks.length || 1; const bw = w / n; const prog = dur ? t / dur : 0;
    peaks.forEach((p, i) => { const bh = Math.max(3, p * (h - 6)); g.fillStyle = i / n <= prog ? on : off; g.fillRect(i * bw + 1, (h - bh) / 2, Math.max(1, bw - 2), bh); });
  }, [peaks, t, dur]);
  const toggle = () => { const a = au.current; if (!a) return; if (a.paused) { void a.play(); onPlayed?.(); } else a.pause(); };
  const seek = (e: React.MouseEvent<HTMLCanvasElement>) => { const a = au.current; if (!a || !dur) return; const r = e.currentTarget.getBoundingClientRect(); a.currentTime = ((e.clientX - r.left) / r.width) * dur; };
  const f = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`;
  return (
    <div className="player">
      <audio ref={au} src={src} preload="auto" onLoadedMetadata={(e) => setDur(e.currentTarget.duration)} onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { setPlaying(false); setT(0); }} />
      <button className="play-btn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>{playing ? "❚❚" : "▶"}</button>
      <div className="player-mid">
        <div className="player-label">{label}</div>
        <canvas ref={cv} className="wave" onClick={seek} aria-label="Audio waveform, click to seek" />
        <div className="player-time"><span>{f(t)}</span><span>{dur ? f(dur) : ""}</span></div>
      </div>
      <select value={rate} onChange={(e) => setRate(+e.target.value)} aria-label="Playback speed" className="rate"><option value={0.75}>0.75×</option><option value={1}>1×</option><option value={1.25}>1.25×</option><option value={1.5}>1.5×</option></select>
    </div>
  );
}
