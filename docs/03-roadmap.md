# Roadmap with timeline view

From a 13-week Windows MVP to a 12-month product

11 December 2026

---

## 1. Launch a Windows-only MVP in 13 weeks with 4 engineers and 1 QA, then grow in three 3-month phases

The MVP does one job from start to finish: a user speaks Bangla, English or a mix, and clean text appears in the app they are using. It includes the free word limit, billing and subscription. Our estimate, built feature by feature, uses 142 of 182 build days (78%) and holds back 40 days (22%) for bugs, beta fixes and surprises.

| Item | Number |
|---|---|
| Team | 4 full-stack engineers, 1 QA |
| Time | 13 weeks, 5 days a week, no holidays assumed |
| Build capacity | 182 engineer-days (260 calendar days at 70% build time) |
| Core MVP | 126 days (69%) |
| Stretch, cut first | 16 days (9%) |
| Reserve | 40 days (22%) |
| QA plan | 41 of 45 build days |

Five reasons support this plan:

1. **The scope is one loop, not a suite.** A user holds a key, speaks, gets clean text in the app they are in, can fix it fast, hits a free limit and can pay. Everything else waits.
2. **The plan uses 78% of capacity and holds back 22%.** The core MVP is 126 days, the stretch list is 16 days, and 40 days are kept for bugs, beta fixes and surprises. The busy sprints run at 88 to 91%.
3. **Outside approvals are the real schedule risk, so they start in week 1.** bKash, the card gateway, the code signing certificate and the privacy policy are not engineering work, and each can take weeks.
4. **Every sprint ends with something that works.** First words appear in week 4, Banglish works in week 6, payments work in test mode in week 8 and live in week 10. Nothing is left to a last-minute joining.
5. **Pressure has a clear order.** Six checkpoints say when to act, and a four-step cut list says what goes first. Quality is never traded for the date.

| Phase | When | Focus | Planned days |
|---|---|---|---|
| MVP | Months 1 to 3 | Windows dictation, free limit, billing, subscription | 142 |
| Phase 2 | Months 4 to 6 | Reach shop owners and deepen the desktop product | 142 |
| Phase 3 | Months 7 to 9 | Mac and teams | 133 |
| Phase 4 | Months 10 to 12 | Company-ready and new surfaces | 140 |

---

## 2. Capacity: what 4 engineers and 1 QA can really do

| Step | Engineers | QA |
|---|---|---|
| Working days in 13 weeks | 65 each, 260 in total | 65 |
| Build time (70%) | 182 | 45 |
| Planned | 142 | 41 |
| Reserve | 40 | 4 |

**Assumptions**

- 5 working days a week for 13 weeks. No holidays or leave, as directed. Any day lost comes out of the reserve
- Build time is 70% of the calendar. The rest goes to meetings, reviews, bugs, support and learning
- We buy, not build: hosted login, email, analytics, crash reports, payment gateways, speech and language providers
- Windows 10 and 11 only. No Mac, Android or iPhone in the MVP
- No designer. We use a ready-made UI kit
- Engineers are full-stack and lend time across lanes. Lane names show the main owner
- Day counts are planning estimates by feature. We re-estimate at the end of week 2, once the speech provider is chosen

| Who | Lane | Main work |
|---|---|---|
| Engineer 1 | Desktop client | App shell, hotkey, pill, insert at cursor, fallbacks, compatibility fixes |
| Engineer 2 | Voice engine | Speech pipeline, streaming, Banglish tuning, output styles, cleanup |
| Engineer 3 | Money and foundation | Login, cloud setup, plans, word counting, limit, bKash, cards, renewal |
| Engineer 4 | Product experience | Onboarding, edit panel, dictionary, history, settings, privacy, website. Pairs with Engineer 1 on insert in weeks 3 to 6 |
| QA | Quality | Banglish test set, compatibility checks, billing tests, regression, beta triage |

---

## 3. What is in the MVP, and what is not

Core items (126 days) must ship. Stretch items (16 days) ship only if the sprint gates are green. Feature IDs match the feature list.

### Desktop client: 30 core days, 9 stretch days

