import { useEffect, useRef, useState, type ReactNode } from "react";

export function Modal({ title, onClose, children, wide, footer }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean; footer?: ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={"modal" + (wide ? " wide" : "")} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head"><h3>{title}</h3><button className="icon-btn" onClick={onClose} aria-label="Close">✕</button></div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}
export function Switch({ on, onChange, label, hint }: { on: boolean; onChange: (b: boolean) => void; label: string; hint?: string }) {
  return (
    <label className="row switch-row">
      <span><b>{label}</b>{hint && <small className="muted block">{hint}</small>}</span>
      <button role="switch" aria-checked={on} className={"switch" + (on ? " on" : "")} onClick={() => onChange(!on)}><i /></button>
    </label>
  );
}
export function Seg<T extends string>({ value, options, onChange, label }: { value: T; options: [T, string][]; onChange: (v: T) => void; label?: string }) {
  return (
    <div className="seg" role="radiogroup" aria-label={label}>
      {options.map(([v, l]) => (
        <button key={v} role="radio" aria-checked={value === v} className={value === v ? "on" : ""} onClick={() => onChange(v)}>{l}</button>
      ))}
    </div>
  );
}
export const Badge = ({ kind = "gray", children }: { kind?: "gray" | "green" | "amber" | "red" | "blue"; children: ReactNode }) => <span className={"badge " + kind}>{children}</span>;
export function Card({ title, sub, right, children, className = "" }: { title?: ReactNode; sub?: ReactNode; right?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={"card " + className}>
      {(title || right) && <header className="card-head"><div>{title && <h3>{title}</h3>}{sub && <p className="muted">{sub}</p>}</div>{right}</header>}
      {children}
    </section>
  );
}
export function Empty({ icon = "🗂", title, text, action }: { icon?: string; title: string; text: string; action?: ReactNode }) {
  return <div className="empty"><div className="empty-ic">{icon}</div><h4>{title}</h4><p className="muted">{text}</p>{action}</div>;
}
export function Copyable({ text, label = "Copy", onDone }: { text: string; label?: string; onDone?: () => void }) {
  const [ok, setOk] = useState(false);
  return (
    <button className="btn sm" onClick={async () => {
      try { await navigator.clipboard.writeText(text); } catch { /* clipboard may be blocked */ }
      setOk(true); onDone?.(); setTimeout(() => setOk(false), 1400);
    }}>{ok ? "Copied ✓" : label}</button>
  );
}
export function useInterval(fn: () => void, ms: number | null) {
  const f = useRef(fn); f.current = fn;
  useEffect(() => { if (ms == null) return; const t = setInterval(() => f.current(), ms); return () => clearInterval(t); }, [ms]);
}
