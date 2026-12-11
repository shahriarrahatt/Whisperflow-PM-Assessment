# WhisperFlow: Customer Profiles and Targeting (ICP)

Deliverable 1 of 5 | PM take-home | Bangladesh-first launch
Date: 11 Dec 2026 | Version 2 (adds Messenger-heavy shop owners)

---

## 1. The short answer

**We start with Dhaka professionals who work in Banglish.** They think, chat and write in a mix of Bangla and English all day, and no tool handles that mix cleanly today.

| Rank | Customer segment | Role in our plan | When |
|---|---|---|---|
| 1 | Banglish professionals at startups, tech firms and corporate teams | Beachhead. Feels the pain daily, can pay, spreads to teammates | Launch |
| 2 | Freelancers and remote workers serving foreign clients | Fastest revenue. Strong payers, easy to reach | Launch (second channel) |
| 3 | Messenger-heavy online shop owners (50+ customer chats a day) | High daily pain, simple solo purchase. Needs mobile first | Phase 2 (after mobile) |
| 4 | Support and sales teams (BPO, inside sales, shop support teams) | Team plans, bigger deals | Phase 2 |
| 5 | Students and job seekers (18+) | Free-tier growth and future professionals | Phase 2 |

Why this order:
- Segment 1 has the most mixed-language pain and the best team spread
- Segment 2 pays easily but their pain is milder, and English-only tools already serve them
- Segment 3 replies to dozens of Bangla chats every day, which is the exact job we solve. They buy alone, with no sales process. They rank below 1 and 2 because they work on phones and pay less
- Segment 4 needs team features and a sales process we cannot staff at launch
- Segment 5 brings users, not revenue

Shop owners are in only if the business runs on Messenger text. A shop that does its business over phone calls is not our customer.

---

## 2. What we are building and why Bangladesh

**One line:** press a key, speak the way you really speak (Bangla, English, or both in one sentence), and get clean, ready-to-send text in any app.

Our starting bets (beliefs to test, not proven facts):
- Mixed Bangla and English speech is the normal way educated urban Bangladeshis talk and chat
- Global tools are built for single-language speech
- The same speech can be wanted in three outputs: Bangla script, English, or Bangla in English letters
- Paying in taka (bKash, Nagad, local cards) removes a real barrier
- A local price beats a dollar price

What the evidence says so far:
- Wispr Flow lists Bengali, but users must pick it by hand. Its own help page says Bengali cannot be identified from speech alone [1]
- Wispr Flow's language list shows Hinglish. I did not see Banglish listed [2]
- Wispr Flow has already priced India separately (about 320 rupees a month on annual plans, against about $12 globally) [3]. Local pricing works as a playbook
- Free Bangla tools exist, but the government's "Katha" is described as working for clear speech in quiet places [4]
- Soniox markets Bengali voice typing with mid-sentence language switching [5]
- Research says Bangla speech recognition drops sharply on casual, noisy and mixed-language speech [6]. This is our biggest product risk

Alternatives people use today:
- Typing, switching between Bangla and English keyboards
- Phone voice typing (general knowledge, not checked this session)
- Wispr Flow, Soniox, government tools

---

## 3. Market snapshot

| Fact | Number | Confidence |
|---|---|---|
| People online | About 95M individuals end of 2026 [7]. Operators report 137.7M subscriptions in Aug 2026 [8] | Use 95M. Subscriptions double count people with several SIMs |
| Households with a smartphone | 75.1% [9] | High |
| Median age | 26.3 years [7] | High |
| Active freelancers | About 500k active of 650k registered [10]. Second largest supplier of online labour, 16% share [11] | Low. Figures date from around 2019 to 2020 and are repeated since |
| Call centre and BPO workers | About 100,000 people, about 400 firms [12][13] | Medium. Industry estimates |
| Online-shop sellers on Facebook | 2 to 2.5 lakh pages run by sellers, about 60,000 with steady revenue [14] | Medium. Trade body estimate from 2024. Only the chat-heavy ones are our target, and no public count says how many |
| Banglish professionals | No reliable public count | Unknown. We size this in week 1 (see section 7) |

Honest note: I have not put a market-size number on segment 1 because I found no solid source. Making one up would hide the biggest open question.

---

## 4. How we ranked

Five questions, each scored 1 to 5 (5 is best). These are my judgment scores, not data.