| Feature IDs | What | Days | Weeks | Tier |
|---|---|---|---|---|
| PLT-01 | Windows app shell, tray icon, installer | 5 | 1 to 2 | Core |
| CAP-01 | Hold-to-talk hotkey | 3 | 2 to 3 | Core |
| CAP-03 | Recording pill | 2 | 3 to 4 | Core |
| CAP-04, CAP-05 | Cancel and accidental press guard | 1 | 3 to 4 | Core |
| INS-01 | Insert at cursor on Windows | 7 | 3 to 5 | Core |
| INS-04 | Clipboard fallback | 2 | 6 to 7 | Core |
| INS-05 | Result popup fallback | 2 | 6 to 7 | Core |
| INS-07 | Password field block | 1 | 7 | Core |
| CAP-09 | Keep audio until sent | 2 | 5 to 6 | Core |
| INS-06 | Fixes from the app compatibility list | 4 | 6 to 10 | Core |
| PLT-07 | Local encrypted storage | 1 | 5 | Core |
| CAP-02 | Hands-free toggle | 2 | 11 to 12 | Stretch |
| SET-01 | Start at login | 1 | 11 | Stretch |
| INS-08 | Undo last insert | 1 | 11 | Stretch |
| EDT-01 | Review before insert | 2 | 11 to 12 | Stretch |
| PLT-03 | Auto-update | 3 | 11 to 12 | Stretch |

### Voice engine: 30 core days, 6 stretch days

| Feature IDs | What | Days | Weeks | Tier |
|---|---|---|---|---|
| PLT-05 | Speech pipeline service | 6 | 1 to 3 | Core |
| PLT-15 | Provider abstraction layer | 2 | 2 to 3 | Core |
| CAP-08 | Audio streaming | 3 | 3 to 4 | Core |
| LNG-01 | Mixed Bangla and English tuning on the test set | 6 | 3 to 9 | Core |
| LNG-02 | Language mode setting | 1 | 5 | Core |
| LNG-04 | Mixed-script output | 2 | 5 to 6 | Core |
| LNG-05 | Roman Bangla output | 1 | 5 to 6 | Core |
| LNG-06 | Bangla to English output | 1 | 6 | Core |
| LNG-10 | Local names and places list | 2 | 5 to 6 | Core |
| FMT-01, FMT-02, FMT-03 | Cleanup, filler words, punctuation and danda | 3 | 6 to 7 | Core |
| FMT-07 | Keep original | 1 | 7 | Core |
| PLT-14 | Job queue and retries | 1 | 3 | Core |
| FMT-06 | Tone presets (Casual, Professional) | 2 | 11 to 12 | Stretch |
| PLT-29 | Synthetic test dictation every minute | 1 | 11 | Core |
| FMT-25 | Short-clip fast path (skip language model) | 1 | 11 | Stretch |
| PLT-31 | Second speech provider adapter | 3 | 11 to 12 | Stretch |

### Money: 35 core days, 0 stretch days

| Feature IDs | What | Days | Weeks | Tier |
|---|---|---|---|---|
| PLT-04, ONB-01 | Accounts, sessions, Google login (hosted login service) | 3 | 1 to 2 | Core |
| PLT-16, PLT-17 | Cloud setup, deployment, monitoring, backups | 3 | 1 to 2 | Core |
| PLT-11 | Email service | 1 | 4 | Core |
| BIL-01 | Plans and limits config | 2 | 3 to 4 | Core |
| PLT-06 | Usage metering and rate limits | 3 | 5 to 7 | Core |
| BIL-02 | Free weekly word limit (8,000 words) | 2 | 7 | Core |
| PLT-18 | Cost per user tracking (speech and language spend) | 2 | 3 to 5 | Core |
| BIL-07 | bKash checkout | 5 | 6 to 10 | Core |
| BIL-08 | Card payments through one gateway | 4 | 6 to 10 | Core |
| BIL-09 | Auto-renew and reminders | 3 | 9 to 10 | Core |
| BIL-14 | Failed payment handling | 2 | 9 to 10 | Core |
| BIL-12 | Cancel flow | 1 | 10 | Core |
| BIL-10 | Email receipts | 1 | 10 | Core |
| PLT-08 | Minimal remote settings and kill switch | 1 | 2 | Core |
| PLT-30 | Daily spend alarm | 1 | 11 | Core |
| OPS-06 | Free-plan abuse limits per device | 1 | 11 | Core |

### Product experience: 31 core days, 1 stretch day

