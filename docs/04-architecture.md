# System architecture

A Bangladesh-first design that fits the 13-week MVP and scales to Phase 4

11 December 2026

---

## 1. One light Windows app and one modular cloud application, built for 13 weeks and ready for Phase 4

WhisperFlow turns Banglish speech into clean text in any Windows app. The architecture has one light Windows app, one modular cloud application, and a set of outside services that each sit behind an adapter. It is small enough for 4 engineers and 1 QA to build in 13 weeks. It is shaped so that Android, Mac, teams and company controls are additions, not rewrites.

**Five reasons support this design:**

1. **Thin client, smart cloud.** Banglish handling, tone and output styles live in the cloud. We improve quality without shipping a new app, and every future platform gets the same brain.
2. **One application with strict modules.** Accounts, dictation, usage, billing and admin are separate modules in one deployable. Four engineers can run it. Modules become services when load or team size asks for it.
3. **Every outside service sits behind an adapter.** Speech, language, payments, login and email can be swapped or doubled without touching the apps. This protects quality, price and uptime.
4. **Built for Bangladesh conditions.** A local audio queue for weak connections, a light client for modest laptops, bKash and local cards, and a privacy-first rule: no audio is kept.
5. **Scale is mostly about providers and cost, not servers.** Audio is tiny and our servers stay light. The limits we will hit first are provider quotas and the speech and language bill, so metering and cost tracking are in the MVP.

| Item | Answer |
|---|---|
| Windows app | 1 (Electron shell, TypeScript core, small native helpers) |
| Backend | 1 application plus 1 background worker, 2 containers |
| Cloud regions | 1 (Singapore or Mumbai, decided by a week 1 speed test) |
| Outside services behind adapters | 7: speech, language, bKash, card gateway, login, email and SMS, crash and analytics |
| Audio stored on our side | None by default |
| Target time from key release to text | 2 seconds typical, 4 seconds for the slowest 1 in 10 |

This version includes a devil's advocate review (section 11). It found 17 issues (4 high). All are fixed in the diagrams or the text. Section 12 lists enhancements and how they were placed in the roadmap.

## 2. Eight Bangladesh conditions shape every choice

Each design driver comes from the customer profiles and use cases (for example UC-15, keep working on a weak connection).

| Condition | Why it matters | What the architecture does |
|---|---|---|
| Banglish speech | Mixed Bangla and English is the product, and no provider is proven on it yet | Provider adapters, user words and local names sent as hints, accuracy scored on our test set at every change |
| Weak mobile and office networks | A dropped connection must not lose words | Local audio queue until text arrives, small compressed chunks, retries, a clear waiting state |
| Modest office laptops | Heavy apps get uninstalled | Light client, heavy work in the cloud, memory measured in a week 2 spike |
| Windows, managed by company IT | Antivirus, locked PCs, no admin rights | Signed installer, minimal hooks, per-user install, known limits written down |
| Payments in taka | Customers use wallets and local cards | bKash and one local gateway behind a payment adapter, signed webhooks, receipts in taka |
| Trust at work | People dictate confidential text | No audio kept, history local, masked logs, zero-retention terms with providers, delete-my-data path |
| A free cap of 8,000 words a week | Free users cost real money | Usage checked before and counted after every dictation, cost per user tracked from week 3 |
| Small team, fixed 13 weeks | Complexity misses the date | One application, managed services, hosted login, buy instead of build |

## 3. Ten decisions, each with a reason for the MVP and for scale

Each row says why the choice fits 4 engineers and 13 weeks, why it helps when we grow, and what we change later.

