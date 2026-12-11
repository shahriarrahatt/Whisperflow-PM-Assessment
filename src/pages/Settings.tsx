import { useEffect, useState } from "react";
import { useApp } from "../lib/store";
import { useRoute, go } from "../lib/route";
import { Badge, Card, Modal, Seg, Switch } from "../components/ui";
import { download } from "../lib/util";
import type { Digits, LangMode, Script, Tone } from "../lib/types";

const TABS: [string, string][] = [["general", "General"], ["shortcuts", "Shortcuts"], ["audio", "Audio"], ["defaults", "Dictation"], ["privacy", "Privacy"], ["access", "Accessibility"], ["devices", "Devices"]];

export function SettingsPage() {
  const [route] = useRoute(); const tab = TABS.some((t) => t[0] === route[1]) ? route[1] : "general";
  const { s, setSettings, toast, removeDevice, logout, resetDemo, patch } = useApp(); const st = s.settings;
  const [capture, setCapture] = useState(false); const [msg, setMsg] = useState(""); const [del, setDel] = useState(false); const [typed, setTyped] = useState("");
  useEffect(() => {
    if (!capture) return;
    const kd = (e: KeyboardEvent) => {
      e.preventDefault(); const k = e.code.startsWith("Key") ? e.code.slice(3) : e.code.startsWith("Digit") ? e.code.slice(5) : e.code;
      if (["F5", "F11", "F12", "Tab", "Enter", "Escape", "Space", "Backspace"].includes(k)) { setMsg(`${k} clashes with common shortcuts. Pick another key.`); return; }
      setSettings({ hotkey: k }); setCapture(false); setMsg(""); toast("Hotkey set to " + k);
    };
    window.addEventListener("keydown", kd); return () => window.removeEventListener("keydown", kd);
  }, [capture, setSettings, toast]);
  const exportData = () => { download("whisperflow-my-data.json", JSON.stringify({ account: s.user, settings: s.settings, dictionary: s.dictionary, snippets: s.snippets, history: s.history.filter((h) => !h.deletedAt), billing: s.billing, payments: s.txns }, null, 2), "application/json"); toast("Your data was downloaded"); };
  return (
    <div>
      <div className="page-head"><div><h1>Settings</h1></div></div>
      <div className="tabs scroll">{TABS.map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => go("settings/" + k)}>{l}</button>)}</div>
      {tab === "general" && (
        <Card title="General">
          <div className="kv"><span>Name</span><b>{s.user?.name}</b></div><div className="kv"><span>Email</span><b>{s.user?.email}</b></div>
          <Switch on={st.startAtLogin} onChange={(v) => setSettings({ startAtLogin: v })} label="Start with Windows" hint="So the hotkey is always ready" />
          <Switch on={st.sounds} onChange={(v) => setSettings({ sounds: v })} label="Sounds" hint="A soft tick when listening starts and stops" />
          <div className="row between"><div><b>Theme</b></div><Seg value={st.theme} onChange={(v) => setSettings({ theme: v })} options={[["light", "Light"], ["dark", "Dark"]]} label="Theme" /></div>
          <div className="row gap wrap top"><button className="btn" onClick={() => { go("welcome"); patch((p) => ({ ...p, onboarded: false, onboardingStep: 0 })); }}>Run setup again</button><button className="btn" onClick={logout}>Sign out</button></div>
        </Card>
      )}
      {tab === "shortcuts" && (
        <Card title="Push-to-talk key" sub="Hold to talk, release to insert.">
          <div className="hk"><div className="keycap">{st.hotkey}</div><div><button className="btn" onClick={() => { setCapture(true); setMsg("Press the new key…"); }}>{capture ? "Waiting…" : "Change key"}</button><p className="muted">{msg || "Pick a key you do not use for typing. Function keys work well."}</p></div></div>
          <div className="kv top"><span>Cancel dictation</span><kbd>Esc</kbd></div><div className="kv"><span>Undo last insert</span><kbd>Ctrl</kbd></div>
          <small className="muted">The prototype listens for the key on the Dictate screen. The Windows app listens system wide.</small>
        </Card>
      )}
      {tab === "audio" && (
        <Card title="Audio">
          <label className="field"><span>Microphone</span><select value={st.mic} onChange={(e) => setSettings({ mic: e.target.value })}><option>Default microphone</option><option>Headset microphone (USB)</option><option>Laptop array microphone</option></select></label>
          <Switch on={st.noiseReduction} onChange={(v) => setSettings({ noiseReduction: v })} label="Reduce background noise" hint="Helps in busy offices and rickshaw rides" />
        </Card>
      )}
      {tab === "defaults" && (
        <Card title="How text should come out" sub="These are the starting choices. You can change them on every dictation.">
          <div className="field"><span>Spoken language</span><Seg<LangMode> value={st.languageMode} onChange={(v) => setSettings({ languageMode: v })} options={[["auto", "Bangla + English"], ["bangla", "Bangla"], ["english", "English"]]} label="Language" /></div>
          <div className="field"><span>Script</span><Seg<Script> value={st.script} onChange={(v) => setSettings({ script: v })} options={[["mixed", "বাংলা + English"], ["roman", "Roman Bangla"], ["english", "English"]]} label="Script" /></div>
          <div className="field"><span>Tone</span><Seg<Tone> value={st.tone} onChange={(v) => setSettings({ tone: v })} options={[["casual", "Casual"], ["professional", "Professional"], ["short", "Short"]]} label="Tone" /></div>
          <div className="field"><span>Numbers in Bangla text</span><Seg<Digits> value={st.digits} onChange={(v) => setSettings({ digits: v })} options={[["bn", "১২৩ Bangla digits"], ["en", "123 English digits"]]} label="Digits" /></div>
          <Switch on={st.reviewBeforeInsert} onChange={(v) => setSettings({ reviewBeforeInsert: v })} label="Review before inserting" hint="Show the text first, insert when you confirm" />
          <Switch on={st.appAware} onChange={(v) => setSettings({ appAware: v })} label="Match tone to the app" hint="Casual in WhatsApp, professional in Gmail (reads the app name only)" />
        </Card>
      )}
      {tab === "privacy" && (
        <>
          <Card title="Privacy" sub="Short version: we do not keep your voice.">
            <div className="row between"><div><b>Keep history for</b><small className="muted block">Favorites are never removed automatically</small></div>
              <Seg value={st.retention} onChange={(v) => { setSettings({ retention: v }); toast(v === "off" ? "History turned off" : `History kept ${v} days`); }} options={[["off", "Off"], ["7", "7 days"], ["30", "30 days"], ["90", "90 days"]]} label="Retention" /></div>
            <Switch on={st.audioOptIn} onChange={(v) => { setSettings({ audioOptIn: v }); toast(v ? "Thanks. Short audio samples may be used to improve accuracy." : "Audio sharing is off"); }} label="Help improve accuracy with my audio" hint="Off by default. If on, short clips may be reviewed after removing your name" />
            <Switch on={st.shareOptIn} onChange={(v) => setSettings({ shareOptIn: v })} label="Share anonymous usage data" hint="Counts of features used, never your words" />
          </Card>
          <Card title="Your data">
            <div className="row gap wrap"><button className="btn" onClick={exportData}>Download my data</button><button className="btn danger" onClick={() => setDel(true)}>Delete my account</button></div>
          </Card>
        </>
      )}
      {tab === "access" && (
        <Card title="Accessibility">
          <Switch on={st.largeText} onChange={(v) => setSettings({ largeText: v })} label="Larger text" />
          <Switch on={st.highContrast} onChange={(v) => setSettings({ highContrast: v })} label="High contrast" />
          <Switch on={st.reduceMotion} onChange={(v) => setSettings({ reduceMotion: v })} label="Reduce motion" />
          <small className="muted">Everything works with the keyboard. Press Tab to move and Enter to select.</small>
        </Card>
      )}
      {tab === "devices" && (
        <Card title="Connected devices" sub="Free includes 1 device. Pro includes 3.">
          {s.devices.map((d) => <div className="dev" key={d.id}><div><b>{d.name}</b> {d.current && <Badge kind="green">This device</Badge>}<small className="muted block">{d.os} · {d.last}</small></div>{!d.current && <button className="btn sm" onClick={() => { removeDevice(d.id); toast("Device signed out"); }}>Sign out</button>}</div>)}
        </Card>
      )}
      {del && (
        <Modal title="Delete account?" onClose={() => setDel(false)} footer={<><button className="btn" onClick={() => setDel(false)}>Cancel</button><button className="btn danger" disabled={typed !== "DELETE"} onClick={() => { setDel(false); resetDemo(); logout(); toast("Account deleted (prototype reset)"); }}>Delete everything</button></>}>
          <p>This removes your history, dictionary, snippets and plan. In this prototype it resets the demo.</p>
          <label className="field"><span>Type DELETE to confirm</span><input value={typed} onChange={(e) => setTyped(e.target.value)} /></label>
        </Modal>
      )}
    </div>
  );
}