| Feature IDs | What | Days | Weeks | Tier |
|---|---|---|---|---|
| ONB-09, PLT-09, PLT-10 | Early access list, crash reports, analytics | 3 | 1 to 4 | Core |
| ONB-04 to ONB-08, ONB-16 | Onboarding: welcome, language, mic test, hotkey, first dictation | 5 | 7 to 10 | Core |
| EDT-02 | Edit panel | 3 | 4 to 6 | Core |
| DCT-01, EDT-04 | Personal dictionary and remember this word | 2 | 8 to 9 | Core |
| EDT-07 | Report a bad result | 1 | 8 | Core |
| BIL-03, BIL-04, BIL-05 | Usage meter, limit reached screen, pricing page | 4 | 8 to 9 | Core |
| HIS-01, HIS-02, HIS-03 | History: list, re-copy, delete | 2 | 8 to 9 | Core |
| SET-05, SET-06, SET-07 | Settings and account deletion | 2 | 8 to 9 | Core |
| PRV-01 to PRV-04, PRV-12 | Privacy promise, no audio kept, consent, encryption, data deletion | 3 | 6 to 10 | Core |
| PLT-12 | Website and download page | 2 | 9 to 10 | Core |
| HLP-01 | Contact support link | 1 | 10 | Core |
| EDT-03 | One-click regenerate | 1 | 11 | Stretch |
| OPS-01, OPS-03, OPS-09 | Thin admin tools: look up user, change plan, run deletion | 3 | 11 to 12 | Core |

**Not in the MVP**

| Item | Where it goes |
|---|---|
| Mac, Android, iPhone | Phases 2 to 4 |
| Teams, sharing, notes, meetings, integrations | Phase 3 and 4 |
| Snippets, app-aware tone, command mode, noise reduction, mic picker | Phase 2 |
| More payment methods, annual plans, coupons, PDF invoices, billing history | Phase 2 |
| Web account portal, sync across devices | Phase 2 |
| Bangla interface (English only in the MVP) | Phase 2 |
| Independent penetration test | Phase 2. The MVP uses a security checklist and QA privacy checks |

---

## 4. Timeline view: seven checkpoints from week 2 to launch

Weeks 1 to 10 build the product. Weeks 11 and 12 harden it with real beta users. Week 13 is the staged launch.

| Week | Checkpoint | What must be true |
|---|---|---|
| 2 | M1 Foundations | Speech provider chosen. App installs and signs in. Backend deployed. Applications filed. |
| 4 | M2 First words | Hold a key, speak, text appears in Notepad and Slack. Rough, but complete. |
| 6 | M3 Banglish works | Three output styles, cleanup, fallbacks. Free limit counts words. Staff dogfood starts (about 10 people). |
| 8 | M4 Pay in test mode | Onboarding, edit panel, dictionary, limit screen and pricing page done. bKash and card work in test mode. |
| 10 | M5 Live money, feature freeze | Live payments, renewal, cancel, receipts, history, settings, privacy, website. Closed beta opens (30 users). No new features after this week. |
| 12 | M6 Ready to ship | Beta fixes, third regression cycle, go or no-go decision. |
| 13 | M7 Staged launch | Open to the early access list in batches (50, 200, then everyone). Team watches support and errors. |

**Gantt view (week 1 to 13)**

