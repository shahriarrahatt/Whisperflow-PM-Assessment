import { useApp } from "../lib/store";
import { Badge, Card } from "../components/ui";
import { go } from "../lib/route";

const FLOWS: [string, string, string, string][] = [
  ["onboarding", "Finish setup", "Language, mic, hotkey, first dictation", "welcome"],
  ["play", "Play a sample and transcribe it", "Dictate screen, sample library", "dictate"],
  ["edit", "Edit the text, undo and redo", "Click into the text box", "dictate"],
  ["dictionary", "Fix a word and teach the dictionary", "Pick “Standup update”, choose Tipsoi", "dictate"],
  ["insert", "Insert into an app, including a blocked one", "Insert into an app…", "dictate"],
  ["history", "Search your history", "History, search box", "history"],
  ["billing", "Upgrade with bKash or card", "Plan and billing", "billing/upgrade"],
  ["offline", "Dictate on a weak network", "Simulate weak network, then transcribe", "dictate"],
];
const TRY: [string, string][] = [["Boss reply", "ভাইয়া আমি আজকের মধ্যে report টা পাঠিয়ে দিচ্ছি"], ["Standup", "Tipsoi এর new dashboard নিয়ে update দিলাম"], ["Amounts", "bKash এ ৫০০ টাকা পাঠিয়ে দিয়েছি"]];

export function Help() {
  const { s, resetDemo, toast, patch } = useApp();
  const done = FLOWS.filter((f) => s.tour[f[0]]).length;
  return (
    <div>
      <div className="page-head"><div><h1>Help and tour</h1><p className="muted">Eight flows to click through. Ticks appear as you complete them.</p></div><Badge kind={done === FLOWS.length ? "green" : "blue"}>{done} of {FLOWS.length} done</Badge></div>
      <Card title="Try these flows">
        <ul className="flows">{FLOWS.map(([k, t, hint, to]) => (
          <li key={k}><span className={"tick" + (s.tour[k] ? " on" : "")}>{s.tour[k] ? "✓" : ""}</span><div><b>{t}</b><small className="muted block">{hint}</small></div><button className="btn sm" onClick={() => { if (to === "welcome") patch((p) => ({ ...p, onboarded: false, onboardingStep: 0 })); go(to); }}>Open</button></li>
        ))}</ul>
      </Card>
      <div className="two">
        <Card title="What is real, what is mocked"><ul className="plain">
          <li><b>Real:</b> everything you click, edits, dictionary, history, settings, usage meter, Sunday reset, billing states, waveform and audio playback</li>
          <li><b>Simulated:</b> speech to text (each sample has a prepared transcript), the 2 to 3 second pipeline, payments, OTP, receipts, devices</li>
          <li><b>Not in a browser:</b> typing into other Windows apps (shown with a mock window instead)</li>
          <li><b>Stored:</b> only in this browser. Reset any time from Plan and billing</li></ul></Card>
        <Card title="Try saying"><ul className="plain">{TRY.map(([a, b]) => <li key={a}><b>{a}:</b> <span className="bn">{b}</span></li>)}</ul><small className="muted">The sample audio uses a synthetic voice, so it sounds robotic. That is expected.</small></Card>
      </div>
      <Card title="Our privacy promise"><p>Audio is deleted as soon as your text is ready. We never type into password fields. Your words are not used to train anything unless you turn that on in Privacy.</p></Card>
      <Card title="Product status"><div className="kv"><span>Dictation service</span><Badge kind="green">Operational (mock)</Badge></div><div className="kv"><span>bKash payments</span><Badge kind="green">Operational (mock)</Badge></div><div className="kv"><span>Card payments</span><Badge kind="green">Operational (mock)</Badge></div></Card>
      <div className="row gap wrap"><button className="btn" onClick={() => { patch((p) => ({ ...p, tour: {} })); toast("Checklist cleared"); }}>Clear checklist</button><button className="btn danger" onClick={() => { resetDemo(); toast("Demo reset"); }}>Reset demo</button></div>
    </div>
  );
}
