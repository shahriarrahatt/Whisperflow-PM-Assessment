# Prompt Log

Running, chronological log of AI work for the WhisperFlow PM take-home.
Format per entry: Date and time, Tool, Goal, Prompt, Outcome.
Times are Asia/Dhaka (UTC+6).

---

## 2026-12-11 (time not recorded, project setup) | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Set the working rules for the whole assessment before starting any task.

**Prompt (lightly trimmed):**
> Analyze the uploaded file very carefully. This is a Product Manager assessment document. Keep the uploaded file's context and instructions in your memory as well.
> I want you to act as a senior technical product manager with 20 years of experience. Every answer and task should reflect the experience, thinking, and logical analogy.
> The goal of this task is to create a product like WhisperFlow (Dictation, note-taking) end to end and complete all the tasks assigned for this assessment. From an idea to a workable prototype execution. The only constraint is that we don't have much resource and time. So we are going to build the product keeping in mind of these constraints. As an outcome, I want to achieve every task there is and build a product from ideation to a prototype.
> Also, in this assessment, it is asked to log each and every interaction of our chat in a promptlog file.

**Outcome:** Brief (PM Take-Home, WhisperFlow, 5 deliverables plus prompt log) loaded as project context. Constraints taken from the brief: 4 full-stack engineers + 1 QA, frontend-only prototype with mocked data, deploy to Vercel, `docs/promptlog.md` required.

---

## 2026-12-11 11:58 | Tool: Claude (Sonnet 5.5, claude.ai Project, with web search)

**Goal:** Deliverable 1, customer profiles and targeting (ICP). Narrow the product to a Bangladesh niche: voice to clean text, mixed Bangla and English, anywhere people type.

**Prompt (verbatim):**
> Now let's work on the first task: customer profiling and targets. for a product similar to WhisperFlow, who are its customers? Let's take a niche scope for this product. For the Bangladesh landscape, I want to build a dictation product that will help people to turn people's voices into text anywhere. It can be chats, messages, documents, in AI prompts whereever typing is necessary, i want people to talk and turn their voices into organized text, share with teams and so on as per the context of the uploaded file. I want to create a product that supports mixed bangla and english voice inputs into clear text for any of these environment similar to whisperflow dictation.
>
> So based on the context find out the ICP and make a document on that. Clearly define, write, without too much technical jargon, every point as per the instructions below -
>
> 1. Customer profiles & targeting ( docs/ ) Who is WhisperFlow for, and who comes first? Define your ICP(s): segments, their jobs-to-be-done, why they would pay, why they would churn. Be explicit about who you are not targeting and why. Rank them.

**Outcome:**
- Read the brief first, then ran web research (Wispr Flow language support and pricing, Bangladesh internet use, freelancers, BPO, online sellers, Bangla speech recognition, payments)
- Produced `docs/01-customer-profiles-icp.md`: 4 ranked ICPs, scored table, jobs to be done, why pay, why churn, 8 "not targeting" groups, 6 assumptions to test, sources
- Ranking: 1 Banglish professionals, 2 freelancers and remote workers, 3 support and sales teams, 4 students and job seekers
- Decision made by the AI and kept: freelancers rank below professionals because English-only tools already serve them, so our mixed-language edge matters less
- Kept out on purpose: a market-size number for professionals (no reliable source found), and a freelancer age statistic (source was cut off, could not verify)
- Flagged as weak: freelancer counts are old (about 2019 to 2020), dollar card limit claim comes from a vendor blog
- Added by the AI beyond the ask: output-script choice (Bangla script, English, Bangla in English letters) as a product-defining need, and "speak Bangla, send English" as a freelancer job

**My review notes:** _to fill in after review (what I pushed back on, what I changed)._

---

## 2026-12-11 12:16 | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Correct the ICP: keep small online shop owners as a target when their business runs on Messenger text, and export the document as a PDF.

