import { useEffect, useState } from "react";
import { useApp } from "../lib/store";
import { Badge, Card, Empty, Modal, Seg } from "../components/ui";
import { DAY, FREE_LIMIT, download, fmtDate, taka, wait } from "../lib/util";
import { go } from "../lib/route";
import type { Txn } from "../lib/types";

const MONTHLY = 499, ANNUAL = 4790;
const COUPONS: Record<string, { pct: number; label: string }> = { WELCOME20: { pct: 20, label: "20% off the first payment" }, STUDENT: { pct: 50, label: "Student: 50% off the first payment" } };
const FEATS: [string, string, string][] = [
  ["Words per week", "8,000", "Unlimited"], ["Banglish, Roman and English output", "✓", "✓"], ["Dictionary and snippets", "✓", "✓"], ["History", "30 days", "Up to 90 days"],
  ["Tone rewrite (casual, professional, short)", "✓", "✓"], ["Priority speed", "–", "✓"], ["Extra devices", "1", "3"], ["Support", "Help centre", "Chat support"],
];

export function Billing({ sub }: { sub?: string }) {
  const { s, setBilling, addTxn, setUsage, resetWeek, setSettings, resetDemo, toast, markTour } = useApp();
  const b = s.billing;
  const [checkout, setCheckout] = useState<"new" | "fix" | null>(null); const [cancel, setCancel] = useState(false); const [receipt, setReceipt] = useState<Txn | null>(null);
  const [team, setTeam] = useState(false); const [method, setMethod] = useState(false);
  useEffect(() => { if (sub === "upgrade" && b.plan === "free") { setCheckout("new"); markTour("billing"); } }, [sub, b.plan, markTour]);
  const closeCheckout = () => { setCheckout(null); if (sub === "upgrade") go("billing"); };

  const statusBadge = b.plan === "free" ? <Badge>Free</Badge> : b.status === "active" ? <Badge kind="green">Pro active</Badge> : b.status === "past_due" ? <Badge kind="red">Payment failed</Badge> : b.status === "ending" ? <Badge kind="amber">Ends {b.endsAt ? fmtDate(b.endsAt, false) : ""}</Badge> : <Badge kind="amber">Paused</Badge>;
  return (
    <div>
      <div className="page-head"><div><h1>Plan and billing</h1><p className="muted">Prototype prices and mock payments. No money moves.</p></div></div>
      <Card title="Your plan" right={statusBadge}>
        <div className="plan-now">
          <div><h2>{b.plan === "pro" ? "WhisperFlow Pro" : "Free"}</h2>
            <p className="muted">{b.plan === "free" ? `${FREE_LIMIT.toLocaleString()} words a week. Resets every Sunday at 12:00 AM (Bangladesh time).` :
              b.status === "past_due" ? `We could not charge your ${b.method?.label ?? "payment method"}. Pro stays on until ${b.graceEndsAt ? fmtDate(b.graceEndsAt, false) : "the grace period ends"}.` :
              b.status === "ending" ? `Cancelled. You keep Pro until ${b.endsAt ? fmtDate(b.endsAt, false) : ""}, then move to Free.` :
              b.status === "paused" ? `Billing is paused until ${b.pausedUntil ? fmtDate(b.pausedUntil, false) : ""}. You keep Pro until the paid period ends.` :
              `${b.interval === "annual" ? taka(ANNUAL) + " a year" : taka(MONTHLY) + " a month"} · renews ${b.renewsAt ? fmtDate(b.renewsAt, false) : ""}${b.coupon ? " · coupon " + b.coupon : ""}`}</p></div>
          <div className="row gap wrap">
            {b.plan === "free" && <button className="btn primary" onClick={() => setCheckout("new")}>Upgrade to Pro</button>}
            {b.status === "past_due" && <button className="btn primary" onClick={() => setCheckout("fix")}>Update payment</button>}
            {b.plan === "pro" && b.status === "active" && <><button className="btn" onClick={() => setMethod(true)}>Change method</button><button className="btn" onClick={() => setCancel(true)}>Cancel plan</button></>}
            {(b.status === "ending" || b.status === "paused") && <button className="btn primary" onClick={() => { setBilling({ status: "active", endsAt: undefined, pausedUntil: undefined }); toast("Pro resumed"); }}>Resume Pro</button>}
          </div>
        </div>
      </Card>

      <div className="plans">
        <div className={"plan" + (b.plan === "free" ? " cur" : "")}><h3>Free</h3><div className="price">৳0</div><small className="muted">For trying it out</small><ul>{FEATS.map((f) => <li key={f[0]}><span>{f[0]}</span><b>{f[1]}</b></li>)}</ul>{b.plan === "free" ? <Badge>Current plan</Badge> : <small className="muted">Included</small>}</div>
        <div className={"plan hot" + (b.plan === "pro" ? " cur" : "")}><div className="ribbon">Most popular</div><h3>Pro</h3><div className="price">{taka(MONTHLY)}<small>/month</small></div><small className="muted">or {taka(ANNUAL)}/year (save 20%) · prototype prices</small><ul>{FEATS.map((f) => <li key={f[0]}><span>{f[0]}</span><b>{f[2]}</b></li>)}</ul>{b.plan === "pro" ? <Badge kind="green">Current plan</Badge> : <button className="btn primary block-btn" onClick={() => setCheckout("new")}>Upgrade to Pro</button>}</div>
        <div className="plan"><h3>Team</h3><div className="price">Talk to us</div><small className="muted">Shared dictionary, admin controls, invoices</small><ul><li><span>Shared dictionary and snippets</span><b>✓</b></li><li><span>Central billing, VAT invoice</span><b>✓</b></li><li><span>Usage reports</span><b>✓</b></li><li><span>Seats</span><b>5+</b></li></ul><button className="btn block-btn" onClick={() => setTeam(true)}>Contact sales</button></div>
      </div>

      <Card title="Payment history" sub="Receipts download as a file you can print or email to accounts.">
        {s.txns.length === 0 ? <Empty icon="🧾" title="No payments yet" text="Upgrade to Pro and your receipts will show up here." /> : (
          <table className="tbl"><thead><tr><th>Date</th><th>Description</th><th>Method</th><th>Amount</th><th>Status</th><th /></tr></thead>
            <tbody>{s.txns.map((t) => <tr key={t.id}><td>{fmtDate(t.ts)}</td><td>{t.desc}<small className="muted block">Ref {t.ref}</small></td><td>{t.method}</td><td>{taka(t.amount)}</td><td><Badge kind={t.status === "success" ? "green" : t.status === "failed" ? "red" : "amber"}>{t.status}</Badge></td><td className="right">{t.status === "success" && <button className="btn sm" onClick={() => setReceipt(t)}>Receipt</button>}</td></tr>)}</tbody></table>)}
      </Card>

      <Card title="Demo controls" sub="Prototype only. Use these to see every billing state without waiting a month.">
        <div className="row gap wrap">
          <button className="btn" disabled={b.plan !== "pro" || b.status !== "active"} onClick={() => { setBilling({ status: "past_due", graceEndsAt: Date.now() + 3 * DAY }); addTxn({ desc: "Pro renewal", amount: b.interval === "annual" ? ANNUAL : MONTHLY, method: b.method?.label ?? "Card", status: "failed" }); toast("Renewal failed. 3 day grace period started.", "err"); }}>Simulate failed renewal</button>
          <button className="btn" disabled={b.status !== "past_due"} onClick={() => { setBilling({ plan: "free", status: "none" }); toast("Grace period ended. Moved to Free.", "warn"); }}>Skip grace period</button>
          <button className="btn" onClick={() => { setUsage(7990); toast("Usage set to 7,990 of 8,000"); }}>Use 7,990 words</button>
          <button className="btn" onClick={() => { resetWeek(); toast("Weekly usage reset"); }}>Reset the week</button>
          <button className="btn" onClick={() => { setSettings({ weakNetwork: !s.settings.weakNetwork }); }}>Toggle weak network</button>
          <button className="btn danger" onClick={() => { resetDemo(); toast("Demo reset"); go("dictate"); }}>Reset demo</button>
        </div>
      </Card>

      {checkout && <Checkout mode={checkout} onClose={closeCheckout} />}
      {cancel && <Cancel onClose={() => setCancel(false)} />}
      {method && <Checkout mode="fix" onClose={() => setMethod(false)} change />}
      {team && <TeamModal onClose={() => setTeam(false)} />}
      {receipt && <ReceiptModal t={receipt} onClose={() => setReceipt(null)} />}
    </div>
  );
}