| Decision | Why it fits the MVP | Why it helps at scale | What changes later |
|---|---|---|---|
| 1. Thin client, smart cloud | Prompts, styles and tone change in a day without a new installer. Less code to test on Windows | Mac, Android, iPhone and the public API all reuse the same logic and quality work | Add on-device speech for private mode when models are good enough (research in Phase 4) |
| 2. One application with module boundaries | One deploy, one log, one database. 4 engineers can hold it in their heads | Each module can leave as its own service without redesign. Dictation splits first | Split a module when it needs its own scaling, uptime or team (triggers in section 10) |
| 3. Adapters for speech and language providers | We can run the provider test in weeks 1 and 2 and change our mind without rework | Second provider for fallback, per-language routing, cost control, and later our own tuned model | Add a router that picks a provider by language, load and cost |
| 4. Streaming over WebSocket plus a local audio queue | Speech starts processing while the user is still talking, which protects the 2-second target. Weak networks lose nothing | Same pattern serves phones and long meeting audio. Chunked audio is cheap to move | Add a plain HTTP upload path for networks that block WebSockets |
| 5. Plans and limits as settings | Free, Pro and the 8,000-word cap are config, so we can tune after the beta without a release | Team and Enterprise plans, seats and regional prices are new rows, not new code | Add seat and organization limits in Phase 3 |
| 6. Accounts are organization-ready from day one | Every user gets a personal workspace. It costs almost nothing now | Teams, shared dictionaries, team billing and single sign-on attach without a data migration | Switch on teams in Phase 3 and company controls in Phase 4 |
| 7. History is local first and sync-ready | No dictation text on our servers means less risk and less storage cost | Sync arrives in Phase 2 with IDs, timestamps and delete markers already in the data | Add encrypted, opt-in sync |
| 8. Managed services, stateless containers, one region | Managed database, cache and hosted login save weeks of engineer time | Stateless containers add instances automatically. Data services grow with a setting | Add a read replica, then a second region for companies that need local data |
| 9. Events for metering and cost tracking | Usage, cost per user and edit rate are measured from the first staff test | Feeds pricing, provider choice and capacity planning without a rebuild | Move events to an analytics warehouse in Phase 3 or 4 |
| 10. Privacy by design: audio is never kept on our servers | Simplest story for company IT and for users. Less to secure and delete | Makes enterprise reviews, data region rules and audits easier | Add opt-in audio with automatic expiry for quality review (PLT-25) |

**Alternatives we rejected**

| Option | Why not now |
|---|---|
| Microservices from day one | Too many moving parts for 4 engineers and 13 weeks |
| Build our own speech model | Needs data, time and specialists we do not have. We tune what we buy |
| Upload audio only after the key is released | Adds seconds to every dictation. Misses the 2-second target |
| Store history on the server from day one | More risk and more work. Sync is Phase 2 |
| Native Android app first | Android is a Phase 2 decision. The Windows loop must work first |
| A heavier or more custom desktop stack | Slower to ship, and the team knows web technology |

**Recommended technology**

| Area | Choice | Why | Alternative |
|---|---|---|---|
| Windows app | Electron with TypeScript, a small native helper for hotkey, microphone and typing | The team knows web technology. Mac can reuse most of it. Memory use is the known cost, so we measure it in week 2 | Tauri (lighter, but needs Rust skill) or native Windows (lightest, but no Mac reuse) |
| Backend | Node.js with TypeScript, containers | Same language as the client. Many libraries for payments and login | Go or Python if load or provider libraries ask for it |
| Database and cache | Managed Postgres, managed Redis | Reliable, familiar, easy to back up and scale up | Add a read replica later |
| Login | Hosted login service with Google sign-in | Days of work instead of weeks. Supports phone codes and company single sign-on later | Build our own only if cost or control demands it |
| Jobs and queue | Worker with a queue on Redis or Postgres | Enough for webhooks, emails and reminders | Managed message bus in Phase 3 or 4 |
| Monitoring | Hosted logs, metrics, tracing and crash reporting | No server to run. Dashboards on day one | Own observability stack only at large scale |

These are recommendations. The team confirms them in week 1. The vendor names are not chosen here.

## 4. Eight diagrams: the system from five angles

Diagram 1 shows the world around the product. Diagrams 2, 3 and 7 show what we build and run. Diagrams 4, 5 and 6 show the three flows that matter most: dictation, money and data. Diagram 8 shows where the design goes.

### Diagram 1: System context