**Prompt (verbatim):**
> This is a good research on ICP, one point I want to emphasis is that small online shop owners replying in Messenger i want to keep them in in my target if they are heavily reliant on Messenger texts for their business. Having to reply on 50/60 queries a day is  aproblem that I belive they want to optimise.  If the whole business is done over the phone call, they are not my target.
>
> Edit the document and make a pdf with the name "Customer profiles & targeting".

**Outcome:**
- My pushback to the first draft (human decision): the AI had excluded this group as "price sensitive, phone-only". The user overruled it, with a clear test: Messenger-heavy (50 to 60 chats a day) is in, phone-call businesses are out
- Document updated to version 2: new ICP 3 "Messenger-heavy online shop owners" with an in/out test, jobs, why pay, why churn, must-haves; old ICP 3 and 4 renumbered to 4 and 5
- Ranking choice by the AI: shop owners placed 3rd (tie on score with support teams at 17, wins the tie because they buy alone with no sales process), Phase 2 because they work on phones and need a mobile keyboard
- Not-targeting table changed: shop-owner row replaced by "shops that run on phone calls" and "casual sellers with few chats"
- Added two assumptions (A7 chat volume, A8 willingness to pay in taka) and a mobile and saved-replies note in the "next tasks" section
- Flagged as unchecked: that chat apps already offer saved replies (general knowledge)
- Output: `Customer profiles & targeting.pdf` (7 pages, built from the markdown)

**My review notes:** _to fill in after review._

---

## 2026-12-11 12:25 | Tool: Claude (Sonnet 5.5, claude.ai Project, with web search)

**Goal:** Deliverable 2, the feature list, for the first customer (Banglish professionals). Broken down to a level an engineer can estimate, grouped by epic, with who, priority and size. Written with the pyramid principle, delivered as a PDF.

**Prompt (verbatim):**
> Okay lets move on to the 2nd task for this assessment "Feature List".
>
> The goal of this task is to based on our first target segment bangldesh professional who speaks banglish in corporates and jobs, if we want to build a dictation voice to text product, define the use cases. The full feature set, broken down to a level an engineer could estimate. Group by theme or epic. For each feature: what it does, who it is for, and priority. This is where "deep to the feature level" matters most. Cover as many real use cases as you can (onboarding, core voice capture, output and editing, history, settings, billing, usage limits, team and sharing, and so on).
>
> Make a PDF document as well for this task and write the complete feature list following the pyramid principle in writing.

**Outcome:**
- Researched first: Wispr Flow feature set (what to copy), desktop OS share in Bangladesh, bKash subscription support
- Produced `docs/02-feature-list.md` and `Feature list.pdf` (11 pages): 24 use cases, 200 features in 16 epics under 4 themes, each with ID, what it does, who, priority (P0 to P2) and size (S, M, L)
- Structure follows the pyramid: answer first, three supporting reasons, use cases, scope, details by theme, targets, open decisions, cut list
- Sizes are summed by script, so totals match the tables: P0 is 71 features (68 engineering, 3 QA-led) and 236 engineering days (about 17 weeks for 4 engineers at 70% focus)
- First pass was wrong, and I corrected it: P0 came out at 435 days (31 weeks), far too big for 4 engineers. I cut it by moving payments, Mac, notes list, Bangla interface and deeper formatting to P1, and by shrinking items that reuse the same language pipeline
- Judgment calls to challenge: launch free with a weekly cap and charge in the next phase, Windows first, no dedicated designer
- Evidence conflict kept visible: two StatCounter snapshots disagree on the Mac share (4.5% vs 32.6%), so the waitlist asks for computer type and the doc says so
- Sizes and priorities are my planning judgment, not measured data. Competitor features come from public pages and reviews

**My review notes:** _to fill in after review._

---


## 2026-12-11 13:00 | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Redo the feature list as the full product blueprint, with priority set by feature, usability and use case, and no timeline, sizes, sources or version.

