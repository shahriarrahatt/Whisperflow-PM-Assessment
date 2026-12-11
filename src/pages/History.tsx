import { useMemo, useState } from "react";
import { useApp } from "../lib/store";
import { useDictation } from "../lib/dictation";
import { APP_LABEL, CLIPS, SCRIPT_LABEL, TONE_LABEL } from "../lib/engine";
import { Badge, Card, Copyable, Empty, Modal } from "../components/ui";
import { DAY, fmtDate } from "../lib/util";
import { go } from "../lib/route";
import type { AppId, HistoryItem } from "../lib/types";

export function History() {
  const { s, patchHistory, purgeHistory, clearHistory, toast, setSettings, markTour } = useApp();
  const d = useDictation();
  const [q, setQ] = useState(""); const [app, setApp] = useState<"all" | AppId>("all"); const [when, setWhen] = useState<"all" | "today" | "7d">("all");
  const [favOnly, setFavOnly] = useState(false); const [trash, setTrash] = useState(false); const [open, setOpen] = useState<HistoryItem | null>(null); const [confirm, setConfirm] = useState(false);
  const now = Date.now();
  const list = useMemo(() => s.history.filter((h) => !!h.deletedAt === trash)
    .filter((h) => (app === "all" || h.app === app) && (!favOnly || h.favorite) && (when === "all" || now - h.ts < (when === "today" ? DAY : 7 * DAY))
      && (!q || (h.text + " " + h.raw).toLowerCase().includes(q.toLowerCase()))).sort((a, b) => b.ts - a.ts), [s.history, q, app, when, favOnly, trash, now]);
  const active = s.history.filter((h) => !h.deletedAt).length;
  const rerun = (h: HistoryItem) => { const c = CLIPS.find((x) => x.id === h.clipId); if (!c) { toast("The original audio is not kept, so it cannot be re-run.", "warn"); return; } d.select(c.id); go("dictate"); toast("Clip loaded. Press Transcribe to run it again."); };
  return (
    <div>
      <div className="page-head"><div><h1>History</h1><p className="muted">Your recent dictations. Audio is never stored; text is kept for {s.settings.retention === "off" ? "no time (history is off)" : s.settings.retention + " days"}.</p></div>
        <div className="row gap"><button className="btn" onClick={() => go("settings/privacy")}>Retention settings</button><button className="btn danger" disabled={!active} onClick={() => setConfirm(true)}>Clear all</button></div></div>
      {s.settings.retention === "off" && <div className="banner info"><span>History is turned off, so new dictations are not saved.</span><button className="btn sm" onClick={() => { setSettings({ retention: "30" }); toast("History turned on (30 days)"); }}>Turn on</button></div>}
      <Card>
        <div className="filters">
          <input className="search" placeholder="Search text in Bangla or English" value={q} onChange={(e) => { setQ(e.target.value); markTour("history"); }} aria-label="Search history" />
          <select value={app} onChange={(e) => setApp(e.target.value as "all" | AppId)} aria-label="Filter by app"><option value="all">All apps</option>{Object.entries(APP_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          <select value={when} onChange={(e) => setWhen(e.target.value as "all" | "today" | "7d")} aria-label="Filter by date"><option value="all">Any time</option><option value="today">Last 24 hours</option><option value="7d">Last 7 days</option></select>
          <button className={"chip" + (favOnly ? " on" : "")} onClick={() => setFavOnly(!favOnly)}>★ Favorites</button>
          <button className={"chip" + (trash ? " on" : "")} onClick={() => setTrash(!trash)}>🗑 Trash ({s.history.filter((h) => h.deletedAt).length})</button>
        </div>
        {list.length === 0 ? (
          <Empty icon={trash ? "🗑" : "🕘"} title={trash ? "Trash is empty" : q || app !== "all" || favOnly || when !== "all" ? "No matches" : "No dictations yet"} text={trash ? "Deleted items stay here until you remove them for good." : q || app !== "all" || favOnly || when !== "all" ? "Try a different search or clear the filters." : "Your dictations will appear here."} action={!trash && !q ? <button className="btn primary" onClick={() => go("dictate")}>Go dictate</button> : undefined} />
        ) : (
          <ul className="hist">
            {list.map((h) => (
              <li key={h.id}>
                <div className="hist-main" onClick={() => setOpen(h)}>
                  <p className="bn clamp">{h.text}</p>
                  <div className="row gap wrap meta"><Badge>{APP_LABEL[h.app]}</Badge><Badge kind="blue">{SCRIPT_LABEL[h.script]}</Badge><Badge>{TONE_LABEL[h.tone]}</Badge><small className="muted">{fmtDate(h.ts)} · {h.words} words</small></div>
                </div>
                <div className="hist-act">
                  {!trash ? (<>
                    <button className={"icon-btn" + (h.favorite ? " fav" : "")} aria-label={h.favorite ? "Remove favorite" : "Favorite"} onClick={() => patchHistory(h.id, { favorite: !h.favorite })}>{h.favorite ? "★" : "☆"}</button>
                    <Copyable text={h.text} />
                    <button className="btn sm" onClick={() => rerun(h)}>Re-run</button>
                    <button className="btn sm" onClick={() => { patchHistory(h.id, { deletedAt: Date.now() }); toast("Moved to Trash"); }}>Delete</button>
                  </>) : (<>
                    <button className="btn sm" onClick={() => { patchHistory(h.id, { deletedAt: undefined }); toast("Restored"); }}>Restore</button>
                    <button className="btn sm danger" onClick={() => { purgeHistory(h.id); toast("Deleted for good"); }}>Delete forever</button>
                  </>)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
      {open && (
        <Modal title="Dictation" onClose={() => setOpen(null)} wide footer={<><Copyable text={open.text} /><button className="btn" onClick={() => setOpen(null)}>Close</button></>}>
          <div className="row gap wrap"><Badge>{APP_LABEL[open.app]}</Badge><Badge kind="blue">{SCRIPT_LABEL[open.script]}</Badge><Badge>{TONE_LABEL[open.tone]}</Badge><small className="muted">{fmtDate(open.ts)}</small></div>
          <h4>Final text</h4><div className="raw bn pre">{open.text}</div>
          <h4>What you said</h4><div className="raw bn">{open.raw}</div>
        </Modal>
      )}
      {confirm && (
        <Modal title="Clear all history?" onClose={() => setConfirm(false)} footer={<><button className="btn" onClick={() => setConfirm(false)}>Cancel</button><button className="btn danger" onClick={() => { clearHistory(); setConfirm(false); toast("History moved to Trash"); }}>Move all to Trash</button></>}>
          <p>{active} dictations will move to Trash. You can restore them from there, or delete them forever.</p>
        </Modal>
      )}
    </div>
  );
}