1. How often does mixed Bangla-English speech hurt them? (pain)
2. Can they pay, and will they? (pay)
3. Can a five-person team reach them cheaply? (reach)
4. Does one user bring in teammates? (spread)
5. Is there a real gap versus existing tools? (gap)

| Segment | Pain | Pay | Reach | Spread | Gap | Total |
|---|---|---|---|---|---|---|
| 1. Banglish professionals | 5 | 4 | 4 | 5 | 4 | **22** |
| 2. Freelancers and remote workers | 4 | 5 | 5 | 2 | 3 | **19** |
| 3. Messenger-heavy shop owners | 5 | 2 | 4 | 2 | 4 | **17** |
| 4. Support and sales teams | 4 | 3 | 2 | 4 | 4 | **17** |
| 5. Students and job seekers | 4 | 1 | 5 | 3 | 3 | **16** |

Segments 3 and 4 tie on score. Shop owners go first because they buy alone and need no sales process. Support teams need team features we build later.

---

## 5. Segment profiles

### ICP 1: Banglish professionals (beachhead)

**Who they are**
- Employees and managers at startups, tech firms, banks, NGOs and multinational offices in Dhaka and Chattogram
- Ages about 22 to 40, comfortable with English, speak Bangla at home and in the office
- Type all day in Slack, WhatsApp, Gmail, Notion, Google Docs and AI chat tools

**Example (composite, fictional):** Nusrat, 28, product executive at a Dhaka fintech. Replies to 60 messages a day, writes weekly updates, prompts ChatGPT between meetings.

**Jobs to be done**
- Reply to chats and emails fast, in my natural mix of languages
- Turn my after-meeting thoughts into a clean update for the team
- Write long AI prompts by talking instead of typing
- Draft reports and documents without switching keyboards
- Share the cleaned text with teammates in one step

**Why they pay**
- Time saved on a typing-heavy day
- Employer may reimburse a work tool
- Paying in taka by bKash, Nagad or local card is easy
- Teammates see it work and ask for it

**Why they churn**
- Mixed-speech accuracy fails too often, so editing costs more than typing
- Names, brands and jargon come out wrong
- Talking to a laptop in an open office feels awkward
- Company blocks sending audio to the cloud
- Free phone voice typing feels "good enough"
- Failed card renewal (involuntary churn)

**How we reach them**
- Word of mouth inside teams
- LinkedIn and tech community groups
- Startup and product communities in Dhaka
- Short demo videos of real Banglish speech

**Must-have to win them**
- Mixed-language accuracy they can feel in the first 5 minutes
- Choice of output: Bangla script, English, or Bangla in English letters
- Works in the apps they already use
- Personal dictionary for names and terms

---

### ICP 2: Freelancers and remote workers