**Prompt (verbatim):**
> Okay, let me give a clearer direction for this feature list.
>
> 1. I don't want a timeline, engineering days, priority dates (I want priority but without association with fixed days or dates; set the priority by feature, usability and use case of this product), and weeks now; it's for the next task; we'll break it down there.
> 2. I want you to give me the full feature set in this document as per the instruction to make a product like Whisper Flow. This is going to be full project feature document which we will follow to build the complete product. Its going to ba blueprint for that.
> 3. Keep the product name as whisper flow, not whisper flow bangla, dont include version in the document, remove sources, fix the alignment of the PDF document.
> 4. point 7 i dont want it here in this document.

**Outcome:**
- Replaced `docs/02-feature-list.md` and `Feature list.pdf` (20 pages): 405 features in 26 epics under 5 themes, 57 everyday use cases
- Priority is now Must (86), Should (181), Could (138), decided by three tests: feature, usability, use case. No days, weeks, sizes, dates or phases anywhere
- Every feature links to the use cases that need it. Internal platform, ops and QA work is marked "Enabler". Script checks found no duplicate IDs, no broken links and no customer-facing feature without a use case
- Name is "WhisperFlow", no version line, no sources section, old section 7 (cut list) removed
- PDF alignment: fixed column widths, tables split into short chunks so no row breaks across pages, headers repeat on each chunk, headings stay with their tables
- The v1 entry above is kept as history. Its sizes and P0 totals are superseded by this version
- Not possible with the PDF tool used: page numbers in the footer
- Judgment calls to challenge: the Must list is small on purpose (86 of 405). Notes, meetings and voice actions are mostly Should or Could because they are not needed for the first customer to get value

**My review notes:** _to fill in after review._

---

## 2026-12-11 13:13 | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Brainstorm deliverable 3 (roadmap) in chat only. Is a 3-month MVP (dictation, user limit, billing, subscription) realistic for 4 full-stack engineers + 1 QA, 5 days a week?

**Prompt (verbatim):**
> Now brainstorm with me on the third task. Let's say we have 3 months timeline to launch the product with 4 full stack + 1 QA. Before the launch i want an MVP. That is functional end to end. I want to keep dictation, user limit, billing, and subscription. From voice input to text, specifically for the dictation product. show me realistically if its achievable with 5 days a week with 4 full stack and 1 QA. In plain terms.
>
> Give me a simple plan for this keeping in mind of the realistic capacity planning,not a wish list. Call out dependencies and what you would cut under pressure.
>
> Show me the idea as simple as possible in this chat. Dont make any doc or PDF yet

**Outcome:**
- Chat-only answer, no document made, as asked
- Capacity math: about 13 weeks, minus holidays and Ramadan/Eid slowdown, at 70% build time gives roughly 150 to 170 engineer-days
- MVP scope estimated at about 125 days after trimming, leaving a buffer. Verdict: achievable only as a narrow Windows-only MVP
- Dependencies called out: speech provider choice, bKash and card gateway approvals, Windows code signing, privacy policy and terms, Banglish test set, Ramadan and Eid
- Cut order given for when time slips. Estimates are my planning judgment, not measured data

**My review notes:** _to fill in after review._

---

## 2026-12-11 13:33 | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Continue the roadmap brainstorm in chat. Remove holidays from capacity, confirm Windows first, and understand the challenges of adding Android within the same 3 months.

**Prompt (verbatim):**
> Let's not include Ramadan and any other holidays in our plan. Just think of the 3 months of complete work, 5 days a week, without any holidays. Let's plan on the Windows version first, as this is the majority of the users here in Bangladesh. IF I want to add this product to androind phones, within this timeline, what are my challenges??

**Outcome:**
- Capacity restated without holidays: 65 days x 4 engineers = 260 gross, about 182 build days at 70%. Windows MVP (about 140 days) now fits with buffer
- Android challenges listed: no global hotkey so a keyboard is needed, background and overlay limits, phone makers killing background apps, keyboard scope, Google Play rules and billing, device testing, native Android skills
- Three Android options sized (about 8, 20 and 40 days). Verdict: full Android on top of Windows does not fit in 3 months without a 5th engineer or dropping Windows scope
- Play Store billing and account rules for Bangladesh developers flagged as unverified, to be checked. Estimates are my planning judgment