| Work | W1 | W2 | W3 | W4 | W5 | W6 | W7 | W8 | W9 | W10 | W11 | W12 | W13 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Outside work: File bKash and card applications, follow up | x | x | x | x | x | x | x | x | x |  |  |  |  |
| Outside work: Privacy policy and terms |  | x | x | x | x |  |  |  |  |  |  |  |  |
| Outside work: Windows code signing certificate | x | x | x | x |  |  |  |  |  |  |  |  |  |
| Outside work: Speech provider test, then decision | x | x |  |  |  |  |  |  |  |  |  |  |  |
| Desktop client: App shell and installer | C | C |  |  |  |  |  |  |  |  |  |  |  |
| Desktop client: Hotkey, pill, cancel |  | C | C | C |  |  |  |  |  |  |  |  |  |
| Desktop client: Insert at cursor and fallbacks |  |  | C | C | C | C |  |  |  |  |  |  |  |
| Desktop client: Keep audio, compatibility fixes |  |  |  |  |  | C | C | C | C | C |  |  |  |
| Desktop client: Auto-update, undo, review, hands-free |  |  |  |  |  |  |  |  |  |  | s | s |  |
| Voice engine: Speech pipeline, provider layer | C | C | C |  |  |  |  |  |  |  |  |  |  |
| Voice engine: Streaming and local names |  |  | C | C | C |  |  |  |  |  |  |  |  |
| Voice engine: Banglish tuning on test set |  |  | C | C | C | C | C | C |  |  |  |  |  |
| Voice engine: Output styles and cleanup |  |  |  |  | C | C |  |  |  |  |  |  |  |
| Voice engine: Tone presets, second speech adapter, short-clip path |  |  |  |  |  |  |  |  |  |  | s | s |  |
| Voice engine: Synthetic test dictation |  |  |  |  |  |  |  |  |  |  | C |  |  |
| Money: Login, accounts, cloud setup, remote settings | C | C | C |  |  |  |  |  |  |  |  |  |  |
| Money: Spend alarm, device abuse limits |  |  |  |  |  |  |  |  |  |  | C |  |  |
| Money: Plans, metering, cost tracking, free limit |  |  | C | C | C | C | C |  |  |  |  |  |  |
| Money: bKash and card checkout |  |  |  |  |  |  | C | C | C | C |  |  |  |
| Money: Renewal, failed payment, cancel, receipts |  |  |  |  |  |  |  |  | C | C |  |  |  |
| Product experience: Early access list, crash, analytics |  | C | C | C | C |  |  |  |  |  |  |  |  |
| Product experience: Onboarding |  |  |  |  | C | C | C | C |  |  |  |  |  |
| Product experience: Edit panel, dictionary |  |  |  |  | C | C | C | C |  |  |  |  |  |
| Product experience: Usage meter, limit screen, pricing page |  |  |  |  |  |  | C | C |  |  |  |  |  |
| Product experience: History, settings, privacy |  |  |  |  |  | C | C | C | C |  |  |  |  |
| Product experience: Website, support link |  |  |  |  |  |  |  |  | C | C |  |  |  |
| Product experience: Thin admin tools |  |  |  |  |  |  |  |  |  |  | C | C |  |
| QA: Banglish test set | Q | Q | Q |  |  |  |  |  |  |  |  |  |  |
| QA: Compatibility and accuracy runs |  |  |  | Q | Q | Q | Q | Q | Q | Q |  |  |  |
| QA: Billing and renewal tests |  |  |  |  |  |  | Q | Q | Q | Q | Q |  |  |
| QA: Regression and beta triage |  |  |  |  |  |  |  |  |  | Q | Q | Q | Q |
| Whole team: Hardening, beta fixes, spill-over |  |  |  |  |  |  |  |  |  |  | H | H |  |
| Whole team: Launch in batches |  |  |  |  |  |  |  |  |  |  |  |  | H |

Key: C core build, s stretch, x outside work and decisions, Q QA, H hardening and launch.

---

## 5. Load check: no sprint is planned past 91%

| Sprint | Weeks | Capacity | Core | Stretch | Free | Load |
|---|---|---|---|---|---|---|
| Sprint 1 | 1 to 2 | 28 | 20 | 0 | 8 | 71% |
| Sprint 2 | 3 to 4 | 28 | 25 | 0 | 3 | 88% |
| Sprint 3 | 5 to 6 | 28 | 25 | 0 | 3 | 91% |
| Sprint 4 | 7 to 8 | 28 | 25 | 0 | 3 | 90% |
| Sprint 5 | 9 to 10 | 28 | 25 | 0 | 3 | 88% |
| Sprint 6 | 11 to 12 | 28 | 6 | 16 | 6 | 79% |
| Launch week | 13 | 14 | 0 | 0 | 14 | 0% |

Free days are the reserve. They absorb bugs, sick days and rework, and in weeks 11 to 13 they carry beta fixes.

| Lane | Core | Stretch | Total | Share of one engineer's 45 days |
|---|---|---|---|---|
| Desktop client | 30 | 9 | 39 | 86% |
| Voice engine | 30 | 6 | 36 | 79% |
| Money | 35 | 0 | 35 | 77% |
| Product experience | 31 | 1 | 32 | 70% |

The desktop client is the heaviest lane and the riskiest. Engineer 4 pairs with it in weeks 3 to 6.