*Who uses WhisperFlow and what it talks to*

![System context](diagrams/d1.png)

**How to read it**

- Users speak into a Windows app. Nothing else is installed on their side
- Our cloud is the only system the app talks to
- Speech and language providers, payment providers, login, email and analytics are outside services
- Support staff and engineers reach the cloud through admin tools and dashboards

**How it fits the MVP and scale**

- The boundary is simple: one app, one cloud, a short list of suppliers
- Every supplier can be replaced, so no supplier decides our date or our price

### Diagram 2: MVP architecture overview

*The whole system we build in 13 weeks*

![MVP architecture overview](diagrams/d2.png)

**How to read it**

- Users speak into the Windows app. The app talks only to our cloud
- The cloud holds accounts, dictation, usage limits and billing in one application
- Speech, language, payments, login, email and analytics are outside services behind adapters
- Data stores stay small: Postgres, Redis and object storage

**How it fits the MVP**

- One application is fast to build, test and deploy
- Hosted login, email and payment gateways remove weeks of work
- Fewer parts means fewer failures for one QA person to cover

**How it helps when we scale**

- Modules become services along lines that already exist
- New clients (Android, Mac) call the same interface
- Providers are added or swapped without changing any client

### Diagram 3: Windows app internals

*What runs on the user's laptop*

![Windows app internals](diagrams/d3.png)

**How to read it**

- Core logic is TypeScript. A small native layer handles Windows hooks
- A state machine controls every dictation, so error cases are predictable
- Audio waits in an encrypted local queue until text arrives
- Insertion tries direct typing, then the clipboard, then a popup with Copy
- A local encrypted store keeps history, settings and the dictionary cache

**How it fits the MVP**

- A web-skilled team ships a Windows app without learning a new stack
- Native code is limited to five small helpers
- The queue and the fallbacks are what make dictation feel dependable

**How it helps when we scale**

- Mac reuses the core and replaces only the native layer
- Android is a separate native app but follows the same interface and rules
- Sync-ready IDs mean history sync needs no data migration

### Diagram 4: Dictation flow

*From key press to text, with the latency budget*

![Dictation flow](diagrams/d4.png)

**How to read it**

- The user holds a key. The app opens a stream and the speech provider starts working
- Audio leaves in small compressed chunks while the user is still talking
- On release, the transcript is cleaned by the language provider using style, tone and the user's words
- The orchestrator counts words after the dictation, so a failure never costs the user words
- The app inserts the text and saves it to local history

**How it fits the MVP**

- Streaming keeps the 2-second target realistic
- Every step is observable, so week 6 accuracy work is guided by numbers
- Fallbacks mean one bad provider call is a small delay, not a lost dictation

**How it helps when we scale**

- The orchestrator is the first piece we split into its own service pool
- A router can send each step to the best provider for language, load or cost
- The same flow handles phones and, later, long meeting audio with a queue

**What happens when something fails**

| Failure | What the user sees | What the system does |
|---|---|---|
| No network | 'Waiting for network' on the pill | Audio stays in the local queue and sends when the connection returns |
| Speech provider slow or down | Short delay, then text | One retry. In Phase 2, switch to a second provider. Audio stays queued until success |
| Language provider down | Text with basic cleanup | Insert the transcript with rule-based punctuation and a small note |
| Free limit reached | Limit screen after the dictation | The dictation in progress finishes. The next one shows the upgrade option and the Sunday reset date |
| Insert fails | Text still reaches the user | Clipboard paste, then a popup with a Copy button |
| Password or secret field | Nothing is typed | The app blocks dictation into the field and says why |
| Connection drops mid-dictation | Pill shows reconnecting | Reconnect with the same dictation ID. Audio already sent is not sent again |
| App closed during a dictation | Resumes next start | The queue is saved on the device and sent at the next launch |

### Diagram 5: Billing, plans and limits

*How a user pays, what state they are in, how limits work*

![Billing, plans and limits](diagrams/d5.png)

**How to read it**

