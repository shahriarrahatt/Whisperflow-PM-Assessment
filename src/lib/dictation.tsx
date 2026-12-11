import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CLIPS, renderOutput, renderRaw } from "./engine";
import { useApp } from "./store";
import type { Clip, Script, Tone } from "./types";
import { FREE_LIMIT, countWords, hash, uid, wait } from "./util";

export type Phase = "idle" | "recording" | "queued" | "processing" | "done";
export interface Source { kind: "sample" | "file" | "mic"; clipId: string; fileName?: string; audioUrl: string }
export interface Result {
  jobId: string; clipId: string; source: Source["kind"]; fileName?: string; script: Script; tone: Tone;
  raw: string; generated: string; text: string; words: number; ms: number[]; inserted: boolean; savedId?: string;
}
interface D {
  phase: Phase; stage: number; revealed: string; result: Result | null; source: Source | null; selected: string;
  limitOpen: boolean; closeLimit: () => void; select: (id: string) => void; setPhase: (p: Phase) => void;
  start: (src: Source) => void; attachFile: (f: File) => void; discard: () => void;
  edit: (t: string) => void; undo: () => void; redo: () => void; canUndo: boolean; canRedo: boolean;
  regen: (script: Script, tone: Tone) => void; markInserted: (savedId?: string) => void; showRaw: boolean; setShowRaw: (b: boolean) => void;
  clip: Clip;
}
const Ctx = createContext<D>(null as unknown as D);
export const useDictation = () => useContext(Ctx);
const STAGES = ["Sending audio", "Speech to text", "Clean-up and style", "Ready"];
export { STAGES };

export function DictationProvider({ children }: { children: ReactNode }) {
  const { s, addUsage, setQueue, toast, markTour } = useApp();
  const [phase, setPhase] = useState<Phase>("idle");
  const [stage, setStage] = useState(0);
  const [revealed, setRevealed] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [source, setSource] = useState<Source | null>(null);
  const [selected, setSelected] = useState(CLIPS[0].id);
  const [limitOpen, setLimitOpen] = useState(false);
  const [showRaw, setShowRaw] = useState(false);
  const undoRef = useRef<string[]>([]); const redoRef = useRef<string[]>([]); const [, bump] = useState(0);
  const token = useRef(0); const busy = useRef(false);
  const live = useRef(s); live.current = s;

  const clip = useMemo(() => CLIPS.find((c) => c.id === selected) ?? CLIPS[0], [selected]);

  const run = useCallback(async (src: Source, jobId: string) => {
    const my = ++token.current; busy.current = true;
    const cur = live.current; const c = CLIPS.find((x) => x.id === src.clipId)!;
    const t0: number[] = [];
    setSource(src); setPhase("processing"); setResult(null); setRevealed(""); setShowRaw(false); setStage(0);
    undoRef.current = []; redoRef.current = [];
    const mark = () => t0.push(performance.now());
    mark(); await wait(450); if (token.current !== my) return;
    setStage(1); mark();
    const raw = renderRaw(c, cur.dictionary); const words = raw.split(" ");
    for (let i = 1; i <= words.length; i++) { setRevealed(words.slice(0, i).join(" ")); await wait(55); if (token.current !== my) return; }
    await wait(150); if (token.current !== my) return;
    setStage(2); mark(); await wait(750); if (token.current !== my) return;
    mark();
    const { script, tone, digits } = cur.settings;
    const generated = renderOutput(c, script, tone, cur.dictionary, digits, cur.user?.name ?? "Demo User");
    const n = countWords(generated);
    const ms = t0.slice(1).map((v, i) => Math.round(v - t0[i]));
    setStage(3); setPhase("done");
    setResult({ jobId, clipId: c.id, source: src.kind, fileName: src.fileName, script, tone, raw, generated, text: generated, words: n, ms, inserted: false });
    addUsage(n); markTour("dictate"); busy.current = false;
  }, [addUsage, markTour]);

  const start = useCallback((src: Source) => {
    const cur = live.current;
    if (cur.billing.plan === "free" && cur.usage.words >= FREE_LIMIT) { setPhase("idle"); setLimitOpen(true); return; }
    const jobId = uid("job");
    if (cur.settings.weakNetwork) {
      setSource(src); setPhase("queued");
      setQueue([...cur.queue, { id: jobId, clipId: src.clipId, fileName: src.fileName, ts: Date.now() }]);
      (window as unknown as { __wfq?: Record<string, Source> }).__wfq = { ...((window as unknown as { __wfq?: Record<string, Source> }).__wfq ?? {}), [jobId]: src };
      toast("Weak connection. Audio is saved on this device and will send when the network is back.", "warn");
      markTour("offline"); return;
    }
    void run(src, jobId);
  }, [run, setQueue, toast, markTour]);

  // flush the offline queue when the network is back
  useEffect(() => {
    if (s.settings.weakNetwork || !s.queue.length || busy.current) return;
    const job = s.queue[0]; const map = (window as unknown as { __wfq?: Record<string, Source> }).__wfq ?? {};
    const src = map[job.id] ?? { kind: "sample" as const, clipId: job.clipId ?? CLIPS[0].id, audioUrl: CLIPS.find((c) => c.id === job.clipId)?.audio ?? CLIPS[0].audio };
    setQueue(s.queue.slice(1)); toast("Network is back. Sending the saved audio.");
    void run(src, job.id);
  }, [s.settings.weakNetwork, s.queue, run, setQueue, toast]);

  const attachFile = useCallback((f: File) => {
    const c = CLIPS[hash(f.name) % CLIPS.length];
    setSelected(c.id);
    start({ kind: "file", clipId: c.id, fileName: f.name, audioUrl: URL.createObjectURL(f) });
  }, [start]);

  const discard = useCallback(() => { token.current++; busy.current = false; setPhase("idle"); setResult(null); setSource(null); setRevealed(""); }, []);
  const edit = useCallback((t: string) => setResult((r) => { if (!r) return r; undoRef.current.push(r.text); redoRef.current = []; bump((x) => x + 1); return { ...r, text: t, words: r.words }; }), []);
  const undo = useCallback(() => setResult((r) => { if (!r || !undoRef.current.length) return r; redoRef.current.push(r.text); const p = undoRef.current.pop()!; bump((x) => x + 1); return { ...r, text: p }; }), []);
  const redo = useCallback(() => setResult((r) => { if (!r || !redoRef.current.length) return r; undoRef.current.push(r.text); const p = redoRef.current.pop()!; bump((x) => x + 1); return { ...r, text: p }; }), []);
  const regen = useCallback((script: Script, tone: Tone) => setResult((r) => {
    if (!r) return r; const c = CLIPS.find((x) => x.id === r.clipId)!; const cur = live.current;
    const g = renderOutput(c, script, tone, cur.dictionary, cur.settings.digits, cur.user?.name ?? "Demo User");
    undoRef.current = [r.text]; redoRef.current = []; bump((x) => x + 1);
    return { ...r, script, tone, generated: g, text: g, raw: renderRaw(c, cur.dictionary), inserted: false };
  }), []);
  const markInserted = useCallback((savedId?: string) => setResult((r) => (r ? { ...r, inserted: true, savedId } : r)), []);

  const v: D = {
    phase, stage, revealed, result, source, selected, limitOpen, closeLimit: () => setLimitOpen(false),
    select: setSelected, setPhase, start, attachFile, discard, edit, undo, redo,
    canUndo: undoRef.current.length > 0, canRedo: redoRef.current.length > 0, regen, markInserted, showRaw, setShowRaw, clip,
  };
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
