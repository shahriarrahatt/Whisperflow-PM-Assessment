import { useEffect, useState } from "react";
import { Modal } from "./ui";
import { APP_LABEL } from "../lib/engine";
import type { AppId } from "../lib/types";
import { wait } from "../lib/util";

type Target = { id: AppId | "admin" | "password"; label: string; note?: string };
export const TARGETS: Target[] = [
  { id: "whatsapp", label: "WhatsApp" }, { id: "slack", label: "Slack" }, { id: "gmail", label: "Gmail" },
  { id: "chatgpt", label: "ChatGPT" }, { id: "messenger", label: "Messenger" }, { id: "notepad", label: "Notepad" },
  { id: "admin", label: "Task Manager (admin mode)", note: "Windows blocks typing into apps running as administrator" },
  { id: "password", label: "Bank login (password field)", note: "We never type into password fields" },
];

export function TargetApp({ text, defaultApp, onClose, onDone }: { text: string; defaultApp: AppId; onClose: () => void; onDone: (app: string, mode: "direct" | "clipboard") => void }) {
  const [t, setT] = useState<Target>(TARGETS.find((x) => x.id === defaultApp) ?? TARGETS[0]);
  const [typed, setTyped] = useState(""); const [state, setState] = useState<"idle" | "typing" | "inserted" | "clipboard" | "blocked">("idle");
  const [fallback, setFallback] = useState(false);
  useEffect(() => { setTyped(""); setState("idle"); setFallback(false); }, [t.id]);
  const run = async () => {
    if (t.id === "password") { setState("blocked"); return; }
    if (t.id === "admin") {
      setState("typing"); await wait(500);
      try { await navigator.clipboard.writeText(text); } catch { /* clipboard may be blocked */ }
      setState("clipboard"); setFallback(true); onDone(t.label, "clipboard"); return;
    }
    setState("typing"); const w = text.split(" ");
    for (let i = 1; i <= w.length; i++) { setTyped(w.slice(0, i).join(" ")); await wait(40); }
    setState("inserted"); onDone(t.label, "direct");
  };
  const name = t.id in APP_LABEL ? APP_LABEL[t.id] : t.label;
  return (
    <Modal title="Insert into an app" onClose={onClose} wide
      footer={<><button className="btn" onClick={onClose}>Close</button><button className="btn primary" onClick={run} disabled={state === "typing"}>{state === "typing" ? "Inserting…" : `Insert into ${name}`}</button></>}>
      <p className="muted">In the real product the text lands at your cursor in whatever app is in front. Pick a window to see what happens, including when an app cannot accept it.</p>
      <div className="targets">{TARGETS.map((x) => <button key={x.id} className={"chip" + (t.id === x.id ? " on" : "")} onClick={() => setT(x)}>{x.label}</button>)}</div>
      <div className={"win " + t.id}>
        <div className="win-bar"><i /><i /><i /><b>{t.label}</b></div>
        <div className="win-body">
          {t.id === "password" ? (<><label>Password</label><div className="pwfield">••••••••••</div></>) :
            t.id === "admin" ? (<div className="muted">Processes · CPU 12% · Memory 48%</div>) :
              (<><div className="bubble in">Hi! Can you send the update?</div><div className="composer">{typed || <span className="muted">Type a message…</span>}{state === "typing" && <span className="caret" />}</div></>)}
        </div>
      </div>
      {state === "inserted" && <div className="note ok">✓ Inserted directly at the cursor.</div>}
      {state === "clipboard" && <div className="note warn">This app blocks typing from other programs. The text is on your clipboard. Press Ctrl+V to paste. <button className="btn sm" onClick={() => navigator.clipboard?.writeText(text)}>Copy again</button></div>}
      {state === "blocked" && <div className="note err">Blocked on purpose. Passwords are never dictated. Nothing was typed or stored.</div>}
      {fallback && <small className="muted">Fallback chain used: direct insert failed, clipboard paste offered, then a copy popup.</small>}
    </Modal>
  );
}