- Every user is in one plan state: Free, Pending, Pro active, Past due or Ending
- Only a signed message from the payment provider can change a plan
- A repeated message does nothing (idempotency key). A lost message is repaired by a scheduled check
- Limits are read from plan settings, checked before a dictation and counted after it

**How it fits the MVP**

- bKash and one card gateway cover most paying users
- The free cap of 8,000 words is a setting we can tune after the beta
- Failed payments follow a clear path: retry, 3-day grace, then Free

**How it helps when we scale**

- New methods (Nagad, Rocket, dollar cards, store billing) are new adapters
- Seats, annual plans, coupons and team invoices are new plan rows and rules
- An append-only payment and plan history supports audits and finance reports

The weekly window and the 8,000-word cap are plan settings. Words are counted on the output text, so a user pays for what they get.

### Diagram 6: Data and privacy map

*What is stored where, and what is never stored*

![Data and privacy map](diagrams/d6.png)

**How to read it**

- On our servers audio is held in memory only. On the device it waits in an encrypted queue until text arrives
- History and settings stay on the device in the MVP
- The cloud stores account, plan, payments, usage counts, dictionary and consent. It does not store dictation text
- Outside providers hold what they must (card details, speech inputs). We require zero retention from speech and language providers
- One request deletes a user everywhere we can reach

**How it fits the MVP**

- Easy to explain to users and to company IT
- Less data to secure, back up and delete
- Gives the free cap and the privacy promise one clear architecture

**How it helps when we scale**

- Data region and audit requests in Phase 4 start from a clean data map
- Opt-in audio for quality review can be added with automatic expiry
- Sync adds encrypted storage in a separate, clearly labeled place

**Threats and how we handle them**

| Threat | Defence |
|---|---|
| Audio or text intercepted | Secure connections everywhere. Short-lived sign-in tokens. Audio never written to disk on the server |
| Provider keeps our users' data | Zero-retention terms required and confirmed in the provider test. Adapter allows a switch |
| Fake payment messages | Signature check on every webhook, idempotency keys, daily reconciliation with the provider |
| Stolen sign-in | Short token life, device list, sign out of all devices, sign-in checks by the hosted login service |
| Scripted abuse of the free plan | Rate limits per user and per device, limit checks before work starts, fair-use review tool |
| Tampered update | Signed installer and signed updates. Update files served from our CDN only |
| Dictating into the wrong place | Password-field block, active app shown on the pill, undo last insert in a later phase |
| Sensitive text in logs | Logs carry timings and IDs only. Text is masked or absent |
| Dictated words that try to steer the language model | Fixed instructions, transcript passed as data, no tools for the model, output length checked against input |
| Duplicate counting or double insert after a retry | Every dictation has an ID. Counts and inserts happen once per ID |

### Diagram 7: MVP deployment

*Cloud setup, environments and delivery*

![MVP deployment](diagrams/d7.png)

**How to read it**

- Users reach a CDN and firewall, then a load balancer, then two stateless app containers
- A worker container runs background jobs
- Postgres, Redis and object storage are managed services
- Three environments: development, staging, production. Test payments run only in staging
- One pipeline builds, tests and deploys the backend and builds the signed Windows installer

**How it fits the MVP**

- Two containers allow updates with no downtime and give a spare
- Managed services cost more per hour and save weeks of engineer time
- Dashboards, alerts and a status page exist before launch

**How it helps when we scale**

- More containers are added with a setting. The database adds a replica
- A second region can follow for data residency
- The same pipeline later builds Mac and mobile releases

### Diagram 8: Scale-up target

*How the same design grows through Phase 4*

![Scale-up target](diagrams/d8.png)

**How to read it**

- Solid boxes exist in the MVP. Dashed boxes arrive in the phase shown on the tag
- The gateway keeps one versioned interface for every client, including the public API
- Services split from the MVP application along the module lines
- An event bus connects services and feeds analytics
- Outside services grow in number but all stay behind adapters

**How it fits the MVP**

- Nothing here has to be built now. The MVP only needs the boundaries to be clean
- Each module in the MVP already maps to one box on this diagram
- The org-ready accounts and sync-ready history are the two early investments that pay off here