function Checkout({ mode, onClose, change }: { mode: "new" | "fix"; onClose: () => void; change?: boolean }) {
  const { s, setBilling, addTxn, toast } = useApp(); const b = s.billing;
  const [interval, setInterval_] = useState<"monthly" | "annual">(b.interval);
  const [coupon, setCoupon] = useState(""); const [applied, setApplied] = useState<string | null>(null); const [cErr, setCErr] = useState("");
  const [m, setM] = useState<"bkash" | "card">("bkash"); const [step, setStep] = useState<"form" | "otp" | "work" | "ok" | "fail">("form");
  const [phone, setPhone] = useState(""); const [otp, setOtp] = useState(""); const [pin, setPin] = useState(""); const [err, setErr] = useState("");
  const [card, setCard] = useState(""); const [exp, setExp] = useState(""); const [cvc, setCvc] = useState(""); const [nm, setNm] = useState(""); const [failMsg, setFailMsg] = useState(""); const [done, setDone] = useState<Txn | null>(null);
  const base = interval === "annual" ? ANNUAL : MONTHLY; const pct = applied && mode === "new" ? COUPONS[applied].pct : 0; const total = Math.round(base * (1 - pct / 100));
  const applyCoupon = () => { const c = coupon.trim().toUpperCase(); if (COUPONS[c]) { setApplied(c); setCErr(""); } else { setApplied(null); setCErr("That code is not valid."); } };
  const finish = (txn: Txn, label: string) => {
    const now = Date.now(); const renews = now + (interval === "annual" ? 365 : 30) * DAY;
    if (change) { setBilling({ method: { type: m, label } }); toast("Payment method updated"); setDone(txn); setStep("ok"); return; }
    setBilling({ plan: "pro", status: "active", interval, renewsAt: renews, endsAt: undefined, graceEndsAt: undefined, method: { type: m, label }, coupon: applied ?? undefined, trialUsed: true });
    setDone(txn); setStep("ok");
  };
  const pay = async (label: string, ok: boolean, reason = "") => {
    setStep("work"); await wait(1500);
    if (!ok) { addTxn({ desc: "Pro subscription", amount: total, method: label, status: "failed" }); setFailMsg(reason); setStep("fail"); return; }
    if (change) { finish({ id: "", ts: Date.now(), desc: "", amount: 0, method: label, status: "success", ref: "" }, label); return; }
    const t = addTxn({ desc: `WhisperFlow Pro (${interval})${applied ? " with " + applied : ""}`, amount: total, method: label, status: "success" }); finish(t, label);
  };
  const submitBkash = () => {
    if (!/^01[3-9]\d{8}$/.test(phone)) { setErr("Enter an 11 digit bKash number, for example 01712345678."); return; }
    setErr(""); setStep("otp");
  };
  const confirmBkash = () => {
    if (otp !== "123456") { setErr("Wrong code. In this prototype the code is 123456."); return; }
    if (pin.length < 4) { setErr("Enter your 4 or 5 digit PIN (any digits work here)."); return; }
    setErr(""); void pay("bKash " + phone.slice(0, 3) + "****" + phone.slice(-3), true);
  };
  const submitCard = () => {
    const n = card.replace(/\s/g, "");
    if (n.length !== 16 || !/^\d+$/.test(n)) { setErr("Enter a 16 digit card number. Test card: 4242 4242 4242 4242"); return; }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp)) { setErr("Expiry should look like 08/29."); return; }
    if (!/^\d{3}$/.test(cvc)) { setErr("CVC is 3 digits."); return; }
    if (!nm.trim()) { setErr("Enter the name on the card."); return; }
    setErr("");
    if (n === "4000000000000002") void pay("Card ending " + n.slice(-4), false, "Your bank declined the card. Try another card or use bKash.");
    else void pay("Card ending " + n.slice(-4), true);
  };
  const title = change ? "Change payment method" : mode === "fix" ? "Update payment" : "Upgrade to Pro";
  return (
    <Modal title={title} onClose={onClose} wide>
      {step === "ok" ? (
        <div className="success"><div className="big-ok">✓</div><h3>{change ? "Method saved" : mode === "fix" ? "Payment received" : "Welcome to Pro"}</h3>
          {!change && done && <p>{taka(done.amount)} paid with {done.method}. Receipt {done.ref}. No weekly limit from now on.</p>}
          <div className="row gap"><button className="btn primary" onClick={() => { onClose(); go("dictate"); }}>Start dictating</button><button className="btn" onClick={onClose}>Close</button></div></div>
      ) : step === "fail" ? (
        <div className="success"><div className="big-ok bad">!</div><h3>Payment did not go through</h3><p>{failMsg}</p><div className="row gap"><button className="btn primary" onClick={() => { setStep("form"); setErr(""); }}>Try again</button><button className="btn" onClick={onClose}>Close</button></div></div>
      ) : step === "work" ? (
        <div className="success"><div className="spinner" /><h3>Processing payment…</h3><p className="muted">Please do not close this window.</p></div>
      ) : (
        <div className="checkout">
          <div>
            {mode === "new" && !change && <><h4>Billing period</h4><Seg value={interval} onChange={setInterval_} options={[["monthly", `Monthly ${taka(MONTHLY)}`], ["annual", `Annual ${taka(ANNUAL)} (save 20%)`]]} label="Billing period" />
              <h4>Coupon</h4><div className="row gap"><input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Try WELCOME20 or STUDENT" onKeyDown={(e) => e.key === "Enter" && applyCoupon()} /><button className="btn" onClick={applyCoupon}>Apply</button></div>
              {cErr && <div className="form-err">{cErr}</div>}{applied && <div className="note ok">✓ {COUPONS[applied].label}</div>}</>}
            <h4>Pay with</h4><Seg value={m} onChange={(v) => { setM(v); setErr(""); setStep("form"); }} options={[["bkash", "bKash"], ["card", "Card"]]} label="Payment method" />
            {m === "bkash" && step === "form" && (<div className="pay"><label className="field"><span>bKash number</span><input inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))} placeholder="01XXXXXXXXX" /></label>{err && <div className="form-err">{err}</div>}<button className="btn primary block-btn" onClick={submitBkash}>Send code</button></div>)}
            {m === "bkash" && step === "otp" && (<div className="pay"><div className="note info">A 6 digit code was sent to {phone}. <b>Prototype code: 123456</b></div>
              <label className="field"><span>Verification code</span><input inputMode="numeric" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="123456" /></label>
              <label className="field"><span>bKash PIN</span><input type="password" inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 5))} placeholder="any 4 to 5 digits" /></label>
              {err && <div className="form-err">{err}</div>}<button className="btn primary block-btn" onClick={confirmBkash}>Pay {taka(total)}</button><button className="link" onClick={() => { setStep("form"); setErr(""); }}>Use a different number</button></div>)}
            {m === "card" && (<div className="pay">
              <label className="field"><span>Card number</span><input inputMode="numeric" value={card} onChange={(e) => setCard(e.target.value.replace(/[^\d]/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim())} placeholder="4242 4242 4242 4242" /></label>
              <div className="two"><label className="field"><span>Expiry</span><input value={exp} onChange={(e) => { let v = e.target.value.replace(/[^\d]/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2); setExp(v); }} placeholder="MM/YY" /></label><label className="field"><span>CVC</span><input inputMode="numeric" value={cvc} onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 3))} placeholder="123" /></label></div>
              <label className="field"><span>Name on card</span><input value={nm} onChange={(e) => setNm(e.target.value)} /></label>
              <small className="muted">Test cards: 4242 4242 4242 4242 works. 4000 0000 0000 0002 is declined.</small>
              {err && <div className="form-err">{err}</div>}<button className="btn primary block-btn" onClick={submitCard}>{change ? "Save card" : `Pay ${taka(total)}`}</button></div>)}
          </div>
          <aside className="summary"><h4>Summary</h4>
            <div className="sum-row"><span>Pro, {interval}</span><span>{taka(base)}</span></div>
            {pct > 0 && <div className="sum-row good"><span>{applied}</span><span>-{taka(base - total)}</span></div>}
            <div className="sum-row total"><span>Due today</span><span>{change ? taka(0) : taka(total)}</span></div>
            <small className="muted block">Prototype prices. No real charge. Cancel any time and keep access to the end of the period.</small>
          </aside>
        </div>
      )}
    </Modal>
  );
}

