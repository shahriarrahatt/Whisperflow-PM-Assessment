# WhisperFlow prototype

Voice dictation for Bangladesh. Speak Bangla, English or a mix ("Banglish") and get clean text in any app. This is the clickable, frontend-only prototype for the Senior PM take-home.

- **Live demo:** add your Vercel link here after deploying (steps below)
- **Stack:** Vite, React 18, TypeScript, plain CSS. No backend, no database, no API keys.
- **Docs:** everything for the assessment is in [`docs/`](docs)

## Login

| Field | Value |
|---|---|
| Email | `demo@whisperflow.app` |
| Password | `Banglish@2026` |

The login screen has a "Fill them in" button. "Continue with Google" is a mock and signs in the same demo account.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Other commands: `npm run build` (production build to `dist/`), `npm run preview`, `npm run typecheck`.
Needs Node 18 or newer.

## Five-line summary of key product bets

1. **Banglish first:** one sentence can switch between Bangla and English, and the user chooses the output script (Bangla with English words, Roman Bangla, or English).
2. **Windows push-to-talk, anywhere:** the first customer is the Banglish office professional, so we win one platform and one persona before widening.
3. **Trust is the feature:** audio is deleted once text is ready, password fields are never typed into, and the user controls how long text history is kept.
4. **Priced the Bangladesh way:** bKash and card in taka, and a free 8,000 words a week that resets every Sunday (most offices are closed Friday and Saturday).
5. **Fix it once, it stays fixed:** unsure words are flagged and one tap adds them to a personal dictionary, so accuracy improves per user without retraining.

## What to click (eight flows)

The **Help and tour** page has a checklist that ticks as you go.

1. **Onboarding:** language and script, mic test, hotkey capture, first dictation. Resumable. Replay from Settings or Help.
2. **Core dictation:** pick a sample (or attach any audio file), play it, press **Transcribe this clip**. Watch the stages and live words.
3. **Edit:** change script and tone, edit the text, undo and redo, see the raw words, copy as one line or Markdown.
4. **Teach it a word:** run "Daily standup update". It hears "Tip Soy". Tap **Tipsoi** and the word is remembered.
5. **Insert into an app:** WhatsApp, Slack, Gmail, ChatGPT, Messenger, Notepad. Also try the admin-mode app (clipboard fallback) and the password field (blocked on purpose).
6. **History:** search, filters, favorites, re-run, delete to Trash, restore, clear all, retention.
7. **Billing:** upgrade with bKash (OTP `123456`, any PIN) or card, coupons, receipts, cancel or pause, failed renewal with a 3 day grace period.
8. **Limits and weak network:** hit the free weekly limit (Plan and billing, Demo controls, "Use 7,990 words"), and dictate on a simulated weak network where audio waits and sends when you reconnect.

Also included: dictionary and snippets, settings (shortcuts, audio, defaults, privacy, accessibility, devices), download my data, delete account, dark mode, larger text, high contrast, reduce motion, and a phone-width layout.

### Test values

| What | Value |
|---|---|
| bKash number | any `01XXXXXXXXX` (11 digits, starts 013 to 019) |
| bKash code | `123456` |
| bKash PIN | any 4 to 5 digits |
| Card that works | `4242 4242 4242 4242`, any future expiry, any 3 digit CVC |
| Card that is declined | `4000 0000 0000 0002` |
| Coupons | `WELCOME20` (20% off first payment), `STUDENT` (50% off) |

## What is real and what is mocked

| Real in the browser | Simulated |
|---|---|
| Every click path, forms, validation, edits, undo and redo | Speech to text. Each sample clip has a prepared transcript |
| Audio playback and waveform (decoded with WebAudio) | The 2 to 3 second pipeline (labelled "Simulated") |
| Dictionary, snippets, history, retention, Trash | Payments, bKash code, receipts (downloadable HTML) |
| Usage meter and the Sunday 00:00 Bangladesh time weekly reset | Devices, email, support, sales contact |
| Billing states, grace period, dark mode and accessibility settings | Typing into other Windows apps (a mock window is shown) |
| Microphone level meter (real if you allow the mic, simulated if not) | Your own voice is **not** transcribed. The selected sample is |

- **Sample audio** is synthetic speech (espeak-ng), so it sounds robotic. It lets you hear real Bangla and English without a real person's voice.
- **Attach your own file:** any audio file is accepted and matched to the closest sample transcript, so the flow works end to end.
- **State** is saved in your browser (`localStorage`). **Reset demo** (Plan and billing, or Help) restores the starting data.
- **Prices** (Pro 499 taka a month, 4,790 a year) are prototype placeholders, not a pricing decision.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New, Project**, and import the repository.
3. Keep the detected settings (framework Vite, build `npm run build`, output `dist`). `vercel.json` already sets them.
4. Deploy, then paste the link at the top of this README.

## Repo layout

```
docs/        customer profiles, feature list, roadmap, architecture, promptlog
src/pages/   Login, Onboarding, Dictate, History, Dictionary, Billing, Settings, Help
src/lib/     store (persisted state), dictation engine (simulated), seed data, helpers
src/data/    canned transcripts for the sample clips (generated)
public/audio sample clips (mp3)
tools/       scripts that generated the sample audio and transcripts
```

To regenerate the sample audio: `pip install espeakng-loader numpy` and run `python tools/clips.py` (needs `ffmpeg`).
