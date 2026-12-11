import { useEffect, useState } from "react";
import { useApp } from "../lib/store";
import { CLIPS, SCRIPT_LABEL, renderOutput, renderRaw } from "../lib/engine";
import { Player } from "../components/Player";
import { useMic } from "../components/useMic";
import { Seg } from "../components/ui";
import { go } from "../lib/route";
import type { LangMode, Script } from "../lib/types";
import { wait } from "../lib/util";

const STEPS = ["Welcome", "Language", "Microphone", "Hotkey", "First dictation", "All set"];
const RESERVED = ["F5", "F11", "F12", "Tab", "Enter", "Escape", "Space", "Backspace"];
const demo = CLIPS[0];

export function Onboarding() {
  const { s, setOnboarding, setSettings, toast, markTour } = useApp();
  const step = Math.min(s.onboardingStep, STEPS.length - 1);
  const next = () => setOnboarding(step + 1); const back = () => setOnboarding(Math.max(0, step - 1));
  const finish = (to: string) => { setOnboarding(0, true); markTour("onboarding"); window.location.hash = "/" + to; };
  return (
    <div className="onb">
      <header className="onb-top">
        <div className="brand"><span className="logo">〰</span><b>WhisperFlow</b></div>
        <div className="steps" aria-label="Setup progress">{STEPS.map((x, i) => <span key={x} className={i === step ? "on" : i < step ? "done" : ""}><i>{i < step ? "✓" : i + 1}</i><em>{x}</em></span>)}</div>
        <button className="link" onClick={() => { setOnboarding(step, true); toast("Setup skipped. You can restart it from Help and tour."); go("dictate"); }}>Skip for now</button>
      </header>
      <div className="onb-card">
        {step === 0 && <Welcome />}
        {step === 1 && <Language />}
        {step === 2 && <Mic />}
        {step === 3 && <Hotkey />}
        {step === 4 && <First />}
        {step === 5 && <Done finish={finish} />}
        {step < 5 && (
          <div className="onb-nav">
            <button className="btn" onClick={back} disabled={step === 0}>Back</button>
            <button className="btn primary" onClick={next}>{step === 0 ? "Get started" : "Continue"}</button>
          </div>
        )}
      </div>
      <small className="muted">Your progress is saved. Close the tab and come back any time.</small>
    </div>
  );
  function Welcome() {
    return (
      <>
        <h2>Welcome, {s.user?.name.split(" ")[0]}</h2>
        <p className="lead">Hold a key, speak in Bangla, English or a mix, and clean text appears in the app you are using. Setup takes about two minutes.</p>
        <div className="grid3">
          <div className="tile"><b>🔒 Private by default</b><p>No audio is kept on our servers. It waits on your device only until the text arrives, then it is deleted.</p></div>
          <div className="tile"><b>🗣 Banglish first</b><p>One sentence can switch between Bangla and English. You choose the script of the output.</p></div>
          <div className="tile"><b>🆓 8,000 free words a week</b><p>The free limit resets every Sunday at 00:00 Bangladesh time. Upgrade only if you need more.</p></div>
        </div>
      </>
    );
  }
  function Language() {
    const sc = s.settings.script; const ex = renderOutput(demo, sc, "casual", s.dictionary, s.settings.digits, s.user?.name ?? "");
    return (
      <>
        <h2>How do you speak, and how should the text look?</h2>
        <div className="two">
          <div>
            <h4>I speak</h4>
            <Seg<LangMode> value={s.settings.languageMode} onChange={(v) => setSettings({ languageMode: v })} options={[["auto", "Bangla + English (auto)"], ["bangla", "Bangla"], ["english", "English"]]} label="Spoken language" />
            <h4>Write the text as</h4>
            <div className="radio-cards">
              {(["mixed", "roman", "english"] as Script[]).map((k) => (
                <button key={k} className={"rc" + (sc === k ? " on" : "")} onClick={() => setSettings({ script: k })}><b>{SCRIPT_LABEL[k]}</b><small className="muted block">{k === "mixed" ? "Bangla in Bangla script, English words in English" : k === "roman" ? "Everything in English letters, the way friends type" : "Speak Bangla, send polished English"}</small></button>
              ))}
            </div>
          </div>
          <div className="preview"><small className="muted">Live example</small><p className="bn">{ex}</p><small className="muted">You said: “{renderRaw(demo, [])}”</small></div>
        </div>
      </>
    );
  }
  function Mic() {
    const mic = useMic(); const [tested, setTested] = useState(false);
    useEffect(() => { if (mic.level > 0.25) setTested(true); }, [mic.level]);
    return (
      <>
        <h2>Check your microphone</h2>
        <p className="lead">We ask for permission only to measure your voice level. In this prototype nothing is recorded or sent.</p>
        <div className="mic-box">
          <button className="btn primary" onClick={() => mic.mode === "off" ? mic.start() : mic.stop()}>{mic.mode === "off" ? "Allow microphone and test" : "Stop test"}</button>
          <div className="meter" aria-label="Microphone level"><i style={{ width: Math.round(mic.level * 100) + "%" }} /></div>
          <small className="muted">{mic.mode === "off" ? "Click the button, then say a few words." : mic.mode === "live" ? (tested ? "✓ We can hear you clearly." : "Listening. Say something…") : "Microphone not available here, so the meter is simulated. You can continue with sample audio."}</small>
        </div>
        <div className="tile soft"><b>Mic not working?</b><p>Check that the microphone is not muted, that your browser has permission, and that no other app is using it. You can always continue with sample audio in the prototype.</p></div>
      </>
    );
  }
  function Hotkey() {
    const [capturing, setCapturing] = useState(false); const [held, setHeld] = useState(false); const [msg, setMsg] = useState("");
    useEffect(() => {
      const kd = (e: KeyboardEvent) => {
        if (capturing) { e.preventDefault(); const k = e.code.startsWith("Key") ? e.code.slice(3) : e.code.startsWith("Digit") ? e.code.slice(5) : e.code;
          if (RESERVED.includes(k)) { setMsg(`${k} is used by the browser or by typing. Pick another key.`); return; }
          setSettings({ hotkey: k }); setCapturing(false); setMsg(""); toast(`Hotkey set to ${k}`); return; }
        if (e.code === s.settings.hotkey || e.key === s.settings.hotkey) { e.preventDefault(); setHeld(true); }
      };
      const ku = (e: KeyboardEvent) => { if (e.code === s.settings.hotkey || e.key === s.settings.hotkey) setHeld(false); };
      window.addEventListener("keydown", kd); window.addEventListener("keyup", ku); return () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); };
    }, [capturing]);
    return (
      <>
        <h2>Pick your push-to-talk key</h2>
        <p className="lead">Hold it to talk, release to insert the text. It works from any app on Windows.</p>
        <div className="hk">
          <div className={"keycap" + (held ? " down" : "")}>{s.settings.hotkey}</div>
          <div><button className="btn" onClick={() => { setCapturing(true); setMsg("Press the key you want to use…"); }}>{capturing ? "Waiting for a key…" : "Change key"}</button><p className="muted">{msg || "Practice: press and hold the key now."}</p></div>
        </div>
        <div className="pill-demo"><div className={"rec-pill" + (held ? " on" : "")}><i /> {held ? "Listening…" : "Hold " + s.settings.hotkey + " to talk"}</div></div>
      </>
    );
  }
  function First() {
    const [phase, setPhase] = useState<"idle" | "work" | "done">("idle"); const [box, setBox] = useState("");
    const text = renderOutput(demo, "mixed", "casual", s.dictionary, s.settings.digits, s.user?.name ?? "");
    const go2 = async () => { setPhase("work"); await wait(1300); setPhase("done"); };
    return (
      <>
        <h2>Try your first dictation</h2>
        <p className="lead">Play the sample, then transcribe it. This is how a typical Banglish message sounds.</p>
        <Player src={demo.audio} label={demo.title + " (sample voice)"} />
        <div className="row gap wrap"><button className="btn primary" onClick={go2} disabled={phase === "work"}>{phase === "work" ? "Transcribing…" : "Transcribe"}</button></div>
        {phase === "done" && (
          <div className="two">
            <div className="preview"><small className="muted">What you said</small><p className="bn">{renderRaw(demo, [])}</p></div>
            <div className="preview good"><small className="muted">What WhisperFlow wrote</small><p className="bn">{text}</p><button className="btn sm" onClick={() => { setBox(text); markTour("practice"); }}>Insert into practice box</button></div>
          </div>
        )}
        <textarea className="practice" placeholder="Practice box: the text will land here" value={box} onChange={(e) => setBox(e.target.value)} rows={3} />
      </>
    );
  }
  function Done({ finish }: { finish: (to: string) => void }) {
    const uses = ["Chat and messages", "Email", "Documents and reports", "AI prompts"]; const [pick, setPick] = useState<string[]>(["Chat and messages"]);
    return (
      <>
        <h2>You are set 🎉</h2>
        <p className="lead">What will you use it for most? We use this to suggest tones and tips. You can change it later.</p>
        <div className="chips">{uses.map((u) => <button key={u} className={"chip" + (pick.includes(u) ? " on" : "")} onClick={() => setPick(pick.includes(u) ? pick.filter((x) => x !== u) : [...pick, u])}>{u}</button>)}</div>
        <div className="tile soft"><b>Next: try it where you work</b><p>In the Dictate screen, pick a sample and insert it into WhatsApp, Slack, Gmail or an AI chat. Add your own words in the Dictionary.</p></div>
        <div className="onb-nav"><button className="btn" onClick={() => setOnboarding(4)}>Back</button><button className="btn primary" onClick={() => finish("dictate")}>Open WhisperFlow</button></div>
      </>
    );
  }
}
