import { useEffect, useRef, useState } from "react";
import { useApp } from "../lib/store";
import { useDictation, STAGES } from "../lib/dictation";
import { APP_LABEL, CLIPS, lowConfidence } from "../lib/engine";
import { Player } from "../components/Player";
import { useMic } from "../components/useMic";
import { TargetApp } from "../components/TargetApp";
import { Badge, Card, Copyable, Modal, Seg } from "../components/ui";
import type { Script, Tone } from "../lib/types";
import { countWords, uid } from "../lib/util";
import { go } from "../lib/route";

const REASONS = ["Wrong word", "Wrong script", "Missing punctuation", "Tone is off", "Other"];

export function Dictate() {
  const d = useDictation(); const { s, setSettings, patch, patchHistory, addDict, toast, addFeedback, markTour } = useApp();
  const mic = useMic(); const fileRef = useRef<HTMLInputElement>(null);
  const [target, setTarget] = useState(false); const [report, setReport] = useState(false);
  const [reason, setReason] = useState(REASONS[0]); const [note, setNote] = useState("");
  const [held, setHeld] = useState(false); const heldAt = useRef(0);
  const r = d.result; const clip = d.clip;

  // auto-save to history when a result arrives
  const savedFor = useRef("");
  useEffect(() => {
    if (!r || savedFor.current === r.jobId) return; savedFor.current = r.jobId;
    const id = uid("h"); d.markInserted(id);
    patch((p) => p.settings.retention === "off" ? p : ({ ...p, history: [{ id, ts: Date.now(), clipId: r.clipId, fileName: r.fileName, app: clip.app, script: r.script, tone: r.tone, raw: r.raw, text: r.text, words: r.words, favorite: false, source: r.source }, ...p.history] }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [r?.jobId]);
  useEffect(() => { if (r?.savedId) patchHistory(r.savedId, { text: r.text }); /* eslint-disable-next-line */ }, [r?.text]);

  // hold-to-talk with the chosen hotkey (or the on-screen button)
  const begin = async () => { if (d.phase === "recording" || d.phase === "processing") return; heldAt.current = Date.now(); setHeld(true); d.setPhase("recording"); await mic.start(); };
  const end = () => {
    if (d.phase !== "recording" && !held) return; setHeld(false); mic.stop();
    if (Date.now() - heldAt.current < 500) { d.setPhase("idle"); toast("Too short. Hold the key while you speak.", "warn"); return; }
    d.start({ kind: "mic", clipId: d.selected, audioUrl: clip.audio });
  };
  const hk = useRef({ begin, end }); hk.current = { begin, end };
  useEffect(() => {
    const isHot = (e: KeyboardEvent) => e.code === s.settings.hotkey || e.key === s.settings.hotkey;
    const typing = () => ["TEXTAREA", "INPUT", "SELECT"].includes((document.activeElement?.tagName ?? ""));
    const kd = (e: KeyboardEvent) => { if (isHot(e) && !e.repeat && !typing()) { e.preventDefault(); void hk.current.begin(); } };
    const ku = (e: KeyboardEvent) => { if (isHot(e)) { e.preventDefault(); hk.current.end(); } };
    window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
    return () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); };
  }, [s.settings.hotkey]);

  const low = r ? lowConfidence(clip, s.dictionary) : [];
  const total = r ? r.ms.reduce((a, b) => a + b, 0) : 0;
  const words = r ? countWords(r.text) : 0;
  const waiting = d.phase === "queued";

  return (
    <div className="dictate">
      <div className="page-head"><div><h1>Dictate</h1><p className="muted">Play a sample, attach an audio file, or hold <kbd>{s.settings.hotkey}</kbd> (or the button) to talk.</p></div></div>
      <div className="cols">
        <div className="col-left">
          <Card title="Sample audio" sub="Synthetic voices, no real person" >
            <div className="clip-list" role="listbox" aria-label="Sample clips">
              {CLIPS.map((c) => (
                <button key={c.id} role="option" aria-selected={d.selected === c.id} className={"clip" + (d.selected === c.id ? " on" : "")} onClick={() => d.select(c.id)}>
                  <b>{c.title}</b><small className="muted">{c.use} · {APP_LABEL[c.app]} · {c.duration.toFixed(0)}s</small>
                </button>
              ))}
            </div>
            <input ref={fileRef} type="file" accept="audio/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) d.attachFile(f); e.target.value = ""; }} />
            <button className="btn block-btn" onClick={() => fileRef.current?.click()}>📎 Attach your own audio file</button>
            <small className="muted block">Any file works. The prototype matches it to the closest sample transcript.</small>
          </Card>
        </div>
        <div className="col-main">
          <Card className="stage">
            <Player src={d.source?.audioUrl ?? clip.audio} label={d.source?.fileName ?? clip.title} onPlayed={() => markTour("play")} />
            <div className="row gap wrap actions">
              <button className="btn primary big" disabled={d.phase === "processing" || waiting} onClick={() => d.start({ kind: "sample", clipId: clip.id, audioUrl: clip.audio })}>▶ Transcribe this clip</button>
              <button className={"btn big hold" + (held ? " rec" : "")} onMouseDown={begin} onMouseUp={end} onMouseLeave={() => held && end()} onTouchStart={begin} onTouchEnd={end}>
                🎙 {held ? "Listening… release to finish" : `Hold to talk (${s.settings.hotkey})`}
              </button>
              <button className={"btn sm" + (s.settings.weakNetwork ? " warn-on" : "")} onClick={() => { setSettings({ weakNetwork: !s.settings.weakNetwork }); markTour("offline"); }}>{s.settings.weakNetwork ? "📶 Weak network: on" : "Simulate weak network"}</button>
            </div>
            {d.phase === "recording" && <div className="rec-live"><div className="meter big"><i style={{ width: Math.round(mic.level * 100) + "%" }} /></div><small className="muted">{mic.mode === "live" ? "Hearing your microphone. In this prototype your voice is not sent anywhere; the selected sample is transcribed." : "Simulated input (no microphone access). The selected sample is transcribed."}</small></div>}
            {waiting && <div className="note warn">⏳ Waiting for network. Your audio is saved on this device and will be sent automatically. <button className="btn sm" onClick={() => setSettings({ weakNetwork: false })}>Reconnect now</button></div>}
            {d.phase === "processing" && (
              <div className="pipe">
                <ol className="stages">{STAGES.map((x, i) => <li key={x} className={i < d.stage ? "done" : i === d.stage ? "now" : ""}><i>{i < d.stage ? "✓" : i + 1}</i>{x}</li>)}</ol>
                <div className="live-raw" aria-live="polite"><small className="muted">Hearing…</small><p className="bn">{d.revealed || "…"}<span className="caret" /></p></div>
              </div>
            )}
            {d.phase === "idle" && !r && <div className="hint">Pick a clip on the left and press <b>Transcribe this clip</b>. Try changing script and tone afterwards.</div>}
          </Card>

          {r && d.phase === "done" && (
            <Card title="Your text" right={<div className="row gap"><Badge kind="blue">{words} words</Badge><Badge kind="gray">Simulated {(total / 1000).toFixed(1)}s</Badge></div>}>
              <div className="ctrl">
                <div><small className="muted">Script</small><Seg<Script> value={r.script} options={[["mixed", "বাংলা + English"], ["roman", "Roman"], ["english", "English"]]} onChange={(v) => { d.regen(v, r.tone); setSettings({ script: v }); }} label="Script" /></div>
                <div><small className="muted">Tone</small><Seg<Tone> value={r.tone} options={[["casual", "Casual"], ["professional", "Professional"], ["short", "Short"]]} onChange={(v) => { d.regen(r.script, v); setSettings({ tone: v }); }} label="Tone" /></div>
              </div>
              <div className="rawrow"><button className="link" onClick={() => d.setShowRaw(!d.showRaw)}>{d.showRaw ? "Hide" : "Show"} what you said (raw)</button>{d.showRaw && <><div className="raw bn">{r.raw}</div><button className="btn sm" onClick={() => { d.edit(r.raw); toast("Using the original words"); }}>Keep original</button></>}</div>
              <textarea className="editor bn" value={r.text} onChange={(e) => d.edit(e.target.value)} rows={6} aria-label="Edit the transcribed text" onFocus={() => markTour("edit")} />
              <div className="row between wrap">
                <div className="row gap"><button className="btn sm" onClick={d.undo} disabled={!d.canUndo}>↶ Undo</button><button className="btn sm" onClick={d.redo} disabled={!d.canRedo}>↷ Redo</button>
                  <button className="btn sm" onClick={() => { d.edit(r.text + "\n" + s.snippets[0].text); toast(`Snippet “${s.snippets[0].cue}” added`); }}>＋ Say a snippet</button></div>
                <small className="muted">Edits are free. Usage counts the words produced, not your edits.</small>
              </div>
              {low.length > 0 && (
                <div className="lowconf">
                  <b>Unsure about {low.length === 1 ? "a word" : "some words"}</b>
                  {low.map(({ id, term }) => (
                    <div key={id} className="lc-row"><span>Heard “{term.wrong}”. Did you mean:</span>
                      {[term.right, ...term.alts].map((a) => <button key={a} className="chip" onClick={() => { addDict(term.wrong, a, "Added from a correction"); toast(`Remembered “${a}”. Future dictations will use it.`); markTour("dictionary"); setTimeout(() => d.regen(r.script, r.tone), 50); }}>{a}</button>)}
                    </div>
                  ))}
                  <small className="muted">Choosing a word adds it to your Dictionary.</small>
                </div>
              )}
              <div className="row gap wrap foot-actions">
                <button className="btn primary" onClick={() => { markTour("insert"); if (s.settings.reviewBeforeInsert) toast("Review mode is on, check the text first", "warn"); setTarget(true); }}>Insert into an app…</button>
                <Copyable text={r.text} label="Copy" onDone={() => markTour("copy")} />
                <Copyable text={r.text.replace(/\n/g, " ")} label="Copy as one line" />
                <Copyable text={r.text.replace(/^•\s?/gm, "- ")} label="Copy as Markdown" />
                <button className="btn" onClick={() => setReport(true)}>👎 Report a problem</button>
                <button className="btn" onClick={() => { d.discard(); }}>Discard</button>
                <button className="link" onClick={() => go("history")}>Saved to History →</button>
              </div>
            </Card>
          )}
        </div>
      </div>
      {target && r && <TargetApp text={r.text} defaultApp={clip.app} onClose={() => setTarget(false)} onDone={(app, mode) => toast(mode === "direct" ? `Inserted into ${app}` : `Copied for ${app}, paste with Ctrl+V`, mode === "direct" ? "ok" : "warn")} />}
      {report && (
        <Modal title="What went wrong?" onClose={() => setReport(false)} footer={<><button className="btn" onClick={() => setReport(false)}>Cancel</button><button className="btn primary" onClick={() => { addFeedback(r?.clipId, reason, note); setReport(false); setNote(""); toast("Thanks. We use this to improve accuracy."); }}>Send</button></>}>
          <div className="chips">{REASONS.map((x) => <button key={x} className={"chip" + (reason === x ? " on" : "")} onClick={() => setReason(x)}>{x}</button>)}</div>
          <label className="field"><span>Anything to add? (optional)</span><textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} /></label>
          <small className="muted">Your audio is not attached. Only the text and your note are sent.</small>
        </Modal>
      )}
    </div>
  );
}
