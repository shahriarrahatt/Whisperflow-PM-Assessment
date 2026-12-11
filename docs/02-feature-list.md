# WhisperFlow: Feature List

The complete product blueprint

11 December 2026

---

## 1. WhisperFlow is the voice layer for every text box and every action: 409 features in 5 themes

WhisperFlow turns speech into finished text and actions in the apps people already use: dictation, commands and quick capture. Our first customer is the Banglish professional, who talks in a mix of Bangla and English all day, but the full product also serves freelancers, online shop owners, students, developers, teams and company IT. This document is the complete feature blueprint for building it.

Five reasons support this scope:

1. **Speak anywhere, land anywhere.** Voice capture, insert on desktop and mobile surfaces make WhisperFlow work in every text box on every device (Theme A).
2. **Get the language and the wording right.** A Banglish engine, cleanup, editing and voice commands turn rough speech into text a person would send (Theme B).
3. **Turn speech into finished work.** Notes, meeting notes, integrations and developer tools carry the text to where work happens (Theme C).
4. **Make it personal, then shared, then company-ready.** Dictionary, style, history, teams and enterprise controls let one user become a team and a company (Theme D).
5. **Run it as a product people trust and pay for.** Onboarding, settings, billing in taka, privacy, help, growth, accessibility and the platform underneath (Theme E).

| Theme | Epics | Features | Must | Should | Could |
|---|---|---|---|---|---|
| A. Capture and insert | 3 | 52 | 13 | 24 | 15 |
| B. Language and text quality | 4 | 78 | 16 | 33 | 29 |
| C. Notes, meetings and connections | 4 | 53 | 1 | 19 | 33 |
| D. Personal, team and enterprise | 5 | 66 | 4 | 29 | 33 |
| E. Account, money, trust and platform | 10 | 160 | 52 | 80 | 28 |
| **Total** | **26** | **409** | **86** | **185** | **138** |

**What makes WhisperFlow different**

- Banglish recognition: one sentence with Bangla and English comes out right
- Output script choice: Bangla script with English words, Roman Bangla, or English
- Speak Bangla, send polished English
- Lakh and crore, taka amounts, Bangla and English digits, Bangladeshi names and companies
- Billing in taka through bKash and local cards, with receipts employers accept
- Audio is kept on the device on a weak connection, then sent
- Privacy by default: no audio kept unless the user opts in

---

## 2. 57 everyday situations justify every feature

The list is built backwards from what real people do in a normal week. Each situation points to the features it needs, so nothing in the list exists without a reason.

| ID | Situation | Who | What happens | Features |
|---|---|---|---|---|
| UC-01 | Reply to a boss or colleague on WhatsApp or Slack in my own mix of Bangla and English | PRO | Hold key, speak, text lands in the chat box in a casual tone | CAP-01, CAP-03, LNG-01, LNG-04, FMT-06, FMT-09, INS-01, INS-02, INS-06 |
| UC-02 | Write a polished English email from rough Bangla thoughts | PRO | Speak Banglish, get formal English with greeting and sign-off | LNG-06, FMT-06, FMT-10, EDT-01, INT-03 |
| UC-03 | Send a quick chat message in Roman Bangla, the way friends and teams type | PRO | Same speech, output in English letters | LNG-02, LNG-03, LNG-05, EDT-05 |
| UC-04 | Write a long AI prompt by talking | PRO | Ramble out the context, get a clear prompt | FMT-01, FMT-04, FMT-12, CMD-03 |
| UC-05 | Post a meeting recap to the team after a call | PRO | Speak the recap, get action items with owners and dates | FMT-14, NOT-04, TEAM-02, INT-01 |
| UC-06 | Send a daily status update or standup | PRO | Speak yesterday, today and blockers | FMT-11, FMT-18, PER-06 |
| UC-07 | Draft a report, proposal or PRD without switching keyboards | PRO | Hands-free long dictation with clean paragraphs | CAP-02, CAP-10, CAP-16, CAP-18, INT-04, FMT-05 |
| UC-08 | Capture an idea fast with no app open | PRO | Hotkey opens a new note and records | NOT-01, NOT-02, NOT-03, NOT-15, MOB-07 |
| UC-09 | Read a WhatsApp voice note without playing it | PRO | Drop the audio file in, read the text | CAP-13, MOB-06 |
| UC-10 | Dictate client, product and teammate names correctly | PRO | Dictionary plus built-in local names | DCT-01, DCT-02, DCT-08, DCT-12, LNG-10, LNG-11, EDT-04 |
| UC-11 | Fix a mistake without retyping | PRO | Edit panel, regenerate in another tone, remember the word | EDT-02, EDT-03, EDT-06, EDT-07, EDT-08, EDT-10, FMT-15, FMT-07 |
| UC-12 | Change my mind mid-sentence | PRO | Say 'Tuesday, no, Wednesday', only the last one stays | FMT-02, FMT-03, FMT-08 |
| UC-13 | Dictate amounts, dates and phone numbers | PRO | Taka, lakh and crore, Bangla or English digits | LNG-08, LNG-09, LNG-19 |
| UC-14 | Work in a noisy office or with a headset | PRO | Noise reduction, mic picker and warnings | CAP-04, CAP-05, CAP-06, CAP-07, CAP-14, CAP-15 |
| UC-15 | Keep working on a weak internet connection | PRO | Audio waits on the device, then sends | CAP-08, CAP-09, HLP-07, MOB-15, MOB-16, PLT-14 |
| UC-16 | Stay safe with confidential work | PRO | No audio kept, retention control, privacy note for IT | PRV-01, PRV-02, PRV-03, PRV-04, PRV-08, PRV-10, PRV-12, HIS-04, SET-06, INS-07, PRV-13 |
| UC-17 | Find and reuse something I dictated last week | PRO | History search, re-insert | HIS-01, HIS-02, HIS-03, HIS-05, HIS-06, HIS-07, HIS-12 |
| UC-18 | Hit the free limit in the middle of the week | ALL | Meter, clear message, upgrade without losing work | BIL-01, BIL-02, BIL-03, BIL-04, BIL-22, PLT-06 |
| UC-19 | Pay in taka and claim the cost from my employer | PRO | bKash or card, receipt with company name | BIL-05, BIL-07, BIL-08, BIL-09, BIL-10, BIL-11, BIL-13, BIL-14, BIL-15, BIL-28 |
| UC-20 | Roll the tool out to my team with shared vocabulary | LEAD | Workspace, shared dictionary, one invoice | TEAM-03, TEAM-04, TEAM-05, TEAM-06, TEAM-07, TEAM-08, TEAM-16, ONB-19, BIL-26, TEAM-09, TEAM-13, TEAM-14, TEAM-15, TEAM-17, TEAM-18 |
| UC-21 | Dictate quietly in a shared office | PRO | Quiet mode and review before insert | CAP-11, EDT-01 |
| UC-22 | Switch between formal email and casual chat without touching settings | PRO | Tone follows the app | FMT-09, INS-11, PER-07 |
| UC-23 | Show colleagues what I wrote and let them reuse it | PRO | Share link and copy for chat | TEAM-01, TEAM-02, TEAM-12, NOT-09, TEAM-10, TEAM-11, INT-02, INT-05, INT-12 |
| UC-24 | Get started in five minutes | ALL | Guided setup and first dictation | ONB-01, ONB-02, ONB-03, ONB-04, ONB-05, ONB-06, ONB-07, ONB-08, ONB-09, ONB-10, ONB-11, ONB-12, ONB-13, ONB-14, ONB-16, ONB-18, HLP-03, PRV-15 |
| UC-25 | Edit text by voice | PRO | Select text and speak the change | CMD-01, CMD-02, CMD-14, CMD-15, CMD-16 |
| UC-26 | Make text shorter or more polite | PRO | Say it, the text changes | CMD-01, CMD-03, FMT-13, FMT-23 |
| UC-27 | Capture a meeting and get decisions and actions | PRO | Record, transcript, summary, action items | MTG-01, MTG-02, MTG-03, MTG-04, MTG-05, MTG-06, MTG-08, MTG-09, MTG-07, MTG-14, INT-14 |
| UC-28 | Ask what was decided in an earlier meeting or note | PRO | Search and ask across meetings and notes | MTG-10, MTG-11, MTG-12, MTG-13, NOT-11, NOT-14 |
| UC-29 | Do things by voice: calendar, tasks, reminders, email | PRO | Speak the action, confirm, done | CMD-04, CMD-05, CMD-06, CMD-07, CMD-08, CMD-09, CMD-10, CMD-11, CMD-12, CMD-17, CMD-18, INT-06, INT-07, INT-13 |
| UC-30 | Write a client proposal fast | FRL | Template plus spoken Banglish become English | FMT-18, FMT-16, FMT-21, LNG-07 |
| UC-31 | Send updates to foreign clients in clear English | FRL | Banglish speech, polished English output | BIL-16, PER-02, FMT-10 |
| UC-32 | Send the same replies again and again | FRL | Snippets with date and name fields | DCT-03, DCT-05, DCT-09, DCT-10, DCT-11 |
| UC-33 | Write a social media post from a thought | FRL | Speak the idea, get a post | FMT-20, FMT-17, EDT-12, GRW-04, GRW-05 |
| UC-34 | Answer 50 customer chats a day from a phone | SHOP | Voice button in the chat app, steady tone, saved replies | MOB-01, MOB-02, MOB-17, FMT-19, EDT-13, INT-08, MOB-03, MOB-05 |
| UC-35 | Take an order by voice | SHOP | Name, address, phone and items captured correctly | LNG-20, DCT-03, MOB-01, SET-17 |
| UC-36 | Write product captions and post text | SHOP | Speak the product details, get a caption | FMT-20, FMT-04, FMT-17 |
| UC-37 | Write an assignment or an email to a teacher | STU | Student pricing and writing helpers | FMT-22, FMT-24, GRW-01, GRW-02 |
| UC-38 | Dictate code comments, commit messages and prompts | DEV | Code-aware words and files | DEV-01, DEV-02, DEV-03, INS-03, INS-15 |
| UC-39 | Build dictation into my own app | DEV | API, SDK, keys and sandbox | DEV-04, DEV-05, DEV-06, DEV-07, DEV-08, DEV-09, DEV-10, CMD-13, INT-11 |
| UC-40 | Get my company's IT to approve and deploy it | IT | SSO, policies, audit, deployment, security documents | ENT-01, ENT-02, ENT-03, ENT-04, ENT-05, ENT-10, ENT-12, ENT-14, ENT-15, ENT-16, ENT-17 |
| UC-41 | Keep company data inside policy | IT | Region, retention, loss controls, private processing | ENT-06, ENT-07, ENT-08, ENT-09, ENT-11, ENT-13, PRV-09, PRV-11 |
| UC-42 | Type less because my hands hurt | ALL | Hands-free modes and extra triggers | ACC-04, ACC-01, ACC-06, CAP-17, CAP-19, CAP-20, INS-12, MOB-13 |
| UC-43 | Use the product with a screen reader or low vision | ALL | Labels, contrast, reduced motion | ACC-02, ACC-03, ACC-05, ACC-07, ACC-08, SET-11, EDT-14, EDT-11 |
| UC-44 | Use the same words and history on my phone and laptop | ALL | Sync, mobile app, second-device login | HIS-08, MOB-04, ONB-17, SET-15, MOB-10, MOB-08, MOB-09, MOB-11, MOB-12, MOB-14, PLT-20, PLT-23, PLT-24 |
| UC-45 | Move to a new laptop without losing my setup | ALL | Export, import, backup | SET-14, SET-10, ONB-15, DCT-04, DCT-06, DCT-07, HIS-10 |
| UC-46 | Change shortcuts and settings to suit me | ALL | Settings and cheat sheet | SET-01, SET-02, SET-03, SET-04, SET-05, SET-09, SET-13, SET-16, SET-18, CAP-12, LNG-15, LNG-18, PER-04, PER-05 |
| UC-47 | Get help when something breaks | ALL | Help, diagnostics, status | HLP-01, HLP-02, HLP-04, HLP-05, HLP-08, HLP-09, HLP-10, HLP-11, SET-08, SET-12, INS-05, INS-04 |
| UC-48 | See how much time I saved | PRO | Stats and weekly summary | HIS-09, HIS-11, HLP-06 |
| UC-49 | Invite a friend or colleague | ALL | Referral and sharing | BIL-19, GRW-03, GRW-06, GRW-07, GRW-08, GRW-09 |
| UC-50 | Cancel, pause or change my plan | ALL | Clear controls, no traps | BIL-12, BIL-17, BIL-18, BIL-23, BIL-24, BIL-25, BIL-27, BIL-06, SET-07 |
| UC-51 | Check what was written before sending | PRO | Compare, preview, confirm | EDT-09, EDT-01, FMT-15 |
| UC-52 | Speak in more than Bangla and English | ALL | Other regional languages and spelling styles | LNG-15, LNG-07, LNG-18 |
| UC-53 | Organize and revisit my notes | PRO | Tags, folders, export, reminders | NOT-05, NOT-06, NOT-07, NOT-08, NOT-10, NOT-12, NOT-13 |
| UC-54 | Make the text sound like me | PRO | Style, tone memory and voice adaptation | PER-01, PER-03, PER-04, PER-05, LNG-14, LNG-17, LNG-21 |
| UC-55 | Insert text exactly where I need it | ALL | Replace selection, undo, spacing, remote sessions | INS-08, INS-09, INS-10, INS-13, INS-14 |
| UC-56 | Be understood with my accent | PRO | Accent tuning and per-sentence detection | LNG-12, LNG-16 |
| UC-57 | Log customer calls and support tickets | LEAD | Spoken notes go into the CRM or helpdesk | INT-09, INT-10, FMT-19 |

