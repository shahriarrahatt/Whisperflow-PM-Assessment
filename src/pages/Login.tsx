import { useState } from "react";
import { useApp } from "../lib/store";
import { DEMO_EMAIL, DEMO_PASSWORD } from "../lib/seed";

export function Login() {
  const { login, loginGoogle, toast } = useApp();
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [show, setShow] = useState(false);
  const [err, setErr] = useState<string | null>(null); const [busy, setBusy] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); if (!email || !pw) { setErr("Enter your email and password."); return; }
    setBusy(true); setTimeout(() => { const r = login(email, pw); setErr(r); setBusy(false); }, 500);
  };
  return (
    <div className="login">
      <div className="login-art">
        <div className="brand big"><span className="logo">〰</span><b>WhisperFlow</b></div>
        <h1>Speak Bangla, English or both.<br />Get clean text in any app.</h1>
        <ul className="ticks">
          <li>Banglish in, the right script out</li>
          <li>Works in WhatsApp, Slack, Gmail and AI tools</li>
          <li>No audio kept. Pay in taka with bKash or card</li>
        </ul>
        <p className="muted small">Product prototype for the WhisperFlow PM take-home. Everything runs in your browser. No server, no real payments.</p>
      </div>
      <form className="login-card" onSubmit={submit} noValidate>
        <h2>Sign in</h2>
        <p className="muted">Welcome back. Use the demo account to explore.</p>
        <button type="button" className="btn block-btn google" onClick={() => { loginGoogle(); toast("Signed in with Google (demo account)"); }}><span className="g">G</span> Continue with Google</button>
        <div className="or"><span>or use email</span></div>
        <label className="field"><span>Email</span><input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></label>
        <label className="field"><span>Password</span>
          <div className="pw"><input type={show ? "text" : "password"} autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Your password" />
            <button type="button" className="link" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button></div></label>
        {err && <div className="form-err" role="alert">{err}</div>}
        <button className="btn primary block-btn" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        <div className="row between small"><button type="button" className="link" onClick={() => toast("Prototype: no email is sent. Use the demo credentials.", "warn")}>Forgot password?</button>
          <button type="button" className="link" onClick={() => toast("Sign-up is closed in the prototype. Use the demo account.", "warn")}>Create account</button></div>
        <div className="demo-box">
          <b>Demo credentials</b>
          <div className="mono">Email: {DEMO_EMAIL}<br />Password: {DEMO_PASSWORD}</div>
          <button type="button" className="btn sm" onClick={() => { setEmail(DEMO_EMAIL); setPw(DEMO_PASSWORD); setErr(null); }}>Fill them in</button>
        </div>
      </form>
    </div>
  );
}