**How it helps when we scale**

- Teams, Mac, Android, meetings and company controls add boxes, not rewrites
- Each service scales on its own load: dictation on streams, meetings on queue depth
- Providers, regions and plans can change without client releases

## 5. How large it must be: the load is small, the provider bill is not

Planning assumptions: 60% of weekly users dictate on a given day, 25 dictations a day each, 15 seconds from key press to finished text, and 15% of a day's dictations land in the busiest hour. Compressed audio is about 2 KB a second (16 kbps), so a busy stream is light. Peak streams = weekly users x 0.6 x 25 x 0.15 / 3600 x 15.

| Stage | Weekly users | Busy-hour streams | Servers and data | First limit we meet |
|---|---|---|---|---|
| Launch (MVP) | 2,000 | about 20 | 2 app containers, 1 worker, 1 database with standby, 1 Redis | Provider test and cost per user |
| Growth (Phases 2 and 3) | 20,000 | about 190 | 4 to 8 containers, dictation split into its own pool, database replica | Provider quotas, speech and language bill |
| Scale (Phase 4 and after) | 100,000 | about 940 | Autoscaled dictation pool, several providers with routing, second region, warehouse | Provider cost, quota, routing quality |

A free user at the full 8,000-word cap speaks about 57 minutes a week (at 140 words a minute). Weekly cost per capped free user = minutes of audio x speech price per minute + words x language cost per word. We fill in real prices after the provider test in weeks 1 and 2, and the cap is a setting if the cost is too high.

**What we measure from day one**

- Time per stage: network, speech, cleanup, insert (against the 2-second budget)
- Edit rate: how often text is changed after insert, by language and app (no text sent)
- Words and minutes per user per week, and cost per user, split free and paid
- Failure rate per provider and per app
- Weekly cap hits and upgrade clicks
- Memory and start-up time of the Windows app

## 6. How the design grows, phase by phase

| Phase | Product adds | Architecture change |
|---|---|---|
| MVP (months 1 to 3) | Windows app. One application and worker. Postgres, Redis. Two providers. bKash and one card gateway | Accounts are organization-ready. History is sync-ready. Providers behind adapters |
| Phase 2 (months 4 to 6) | Android app and keyboard, web page, sync, web portal, more payment methods, second speech provider | First split: dictation service pool. Sync service added. Payment adapter gains wallets and annual plans. Check store billing rules for Android |
| Phase 3 (months 7 to 9) | Mac, Chrome extension, teams, notes, integrations | Teams switched on in the account model. Integrations service. Event bus. Database read replica |
| Phase 4 (months 10 to 12) | Company IT controls, meeting notes, iPhone, public API | Identity service with single sign-on. Meeting pipeline for long audio. API gateway with keys. Second region. Analytics warehouse |

**When we split a module into its own service**

| Module | Trigger |
|---|---|
| Dictation pool | More than about 150 streams at once, or billing releases start to risk dictation uptime |
| Billing | Finance or audit needs a separate release path, or several payment methods make changes risky |
| Notes and meetings | Long audio jobs begin to slow live dictation |
| Any module | More than 2 engineers regularly change it, so the module boundary becomes a team boundary |

**What does not change**

- Client contract (/v1 interface) and its version rules
- Module boundaries and the event names between them
- Provider adapters and the plan settings
- The rule that audio is never kept without opt-in

**What does change**

- Dictation becomes its own streaming pool, then gets a provider router
- Billing gains payment methods and team invoices
- Identity becomes a service when single sign-on arrives
- Data gains a second region and an analytics warehouse

## 7. Every component traces back to features and roadmap lanes

Feature IDs match the feature list. Lanes match the roadmap.