---

## 3. Priority comes from three tests, not from dates

Every feature is judged on what it is, how people use it and which situations need it.

| Test | Question |
|---|---|
| Feature | Is it part of turning speech into correct text in the right app? Core capture, insert and language features rank highest. |
| Usability | How often does a typical user touch it, and how bad is its absence? Daily friction ranks above rare convenience. |
| Use case | How many of the everyday situations in section 2 need it, and how important is that customer segment? |

| Priority | Meaning |
|---|---|
| **Must** | The main use cases fail, or users lose trust, without it. It touches almost every user, almost every day. |
| **Should** | A complete product is expected to have it. It clearly improves daily use or serves an important use case of a secondary segment. |
| **Could** | Adds depth, delight or a niche use case. Valuable once everything above it is solid. |

**Who the feature is for**

| Code | Meaning |
|---|---|
| PRO | Banglish professional (first customer) |
| FRL | Freelancer or remote worker |
| SHOP | Messenger-heavy shop owner |
| STU | Student or job seeker (18+) |
| DEV | Developer or builder |
| LEAD | Team lead or workspace admin |
| IT | Company IT and security admin |
| ALL | Every user |
| OPS | WhisperFlow's own team (internal) |
| QA | QA engineer |

The Use cases column in each table points to the situations in section 2. 'Enabler' means the feature is infrastructure or internal work that other features depend on.

**Summary by epic**

| Epic | Features | Must | Should | Could |
|---|---|---|---|---|
| Voice capture (CAP) | 20 | 7 | 9 | 4 |
| Insert on desktop (INS) | 15 | 6 | 5 | 4 |
| Mobile and other surfaces (MOB) | 17 | 0 | 10 | 7 |
| Language engine (LNG) | 21 | 6 | 9 | 6 |
| Cleanup and formatting (FMT) | 25 | 5 | 14 | 6 |
| Review and edit (EDT) | 14 | 5 | 4 | 5 |
| Voice commands and actions (CMD) | 18 | 0 | 6 | 12 |
| Notes and quick capture (NOT) | 15 | 0 | 7 | 8 |
| Meeting notes (MTG) | 14 | 1 | 7 | 6 |
| Integrations (INT) | 14 | 0 | 5 | 9 |
| Developer features (DEV) | 10 | 0 | 0 | 10 |
| Dictionary and snippets (DCT) | 12 | 1 | 6 | 5 |
| Personalization (PER) | 7 | 0 | 2 | 5 |
| History and library (HIS) | 12 | 3 | 5 | 4 |
| Sharing and teams (TEAM) | 18 | 0 | 9 | 9 |
| Admin and enterprise (ENT) | 17 | 0 | 7 | 10 |
| Onboarding and account (ONB) | 19 | 7 | 11 | 1 |
| Settings (SET) | 18 | 4 | 10 | 4 |
| Billing, plans and usage limits (BIL) | 28 | 10 | 14 | 4 |
| Privacy and security (PRV) | 15 | 5 | 6 | 4 |
| Help and feedback (HLP) | 11 | 1 | 7 | 3 |
| Growth and community (GRW) | 9 | 0 | 4 | 5 |
| Accessibility (ACC) | 8 | 1 | 3 | 4 |
| Platform and operations (PLT) | 31 | 17 | 13 | 1 |
| Internal support tools (OPS) | 9 | 1 | 6 | 2 |
| Quality and evaluation (QUA) | 12 | 6 | 6 | 0 |