**My review notes:** _to fill in after review._

---

## 2026-12-11 13:39 | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Deliverable 3, the roadmap with a timeline view. A 3-month desktop MVP for 4 full-stack engineers and 1 QA, with milestones, sequencing, capacity, dependencies, cut list, and the phases after launch.

**Prompt (verbatim):**
> Desktop as the MVP for a 3-month tight timeline seems reasonable. With the resources kept in mind, i want you to organize the features for MVP, Plan based on 4 full-stack and 1 QA within these 3 months. Show milestones, sequencing, and what lands in which phase. I'm looking for realistic capacity planning and what dependencies and what to cut under pressure. i want you to include the next phases after this 3 months, what are the platforms and features we are targetting, lets say with the same resource and reasoning of the choices.
> With all these instructions i want you to Make a PDF doc name "Roadmap with timeline view" with all the context and instructions and our plan.

**Outcome:**
- Produced `Roadmap with timeline view.pdf` (9 pages) and `docs/03-roadmap.md`
- Capacity: 4 engineers x 65 days x 70% build time = 182 days, no holidays (as directed). Bottom-up plan: core MVP 117 days, stretch 12, reserve 53. QA plan 41 of 45 days
- Sized each MVP feature by ID, placed it in a week range, and checked load per sprint (68% to 90%). First pass was uneven (up to 122% in one sprint), so I re-sequenced items until no sprint passed 90%
- Trimmed 5 items out of the MVP (number formats, feature flags, billing history, refund tool, try-saying library) to protect the date. They move to Phase 2
- Seven checkpoints, a week-by-week Gantt, 13 dependencies (outside approvals first), 6 checkpoint tripwires, a 4-step cut list and a never-cut list
- Phases 2 to 4 (months 4 to 12), each about 75% loaded, each with a gate: Phase 2 Android and desktop depth, Phase 3 Mac and teams, Phase 4 company controls, meetings, iPhone, API
- Android was kept out of the MVP and put first in Phase 2, for the reasons discussed in chat
- Day counts are my planning estimates, not measured. They are re-estimated at the end of week 2 and before each phase

**My review notes:** _to fill in after review._

---

## 2026-12-11 14:10 | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Apply three decisions to the roadmap and deliver the complete roadmap PDF.

**Prompt (verbatim):**
> im providing the decision and need now -
>
> 1. Windows only MVp for now.
> 2. Free word limiter to 8000 words per week.
> 3. Keep the original team.
>
> now provide a complete pdf on roadmap with timeline view.

**Outcome:**
- Updated `Roadmap with timeline view.pdf` (9 pages) and `docs/03-roadmap.md`. Section 9 now shows the three decisions as Confirmed, and two items as Still needed (owner for outside applications, speech provider test fees)
- Free cap changed from my 2,000-word guess to 8,000 words a week. A higher free cap raises the cost of free users, so I added cost per user tracking (PLT-18, 2 days) to the MVP core from week 3, plus a dependency row for the cost risk. Cap and length limits stay settings, not code
- Capacity re-checked: core 119 days, stretch 12, reserve 51. Busiest sprint is now 91% (was 90%). The headline numbers in the document update from the data
- Team unchanged (4 full-stack, 1 QA). The "fifth engineer" decision is removed from the open list
- Kept the feature list consistent: its open decisions row now states the 8,000-word cap. Rebuilt `Feature list.pdf` and `docs/02-feature-list.md` (no other change)
- Estimates are my planning judgment, not measured

**My review notes:** _to fill in after review._

---

## 2026-12-11 14:15 | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Design the system architecture for WhisperFlow around the Bangladesh use cases, with several diagrams and reasoning for both the MVP and future scale.