| Component | Features | Lane | When |
|---|---|---|---|
| Windows shell, hotkey, pill, insert, fallbacks, local queue and store | PLT-01, CAP-01, CAP-03, CAP-09, INS-01, INS-04, INS-05, INS-06, INS-07, PLT-07 | Desktop client | MVP |
| Dictation orchestrator, speech and language adapters, streaming, retries | PLT-05, PLT-14, PLT-15, CAP-08, LNG-01, LNG-02, LNG-04 to LNG-06, LNG-10, FMT-01 to FMT-03, FMT-07 | Voice engine | MVP |
| Accounts, plans, usage, cost tracking, billing, email | PLT-04, ONB-01, BIL-01, BIL-02, PLT-06, PLT-18, BIL-07 to BIL-10, BIL-12, BIL-14, PLT-11 | Money | MVP |
| Cloud setup, deployment, monitoring, backups | PLT-16, PLT-17, PLT-09, PLT-10 | Money and Product experience | MVP |
| Edit panel, dictionary, history, settings, privacy, website | EDT-02, DCT-01, EDT-04, HIS-01 to HIS-03, SET-05 to SET-07, PRV-01 to PRV-04, PRV-12, PLT-12 | Product experience | MVP |
| Android client, sync service, web portal, more payment methods | MOB-01, MOB-05, MOB-10, HIS-08, PLT-20, PLT-13, BIL-15, BIL-17 to BIL-19 | Phase 2 | Phase 2 |
| Mac client, extension, teams, integrations, notes | PLT-02, INS-02, MOB-08, TEAM-03 to TEAM-08, BIL-26, INT-01, INT-03, NOT-01 to NOT-04 | Phase 3 | Phase 3 |
| Identity and single sign-on, meetings, iPhone, data region, public API | ENT-01 to ENT-05, ENT-06, MTG-01 to MTG-05, MOB-04, DEV-04 | Phase 4 | Phase 4 |

## 8. Environments and delivery

| Environment | Purpose |
|---|---|
| Development | Each engineer. Fake providers for speed, real providers on request |
| Staging | Same as production. Test payments, test provider keys, QA runs here |
| Production | Live users. Two app containers, one worker, managed data services |

**Delivery rules**

- One pipeline: build, test, deploy to staging, then production by approval
- Windows installer is built and code signed in the same pipeline
- Without auto-update (PLT-03, stretch), users reinstall from the website. Once it ships, updates go to 5% first, with rollback
- Database changes are small and reversible. Backups are kept 30 days, a restore is tested in week 11, and deletions are re-applied after any restore

## 9. Risks and what we test in weeks 1 to 4

| Risk | Why it matters | Test or action | Fallback |
|---|---|---|---|
| Antivirus or SmartScreen flags the app | Global hotkey and typing look like malware | Test the signed build on 4 laptops with common antivirus in weeks 3 and 4. Use registered hotkeys where possible | Allow-list guide for IT. Better signing certificate later |
| Speech provider quality or data terms | Banglish accuracy and retention are unknown | Provider test on our Banglish test set in weeks 1 and 2. Read retention terms | Second provider. The adapter makes a switch cheap |
| Slow connection from Dhaka to the region | Release-to-text may miss 2 seconds | Week 1 speed test from 3 Bangladesh networks to Singapore and Mumbai | Choose the faster region. Compress audio harder |
| Office networks block WebSockets | Streaming would fail in some companies | Test on 3 office networks in week 4 | HTTP chunk upload fallback in the client |
| Electron memory on 4 GB laptops | Slow laptops, uninstalls | Measure idle and active memory in week 2 | Lazy windows now. Lighter shell later behind the same native interface |
| Apps that refuse inserted text | Admin-level apps, remote desktops, some games | 12-app compatibility list tested every sprint | Popup with Copy. Known limits published |
| Payment messages lost or duplicated | Wrong plan state, angry users | Signature checks, idempotency keys, daily reconciliation | Admin repair tool (stretch) or manual fix by support |
| Redis down | Limit checks fail | Fail open for up to 10 minutes on the last known plan, then reconcile from Postgres | Rate limits still apply. Alert on any Redis failure |
| Cost of the 8,000-word free cap | Free users could cost more than they bring | Cost per user tracked from week 3 | Lower the cap or shorten dictations. Both are settings |
| Provider quotas | Growth hits a provider limit before our own | Ask for higher quota in week 2. Forecast monthly | Second provider routing in Phase 2 |
| One QA person | A single point of failure for testing | Engineers own unit tests and the regression checklist | Contract tester for a few weeks if needed |