---

## 4. The features, theme by theme

Each epic starts with its conclusion, then lists its features.

### Theme A: Capture and insert

*Speak anywhere, text lands anywhere, on every device. Without this nothing else matters.*

#### Voice capture (CAP), 20 features

Speaking must start instantly and never lose a word, even on a weak connection.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| CAP-01 | Hold-to-talk hotkey | Hold a key, speak, release to finish. Works from any app | ALL | UC-01 | Must |
| CAP-02 | Hands-free toggle | Double-tap or second hotkey starts and stops longer speech | ALL | UC-07 | Must |
| CAP-03 | Recording pill | Small floating bar with timer, live waveform and cancel button | ALL | UC-01 | Must |
| CAP-04 | Cancel and discard | Esc stops and throws away the recording, nothing is inserted | ALL | UC-14 | Must |
| CAP-05 | Accidental press guard | Ignore key taps shorter than 0.3 seconds | ALL | UC-14 | Must |
| CAP-06 | Microphone picker | Choose a mic and follow headset plug, unplug and Bluetooth changes | ALL | UC-14 | Should |
| CAP-07 | Noise reduction | Clean background noise and trim silence before sending | PRO | UC-14 | Should |
| CAP-08 | Audio streaming | Send audio in small pieces while speaking to cut waiting time | ALL | UC-15 | Must |
| CAP-09 | Keep audio until sent | Hold the audio on the device until text arrives, with a retry button | PRO | UC-15 | Must |
| CAP-10 | Long dictation | Up to 30 minutes of continuous speech, split automatically | PRO | UC-07 | Should |
| CAP-11 | Quiet mode | Better pickup of whispered or low-volume speech for open offices | PRO | UC-21 | Should |
| CAP-12 | Start and stop sounds | Optional sound cues | ALL | UC-46 | Could |
| CAP-13 | Voice message transcription | Drop in a WhatsApp voice note or audio file (.opus, .m4a, .mp3, .wav) and get text | PRO | UC-09 | Should |
| CAP-14 | Mic warnings | Alerts for muted mic, very low volume, or mic in use by another app | ALL | UC-14 | Should |
| CAP-15 | Sleep and device change recovery | Recover after laptop sleep or docking changes | ALL | UC-14 | Should |
| CAP-16 | Pause and resume | Pause a long dictation without losing it | ALL | UC-07 | Should |
| CAP-17 | Extra trigger devices | Use extra mouse buttons, foot pedals or accessibility switches to start dictation | ALL | UC-42 | Could |
| CAP-18 | Auto-stop on silence | In hands-free mode, stop after a set period of silence | ALL | UC-07 | Should |
| CAP-19 | Wake phrase | Start dictation by saying a chosen phrase | ALL | UC-42 | Could |
| CAP-20 | Phone as microphone | Use the phone as a wireless mic for the computer | PRO | UC-42 | Could |

#### Insert on desktop (INS), 15 features

Text has to land in the app the user is already in, or the product does not exist for them.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| INS-01 | Insert at cursor on Windows | Put the result into the active text box of any Windows app | ALL | UC-01 | Must |
| INS-02 | Insert at cursor on macOS | Same on Mac, with a permission guide | ALL | UC-01 | Must |
| INS-03 | Insert on Linux | Support common Linux desktops | DEV | UC-38 | Could |
| INS-04 | Clipboard fallback | If direct insert fails, paste through the clipboard and restore the old clipboard | ALL | UC-47 | Must |
| INS-05 | Result popup fallback | If no text box is focused, show the result with a Copy button | ALL | UC-47 | Must |
| INS-06 | App compatibility set | Tested list covering chat, email, docs, browsers, office tools, AI tools and ticket tools | ALL | UC-01 | Must |
| INS-07 | Sensitive field block | Never dictate into password fields | ALL | UC-16 | Must |
| INS-08 | Undo last insert | One hotkey removes the last dictation | ALL | UC-55 | Should |
| INS-09 | Replace selection | If text is selected, the new dictation replaces it | ALL | UC-55 | Should |
| INS-10 | Smart spacing and capitals | Read the text before the cursor to fix capitals and spaces | ALL | UC-55 | Should |
| INS-11 | Per-app rules | Turn dictation off, or set tone and language, per app | PRO | UC-22 | Should |
| INS-12 | Auto-send option | Press Enter after insert for chat apps, off by default | PRO | UC-42 | Could |
| INS-13 | Remote desktop support | Work inside remote sessions and virtual machines | PRO | UC-55 | Could |
| INS-14 | Pill placement | Show the pill near the active window on any monitor and screen density | ALL | UC-55 | Should |
| INS-15 | Terminal support | Paste correctly into terminal apps | DEV | UC-38 | Could |

#### Mobile and other surfaces (MOB), 17 features

People type on phones and browsers too, so WhisperFlow goes where they type.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| MOB-01 | Android keyboard with voice button | Mic button inside any Android app, including Messenger and WhatsApp | SHOP | UC-34, UC-35 | Should |
| MOB-02 | Android floating bubble | Overlay mic for apps with custom keyboards | SHOP | UC-34 | Should |
| MOB-03 | Android quick tile and widget | Start dictation from the pull-down or home screen | ALL | UC-34 | Could |
| MOB-04 | iPhone keyboard | Voice keyboard for iOS | PRO | UC-44 | Should |
| MOB-05 | Mobile app | Home screen with history, notes, dictionary and settings on Android and iPhone | ALL | UC-34 | Should |
| MOB-06 | Share into WhisperFlow | Send an audio file or text from another app into WhisperFlow | ALL | UC-09 | Should |
| MOB-07 | Quick capture from lock screen | Start a note from the lock screen or a notification | ALL | UC-08 | Could |
| MOB-08 | Chrome and Edge extension | Dictate into web apps where native insert is unreliable | PRO | UC-44 | Should |
| MOB-09 | Other browser extensions | Firefox and Safari | ALL | UC-44 | Could |
| MOB-10 | Web dictation page | Dictate in a browser tab with no install and copy the result | ALL | UC-44 | Should |
| MOB-11 | Tablet layout | Layouts made for tablets | ALL | UC-44 | Could |
| MOB-12 | Smartwatch quick note | Start a note from the wrist | ALL | UC-44 | Could |
| MOB-13 | Headset button support | Start dictation from a Bluetooth headset button | ALL | UC-42 | Could |
| MOB-14 | Car mode | Large controls and read-back for hands-busy use | ALL | UC-44 | Could |
| MOB-15 | Mobile data saver | Compress audio harder on mobile data | ALL | UC-15 | Should |
| MOB-16 | Mobile offline queue | Keep audio when there is no signal and send when it returns | ALL | UC-15 | Should |
| MOB-17 | Keyboard language switch | Toggle Bangla, English and Banglish inside the mobile keyboard | SHOP | UC-34 | Should |

### Theme B: Language and text quality

*Banglish in, clean and correct text out. This is where WhisperFlow stands apart.*

#### Language engine (LNG), 21 features

This is the product: Banglish in, the right script out.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| LNG-01 | Mixed Bangla and English recognition | One sentence with both languages comes out right | PRO | UC-01 | Must |
| LNG-02 | Language mode setting | Auto Banglish, Bangla only or English only | PRO | UC-03 | Must |
| LNG-03 | Quick language switch | Switch mode from the pill or a hotkey | PRO | UC-03 | Should |
| LNG-04 | Mixed-script output | Bangla words in Bangla script, English words in English letters | PRO | UC-01 | Must |
| LNG-05 | Roman Bangla output | Same speech in English letters, like 'ami kal office e jabo' | PRO | UC-03 | Must |
| LNG-06 | Bangla to English output | Speak Bangla or Banglish, get polished English | PRO | UC-02 | Must |
| LNG-07 | English to Bangla output | Speak English, get Bangla text | PRO | UC-30, UC-52 | Could |
| LNG-08 | Digit style | Choose Bangla digits or English digits | PRO | UC-13 | Should |
| LNG-09 | Local number and money formats | Tk amounts, lakh and crore, dates in both styles, phone numbers | PRO | UC-13 | Should |
| LNG-10 | Local names and places | Seed list of Bangladeshi names, places, banks, mobile operators and companies | PRO | UC-10 | Must |
| LNG-11 | Industry vocabulary packs | Software, banking, telecom, fintech, NGO, garments, healthcare and legal terms | PRO | UC-10 | Should |
| LNG-12 | Accent and dialect tuning | Dhaka, Chattogram, Sylhet, Rajshahi, Khulna and Rangpur accents | PRO | UC-56 | Should |
| LNG-13 | Engine fallback | Switch to a second provider if the first fails or is slow | OPS | Enabler | Should |
| LNG-14 | Honorific consistency | Keep আপনি and তুমি consistent inside one message | PRO | UC-54 | Could |
| LNG-15 | More languages | Hindi, Urdu, Arabic and other languages of the wider region | ALL | UC-46, UC-52 | Could |
| LNG-16 | Per-sentence language detection | Detect language switches inside long dictation | PRO | UC-56 | Should |
| LNG-17 | Loan word spelling rules | Choose whether English words inside Bangla sentences stay in English letters or become Bangla script | PRO | UC-54 | Should |
| LNG-18 | Spelling region variants | Bangladesh and West Bengal spelling and word choice | ALL | UC-46, UC-52 | Could |
| LNG-19 | Numbers by voice | 'fifty thousand taka' becomes Tk 50,000 and 'পঞ্চাশ হাজার' becomes ৫০,০০০ | PRO | UC-13 | Should |
| LNG-20 | Spoken spelling | Spell names letter by letter, like 'A for Apple' | ALL | UC-35 | Could |
| LNG-21 | Voice adaptation | Adapt to the user's voice and accent over time (opt-in) | ALL | UC-54 | Could |

