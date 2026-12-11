import { useCallback, useEffect, useRef, useState } from "react";

/** Real microphone level if the user allows it; otherwise a simulated level so the demo still works. */
export function useMic() {
  const [level, setLevel] = useState(0); const [mode, setMode] = useState<"off" | "live" | "simulated">("off");
  const stream = useRef<MediaStream | null>(null); const raf = useRef(0); const ctx = useRef<AudioContext | null>(null);
  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current); stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null;
    ctx.current?.close().catch(() => undefined); ctx.current = null; setLevel(0); setMode("off");
  }, []);
  const start = useCallback(async () => {
    stop();
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true }); stream.current = st;
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const c = new AC(); ctx.current = c; const an = c.createAnalyser(); an.fftSize = 512; c.createMediaStreamSource(st).connect(an);
      const buf = new Uint8Array(an.fftSize); setMode("live");
      const loop = () => { an.getByteTimeDomainData(buf); let m = 0; for (const b of buf) m = Math.max(m, Math.abs(b - 128)); setLevel(Math.min(1, m / 60)); raf.current = requestAnimationFrame(loop); };
      loop(); return true;
    } catch {
      setMode("simulated"); const t0 = performance.now();
      const loop = () => { const t = (performance.now() - t0) / 1000; setLevel(0.35 + 0.3 * Math.abs(Math.sin(t * 5.3)) * Math.abs(Math.cos(t * 1.7))); raf.current = requestAnimationFrame(loop); };
      loop(); return false;
    }
  }, [stop]);
  useEffect(() => stop, [stop]);
  return { level, mode, start, stop };
}