## 10. Decisions the team confirms in the first two weeks

| Decision | By | Owner | How we choose |
|---|---|---|---|
| Cloud provider and region | Week 1 | Engineer 3 | Fastest and cheapest from Bangladesh networks, with managed Postgres and Redis |
| Speech provider | Week 2 | Engineer 2 with QA | Best score on the test set, zero retention, price, quota |
| Language model provider | Week 2 | Engineer 2 | Banglish cleanup quality, speed, price, retention terms |
| Hosted login service | Week 1 | Engineer 3 | Google sign-in, phone codes later, company single sign-on later, price |
| Card gateway | Week 2 | Company owner with Engineer 3 | Approval time, fees, subscription support, test access |
| Desktop shell | Week 2 | Engineer 1 | Memory and start-up test against the target laptops |

The architecture does not depend on which vendor wins. It depends on the adapters being in place.

## 11. Devil's advocate review: what was wrong and what changed

Each finding challenges the first draft. Severity is my judgment of the damage if it reached build.

| Finding | Severity | Why it was a problem | Fix | Where |
|---|---|---|---|---|
| Audio claim contradicted itself | High | Diagrams said audio is in memory only, but the local queue writes encrypted audio to disk | Rule now reads: never kept on our servers. On the device it is encrypted, deleted when text arrives, and capped at 24 hours | Diagrams 3, 4, 6, 8 |
| A retry could count words or insert text twice | High | The offline queue resends audio. Nothing tied the resend to the first try | Every dictation gets an ID at session start. Words are counted once per ID and insert is skipped if the ID is already done | Diagram 4 |
| The MVP showed a web portal that the roadmap puts in Phase 2 | Medium | Diagram 2 and 1 promised account, usage and billing pages on the website | MVP website is download, pricing and sign-in. Account portal moved to Phase 2 on the diagrams | Diagrams 1, 2 |
| Admin tools were drawn but not planned | Medium | Refunds, credits and data requests were boxed in, but the roadmap has only a support link (HLP-01) | Redrawn as thin admin tools: look up a user, change a plan, run a deletion. Needs about 3 days from the reserve | Diagram 2, section 12 |
| Remote settings and kill switch were missing | High | Feature flags (PLT-08) were cut from the MVP, yet the design says limits and providers are settings | Add a small remote settings file served from plan settings (BIL-01). About 1 day from the reserve | Diagram 2, section 12 |
| Auto-update was promised but is a stretch item | Medium | The delivery rules said updates roll out to 5% first. PLT-03 is stretch in the roadmap | Rule now says: without auto-update, users reinstall from the website. Staged rollout starts when PLT-03 ships | Section 8 |
| Single speech provider is a single point of failure | High | The MVP has one live speech provider, so a provider outage is a full outage | Pick two in the week 2 test, build one adapter first. A second adapter is proposed for the reserve (3 days). If not funded, outage means queue and wait | Sections 9, 12 |
| What happens when Redis is down was undefined | Medium | Limit checks read Redis. A failure could block every dictation or let everything through | Decision proposed: fail open for up to 10 minutes using the last known plan, then reconcile counts from Postgres. Rate limits still apply | Section 9 |
| bKash may not allow automatic renewal | Medium | The billing diagram assumed a renewing subscription on every method | State machine unchanged. If no auto-debit is approved, the user gets a reminder and pays again. Approval is a week 1 task | Diagram 5 |
| Refunds and disputes had no path | Low | The plan states covered cancel and failure, not a reversal | Refund or dispute moves the user to Free by admin action. Added to diagram 5 | Diagram 5 |
| Free plan could be farmed with many accounts | Medium | An 8,000-word weekly cap invites new sign-ups to reset it | Google sign-in only, a limit per device ID and per payment-free account, review tool in thin admin tools. About 1 day from the reserve | Section 9, threats |
| Dictated words could try to steer the language model | Medium | A user (or a pasted line) could say 'ignore your rules' and the cleanup step might obey | Fixed instructions, transcript sent as data only, no tools given to the model, and a check that output length stays near input length | Threats table |
| Weekly reset time was undefined | Low | 'Fixed reset' did not say which day or time zone | Decided: every Sunday 00:00 Bangladesh time, because most offices close on Friday and Saturday. Shown in the app | Diagram 5 |
| WebSocket drops mid-dictation were not covered | Medium | Office networks and mobile data cut long connections | Reconnect with the same dictation ID. Audio already sent is not resent. Idle timeouts set above the longest dictation | Diagram 4, failures table |
| Cost control had no alarm | Medium | Cost per user was tracked but nothing acted on it | Daily spend alarm and a setting to lower the free cap quickly. About 1 day from the reserve | Section 9 |
| Data protection rules were not mentioned | Medium | Dictated text can be personal data, and providers may process it outside Bangladesh | Ask a local lawyer to confirm current rules before launch. I have not verified the current law. Region and provider terms stay settings | Risks table |
| Backups can hold deleted users | Low | A delete request removes live data, but backups keep copies for a while | State a backup retention of 30 days in the privacy policy, and re-apply deletions after any restore | Section 8 |