#### Cleanup and formatting (FMT), 25 features

Raw speech is messy. Cleanup turns it into text a person would actually send.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| FMT-01 | Smart cleanup | Fix grammar and spelling, keep meaning and language mix | PRO | UC-04 | Must |
| FMT-02 | Filler word removal | Remove 'um', 'মানে', 'ইয়ে' and repeated words | PRO | UC-12 | Must |
| FMT-03 | Punctuation and Bangla danda | Add commas, question marks and '।' automatically | PRO | UC-12 | Must |
| FMT-04 | Auto formatting | Paragraphs, and bullet lists when you list things | PRO | UC-04, UC-36 | Should |
| FMT-05 | Spoken format commands | 'new line', 'next paragraph', 'bullet point', 'নতুন লাইন' | PRO | UC-07 | Should |
| FMT-06 | Tone presets | Casual, Professional, Short, Formal | PRO | UC-01, UC-02 | Must |
| FMT-07 | Keep original | One key switches back to the raw transcript | ALL | UC-11 | Must |
| FMT-08 | Self-correction | 'Tuesday, no, Wednesday' keeps only Wednesday | PRO | UC-12 | Should |
| FMT-09 | App-aware tone | Casual in WhatsApp and Slack, formal in Outlook and Gmail | PRO | UC-01, UC-22 | Should |
| FMT-10 | Email layout | Greeting, body and closing, using saved name and sign-off | PRO | UC-02, UC-31 | Should |
| FMT-11 | Status update template | Speak yesterday, today and blockers, get a tidy update | PRO | UC-06 | Should |
| FMT-12 | Prompt builder | Turn a rambling thought into a clear AI prompt with goal, context and format | PRO | UC-04 | Should |
| FMT-13 | Summarize | Cut a long ramble down to key points | PRO | UC-26 | Should |
| FMT-14 | Meeting follow-up | Turn a spoken recap into action items with owner and date | PRO | UC-05 | Should |
| FMT-15 | Low-confidence highlights | Underline words the engine is unsure about | PRO | UC-11, UC-51 | Should |
| FMT-16 | Custom style rule | One saved instruction like 'short sentences, no emojis' | PRO | UC-30 | Could |
| FMT-17 | Emoji and chat shorthand | Spoken 'smile' becomes an emoji in casual tone | PRO | UC-33, UC-36 | Could |
| FMT-18 | Output templates | Reusable shapes: proposal, bug report, customer reply, job post, LinkedIn post | PRO | UC-06, UC-30 | Should |
| FMT-19 | Customer reply mode | Polite, steady reply tone for support and shop chats | SHOP | UC-34, UC-57 | Should |
| FMT-20 | Social post mode | Turn a thought into a post with a hook and hashtags | FRL | UC-33, UC-36 | Could |
| FMT-21 | Keep both languages | Insert the original and its translation together | PRO | UC-30 | Could |
| FMT-22 | Reading level control | Simpler or more advanced wording | STU | UC-37 | Could |
| FMT-23 | Length control | Make the text shorter or longer by a set amount | PRO | UC-26 | Should |
| FMT-24 | Quote and reference style | Format quotes and reference lists | STU | UC-37 | Could |
| FMT-25 | Short-clip fast path | Clean very short clips with rules only, so they are faster and cheaper | PRO | Enabler | Should |

#### Review and edit (EDT), 14 features

Accuracy will never be perfect, so fixing a result must be faster than retyping it.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| EDT-01 | Review before insert | Optional mode: preview with Insert, Edit and Discard | PRO | UC-02, UC-21, UC-51 | Must |
| EDT-02 | Edit panel | Small editor to fix text, switch tone, script or language, then insert | ALL | UC-11 | Must |
| EDT-03 | One-click regenerate | Re-run the same speech with another tone, script or language | ALL | UC-11 | Must |
| EDT-04 | Remember this word | Fix a word and add it to the dictionary in one tap | ALL | UC-10 | Must |
| EDT-05 | Copy as | Copy as Bangla mix, Roman Bangla, English or plain text | ALL | UC-03 | Should |
| EDT-06 | Undo and redo in panel | Step back and forward through edits | ALL | UC-11 | Should |
| EDT-07 | Report a bad result | Thumbs down with a reason. Audio is sent only with consent | ALL | UC-11 | Must |
| EDT-08 | Word alternatives | Tap a word to see other likely spellings | PRO | UC-11 | Should |
| EDT-09 | Compare raw and cleaned | Side-by-side difference view | PRO | UC-51 | Could |
| EDT-10 | Keyboard-only editing | Fix text without a mouse | ALL | UC-11 | Should |
| EDT-11 | Voice navigation in panel | 'next word', 'fix that' | ALL | UC-43 | Could |
| EDT-12 | Rich text output | Keep bold, lists and links where the target app supports them | PRO | UC-33 | Could |
| EDT-13 | Split into messages | Break a long dictation into separate chat messages | SHOP | UC-34 | Could |
| EDT-14 | Read back | Speak the result aloud so the user can check it | ALL | UC-43 | Could |

#### Voice commands and actions (CMD), 18 features

Beyond typing: say what you want done, with a confirm step before anything is sent or changed.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| CMD-01 | Command mode on selected text | Select text, say 'make it shorter' or 'ইংরেজিতে করো' | PRO | UC-25, UC-26 | Should |
| CMD-02 | Voice edit commands | 'delete last sentence', 'replace X with Y' | PRO | UC-25 | Should |
| CMD-03 | Command without selection | Say 'write a polite decline' and get new text | PRO | UC-04, UC-26 | Should |
| CMD-04 | Ask by voice | Ask a question and see the answer in a popup | ALL | UC-29 | Could |
| CMD-05 | Search by voice | Open a web search from speech | ALL | UC-29 | Could |
| CMD-06 | Open app or page by voice | 'open Gmail', 'open WhatsApp' | ALL | UC-29 | Could |
| CMD-07 | Reply and send | 'reply yes and send' in supported chat apps | PRO | UC-29 | Could |
| CMD-08 | Create calendar event by voice | 'Meeting with Rafiq tomorrow 3pm' | PRO | UC-29 | Could |
| CMD-09 | Create task by voice | Send a task to a connected task tool | PRO | UC-29 | Could |
| CMD-10 | Create reminder by voice | Local reminders | ALL | UC-29 | Could |
| CMD-11 | Send email by voice | Draft and send email from a connected mailbox | PRO | UC-29 | Could |
| CMD-12 | Voice shortcuts | Run a saved action by its spoken name | PRO | UC-29 | Could |
| CMD-13 | Custom commands | Define your own voice commands | DEV | UC-39 | Could |
| CMD-14 | Confirm before acting | Ask for confirmation on any send or change | ALL | UC-25 | Should |
| CMD-15 | Action history and undo | Show what was done and reverse it | ALL | UC-25 | Should |
| CMD-16 | Screen context | Use visible text on screen to spell names and understand replies | PRO | UC-25 | Should |
| CMD-17 | Reply suggestions | Read a chat message and offer a spoken-style reply draft | PRO | UC-29 | Could |
| CMD-18 | Fill form fields by name | 'fill name field' in forms | PRO | UC-29 | Could |

### Theme C: Notes, meetings and connections

*Turn speech into finished work, and connect it to the tools people already use.*

#### Notes and quick capture (NOT), 15 features