**Prompt (verbatim):**
> Now lets move on to the architectural design of the system. Although we are planning for the MVP on the timeline, I want to create a solid architecture for the whisper flow following the Bangladesh ICP use cases. Provide more than one architectural diagram and add the reasoning for using that architecture not only for the MVP but for the future scale-up as well. Explain how the architecture fits our MVP and while scaling how it would benefit for our product.

**Outcome:**
- Produced `System architecture.pdf` (14 pages) and `docs/04-architecture.md`, plus the eight diagrams as PNG files in `docs/diagrams/`
- Diagrams: system context, MVP overview, Windows app internals, dictation flow with latency budget, billing and limits, data and privacy map, MVP deployment, scale-up target
- Core design: thin Windows client, one modular cloud application with a worker, adapters for every outside service, streaming audio with a local queue, plans and limits as settings, organization-ready accounts, local-first sync-ready history, no audio kept
- Each of ten decisions states why it fits the MVP, why it helps at scale and what changes later. The document also covers failure handling, threats, scale stages, phase-by-phase evolution, split triggers, risks with week 1 to 4 tests, and traceability to feature IDs and roadmap lanes
- Judgment calls (mine, to confirm in weeks 1 and 2): Electron plus a small native layer, Singapore or Mumbai chosen by a speed test, two providers, hosted login, vendor names left open
- Load figures (about 20, 190 and 940 busy-hour streams) are planning assumptions, stated in the document. Latency budget (1.4 s) is a plan to be measured. No provider prices are stated

**My review notes:** _to fill in after review._

---

## 2026-12-11 14:28 | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Challenge the architecture as a devil's advocate, fix flow and logic issues in the diagrams, and add enhancements.

**Prompt (verbatim):**
> Be a devil's advocate and verify the system architecture diagram. Fix the flows and issues, and add up the enhancements that can be incorporated into this architectural diagram.

**Outcome:**
- Reviewed all eight diagrams and the text against the roadmap and feature list. Found 17 issues (4 high). Fixed all of them in the diagrams or text. Rebuilt `System architecture.pdf` (17 pages) and `docs/04-architecture.md`, and refreshed the PNGs in `docs/diagrams/`
- Biggest finds: the audio rule contradicted itself (encrypted local queue on disk vs "memory only"), retries could double-count or double-insert (fixed with a dictation ID), remote settings and kill switch were missing after feature flags were cut, and the MVP has a single speech provider
- Other fixes: web portal was drawn in the MVP but is Phase 2, admin tools were drawn but unplanned, auto-update rollout claim conflicted with the stretch item, Redis-down behavior, bKash renewal fallback, refund path, free-plan abuse, prompt steering of the language model, reset time zone, reconnect behavior, backups and deletion
- New sections: 11 (review findings with severity and where fixed) and 12 (12 enhancements, roadmap impact)
- Roadmap impact is proposed, not applied: 11 days from the 51-day reserve (8 without the optional second speech adapter). Needs the user's decision. Day counts are my estimates
- Not verified: current Bangladesh data protection rules (flagged for a local lawyer). Fail-open for 10 minutes and the Monday 00:00 reset are my proposals to confirm

**My review notes:** _to fill in after review._

---

## 2026-12-11 14:34 | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Apply the review additions to the roadmap, re-run all checks, and set the free-limit reset day.

**Prompt (verbatim):**
> 1. re run the checks.
> 2. free limit resets on every sunday as most of the bangladsh offices have holidays on friday and saturday.