function Cancel({ onClose }: { onClose: () => void }) {
  const { s, setBilling, toast } = useApp(); const [step, setStep] = useState<"why" | "offer" | "done">("why"); const [why, setWhy] = useState("Too expensive");
  const ends = s.billing.renewsAt ?? Date.now();
  return (
    <Modal title="Cancel Pro" onClose={onClose}>
      {step === "why" && (<><p>Sorry to see you go. What is the main reason?</p><div className="chips">{["Too expensive", "I do not use it enough", "Accuracy is not good enough", "Missing a feature", "Other"].map((x) => <button key={x} className={"chip" + (why === x ? " on" : "")} onClick={() => setWhy(x)}>{x}</button>)}</div><div className="row gap"><button className="btn" onClick={onClose}>Keep Pro</button><button className="btn primary" onClick={() => setStep("offer")}>Continue</button></div></>)}
      {step === "offer" && (<><div className="note info"><b>Need a break instead?</b><br />Pause billing for 1 month. You keep Pro until {fmtDate(ends, false)} and nothing is charged while paused.</div><div className="row gap"><button className="btn primary" onClick={() => { setBilling({ status: "paused", pausedUntil: ends + 30 * DAY }); toast("Billing paused for 1 month"); onClose(); }}>Pause for 1 month</button><button className="btn danger" onClick={() => { setBilling({ status: "ending", endsAt: ends }); setStep("done"); }}>Cancel anyway</button></div></>)}
      {step === "done" && (<><div className="note ok">Pro is cancelled. You keep full access until <b>{fmtDate(ends, false)}</b>, then your plan moves to Free ({FREE_LIMIT.toLocaleString()} words a week).</div><button className="btn primary" onClick={onClose}>Done</button></>)}
    </Modal>
  );
}