Quick capture covers the moments when there is no text box to type into.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| NOT-01 | Quick capture hotkey | Dictate straight into a new note, no app needed | PRO | UC-08 | Should |
| NOT-02 | Notes list | Create, edit, delete and search notes | PRO | UC-08 | Should |
| NOT-03 | Auto title and summary | Name each note and add a two-line summary | PRO | UC-08 | Should |
| NOT-04 | Action items | Pull out to-dos with owner and date | PRO | UC-05 | Should |
| NOT-05 | Pin and tag | Keep important notes on top, group by tag | PRO | UC-53 | Could |
| NOT-06 | Folders | Organize notes into folders | PRO | UC-53 | Could |
| NOT-07 | Export note | Copy, .txt, .md, .docx, PDF | PRO | UC-53 | Should |
| NOT-08 | Note with audio | Keep the original audio on a note (opt-in) | PRO | UC-53 | Could |
| NOT-09 | Send to apps | Google Docs, email, Slack, Notion | PRO | UC-23 | Should |
| NOT-10 | Note templates | Meeting, idea, call log, journal | PRO | UC-53 | Could |
| NOT-11 | Search by meaning | Find notes by what they are about, not only by words | PRO | UC-28 | Could |
| NOT-12 | Reminders on notes | Remind me about a note at a set time | PRO | UC-53 | Could |
| NOT-13 | Voice journal | Daily voice diary with prompts | ALL | UC-53 | Could |
| NOT-14 | Ask your notes | Ask a question and get an answer from your notes | PRO | UC-28 | Could |
| NOT-15 | Scratchpad | Always-available temporary note | ALL | UC-08 | Should |

#### Meeting notes (MTG), 14 features

Banglish meetings produce decisions and action items that are lost without a record.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| MTG-01 | Record a meeting | Record from the computer, with a consent banner | PRO | UC-27 | Should |
| MTG-02 | Banglish meeting transcript | Full transcript in mixed Bangla and English | PRO | UC-27 | Should |
| MTG-03 | Speaker labels | Who said what | PRO | UC-27 | Should |
| MTG-04 | Meeting summary | Decisions, topics and next steps | PRO | UC-27 | Should |
| MTG-05 | Meeting action items | Owners and dates | PRO | UC-27 | Should |
| MTG-06 | Capture call audio | Capture audio from Zoom, Meet and Teams calls | PRO | UC-27 | Should |
| MTG-07 | Calendar link | Link a meeting note to its calendar event | PRO | UC-27 | Could |
| MTG-08 | Share meeting notes | Send the summary to attendees | PRO | UC-27 | Should |
| MTG-09 | Recording notice | Tell attendees that notes are being taken, and follow local consent rules | PRO | UC-27 | Must |
| MTG-10 | Search across meetings | Find what was said in past meetings | PRO | UC-28 | Could |
| MTG-11 | Ask about a meeting | Ask 'what did we decide on pricing' | PRO | UC-28 | Could |
| MTG-12 | Highlights and bookmarks | Mark moments during the call | PRO | UC-28 | Could |
| MTG-13 | In-person meeting mode | Record a room with one device | PRO | UC-28 | Could |
| MTG-14 | Meeting templates | Standup, one-to-one, client call, interview | PRO | UC-27 | Could |

#### Integrations (INT), 14 features

WhisperFlow sends work to the tools people already use.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| INT-01 | Slack | Send notes and updates to a channel or person | PRO | UC-05 | Should |
| INT-02 | Microsoft Teams | Same for Teams | PRO | UC-23 | Should |
| INT-03 | Gmail and Outlook | Draft an email from a dictation | PRO | UC-02 | Should |
| INT-04 | Google Docs and Word | Open a dictation or note as a document | PRO | UC-07 | Should |
| INT-05 | Notion | Send notes to pages and databases | PRO | UC-23 | Could |
| INT-06 | Jira and Trello | Create tickets and cards | PRO | UC-29 | Could |
| INT-07 | Calendars | Read and create events in Google Calendar and Outlook | PRO | UC-29 | Could |
| INT-08 | Business chat inboxes | Reply inside WhatsApp Business and Messenger where platform rules allow | SHOP | UC-34 | Could |
| INT-09 | CRM tools | Log notes to a CRM | LEAD | UC-57 | Could |
| INT-10 | Helpdesk tools | Add notes to support tickets | LEAD | UC-57 | Could |
| INT-11 | Zapier and webhooks | Send events to other tools | DEV | UC-39 | Could |
| INT-12 | Google Drive and OneDrive | Save exports to cloud storage | PRO | UC-23 | Could |
| INT-13 | Integration manager | List, connect, disconnect and set permissions for each connection | ALL | UC-29 | Should |
| INT-14 | Meeting platforms | Auto-join Zoom, Meet and Teams with permission | PRO | UC-27 | Could |

#### Developer features (DEV), 10 features

Developers get code-aware dictation, and other builders get an API.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| DEV-01 | Code-aware dictation | Understands code words, file names and symbols | DEV | UC-38 | Could |
| DEV-02 | IDE plug-in | Dictate inside VS Code and similar tools | DEV | UC-38 | Could |
| DEV-03 | AI coding tool context | Tag files and add context in AI coding tools | DEV | UC-38 | Could |
| DEV-04 | Public API | Send audio, get Banglish text back | DEV | UC-39 | Could |
| DEV-05 | SDK for web and mobile | Embed dictation in other apps | DEV | UC-39 | Could |
| DEV-06 | API keys and usage dashboard | Create keys and watch usage | DEV | UC-39 | Could |
| DEV-07 | Webhooks | Notify other systems when text is ready | DEV | UC-39 | Could |
| DEV-08 | Developer docs and sandbox | Guides, samples and a test environment | DEV | UC-39 | Could |
| DEV-09 | Vocabulary API | Push terms from other systems into the dictionary | DEV | UC-39 | Could |
| DEV-10 | Plug-in store | Third parties add commands and integrations | DEV | UC-39 | Could |

### Theme D: Personal, team and enterprise

*WhisperFlow adapts to each person, then to each team, then to each company.*

#### Dictionary and snippets (DCT), 12 features

Names and company terms are where speech tools fail first, so users must be able to teach the tool.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| DCT-01 | Personal dictionary | Add names and terms with optional spoken form, in Bangla or English letters | ALL | UC-10 | Must |
| DCT-02 | Auto-learn from corrections | Suggest dictionary words from your edits | PRO | UC-10 | Should |
| DCT-03 | Snippets | Say a short cue, get a saved block: signature, bKash number, meeting link | ALL | UC-32, UC-35 | Should |
| DCT-04 | Import and export | CSV for dictionary and snippets | ALL | UC-45 | Should |
| DCT-05 | Snippet variables | Fill in date, name and similar fields | PRO | UC-32 | Could |
| DCT-06 | Import from contacts | Pull names from Google Contacts or a workspace directory | PRO | UC-45 | Could |
| DCT-07 | Bulk add from a document | Paste a document and extract uncommon terms | PRO | UC-45 | Could |
| DCT-08 | Pronunciation hints | Teach how a word sounds | PRO | UC-10 | Should |
| DCT-09 | Dictionary by context | Terms that apply only in some apps or notes | PRO | UC-32 | Could |
| DCT-10 | Snippet folders and search | Organize and find snippets | ALL | UC-32 | Could |
| DCT-11 | Snippet from selection | Turn selected text into a snippet | ALL | UC-32 | Should |
| DCT-12 | Spelling variants | Map several Roman Bangla spellings to one preferred form | PRO | UC-10 | Should |

#### Personalization (PER), 7 features

The more it is used, the more it sounds like the user.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| PER-01 | Writing style profile | Learn tone from past messages the user approves | PRO | UC-54 | Could |
| PER-02 | Signature and sign-offs | Saved names, titles and sign-offs per tone | PRO | UC-31 | Should |
| PER-03 | Favorite phrases | Remember phrases the user says often | PRO | UC-54 | Could |
| PER-04 | Work and personal profiles | Switch whole sets of settings | PRO | UC-46, UC-54 | Could |
| PER-05 | Per-contact tone | Remember how formal to be with a person | PRO | UC-46, UC-54 | Could |
| PER-06 | Routine templates | Morning update, weekly report and similar | PRO | UC-06 | Could |
| PER-07 | Smart defaults | Learn the preferred language mode and script from use | ALL | UC-22 | Should |

#### History and library (HIS), 12 features