**QA plan**

| Work | Days | Weeks |
|---|---|---|
| Banglish test set, 300+ sentences | 6 | 1 to 3 |
| Weekly accuracy scoring with the voice engineer | 3 | 4 to 10 |
| Compatibility checks on 12 Windows apps | 6 | 4 to 10 |
| Clean install and first-run tests on 4 laptop types | 3 | 6 to 9 |
| Limit, billing and renewal tests (test mode, then live) | 7 | 7 to 11 |
| Privacy checks: no audio kept, data deletion | 2 | 8 to 10 |
| Three regression cycles | 7 | 5 to 12 |
| Beta feedback triage | 4 | 10 to 13 |
| Release checklist and launch checks | 3 | 12 to 13 |
| **Total** | **41** | |

---

## 6. Dependencies: outside work comes first

| Dependency | Type | Needed by | If late | How we manage it |
|---|---|---|---|---|
| Speech provider choice | Outside + decision | Week 2 | Everything in the voice engine waits on it | Run a 2-week test of 2 or 3 providers on our test set. If no clear winner by the end of week 2, pick the cheapest of the top two and keep the provider layer so we can switch |
| bKash merchant approval | Outside | Test access by week 7, live by week 10 | No bKash billing | File in week 1. Needs trade licence, bank account, privacy policy and terms. Fallback: card only, or free launch |
| Card gateway approval | Outside | Test access by week 7, live by week 10 | No card billing | File in week 1 with a second gateway as backup if the first is slow |
| Privacy policy and terms | Outside | Week 5 | Gateways and signing may refuse without them | Start in week 2 with a lawyer or a template reviewed by one |
| Windows code signing certificate | Outside | Week 4 | Windows warns users the app is unsafe | Order in week 1. Checking the company can take 1 to 3 weeks |
| Business setup: trade licence, bank account, accountant | Outside | Week 1 | Blocks both payment approvals and tax rules | Confirm what already exists in week 1 |
| Banglish test set (300+ sentences) | Inside, QA | Week 3 | Without it, accuracy is opinion and tuning is blind | QA records with 10 to 15 volunteers across accents, topics and noise |
| Cost of the 8,000-word free cap | Inside + outside | Week 6 | Free users could cost more than they bring in | Track cost per user from the first staff tests (PLT-18). If the average free user costs too much, lower the cap or limit length per dictation. Both are settings (BIL-01), not code |
| QA is one person | Inside | All weeks | A sick week stops testing | Engineers own unit tests and run the regression checklist if QA is out. QA is planned at 91% on purpose, with no stretch work |
| Cloud, domain and accounts for hosted services | Inside | Week 1 | Blocks deployment and login | Set up on day 1 by the money engineer |
| App shell, then insert at cursor | Inside chain | Weeks 2 to 5 | Nothing is demoable before it | One engineer owns it from week 1. Others do not wait on it |
| Speech pipeline, then output styles, then cleanup | Inside chain | Weeks 3 to 6 | No Banglish quality before it | Voice engineer works on the pipeline first, with a fixed test clip |
| Accounts, then plans config, then metering, then limit screen | Inside chain | Weeks 3 to 8 | Billing needs a user and a plan to attach to | Login is done by week 3 so billing can start on schedule |
| Test laptops (4 types, Windows 10 and 11) | Inside | Week 4 | Compatibility results would be guesses | Buy or borrow in the first month |

---

## 7. Under pressure: checkpoints and a cut list

**Checkpoints**

| When | Warning sign | Action |
|---|---|---|
| End of week 2 | Provider not chosen | Pick the best of the top two within 3 days. Do not extend the test |
| End of week 4 | No first words demo (M2 missed) | Freeze all stretch work. Move the second engineer from money to the desktop client for 1 week |
| End of week 6 | Banglish quality below 7 in 10 acceptable on the test set | Add 1 week of tuning from reserve. Cut tone presets and number formats |
| End of week 8 | Payments not working in test mode | Drop card payments from the MVP. Launch with bKash only |
| End of week 10 | Live payments not approved or not working | Launch the free plan with the word limit first. Switch on paid plans 2 to 3 weeks later |
| End of week 12 | Beta accuracy below 9 in 10 needing at most one small fix | Delay launch by up to 2 weeks. Do not ship weak quality to hit the date |

