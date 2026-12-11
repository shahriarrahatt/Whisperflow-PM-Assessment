import { useApp } from "./lib/store";
import { useRoute, go } from "./lib/route";
import { FREE_LIMIT, fmtDate, weekStartOf, WEEK_MS } from "./lib/util";
import { Login } from "./pages/Login";
import { Onboarding } from "./pages/Onboarding";
import { Dictate } from "./pages/Dictate";
import { History } from "./pages/History";
import { Dictionary } from "./pages/Dictionary";
import { Billing } from "./pages/Billing";
import { SettingsPage } from "./pages/Settings";
import { Help } from "./pages/Help";
import { useDictation } from "./lib/dictation";
import { Modal } from "./components/ui";

const NAV: [string, string, string][] = [
  ["dictate", "Dictate", "🎙"], ["history", "History", "🕘"], ["dictionary", "Dictionary", "📖"],
  ["billing", "Plan and billing", "💳"], ["settings", "Settings", "⚙️"], ["help", "Help and tour", "🧭"],
];

export function UsageMeter({ compact }: { compact?: boolean }) {
  const { s } = useApp();
  if (s.billing.plan === "pro") return <div className="usage pro"><b>Pro</b><span className="muted">No weekly cap</span></div>;
  const pct = Math.min(100, (s.usage.words / FREE_LIMIT) * 100);
  const reset = s.usage.weekStart + WEEK_MS;
  return (
    <div className={"usage" + (pct >= 90 ? " hot" : "")} title="The free plan resets every Sunday at 00:00 Bangladesh time">
      <div className="usage-top"><b>{s.usage.words.toLocaleString()}</b><span className="muted"> / {FREE_LIMIT.toLocaleString()} words</span></div>
      <div className="bar"><i style={{ width: pct + "%" }} /></div>
      {!compact && <small className="muted">Resets Sun {fmtDate(reset, false)}</small>}
    </div>
  );
}

function Banners() {
  const { s, setSettings, toast } = useApp();
  const b = s.billing;
  return (
    <>
      {s.settings.weakNetwork && (
        <div className="banner warn" role="status">
          <span>📶 Weak connection. Audio stays on this device{s.queue.length ? ` (${s.queue.length} waiting)` : ""} and sends when you are back online.</span>
          <button className="btn sm" onClick={() => { setSettings({ weakNetwork: false }); toast("Back online"); }}>Reconnect</button>
        </div>
      )}
      {b.status === "past_due" && (
        <div className="banner err" role="alert">
          <span>Your last payment failed. You keep Pro until {b.graceEndsAt ? fmtDate(b.graceEndsAt, false) : "the grace period ends"}, then the account moves to Free.</span>
          <button className="btn sm primary" onClick={() => go("billing")}>Fix payment</button>
        </div>
      )}
      {b.status === "ending" && b.endsAt && (
        <div className="banner info"><span>Pro is cancelled. You keep access until {fmtDate(b.endsAt, false)}.</span><button className="btn sm" onClick={() => go("billing")}>Resume plan</button></div>
      )}
    </>
  );
}

function LimitModal() {
  const d = useDictation(); const { s } = useApp();
  if (!d.limitOpen) return null;
  const reset = weekStartOf(Date.now()) + WEEK_MS;
  return (
    <Modal title="Weekly free limit reached" onClose={d.closeLimit}
      footer={<><button className="btn" onClick={d.closeLimit}>Wait for reset</button><button className="btn primary" onClick={() => { d.closeLimit(); go("billing/upgrade"); }}>Upgrade to Pro</button></>}>
      <p>You have used <b>{s.usage.words.toLocaleString()}</b> of <b>{FREE_LIMIT.toLocaleString()}</b> free words this week.</p>
      <p>Your limit resets on <b>Sunday {fmtDate(reset, false)} at 12:00 AM</b> (Bangladesh time).</p>
      <p className="muted">Your last dictation is saved in History. Nothing was lost.</p>
    </Modal>
  );
}

export default function App() {
  const { s, toasts, logout, patch } = useApp();
  const [route] = useRoute();
  if (!s.user) return <><Login /><Toasts list={toasts} /></>;
  if (!s.onboarded || route[0] === "welcome") return <><Onboarding /><Toasts list={toasts} /></>;
  const page = route[0];
  return (
    <div className="shell">
      <aside className="side">
        <div className="brand"><span className="logo">〰</span><b>WhisperFlow</b></div>
        <nav>
          {NAV.map(([id, label, ic]) => (
            <a key={id} href={"#/" + id} className={page === id ? "on" : ""}><span>{ic}</span>{label}</a>
          ))}
        </nav>
        <div className="side-foot">
          <UsageMeter />
          {s.billing.plan === "free" && <button className="btn primary block-btn" onClick={() => go("billing/upgrade")}>Upgrade to Pro</button>}
          <div className="who"><div className="avatar">{s.user.name[0]}</div><div><b>{s.user.name}</b><small className="muted block">{s.user.email}</small></div></div>
          <div className="row gap"><button className="btn sm" onClick={() => patch((p) => ({ ...p, settings: { ...p.settings, theme: p.settings.theme === "dark" ? "light" : "dark" } }))}>{s.settings.theme === "dark" ? "☀ Light" : "🌙 Dark"}</button><button className="btn sm" onClick={logout}>Sign out</button></div>
        </div>
      </aside>
      <main className="main">
        <Banners />
        <div className="proto-strip">Prototype build: frontend only. Audio, transcripts and payments are simulated. <a href="#/help">What is mocked?</a></div>
        <div className="page">
          {page === "dictate" && <Dictate />}
          {page === "history" && <History />}
          {page === "dictionary" && <Dictionary />}
          {page === "billing" && <Billing sub={route[1]} />}
          {page === "settings" && <SettingsPage />}
          {page === "help" && <Help />}
          {!["dictate", "history", "dictionary", "billing", "settings", "help"].includes(page) && <Dictate />}
        </div>
      </main>
      <nav className="tabbar">{NAV.slice(0, 5).map(([id, label, ic]) => <a key={id} href={"#/" + id} className={page === id ? "on" : ""}><span>{ic}</span><small>{label.split(" ")[0]}</small></a>)}</nav>
      <LimitModal /><Toasts list={toasts} />
    </div>
  );
}

function Toasts({ list }: { list: { id: string; text: string; kind: string }[] }) {
  return <div className="toasts" aria-live="polite">{list.map((t) => <div key={t.id} className={"toast " + t.kind}>{t.text}</div>)}</div>;
}