History is the safety net and the proof of time saved.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| HIS-01 | History list | Time, app and final text, with search | ALL | UC-17 | Must |
| HIS-02 | Re-copy, re-insert, re-run | Reuse any past dictation or run it in another tone | ALL | UC-17 | Must |
| HIS-03 | Delete one or all | Remove a single item or clear everything | ALL | UC-17 | Must |
| HIS-04 | Retention setting | History off, 7, 30 or 90 days | ALL | UC-16 | Should |
| HIS-05 | Play original audio | Opt-in, only if audio storage is on | ALL | UC-17 | Should |
| HIS-06 | Filters | By app, date and language | ALL | UC-17 | Should |
| HIS-07 | Favorites | Star items to find later | ALL | UC-17 | Could |
| HIS-08 | Sync across devices | History, dictionary and settings follow the user | ALL | UC-44 | Should |
| HIS-09 | Personal stats | Words dictated, time saved, streak and weekly summary | PRO | UC-48 | Should |
| HIS-10 | Export history | Download as a file | ALL | UC-45 | Could |
| HIS-11 | Weekly digest | Email summary of use and time saved | PRO | UC-48 | Could |
| HIS-12 | Trash and restore | Recently deleted items can be restored for a short time | ALL | UC-17 | Could |

#### Sharing and teams (TEAM), 18 features

Teams are how one user becomes ten.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| TEAM-01 | Share link | Read-only link to a note or dictation, with expiry | PRO | UC-23 | Should |
| TEAM-02 | Copy for chat and email | One-tap formats ready for Slack, WhatsApp and email | PRO | UC-05, UC-23 | Should |
| TEAM-03 | Workspace and invites | Create a team and invite by email or link | LEAD | UC-20 | Should |
| TEAM-04 | Roles | Admin and member | LEAD | UC-20 | Should |
| TEAM-05 | Shared dictionary | Team terms and product names | LEAD | UC-20 | Should |
| TEAM-06 | Shared snippets | Team text blocks | LEAD | UC-20 | Should |
| TEAM-07 | Team billing | Seats and one invoice | LEAD | UC-20 | Should |
| TEAM-08 | Admin dashboard | Members, usage and removal | LEAD | UC-20 | Should |
| TEAM-09 | Company style guide | Team-wide tone and sign-off | LEAD | UC-20 | Could |
| TEAM-10 | Shared note folders | Team folders with permissions | PRO | UC-23 | Could |
| TEAM-11 | Comments on shared notes | Threaded comments | PRO | UC-23 | Could |
| TEAM-12 | Post to Slack and Teams | Send a note to a channel | PRO | UC-23 | Could |
| TEAM-13 | Team templates | Shared output templates | LEAD | UC-20 | Could |
| TEAM-14 | Team usage insights | Which features the team uses and time saved | LEAD | UC-20 | Could |
| TEAM-15 | Vocabulary suggestions | Suggest terms that several members correct | LEAD | UC-20 | Could |
| TEAM-16 | New member setup | Apply team dictionary and settings automatically on joining | LEAD | UC-20 | Should |
| TEAM-17 | Guest access | Limited access for outsiders | LEAD | UC-20 | Could |
| TEAM-18 | Transfer ownership | Hand a workspace to another admin | LEAD | UC-20 | Could |

#### Admin and enterprise (ENT), 17 features

Companies approve a tool only when IT can control it.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| ENT-01 | Single sign-on | Google Workspace and Microsoft Entra login | IT | UC-40 | Should |
| ENT-02 | User provisioning | Automatically add and remove users from the company directory | IT | UC-40 | Could |
| ENT-03 | Device deployment | Silent install through device management tools | IT | UC-40 | Should |
| ENT-04 | Policy controls | Force retention, block audio storage, limit apps, lock settings | IT | UC-40 | Should |
| ENT-05 | Audit log | Who did what and when | IT | UC-40 | Should |
| ENT-06 | Data region choice | Choose where data is processed and stored | IT | UC-41 | Could |
| ENT-07 | Data loss controls | Block dictation into listed apps and mask patterns such as IDs and card numbers | IT | UC-41 | Could |
| ENT-08 | Custom retention and legal hold | Company-set retention and holds | IT | UC-41 | Could |
| ENT-09 | Private processing | Dedicated or customer-hosted processing | IT | UC-41 | Could |
| ENT-10 | Security documents | Security overview, questionnaire answers and data processing terms | IT | UC-40 | Should |
| ENT-11 | Admin usage reports | Export usage by team | IT | UC-41 | Could |
| ENT-12 | Contract and invoicing | Purchase orders, bank transfer and annual invoices | IT | UC-40 | Should |
| ENT-13 | Priority support | Faster support with a service level | IT | UC-41 | Could |
| ENT-14 | Trial workspace | Sandbox for IT and security teams to test | IT | UC-40 | Could |
| ENT-15 | Offboarding | Remove a leaver and their company data | IT | UC-40 | Should |
| ENT-16 | Company email auto-join | Users with a company email join the company workspace | IT | UC-40 | Could |
| ENT-17 | Integration approval | Admins approve which integrations are allowed | IT | UC-40 | Could |

### Theme E: Account, money, trust and platform

*What turns a good tool into a product people keep, pay for and trust.*

#### Onboarding and account (ONB), 19 features

A new user must reach one correct Banglish dictation in under five minutes.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| ONB-01 | Google login | Sign up and log in with Google in one click | ALL | UC-24 | Must |
| ONB-02 | Email and one-time code login | For people without a Google account | ALL | UC-24 | Should |
| ONB-03 | Phone number login | Login with a Bangladesh number and SMS code | ALL | UC-24 | Should |
| ONB-04 | Welcome screens | Three short screens: what it does, privacy promise, interface language | ALL | UC-24 | Must |
| ONB-05 | Language and script setup | Pick spoken languages and default output, with a live example | PRO | UC-24 | Must |
| ONB-06 | Mic permission and test | Ask for permission, show a live level meter, give fix tips if blocked | ALL | UC-24 | Must |
| ONB-07 | Hotkey setup | Choose the push-to-talk key and practice pressing it | ALL | UC-24 | Must |
| ONB-08 | Guided first dictation | Say a sample Banglish line, see raw and cleaned text, insert into a practice box | PRO | UC-24 | Must |
| ONB-09 | Early access list | Collect email, role and computer type before access opens | OPS | UC-24 | Should |
| ONB-10 | Use-case picker | Pick main use (chat, email, docs, AI prompts) to preset tone and tips | PRO | UC-24 | Should |
| ONB-11 | Setup checklist | Try it in Slack, Gmail and an AI tool, with progress | PRO | UC-24 | Should |
| ONB-12 | Skip and resume | Leave onboarding and come back without breaking anything | ALL | UC-24 | Should |
| ONB-13 | Sample audio demo | Play a sample Banglish clip to see output when the mic fails | ALL | UC-24 | Should |
| ONB-14 | Invite teammates prompt | After the first success, offer a link to invite colleagues | PRO | UC-24 | Should |
| ONB-15 | Import from another tool | Bring over a dictionary from other dictation tools | ALL | UC-45 | Could |
| ONB-16 | Permission guide | Step-by-step guides for Mac, Windows and Android permissions | ALL | UC-24 | Must |
| ONB-17 | Sign in on a second device | Scan a code to sign in on the phone | ALL | UC-44 | Should |
| ONB-18 | Personal or team choice | Pick a personal or team account at sign-up | ALL | UC-24 | Should |
| ONB-19 | Join a team by invite | Accept an invite and land in the team workspace | LEAD | UC-20 | Should |

#### Settings (SET), 18 features

Settings stay small. Only what changes daily behavior is up front.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| SET-01 | General | Start at login and theme | ALL | UC-46 | Must |
| SET-02 | Bangla and English interface | Every screen available in both languages | ALL | UC-46 | Should |
| SET-03 | Shortcuts | Edit hotkeys with clash detection | ALL | UC-46 | Should |
| SET-04 | Audio settings | Mic, noise reduction toggle and sound cues | ALL | UC-46 | Should |
| SET-05 | Dictation defaults | Language mode, output script, tone and digit style | ALL | UC-46 | Must |
| SET-06 | Privacy settings | History, audio storage and data-sharing opt-in | ALL | UC-16 | Must |
| SET-07 | Account | Profile, sign out, delete account and data | ALL | UC-50 | Must |
| SET-08 | Updates | Version, check for update and release notes | ALL | UC-47 | Should |
| SET-09 | Notifications | Email and in-app preferences | ALL | UC-46 | Should |
| SET-10 | Download my data | Export everything held about the user | ALL | UC-45 | Should |
| SET-11 | Accessibility settings | Larger text, high contrast and reduced motion | ALL | UC-43 | Should |
| SET-12 | Troubleshoot | Mic test, connection test and copy diagnostic info | ALL | UC-47 | Should |
| SET-13 | Shortcut cheat sheet | One screen listing all hotkeys | ALL | UC-46 | Could |
| SET-14 | Backup and restore settings | Save and restore all settings | ALL | UC-45 | Could |
| SET-15 | Connected devices | See and sign out devices | ALL | UC-44 | Should |
| SET-16 | Pill appearance | Size, position and auto-hide | ALL | UC-46 | Could |
| SET-17 | Language list | Choose which languages appear in menus | ALL | UC-35 | Should |
| SET-18 | Data usage controls | Send large uploads on Wi-Fi only | ALL | UC-46 | Could |