**Who they are**
- Upwork and Fiverr freelancers, virtual assistants, remote support staff, content writers, designers who write a lot
- Mostly young (the country's median age is 26)
- Earn in dollars, receive money through Payoneer or similar

**Example (composite, fictional):** Rakib, 24, virtual assistant in Rajshahi, serves two US clients and a local agency.

**Jobs to be done**
- Write proposals and cover letters faster
- Reply to client messages in polished English
- Say an idea in Bangla and send it as clean English
- Write blog drafts, scripts and reports by speaking
- Keep daily updates to clients short and consistent

**Why they pay**
- Faster replies and proposals can mean more income
- Dollar earners have a tool budget
- Clear return on a small monthly price

**Why they churn**
- English-only users can use Wispr Flow's free plan (2,000 words a week) [15]
- Income swings, so they cancel in slow months
- Dollar card limits make recurring foreign payments fragile [16]
- They only need us when they are stuck with English wording

**How we reach them**
- Freelancer groups on Facebook
- YouTube tutorials and training institutes
- Referral rewards (they know each other)

**Must-have to win them**
- "Speak Bangla, send polished English" mode
- Fast snippets and templates for repeat replies
- Billing in dollars or taka

---

### ICP 3: Messenger-heavy online shop owners

**The test for who is in:** the business runs on chat text. Customers ask about price, size and delivery in Messenger, and the owner (or one helper) replies by typing, 50 or more times a day. If orders and questions mostly come by phone call, they are out.

**Who they are**
- Owners of Facebook-page shops selling clothes, beauty, food, gadgets and gifts
- Often one to three people, the owner answers the inbox
- Work mostly on a phone, often an Android phone

**Example (composite, fictional):** Mitu, 31, runs a saree and kurti page from Chattogram with one helper. Gets 60 chats a day and loses orders when replies are slow.

**Jobs to be done**
- Reply to 50 to 60 customer chats a day without typing every answer
- Answer the same questions again and again (price, size, delivery, return)
- Take order details by voice (name, address, phone, product)
- Keep a polite, steady tone with every customer
- Write product captions and post text faster

**Why they pay**
- Faster replies can mean more orders
- Hours saved every day for the owner
- Small monthly price compared with daily sales
- Pay in taka by bKash or Nagad

**Why they churn**
- Thin margins, so any price feels high
- Noisy shop or home, voice does not work well
- Addresses and phone numbers come out wrong, and a wrong address costs a delivery
- Typing a short reply is already quick for simple questions
- Chat apps may already have saved replies (general knowledge, not checked)
- A cheap phone struggles with a heavy app
- Slow months

**How we reach them**
- Seller groups on Facebook
- Courier and payment partners who talk to sellers daily
- Short demo videos in Bangla showing a real chat inbox

**Must-have to win them**
- A voice button that works inside Messenger on a phone (needs a mobile app or keyboard)
- Accurate addresses, phone numbers and Bangla digits
- Saved replies, one tap
- Taka pricing at a seller-friendly level

**Product impact:** this segment forces a mobile-first path. The launch prototype can show it, but the real build lands in Phase 2.

Phase 2, because it needs the mobile keyboard.

---

### ICP 4: Support and sales teams

**Who they are**
- Contact centre and BPO agents and team leads (about 100,000 people in the sector)
- Customer support teams of larger online shops
- Inside sales teams that update CRM notes

**Jobs to be done**
- Write ticket and call notes quickly after each interaction
- Reply to customers in a consistent tone
- Keep product names and policy terms correct across the team
- Let a team lead see usage and set rules

**Why they pay (team lead or owner pays)**
- Shorter handling time per ticket
- Shared company dictionary and tone
- Admin controls and one invoice

**Why they churn**
- Long approvals and security reviews
- Locked-down office computers cannot install apps
- Noisy floors hurt accuracy
- Agents fear it is a monitoring tool
- Low wages mean very price-sensitive seats

**How we reach them**
- Direct outreach to team leads
- Introductions through the BPO trade body (BACCO)
- Pilot with one team before a wider rollout

**Must-have to win them**
- Shared dictionary and team admin
- Usage dashboard and privacy controls
- Works in browser-based tools

Phase 2, because it needs team features and a sales motion we do not have at launch.

---

### ICP 5: Students and job seekers (18+)

**Who they are**
- University students and fresh graduates writing assignments, emails, CVs and AI prompts

**Jobs to be done**
- Write assignments and emails to teachers faster
- Draft CVs and cover letters
- Prompt AI tools by speaking

**Why they pay**
- Mostly they do not. A student price might convert a few
- Their real value is spreading the word and becoming ICP 1 after graduation

**Why they churn**
- No budget
- Use drops during breaks and exams
- Free tools are good enough

**How we reach them**
- Campus ambassadors
- Free tier with a student discount
- Social media clips

**Role in plan:** free-tier growth channel. We do not optimise the product for them. We do not target anyone under 18.

---

## 6. Who we are NOT targeting (and why)

| Segment | Why not now | When we revisit |
|---|---|---|
| Online shops that run on phone calls, not chat | Little typing to remove. Voice calls are already their workflow | Not planned |
| Casual sellers with a few chats a week | Too little volume to feel the pain or justify a price | Not planned |
| Pure Bangla writers, journalists, authors | Need top accuracy on formal Bangla spelling. Gains little from our mixed-language edge | After we prove accuracy on pure Bangla |
| Rural, low-literacy, Bangla-only users | Big social value, low payment, needs dialect support and a different product | Not planned |
| Government offices and large regulated enterprises | Long sales cycles, security and data rules, no way to serve with 4 engineers and 1 QA | After a security and compliance base exists |
| Doctors, lawyers and other licensed professions | Pay well, but need special vocabulary, records integration and compliance | One vertical after year one |
| English-only users anywhere in the world | Wispr Flow already wins here, no reason to switch | Not planned |
| People who want meeting recordings and multi-speaker transcripts | A different product (notetaker), heavy infrastructure | After dictation is solid |
| Anyone under 18 | Privacy, safety and payment rules | Not planned |

---

## 7. Assumptions to test in the first 4 weeks

| # | Assumption | How we test | Pass signal (target to set) |
|---|---|---|---|
| A1 | Banglish professionals feel enough pain to switch from typing | 15 interviews in Dhaka | At least 10 describe it unprompted |
| A2 | Accuracy on real mixed speech is good enough | 100 real sentences from 20 pilot users | 9 in 10 need at most one small fix |
| A3 | People want a choice of output script | Show 3 outputs of the same clip to 20 people | One option wins clearly, or the split justifies a setting |
| A4 | They will pay in taka | Fake pricing page with bKash and Nagad options | Clicks on paid plan beat our baseline |
| A5 | Employers allow cloud audio processing | Ask in every interview | Most say "fine for personal use" |
| A6 | Size of segment 1 is big enough | Count from job boards, LinkedIn and trade bodies | Large enough to support our first-year goal |
| A7 | Shop owners really reply to 50+ chats a day and want to speak the replies | 10 seller interviews, ask to see their inbox | At least 7 of 10 confirm the volume and say typing is the bottleneck |
| A8 | Shop owners will pay a monthly fee in taka | Fake pricing page shown in seller groups | Clicks on paid plan beat our baseline |

If A2 fails, nothing else matters. That test comes first.

---

## 8. What this means for the next tasks

- **Features:** prioritise mixed-language accuracy, output script choice, personal dictionary, app coverage for chat and email, taka billing
- **Prototype:** sample audio must be real Banglish office speech, and the demo persona should be a Dhaka professional
- **Roadmap:** mobile keyboard (for ICP 3) and team features (ICP 4) come in Phase 2, not launch
- **Shop owners:** need saved replies, order-detail capture (name, address, phone) and a chat-inbox demo in the prototype
- **Pricing page:** show taka first, test a dollar option for freelancers
- **Architecture:** language handling and a per-user dictionary sit at the centre

---

## Sources

1. Wispr Flow, using Flow with multiple languages: https://docs.wisprflow.ai/articles/3191899797-use-flow-with-multiple-languages
2. Wispr Flow, speak in 100 languages: https://docs.wisprflow.ai/articles/5949239711-speak-in-100-languages
3. Wispr Flow India pricing coverage: https://mezha.net/eng/bukvy/aa879ce6_wispr_flow_expands/
4. Dhaka Tribune, government Bangla speech to text "Katha": https://www.dhakatribune.com/bangladesh/340029/3-ai-based-bangla-software-launched-on
5. Soniox App, Bengali voice typing: https://soniox.com/soniox-app/for/executive-assistants-dictate-correspondence-in-bengali
6. Bengali speech recognition research on code-mixed speech (preprint, Dec 2026): https://www.preprints.org/manuscript/202612.0608
7. DataReportal, Digital 2027 Bangladesh: https://datareportal.com/reports/digital-2027-bangladesh
8. BSS, internet and mobile growth, Oct 2026: https://www.bssnews.net/special-stories/435476
9. Dhaka Tribune, BBS survey on smartphones: https://www.dhakatribune.com/business/420730/bbs-survey-66%25-of-population-own-a-mobile-phone
10. World Economic Forum, freelancers in Bangladesh: https://www.weforum.org/stories/all/how-the-digital-economy-is-shaping-a-new-bangladesh/
11. The Daily Star, Oxford Internet Institute ranking: https://www.thedailystar.net/node/3543351
12. The Business Standard, call centre industry: https://www.tbsnews.net/node/1373546
13. The Daily Star, BPO and AI: https://www.thedailystar.net/business/news/bpos-next-chapter-survive-the-ai-wave-or-sink-3942831
14. Apparel Resources, e-CAB estimate of F-commerce pages: https://bd.apparelresources.com/business-news/retail/facebook-restriction-keeps-f-commerce-entrepreneurs-distance/
15. Wispr Flow, free plan limit: https://wisprflow.ai/marketers
16. nsave, dual-currency card limits (vendor blog, treat as secondary): https://www.nsave.com/article/dual-currency-card-limits-bangladesh