**Cut list, in order**

| Step | What | Detail | Days |
|---|---|---|---|
| 1 | Stretch items | Auto-update, hands-free toggle, start at login, undo last insert, review mode, tone presets, one-click regenerate, short-clip path, second speech adapter (16 days) | 16 |
| 2 | Smaller scope on core items | Sensitive-field block shows a warning only. Cancel flow becomes a support email. Fewer apps in the compatibility list (8, not 12) | 5 |
| 3 | Card payments | Launch with bKash only. Add cards after launch | 4 |
| 4 | Live paid plans | Launch free with the limit. Turn on paid plans 2 to 3 weeks later | 16 |

**Never cut**

- Hold-to-talk and insert at cursor
- Banglish recognition and the three output styles
- Fallbacks (clipboard, popup) and the edit panel
- The free word limit
- At least one working payment route with renewal
- The privacy promise: no audio kept by default

---

## 8. After the MVP: three more phases with the same team

Each phase has the same capacity as the MVP (182 build days). We plan about 75% and keep the rest. Each phase is re-estimated before it starts, and its gate decides whether the plan changes.

**Twelve-month view**

| Track | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 | M9 | M10 | M11 | M12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Windows desktop: MVP: dictation, limit, billing | M | M | M |  |  |  |  |  |  |  |  |  |
| Windows desktop: Depth: snippets, tone, command mode, noise reduction |  |  |  | 2 | 2 | 2 |  |  |  |  |  |  |
| Mobile: Web dictation page |  |  |  | 2 |  |  |  |  |  |  |  |  |
| Mobile: Android app and voice keyboard |  |  |  | 2 | 2 | 2 |  |  |  |  |  |  |
| Mobile: iPhone app and keyboard |  |  |  |  |  |  |  |  |  | 4 | 4 | 4 |
| Mac and browser: macOS app |  |  |  |  |  |  | 3 | 3 | 3 |  |  |  |
| Mac and browser: Chrome and Edge extension |  |  |  |  |  |  |  | 3 | 3 |  |  |  |
| Money: MVP billing: bKash and cards | M | M | M |  |  |  |  |  |  |  |  |  |
| Money: More ways to pay, annual plans, coupons |  |  |  | 2 | 2 | 2 |  |  |  |  |  |  |
| Money: Team billing |  |  |  |  |  |  | 3 | 3 | 3 |  |  |  |
| Platform: Sync, web account portal |  |  |  | 2 | 2 | 2 |  |  |  |  |  |  |
| Teams and work tools: Teams, shared dictionary |  |  |  |  |  |  | 3 | 3 | 3 |  |  |  |
| Teams and work tools: Notes, Slack, Gmail, Docs |  |  |  |  |  |  | 3 | 3 | 3 |  |  |  |
| Company and developers: Company IT controls |  |  |  |  |  |  |  |  |  | 4 | 4 | 4 |
| Company and developers: Meeting notes |  |  |  |  |  |  |  |  |  | 4 | 4 | 4 |
| Company and developers: Public API |  |  |  |  |  |  |  |  |  |  | 4 | 4 |

Key: M is the MVP, 2, 3 and 4 are the phases.

### Phase 2 (Months 4 to 6): Reach shop owners and deepen the desktop product

Shop owners are the second customer and live on Android. Desktop users need depth to stay. Both use the same voice engine and billing, so reuse is high.

| Feature group | Why | Days |
|---|---|---|
| Web dictation page (MOB-10) | Cheap first step on phones. Tests mobile demand before the keyboard | 8 |
| Android app and voice keyboard (MOB-01, MOB-05, MOB-15, MOB-16, MOB-17, PLT-23) | Mic button in Messenger and WhatsApp. Biggest new build, native Android work | 40 |
| Sync across devices (HIS-08, PLT-20, ONB-17) | Needed once users have a phone and a laptop | 12 |
| Snippets, auto-learn dictionary, import (DCT-02, DCT-03, DCT-04) | Saves daily typing. Raises retention | 10 |
| App-aware tone and per-app rules (FMT-09, INS-11) | Email stays formal, chat stays casual, without settings | 8 |
| Command mode on selected text (CMD-01, CMD-03) | Rewrite by voice. A top request in similar tools | 10 |
| Mic picker, noise reduction, quiet mode (CAP-06, CAP-07, CAP-11) | Fixes the most common complaints from open offices | 8 |
| More ways to pay (BIL-15, BIL-17, BIL-18, BIL-19, BIL-10, BIL-11, BIL-21) | Nagad, Rocket, annual plans, coupons, student discount, referral, PDF invoices, billing history, refund tool | 23 |
| Number formats, full feature flags and experiments, try-saying library (LNG-09, PLT-08 full, HLP-03) | Items trimmed from the MVP to protect the date. A minimal remote settings file stays in the MVP | 5 |
| Web account portal, history filters, retention (PLT-13, HIS-04, HIS-06) | Self-serve account and privacy control | 10 |
| Undo, replace selection, smart spacing (INS-08, INS-09, INS-10) | Polish on the insert experience | 8 |
| **Total planned** | 78% of 182 days, 40 held back | **142** |