## 12. Enhancements and their cost to the roadmap

| Enhancement | Benefit | When | Effort |
|---|---|---|---|
| Silence trimming on the device | Providers bill by audio time, so trimming pauses cuts cost and speeds up each dictation | MVP stretch | About 2 days |
| Skip the language model for short clips | Clips under about 5 words get rule-based cleanup only. Saves cost and about 0.6 s | MVP | About 1 day |
| Keep a warm connection while the app is idle | Removes connection setup from the first dictation after a pause | MVP | Inside PLT-05 |
| Synthetic test dictation every minute | A canned clip runs through the full path and alerts us before users notice a provider problem | MVP | About 1 day |
| Remote settings and kill switch | Turn off a provider, change the cap or hide a feature without a new installer | MVP | About 1 day |
| Daily spend alarm | Warns when speech and language cost per free user climbs | MVP | About 1 day |
| Second speech provider adapter | Removes the single point of failure. Also gives price leverage | MVP reserve or Phase 2 first month | About 3 days |
| Shadow test for new providers | Send a small sample of consented clips to a candidate provider and compare edit rate before switching | Phase 2 | Later |
| Per-user cleanup memory | Learn which edits a user repeats and apply them. Raises accuracy over time | Phase 2 | Later |
| Edge region for audio ingestion | If a closer region appears or latency misses the target, accept audio nearer to Dhaka | Phase 3, only if latency data asks for it | Later |
| Status page and in-app health banner | Users see 'provider slow' instead of guessing. Cuts support load | Phase 2 | Later |
| On-device voice activity detection and offline draft | Better start and stop detection and a rough local draft when offline | Phase 4 research | Later |

**Roadmap impact of the review**

| Addition | Feature ID | Days | When | Tier |
|---|---|---|---|---|
| Minimal remote settings and kill switch | PLT-08 | 1 | Week 2 | Core |
| Thin admin tools | OPS-01, OPS-03, OPS-09 | 3 | Weeks 11 to 12 | Core |
| Free-plan abuse limits per device | OPS-06 | 1 | Week 11 | Core |
| Synthetic test dictation | PLT-29 | 1 | Week 11 | Core |
| Daily spend alarm | PLT-30 | 1 | Week 11 | Core |
| Short-clip fast path | FMT-25 | 1 | Week 11 | Stretch |
| Second speech provider adapter | PLT-31 | 3 | Weeks 11 to 12 | Stretch |

These are now in the roadmap: 7 core days and 4 stretch days, 11 in total. Core grows from 119 to 126 days, stretch from 12 to 16, and the reserve falls from 51 to 40 days. The busiest sprint stays at 91%. Day counts are my estimates.

