import { useState } from "react";
import { useApp } from "../lib/store";
import { Card, Copyable, Empty } from "../components/ui";

export function Dictionary() {
  const { s, addDict, removeDict, addSnippet, removeSnippet, toast, markTour } = useApp();
  const [tab, setTab] = useState<"dict" | "snip">("dict");
  const [from, setFrom] = useState(""); const [to, setTo] = useState(""); const [cue, setCue] = useState(""); const [text, setText] = useState("");
  const [err, setErr] = useState("");
  const addD = () => {
    if (!from.trim() || !to.trim()) { setErr("Fill both boxes."); return; }
    if (s.dictionary.some((x) => x.from.toLowerCase() === from.trim().toLowerCase())) { setErr("That word is already in your dictionary."); return; }
    addDict(from.trim(), to.trim()); setFrom(""); setTo(""); setErr(""); toast("Word added"); markTour("dictionary");
  };
  const addS = () => { if (!cue.trim() || !text.trim()) { setErr("Fill both boxes."); return; } addSnippet(cue.trim(), text); setCue(""); setText(""); setErr(""); toast("Snippet added"); };
  return (
    <div>
      <div className="page-head"><div><h1>Dictionary and snippets</h1><p className="muted">Teach WhisperFlow your names, brands and shortcuts.</p></div></div>
      <div className="tabs"><button className={tab === "dict" ? "on" : ""} onClick={() => { setTab("dict"); setErr(""); }}>Dictionary ({s.dictionary.length})</button><button className={tab === "snip" ? "on" : ""} onClick={() => { setTab("snip"); setErr(""); }}>Snippets ({s.snippets.length})</button></div>
      {tab === "dict" ? (
        <Card title="Words it should get right" sub="When the engine hears the left side, it writes the right side. Case does not matter.">
          <div className="add-row"><input placeholder="Heard as (e.g. Tip Soy)" value={from} onChange={(e) => setFrom(e.target.value)} /><span>→</span><input placeholder="Write as (e.g. Tipsoi)" value={to} onChange={(e) => setTo(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addD()} /><button className="btn primary" onClick={addD}>Add word</button></div>
          {err && <div className="form-err">{err}</div>}
          {s.dictionary.length === 0 ? <Empty icon="📖" title="No words yet" text="Add a name or brand the engine often gets wrong." /> : (
            <table className="tbl"><thead><tr><th>Heard as</th><th>Written as</th><th>Note</th><th /></tr></thead>
              <tbody>{s.dictionary.map((x) => <tr key={x.id}><td>{x.from}</td><td><b>{x.to}</b></td><td className="muted">{x.note ?? ""}</td><td className="right"><button className="btn sm" onClick={() => { removeDict(x.id); toast("Word removed"); }}>Remove</button></td></tr>)}</tbody></table>)}
          <div className="tile soft"><b>Try it</b><p>Go to Dictate, play “Standup update”, and choose “Tipsoi” when it asks. Then run the clip again. The corrected word is used automatically.</p></div>
        </Card>
      ) : (
        <Card title="Snippets" sub="Say the cue in a dictation and the full text is inserted. Use it for repeat phrases.">
          <div className="add-row"><input placeholder="Cue (e.g. my address)" value={cue} onChange={(e) => setCue(e.target.value)} /><span>→</span><textarea rows={2} placeholder="Text to insert" value={text} onChange={(e) => setText(e.target.value)} /><button className="btn primary" onClick={addS}>Add snippet</button></div>
          {err && <div className="form-err">{err}</div>}
          {s.snippets.length === 0 ? <Empty icon="✂️" title="No snippets" text="Save the phrases you type every day." /> : (
            <table className="tbl"><thead><tr><th>Cue</th><th>Inserts</th><th /></tr></thead>
              <tbody>{s.snippets.map((x) => <tr key={x.id}><td><b>{x.cue}</b></td><td className="pre">{x.text}</td><td className="right"><div className="row gap"><Copyable text={x.text} /><button className="btn sm" onClick={() => { removeSnippet(x.id); toast("Snippet removed"); }}>Remove</button></div></td></tr>)}</tbody></table>)}
        </Card>
      )}
    </div>
  );
}
