import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Billing, DictEntry, HistoryItem, Settings, State, Txn } from "./types";
import { DEMO_EMAIL, DEMO_NAME, DEMO_PASSWORD, defaultSettings, freshState } from "./seed";
import { DAY, WEEK_MS, uid, weekStartOf } from "./util";

const KEY = "whisperflow-proto-v1";
function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as State;
      s.settings = { ...defaultSettings, ...s.settings };
      return s;
    }
  } catch { /* ignore corrupt storage */ }
  return freshState();
}

export interface Toast { id: string; text: string; kind: "ok" | "warn" | "err" }
interface Ctx {
  s: State;
  toasts: Toast[]; toast: (text: string, kind?: Toast["kind"]) => void;
  login: (email: string, pw: string) => string | null; loginGoogle: () => void; logout: () => void;
  setSettings: (p: Partial<Settings>) => void;
  setOnboarding: (step: number, done?: boolean) => void;
  addDict: (from: string, to: string, note?: string) => void; removeDict: (id: string) => void;
  addSnippet: (cue: string, text: string) => void; removeSnippet: (id: string) => void;
  addHistory: (h: Omit<HistoryItem, "id" | "ts" | "favorite" | "deletedAt"> & { ts?: number }) => void;
  patchHistory: (id: string, p: Partial<HistoryItem>) => void; purgeHistory: (id: string) => void; clearHistory: () => void;
  addUsage: (words: number) => void; setUsage: (words: number) => void; resetWeek: () => void;
  setBilling: (p: Partial<Billing>) => void; addTxn: (t: Omit<Txn, "id" | "ts" | "ref"> & { ref?: string }) => Txn;
  addFeedback: (clipId: string | undefined, reason: string, note: string) => void;
  removeDevice: (id: string) => void; markTour: (k: string) => void;
  setQueue: (q: State["queue"]) => void;
  resetDemo: () => void; patch: (fn: (s: State) => State) => void;
}
const C = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(C);

export function Provider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(load);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; }
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage full or blocked */ }
  }, [s]);

  // apply theme and accessibility flags to the document
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = s.settings.theme;
    el.dataset.large = String(s.settings.largeText);
    el.dataset.contrast = String(s.settings.highContrast);
    el.dataset.motion = s.settings.reduceMotion ? "reduce" : "full";
  }, [s.settings.theme, s.settings.largeText, s.settings.highContrast, s.settings.reduceMotion]);

  // weekly usage reset (Sunday 00:00 Bangladesh time), retention purge, and grace-period expiry
  useEffect(() => {
    const tick = () => setS((p) => {
      let n = p; const now = Date.now();
      const ws = weekStartOf(now);
      if (ws > p.usage.weekStart) n = { ...n, usage: { weekStart: ws, words: 0 } };
      const days = p.settings.retention === "off" ? 0 : +p.settings.retention;
      if (days > 0) {
        const keep = n.history.filter((h) => now - h.ts <= days * DAY || h.favorite);
        if (keep.length !== n.history.length) n = { ...n, history: keep };
      }
      const b = p.billing;
      if (b.status === "past_due" && b.graceEndsAt && now > b.graceEndsAt) n = { ...n, billing: { ...b, plan: "free", status: "none" } };
      if (b.status === "ending" && b.endsAt && now > b.endsAt) n = { ...n, billing: { ...b, plan: "free", status: "none", renewsAt: undefined } };
      return n;
    });
    tick(); const t = setInterval(tick, 60000); return () => clearInterval(t);
  }, []);

  const toast = useCallback((text: string, kind: Toast["kind"] = "ok") => {
    const id = uid("t");
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  }, []);
  const patch = useCallback((fn: (s: State) => State) => setS(fn), []);

  const api = useMemo<Ctx>(() => ({
    s, toasts, toast, patch,
    login: (email, pw) => {
      if (email.trim().toLowerCase() === DEMO_EMAIL && pw === DEMO_PASSWORD) { setS((p) => ({ ...p, user: { email: DEMO_EMAIL, name: DEMO_NAME } })); return null; }
      return "Email or password is not correct. Use the demo credentials shown below the form.";
    },
    loginGoogle: () => setS((p) => ({ ...p, user: { email: DEMO_EMAIL, name: DEMO_NAME } })),
    logout: () => setS((p) => ({ ...p, user: null })),
    setSettings: (pt) => setS((p) => ({ ...p, settings: { ...p.settings, ...pt } })),
    setOnboarding: (step, done) => setS((p) => ({ ...p, onboardingStep: step, onboarded: done ?? p.onboarded })),
    addDict: (from, to, note) => setS((p) => p.dictionary.some((d) => d.from.toLowerCase() === from.toLowerCase()) ? p : ({ ...p, dictionary: [{ id: uid("d"), from, to, note }, ...p.dictionary] })),
    removeDict: (id) => setS((p) => ({ ...p, dictionary: p.dictionary.filter((d) => d.id !== id) })),
    addSnippet: (cue, text) => setS((p) => ({ ...p, snippets: [{ id: uid("s"), cue, text }, ...p.snippets] })),
    removeSnippet: (id) => setS((p) => ({ ...p, snippets: p.snippets.filter((d) => d.id !== id) })),
    addHistory: (h) => setS((p) => p.settings.retention === "off" ? p : ({ ...p, history: [{ ...h, id: uid("h"), ts: h.ts ?? Date.now(), favorite: false }, ...p.history] })),
    patchHistory: (id, pt) => setS((p) => ({ ...p, history: p.history.map((h) => (h.id === id ? { ...h, ...pt } : h)) })),
    purgeHistory: (id) => setS((p) => ({ ...p, history: p.history.filter((h) => h.id !== id) })),
    clearHistory: () => setS((p) => ({ ...p, history: p.history.map((h) => (h.deletedAt ? h : { ...h, deletedAt: Date.now() })) })),
    addUsage: (w) => setS((p) => ({ ...p, usage: { ...p.usage, words: p.usage.words + w } })),
    setUsage: (w) => setS((p) => ({ ...p, usage: { ...p.usage, words: w } })),
    resetWeek: () => setS((p) => ({ ...p, usage: { weekStart: weekStartOf(Date.now()), words: 0 } })),
    setBilling: (pt) => setS((p) => ({ ...p, billing: { ...p.billing, ...pt } })),
    addTxn: (t) => {
      const full: Txn = { ...t, id: uid("txn").toUpperCase(), ts: Date.now(), ref: t.ref ?? "WF" + Math.floor(100000 + Math.random() * 900000) };
      setS((p) => ({ ...p, txns: [full, ...p.txns] })); return full;
    },
    addFeedback: (clipId, reason, note) => setS((p) => ({ ...p, feedback: [{ id: uid("f"), ts: Date.now(), clipId, reason, note }, ...p.feedback] })),
    removeDevice: (id) => setS((p) => ({ ...p, devices: p.devices.filter((d) => d.id !== id) })),
    markTour: (k) => setS((p) => (p.tour[k] ? p : { ...p, tour: { ...p.tour, [k]: true } })),
    setQueue: (q) => setS((p) => ({ ...p, queue: q })),
    resetDemo: () => { setS((p) => ({ ...freshState(), user: p.user, onboarded: true, onboardingStep: 0 })); },
  }), [s, toasts, toast, patch]);
  return <C.Provider value={api}>{children}</C.Provider>;
}
export { WEEK_MS };
export type { DictEntry };