**Gate:** If the waitlist shows more than 30% of users on Mac, swap the Android keyboard and the Mac app, so Mac comes first.

### Phase 3 (Months 7 to 9): Mac and teams

By now individual users are happy. Teams are how one user becomes ten, and Mac covers the remaining professionals.

| Feature group | Why | Days |
|---|---|---|
| macOS app (PLT-02, INS-02) | Same product on Mac, with a permission guide | 35 |
| Teams (TEAM-03 to TEAM-08, TEAM-16, BIL-26) | Workspace, roles, shared dictionary and snippets, admin dashboard, team billing | 40 |
| Chrome and Edge extension (MOB-08) | Dictate into web apps where native insert is shaky | 12 |
| Notes and quick capture (NOT-01 to NOT-04, NOT-07, NOT-15) | Capture when there is no text box | 20 |
| Slack, Gmail and Docs connections (INT-01, INT-03, INT-04, INT-13) | Send text where work happens | 14 |
| Share links and copy for chat (TEAM-01, TEAM-02) | Lets one user show another | 6 |
| Personal stats and weekly digest (HIS-09, HIS-11) | Shows time saved. Supports renewal | 6 |
| **Total planned** | 73% of 182 days, 49 held back | **133** |

**Gate:** Teams ship only if at least 10 workspaces with 3 or more active users exist. If not, spend the time on retention and Android quality.

### Phase 4 (Months 10 to 12): Company-ready and new surfaces

Larger companies buy only when IT can control the tool. Meetings and iPhone widen use. Developers can build on top.

| Feature group | Why | Days |
|---|---|---|
| Company IT controls (ENT-01 to ENT-05, ENT-10, ENT-12, ENT-15) | Single sign-on, user provisioning, deployment, policies, audit log, security documents | 45 |
| Meeting notes (MTG-01 to MTG-05, MTG-08, MTG-09) | Banglish transcript, summary, action items, with consent notice | 35 |
| iPhone app and keyboard (MOB-04) | Reach iPhone users. Smaller share locally, so it comes last on mobile | 35 |
| Data region and on-device research (ENT-06, PRV-09) | Needed by regulated customers. Research first, build later | 10 |
| Public API and developer docs (DEV-04, DEV-06, DEV-08) | Let others add Banglish dictation to their apps | 15 |
| **Total planned** | 77% of 182 days, 42 held back | **140** |

**Gate:** Company controls start only when a real company asks and will pay. If none by month 9, move the time to iPhone and retention.

**Not in year one**

- Linux, smartwatch, car mode and wake phrase
- Plug-in store and custom voice commands
- Voice actions that send email or change calendars (confirmation flows come with Phase 4 research)
- More languages beyond Bangla and English
- Voice adaptation and writing-style learning

---

## 9. Decisions

| Decision | Status | Detail |
|---|---|---|
| Windows only for the MVP | Confirmed | Mac, Android and iPhone come after launch, in the phases shown |
| Free word limit | Confirmed | 8,000 words a week. Cost per user is tracked from week 3 because the cap is generous. Review after the closed beta |
| Team | Confirmed | The original team: 4 full-stack engineers and 1 QA. No fifth engineer. Android timing in Phase 2 is planned on this team |
| Start outside applications in week 1 | Still needed | Needs a company owner (not engineering) for bKash, card gateway, trade licence and code signing |
| Speech provider test | Still needed | Approve about 2 weeks of provider fees for the test in weeks 1 and 2 |