#### Billing, plans and usage limits (BIL), 28 features

People pay in taka, by the method they already use, with a receipt their employer accepts.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| BIL-01 | Plans and limits config | Free, Pro, Team and Enterprise defined in settings, not hard-coded | OPS | UC-18 | Must |
| BIL-02 | Free weekly word limit | Count words each week against the free plan. The week resets every Sunday at 00:00 Bangladesh time | ALL | UC-18 | Must |
| BIL-03 | Usage meter | Words used and reset date, in app and on web | ALL | UC-18 | Must |
| BIL-04 | Limit reached screen | Clear message, upgrade button and reset date. Never lose the last dictation | ALL | UC-18 | Must |
| BIL-05 | Pricing page in taka | Plans, features and FAQ in Bangla and English | ALL | UC-19 | Must |
| BIL-06 | Pro free trial | 7 days, no card needed | ALL | UC-50 | Should |
| BIL-07 | Pay with bKash | Checkout through a bKash merchant account | PRO | UC-19 | Must |
| BIL-08 | Pay with cards | Local and international cards through a local gateway | PRO | UC-19 | Must |
| BIL-09 | Auto-renew and reminders | Subscription or card auto-renew, with reminders before the charge | PRO | UC-19 | Must |
| BIL-10 | Receipts and invoices | PDF in taka with a company name field for employer reimbursement | PRO | UC-19 | Must |
| BIL-11 | Billing history | List of payments and receipts | ALL | UC-19 | Should |
| BIL-12 | Cancel flow | Ask reason, offer pause, keep access to end of period | ALL | UC-50 | Must |
| BIL-13 | Tax and invoice rules | Meet VAT and invoice rules for software sold in Bangladesh | OPS | UC-19 | Should |
| BIL-14 | Failed payment handling | Retry, grace period, reminders, then move to Free | PRO | UC-19 | Should |
| BIL-15 | Nagad and Rocket | More local wallet options | PRO | UC-19 | Should |
| BIL-16 | Dollar payments | USD card billing for freelancers and overseas users | FRL | UC-31 | Should |
| BIL-17 | Plan changes and annual plans | Upgrade, downgrade, prorating and annual discount | ALL | UC-50 | Should |
| BIL-18 | Coupons and discounts | Promo codes and student discount | ALL | UC-50 | Should |
| BIL-19 | Referral rewards | Invite a colleague, both get extra words or a free month | PRO | UC-49 | Should |
| BIL-20 | Fair-use checks | Detect account sharing and scripted use | OPS | Enabler | Should |
| BIL-21 | Refund tool | Admin issues a refund | OPS | Enabler | Should |
| BIL-22 | Per-plan limits | Length per dictation, history length and feature access by plan | ALL | UC-18 | Should |
| BIL-23 | Pause subscription | Pause for a month and resume | ALL | UC-50 | Could |
| BIL-24 | Prepaid and gift cards | Buy time as a gift or prepaid code | ALL | UC-50 | Could |
| BIL-25 | Mobile top-up billing | Pay through phone credit where operators allow | ALL | UC-50 | Could |
| BIL-26 | Team seat management | Add, remove and reassign seats | LEAD | UC-20 | Should |
| BIL-27 | Extra word packs | Buy more words without changing plan | ALL | UC-50 | Could |
| BIL-28 | Regional pricing | Separate price tiers for taka, rupee and dollar markets | OPS | UC-19 | Should |

#### Privacy and security (PRV), 15 features

Professionals will only talk freely if they trust what happens to their voice.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| PRV-01 | Privacy promise screen | Plain-language note on what is sent and what is stored | ALL | UC-16 | Must |
| PRV-02 | No audio kept by default | Audio deleted after transcription, proven by an automated test | ALL | UC-16 | Must |
| PRV-03 | Opt-in data sharing | Consent record for sharing audio or text to improve the product | ALL | UC-16 | Must |
| PRV-04 | Encryption | In transit and at rest | OPS | UC-16 | Must |
| PRV-05 | Mask sensitive data in logs | Numbers and IDs removed from logs | OPS | Enabler | Should |
| PRV-06 | Local data rules review | Check Bangladesh data rules and employer needs with a lawyer | OPS | Enabler | Should |
| PRV-07 | Security test | Independent penetration test before and after major releases | OPS | Enabler | Should |
| PRV-08 | Workplace privacy note | One-page document an employee can send to IT | PRO | UC-16 | Should |
| PRV-09 | On-device mode | Run speech recognition on the device for private use | ALL | UC-41 | Could |
| PRV-10 | App lock | PIN or biometric to open the app | ALL | UC-16 | Should |
| PRV-11 | Sensitive content warning | Warn before dictating likely card numbers or ID numbers | ALL | UC-41 | Could |
| PRV-12 | Data deletion requests | Self-serve and tracked deletion of all user data | ALL | UC-16 | Must |
| PRV-13 | Transparency page | Plain list of what we collect and why | ALL | UC-16 | Could |
| PRV-14 | Responsible disclosure program | Public way to report security issues, with rewards | OPS | Enabler | Could |
| PRV-15 | Age check | Block sign-up under 18 | ALL | UC-24 | Should |

#### Help and feedback (HLP), 11 features

Cheap help features prevent churn in the first week.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| HLP-01 | Contact support | WhatsApp or email link with diagnostics attached | ALL | UC-47 | Must |
| HLP-02 | Help center | Searchable guides in Bangla and English | ALL | UC-47 | Should |
| HLP-03 | Try-saying library | Sample Banglish phrases to test the product | ALL | UC-24 | Should |
| HLP-04 | Contextual tips | Tips after the first week, based on use | ALL | UC-47 | Should |
| HLP-05 | What's new | Release notes inside the app | ALL | UC-47 | Should |
| HLP-06 | Feedback and NPS | In-app rating and short survey | ALL | UC-48 | Should |
| HLP-07 | Service status banner | Show when the speech service is down or slow | ALL | UC-15 | Should |
| HLP-08 | Bangla video tutorials | Short how-to videos in Bangla | ALL | UC-47 | Should |
| HLP-09 | Community group | User group for tips and questions | ALL | UC-47 | Could |
| HLP-10 | Feature request board | Users suggest and vote | ALL | UC-47 | Could |
| HLP-11 | Live chat support | Chat with a person inside the app | ALL | UC-47 | Could |

#### Growth and community (GRW), 9 features

Features that bring in the next user.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| GRW-01 | Student program | Verification and discount for students | STU | UC-37 | Should |
| GRW-02 | Campus ambassador tools | Links and rewards for student ambassadors | STU | UC-37 | Could |
| GRW-03 | Partner and affiliate program | Tracked links and payouts | FRL | UC-49 | Could |
| GRW-04 | Shareable result card | Image of a before and after dictation to share | PRO | UC-33 | Could |
| GRW-05 | Optional footer | 'Written with WhisperFlow' line, off by default | PRO | UC-33 | Could |
| GRW-06 | In-app announcements | Product news and offers inside the app | ALL | UC-49 | Should |
| GRW-07 | Lifecycle emails | Welcome, tips and win-back emails | ALL | UC-49 | Should |
| GRW-08 | Public changelog | Open list of releases | ALL | UC-49 | Could |
| GRW-09 | Landing pages by audience | Pages for professionals, freelancers, shop owners and students | ALL | UC-49 | Should |

#### Accessibility (ACC), 8 features

Voice is the best keyboard for people who find typing hard, so access is part of the product.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| ACC-01 | Full keyboard control | Every screen usable without a mouse | ALL | UC-42 | Must |
| ACC-02 | Screen reader support | Labels and announcements for screen readers | ALL | UC-43 | Should |
| ACC-03 | High contrast and large text | Visual settings for low vision | ALL | UC-43 | Should |
| ACC-04 | Strain-friendly dictation | Modes tuned for people with hand or wrist strain | ALL | UC-42 | Should |
| ACC-05 | Dyslexia support | Spelling help and easy-to-read fonts | ALL | UC-43 | Could |
| ACC-06 | Voice-only navigation | Use the app itself by voice | ALL | UC-42 | Could |
| ACC-07 | Visual cues for sound | Visual alternatives to sound cues | ALL | UC-43 | Could |
| ACC-08 | Reduced motion | Turn off animation | ALL | UC-43 | Could |