function TeamModal({ onClose }: { onClose: () => void }) {
  const { toast } = useApp(); const [sent, setSent] = useState(false); const [email, setEmail] = useState(""); const [seats, setSeats] = useState("5-10");
  return (
    <Modal title="Talk to sales" onClose={onClose}>
      {sent ? <><div className="note ok">✓ Request received. A person will reply within one working day (Sunday to Thursday).</div><button className="btn primary" onClick={onClose}>Close</button></> : (<>
        <label className="field"><span>Work email</span><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></label>
        <label className="field"><span>Team size</span><select value={seats} onChange={(e) => setSeats(e.target.value)}><option>5-10</option><option>11-50</option><option>51-200</option><option>200+</option></select></label>
        <button className="btn primary" onClick={() => { if (!/.+@.+\..+/.test(email)) { toast("Enter a valid email", "err"); return; } setSent(true); }}>Request a call</button></>)}
    </Modal>
  );
}

function ReceiptModal({ t, onClose }: { t: Txn; onClose: () => void }) {
  const [company, setCompany] = useState("");
  const html = () => `<!doctype html><meta charset="utf-8"><title>Receipt ${t.ref}</title><body style="font-family:Arial;max-width:560px;margin:40px auto;color:#111"><h2>WhisperFlow receipt (prototype)</h2><p>Receipt no: <b>${t.ref}</b><br>Date: ${fmtDate(t.ts)}${company ? "<br>Billed to: " + company.replace(/</g, "&lt;") : ""}</p><table width="100%" style="border-collapse:collapse"><tr><td style="border-bottom:1px solid #ccc;padding:8px 0">${t.desc}</td><td align="right" style="border-bottom:1px solid #ccc">৳${t.amount.toLocaleString("en-IN")}</td></tr><tr><td style="padding:8px 0"><b>Total paid</b></td><td align="right"><b>৳${t.amount.toLocaleString("en-IN")}</b></td></tr></table><p>Paid with ${t.method}. This is a mock receipt from a prototype and is not a tax document.</p></body>`;
  return (
    <Modal title={"Receipt " + t.ref} onClose={onClose} footer={<><button className="btn" onClick={onClose}>Close</button><button className="btn primary" onClick={() => download(`WhisperFlow receipt ${t.ref}.html`, html(), "text/html")}>Download receipt</button></>}>
      <div className="receipt"><div className="sum-row"><span>{t.desc}</span><b>{taka(t.amount)}</b></div><div className="sum-row"><span>Method</span><span>{t.method}</span></div><div className="sum-row"><span>Date</span><span>{fmtDate(t.ts)}</span></div></div>
      <label className="field"><span>Company name on the receipt (optional)</span><input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="For your accounts team" /></label>
    </Modal>
  );
}