**Outcome:**
- Decision from the user: the weekly free limit resets every Sunday at 00:00 Bangladesh time (replaces my Monday proposal). Applied to the architecture (diagram 5, review table, failures table) and to BIL-02 in the feature list
- I read "re run the checks" as: add the seven review additions to the roadmap and re-check capacity. This was my interpretation, stated here for review
- Added to the roadmap and feature list: PLT-08 minimal remote settings and kill switch (week 2), thin admin tools (OPS-01, OPS-03, OPS-09, weeks 11 to 12), OPS-06 device abuse limits, PLT-29 synthetic test dictation, PLT-30 spend alarm (all week 11, core), FMT-25 short-clip fast path and PLT-31 second speech adapter (stretch). Three new IDs and one more added to the feature list (409 features)
- Capacity re-run: core 119 to 126 days, stretch 12 to 16, reserve 51 to 40 (22%). Busiest sprint still 91%. Sprint 1 is 71%, sprint 6 is 79%. QA unchanged at 41 of 45. The sentence about using 70% of capacity now computes from the data (78%)
- Checks passed: 409 unique feature IDs, no broken use case links, every roadmap and architecture feature ID exists, no em dashes in the three PDFs or markdown files, no page ends with a stranded heading or an almost empty page
- Still open: Redis-down behavior (fail open for up to 10 minutes) is my proposal and not yet confirmed
- Rebuilt `Roadmap with timeline view.pdf` (9 pages), `Feature list.pdf` (20 pages), `System architecture.pdf` (17 pages) and the three markdown files

**My review notes:** _to fill in after review._

---

## 2026-12-11 14:42 | Tool: Claude (Sonnet 5.5, claude.ai Project)

**Goal:** Build the functional, frontend-only prototype that covers the assessment's required flows, with a README.

**Prompt (verbatim):**
> Now make the prototype. Choose any framework and coding language as you want. Read the instruction from the uploaded project document on the prototype and its requirements (No backend). Just a simple prototype showing real user flows, interactions as instructed. A clickable, fully functional-from-the-frontend prototype. Everything should work end toend from a user's point of view even though there is no backend: Login with fixed credentials (document them in the README); the core WhisperFlow experience — attach or play sample audio, show transcriptionand output, let the user edit it; Supporting flows — onboarding, history, settings, and a billing or subscription flow with mock transactions. README with: how to run locally, the login credentials, and a five-line summary ofyour key product bets. Make the complete funcitonal prototype.

**Outcome:**
- Stack I chose: Vite, React 18, TypeScript, plain CSS, hash routing, state in one context saved to `localStorage`. No backend, no API keys, deploys to Vercel as a static site (`vercel.json` included)
- Sample audio: 7 clips of real synthetic speech (Bangla and English voices from espeak-ng), so playback and waveform are real. Each clip has a prepared transcript with outputs for 3 scripts and 3 tones. Speech to text itself is simulated and labelled as such
- Screens: Login (fixed credentials, mock Google), 6 step onboarding (resumable), Dictate, History, Dictionary and snippets, Plan and billing, Settings (7 tabs), Help and tour (eight flow checklist, what is real versus mocked)
- Dictation flow: play or attach audio, hold the hotkey or a button, staged pipeline with live words, script and tone switch, editable text with undo and redo, raw versus cleaned, low confidence word chips that add to the dictionary, copy as plain, one line or Markdown, report a problem, insert into a mock app with a fallback for a blocked app and a refusal for password fields
- Product rules shown in the UI: free 8,000 words a week with reset every Sunday 00:00 Bangladesh time (your decision), limit reached modal that lets the current dictation finish, weak network queue that sends when back online
- Billing: bKash (OTP 123456) and card checkout, test cards, coupons, receipts, cancel with a pause offer, failed renewal with a 3 day grace period, demo controls to reach every state
- Judgment calls for your review: prices (Pro 499 taka a month, 4,790 a year) are placeholders, not a pricing decision. Attached audio files are matched to the closest sample transcript because there is no real speech engine. The prototype does not transcribe the user's own voice
- Verified: typecheck and production build pass; an automated browser test walked 28 checks across login, onboarding, dictation, edit, dictionary fix, insert fallbacks, history search, upgrade, failed renewal, limit modal, weak network, settings, help and reload persistence, with zero console errors; phone width has no sideways scroll
- Not done from here: deploying to Vercel (the sandbox cannot reach Vercel) and pushing to GitHub. Both need your account

**My review notes:** _to fill in after review._

---