#### Platform and operations (PLT), 31 features

A handful of services and app shells sit under everything. Nothing ships without them.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| PLT-01 | Windows app shell | Tray icon, windows and installer | OPS | Enabler | Must |
| PLT-02 | macOS app shell | Menu bar app, signing and installer | OPS | Enabler | Must |
| PLT-03 | Auto-update | Silent updates with rollback | OPS | Enabler | Must |
| PLT-04 | Accounts and sessions | Hosted login service, tokens and device list | OPS | Enabler | Must |
| PLT-05 | Speech pipeline service | Receive audio, call speech provider, call language model, return text, stream partial results | OPS | Enabler | Must |
| PLT-06 | Usage metering and rate limits | Count words, enforce plan limits, block abuse | OPS | UC-18 | Must |
| PLT-07 | Local encrypted storage | Settings and history cache on the device | OPS | Enabler | Must |
| PLT-08 | Feature flags and remote config | Turn features on for some users and change settings without a release | OPS | Enabler | Must |
| PLT-09 | Crash and error reporting | Automatic reports from apps and services | OPS | Enabler | Must |
| PLT-10 | Product analytics | Events for activation, accept rate, edit rate and retention | OPS | Enabler | Must |
| PLT-11 | Email service | Receipts, reminders and login codes | OPS | Enabler | Must |
| PLT-12 | Website | Landing and download pages in Bangla and English | ALL | Enabler | Must |
| PLT-13 | Web account portal | Login, billing, usage and history view | ALL | Enabler | Must |
| PLT-14 | Job queue and retries | Reliable background work with automatic retry | OPS | UC-15 | Must |
| PLT-15 | Provider abstraction layer | Swap speech and language providers without changing the apps | OPS | Enabler | Must |
| PLT-16 | Backups and recovery | Regular backups and tested restore | OPS | Enabler | Must |
| PLT-17 | Monitoring dashboards | Health, speed and error dashboards with alerts | OPS | Enabler | Must |
| PLT-18 | Cost per user tracking | Speech and model spend per user and per plan | OPS | Enabler | Should |
| PLT-19 | Prompt and model versioning | Track which prompt and model produced each result | OPS | Enabler | Should |
| PLT-20 | Sync service | Server side of cross-device sync | OPS | UC-44 | Should |
| PLT-21 | SMS service | Login codes and payment reminders by SMS | OPS | Enabler | Should |
| PLT-22 | Experiment platform | Run A/B tests on prompts, screens and prices | OPS | Enabler | Should |
| PLT-23 | Mobile app shells | Android and iPhone apps with login and storage | OPS | UC-44 | Should |
| PLT-24 | Push notifications | Send alerts to phones and computers | OPS | UC-44 | Should |
| PLT-25 | Short-lived audio storage | Store opt-in audio with automatic expiry | OPS | Enabler | Should |
| PLT-26 | Status page | Public page showing service health | OPS | Enabler | Should |
| PLT-27 | Localization framework | Translate every screen without code changes | OPS | Enabler | Should |
| PLT-28 | Multi-region serving | Run speech services close to users | OPS | Enabler | Could |
| PLT-29 | Synthetic test dictation | A canned clip runs the full path every minute and alerts on failure | OPS | Enabler | Should |
| PLT-30 | Daily spend alarm | Warn when speech and model cost per user rises past a set level | OPS | Enabler | Should |
| PLT-31 | Second speech provider adapter | Fallback speech provider behind the same adapter | OPS | Enabler | Should |

#### Internal support tools (OPS), 9 features

Our own team needs tools to support, fix and run the business.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| OPS-01 | Support console | Look up account, plan, payments and recent errors | OPS | Enabler | Should |
| OPS-02 | Consent-based session view | See a user's settings with their permission | OPS | Enabler | Could |
| OPS-03 | Manual plan changes and credits | Grant credits, extend trials, fix plans | OPS | Enabler | Should |
| OPS-04 | Vocabulary curation tool | Manage seed lists of names, places and terms | OPS | Enabler | Should |
| OPS-05 | Test-set management | Add, label and review recordings | OPS | Enabler | Should |
| OPS-06 | Abuse and fraud dashboard | Spot sharing, scripted use and payment fraud | OPS | Enabler | Should |
| OPS-07 | Customer communications tool | Send announcements and emails | OPS | Enabler | Could |
| OPS-08 | Finance reports | Revenue, refunds and tax reports | OPS | Enabler | Should |
| OPS-09 | Data request handling | Process export and deletion requests | OPS | Enabler | Must |

#### Quality and evaluation (QUA), 12 features

Accuracy is the biggest risk, so measuring it is a feature, not an afterthought.

| ID | Feature | What it does | Who | Use cases | Priority |
|---|---|---|---|---|---|
| QUA-01 | Banglish test set | 300+ recorded sentences across accents, noise and topics, with correct answers | QA | Enabler | Must |
| QUA-02 | Automatic accuracy run | Every model or prompt change is scored on the test set | OPS | Enabler | Must |
| QUA-03 | Speed monitoring | Track time from key release to text on screen | OPS | Enabler | Must |
| QUA-04 | Edit-rate tracking | Share of dictations edited after insert, by language and app | OPS | Enabler | Must |
| QUA-05 | Compatibility test suite | Scripted checks for the app list on each operating system | QA | Enabler | Must |
| QUA-06 | Feedback review loop | Regular review of bad-result reports | QA | Enabler | Must |
| QUA-07 | Language output regression suite | Checks for Bangla script, Roman Bangla and English outputs | QA | Enabler | Should |
| QUA-08 | Device lab | Range of laptops and phones, including low-end ones | QA | Enabler | Should |
| QUA-09 | Accessibility testing | Screen reader and keyboard-only checks | QA | Enabler | Should |
| QUA-10 | Failure testing | Simulate provider outages and weak networks | QA | Enabler | Should |
| QUA-11 | Release checklist | Repeatable checks before every release | QA | Enabler | Should |
| QUA-12 | Early access channel | Opt-in early builds for volunteers | OPS | Enabler | Should |

---

## 5. Quality targets give engineers and QA a pass mark

These are starting targets. They are tightened as real usage data comes in.

| Area | Target | Why |
|---|---|---|
| Speed | Text appears within 2 seconds of releasing the key for a 10-second clip (typical case), within 4 seconds for the slowest 1 in 10 | Slower than typing a short reply and people stop using it |
| Accuracy | 9 in 10 dictations need at most one small fix | The pass mark for mixed Bangla and English speech |
| Computers | Windows 10 and 11, current macOS and the two before it, on laptops with 4 GB memory | Many office laptops are modest |
| Phones | Android 8 and above, iOS 16 and above | Covers most phones in use |
| Connection | Usable on a slow mobile connection. Audio is compressed before sending and kept on the device until text arrives | Mobile data drops are normal |
| Reliability | Speech service available 99.5% of each month | About 3.5 hours of downtime a month at most |
| Privacy | No audio kept after transcription unless the user opts in. Account deletion removes data within 30 days | The trust promise to every user |
| Language | Interface in English and Bangla. Output in Bangla script, Roman Bangla and English | Matches how users read and write |
| Accessibility | Every screen usable by keyboard. Screen reader labels on all controls | Access is part of the product |

---

## 6. Open decisions and what would change them

| Decision | Our current call | What would change it |
|---|---|---|
| Free plan shape | A weekly cap of 8,000 words. Cost per user is tracked (PLT-18) to confirm the cap is affordable | Free users cost more than they bring in, or almost nobody upgrades |
| Payment route | bKash direct for wallet and subscription, one local gateway for cards | Merchant approval or fees make another route better |
| Speech and language providers | Buy from established providers, chosen on our own Banglish test set (QUA-01) | One provider clearly wins on mixed speech |
| Scope of voice actions | Text commands first. Any action that sends or changes something asks for confirmation | Users trust actions and want fewer confirmations |
| Meeting recording rules | Always tell attendees. Consent rules reviewed with a lawyer | Rules differ by company or country |
| Where audio is processed | One region by default. Region choice for companies is ENT-06 | Large customers require local processing |
| On-device processing | Research only, for private use (PRV-09) | On-device models reach good Banglish accuracy |
| Chat app reach | Mobile keyboard and floating mic, because business inbox access depends on platform rules | Platforms open business inboxes to other apps |
| Visual design | A ready-made UI kit, because the team has no designer | Feedback shows confusing screens |
| Users under 18 | Not allowed to sign up (PRV-15) | Law or market changes |

