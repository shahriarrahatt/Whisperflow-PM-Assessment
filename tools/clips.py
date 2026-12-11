# Authoring source for the sample clips. Run: python3 tools/clips.py
# Produces public/audio/*.mp3 (synthetic sample voices) and src/data/clips.json
import json, re, subprocess, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import numpy as np, scipy.io.wavfile as wf
from tts_engine import speak, SR

TERMS = {
  "tipsoi": dict(wrong="Tip Soy", right="Tipsoi", spoken="tip soy", alts=["Tipsoi", "TipSoi", "Tip Soi"]),
  "bkash": dict(wrong="B Cash", right="bKash", spoken="b cash", alts=["bKash", "Bkash", "B-cash"]),
}

def O(mc, mp, ms, rc, rp, rs, ec, ep, es):
    return {"mixed": {"casual": mc, "professional": mp, "short": ms},
            "roman": {"casual": rc, "professional": rp, "short": rs},
            "english": {"casual": ec, "professional": ep, "short": es}}

CLIPS = [
 dict(id="boss-reply", title="Reply to my boss on WhatsApp", use="UC-01", app="whatsapp", persona="Professional",
  raw="মানে boss আমি কাল সকালে client meeting এ যাব তাই report টা আজকে রাতের মধ্যে ইয়ে পাঠিয়ে দিব ok?",
  out=O("Boss, আমি কাল সকালে client meeting-এ যাব, তাই report-টা আজ রাতের মধ্যে পাঠিয়ে দিব। ঠিক আছে?",
        "Sir, আমি কাল সকালে client meeting-এ উপস্থিত থাকব। তাই report-টি আজ রাতের মধ্যে পাঠিয়ে দেব। অনুগ্রহ করে জানাবেন, ব্যবস্থাটি ঠিক আছে কি না।",
        "Boss, কাল সকালে client meeting। Report আজ রাতেই পাঠাচ্ছি।",
        "Boss, ami kal sokale client meeting-e jabo, tai report-ta aj rater moddhe pathiye dibo. Thik ache?",
        "Sir, ami kal sokale client meeting-e uposthit thakbo. Tai report-ti aj rater moddhe pathiye debo. Onugroho kore janaben, bebostha-ti thik ache ki na.",
        "Boss, kal sokale client meeting. Report aj ratei pathacchi.",
        "Boss, I'll be at the client meeting tomorrow morning, so I'll send the report by tonight. Okay?",
        "Dear Sir, I will attend the client meeting tomorrow morning, so I will send the report by tonight. Please let me know if this works for you.",
        "Client meeting tomorrow morning. Report coming tonight.")),
 dict(id="client-email", title="Email a client about a delay", use="UC-02", app="gmail", persona="Professional",
  raw="ক্লায়েন্টকে জানাতে হবে যে আমরা মানে delivery এক সপ্তাহ পিছিয়ে দিচ্ছি কারণ testing এখনো শেষ হয়নি",
  out=O("ক্লায়েন্টকে জানাতে হবে, আমরা delivery এক সপ্তাহ পিছিয়ে দিচ্ছি, কারণ testing এখনো শেষ হয়নি।",
        "ক্লায়েন্টকে জানানো প্রয়োজন যে testing এখনো শেষ হয়নি, তাই delivery এক সপ্তাহ পিছিয়ে দেওয়া হচ্ছে।",
        "Delivery এক সপ্তাহ পিছাচ্ছে। Testing শেষ হয়নি।",
        "Client ke janate hobe, amra delivery ek soptaho pichiye dicchi, karon testing ekhono shesh hoyni.",
        "Client ke janano proyojon je testing ekhono shesh hoyni, tai delivery ek soptaho pichiye deoa hocche.",
        "Delivery ek soptaho pichacche. Testing shesh hoyni.",
        "Hi, quick heads up: we're pushing delivery back by a week because testing isn't finished yet.",
        "Dear Client,\n\nWe need to move the delivery back by one week because testing is not yet complete. We apologize for the inconvenience and will share an updated timeline shortly.\n\nBest regards,\n{{name}}",
        "Delivery moves back one week. Testing is still in progress.")),
 dict(id="standup", title="Daily standup update", use="UC-06", app="slack", persona="Professional",
  raw="yesterday আমি login screen টা শেষ করেছি আজকে [[tipsoi]] dashboard এর bug fix করব আর একটা blocker আছে staging server access পাচ্ছি না",
  out=O("Yesterday: login screen শেষ করেছি।\nToday: [[tipsoi]] dashboard-এর bug fix করব।\nBlocker: staging server access পাচ্ছি না।",
        "Daily update\n• Completed: login screen\n• Today: [[tipsoi]] dashboard-এর bug fix\n• Blocker: staging server-এ access নেই",
        "Done: login screen। Today: [[tipsoi]] bug fix। Blocked: staging access।",
        "Yesterday: login screen shesh korechi.\nToday: [[tipsoi]] dashboard-er bug fix korbo.\nBlocker: staging server access pacchi na.",
        "Daily update\n• Completed: login screen\n• Today: [[tipsoi]] dashboard-er bug fix\n• Blocker: staging server-e access nei",
        "Done: login screen. Today: [[tipsoi]] bug fix. Blocked: staging access.",
        "Yesterday: finished the login screen.\nToday: fixing bugs in the [[tipsoi]] dashboard.\nBlocker: I can't get access to the staging server.",
        "Daily update\n• Completed: login screen\n• Today: bug fixes in the [[tipsoi]] dashboard\n• Blocker: no access to the staging server",
        "Done: login screen. Today: [[tipsoi]] bug fixes. Blocked: staging access.")),
 dict(id="ai-prompt", title="Write a long AI prompt by talking", use="UC-04", app="chatgpt", persona="Professional",
  raw="আমার একটা product requirement document লিখতে হবে একটা dictation app এর জন্য যেটা মানে Bangladesh এর professionals দের জন্য আর লেখাটা bullet point এ চাই",
  out=O("আমার একটা product requirement document লিখতে হবে, একটা dictation app-এর জন্য, যেটা Bangladesh-এর professionals-দের জন্য। লেখাটা bullet point-এ চাই।",
        "একটি product requirement document লিখুন, যা Bangladesh-এর professionals-দের জন্য তৈরি একটি dictation app-এর জন্য। Output bullet point আকারে দিন।",
        "Dictation app-এর PRD লিখুন, Bangladesh-এর professionals-দের জন্য, bullet point-এ।",
        "Amar ekta product requirement document likhte hobe, ekta dictation app-er jonno, jeta Bangladesh-er professionals-der jonno. Lekhata bullet point-e chai.",
        "Ekti product requirement document likhun, ja Bangladesh-er professionals-der jonno toiri ekti dictation app-er jonno. Output bullet point akare din.",
        "Dictation app-er PRD likhun, Bangladesh-er professionals-der jonno, bullet point-e.",
        "I need to write a product requirement document for a dictation app aimed at professionals in Bangladesh. I want it in bullet points.",
        "Write a product requirement document for a dictation app aimed at professionals in Bangladesh.\n\nFormat: bullet points.",
        "Write a PRD for a dictation app for professionals in Bangladesh, in bullets.")),
 dict(id="amounts", title="Dictate amounts and dates", use="UC-13", app="whatsapp", persona="Professional",
  raw="client [[bkash]] এ পঞ্চাশ হাজার টাকা advance দিয়েছে আর বাকি এক লাখ টাকা পনেরো তারিখের মধ্যে দেবে",
  out=O("Client [[bkash]]-এ 50,000 টাকা advance দিয়েছে, বাকি 1,00,000 টাকা 15 তারিখের মধ্যে দেবে।",
        "Client [[bkash]]-এর মাধ্যমে 50,000 টাকা advance প্রদান করেছেন। বাকি 1,00,000 টাকা 15 তারিখের মধ্যে পরিশোধ করবেন।",
        "Advance: 50,000 টাকা ([[bkash]])। বাকি: 1,00,000 টাকা, 15 তারিখের মধ্যে।",
        "Client [[bkash]]-e 50,000 taka advance diyeche, baki 1,00,000 taka 15 tarikher moddhe debe.",
        "Client [[bkash]]-er madhyome 50,000 taka advance prodan korechen. Baki 1,00,000 taka 15 tarikher moddhe porishodh korben.",
        "Advance: 50,000 taka ([[bkash]]). Baki: 1,00,000 taka, 15 tarikher moddhe.",
        "The client paid Tk 50,000 in advance through [[bkash]] and will pay the remaining Tk 1,00,000 by the 15th.",
        "The client has paid an advance of Tk 50,000 via [[bkash]]. The remaining Tk 1,00,000 will be paid by the 15th.",
        "Advance: Tk 50,000 ([[bkash]]). Balance: Tk 1,00,000 by the 15th.")),
 dict(id="meeting-recap", title="Post a meeting recap to the team", use="UC-05", app="slack", persona="Professional",
  raw="আজকের meeting এ decide হলো pricing page শুক্রবারের মধ্যে final হবে Nadia design দেবে আর আমি copy লিখব next review রবিবার",
  out=O("আজকের meeting-এ decide হলো:\n• Pricing page শুক্রবারের মধ্যে final হবে\n• Nadia design দেবে\n• আমি copy লিখব\n• Next review রবিবার",
        "Meeting recap\n• Decision: pricing page শুক্রবারের মধ্যে final হবে\n• Owner (design): Nadia\n• Owner (copy): আমি\n• Next review: রবিবার",
        "Pricing page শুক্রবারের মধ্যে final। Design: Nadia। Copy: আমি। Review: রবিবার।",
        "Ajker meeting-e decide holo:\n• Pricing page shukrobarer moddhe final hobe\n• Nadia design debe\n• Ami copy likhbo\n• Next review robibar",
        "Meeting recap\n• Decision: pricing page shukrobarer moddhe final hobe\n• Owner (design): Nadia\n• Owner (copy): Ami\n• Next review: robibar",
        "Pricing page shukrobarer moddhe final. Design: Nadia. Copy: Ami. Review: robibar.",
        "In today's meeting we decided:\n• The pricing page will be final by Friday\n• Nadia will do the design\n• I'll write the copy\n• Next review is on Sunday",
        "Meeting recap\n• Decision: pricing page final by Friday\n• Design owner: Nadia\n• Copy owner: me\n• Next review: Sunday",
        "Pricing page final by Friday. Design: Nadia. Copy: me. Review: Sunday.")),
 dict(id="shop-reply", title="Reply to a customer on Messenger", use="UC-34", app="messenger", persona="Shop owner",
  raw="আপু ধন্যবাদ order টা confirm হয়েছে delivery হবে দুই থেকে তিন দিনের মধ্যে Dhaka এর ভিতরে delivery charge ষাট টাকা",
  out=O("আপু ধন্যবাদ! আপনার order confirm হয়েছে। ঢাকার ভিতরে 2-3 দিনের মধ্যে delivery হবে, delivery charge 60 টাকা।",
        "আপনার order confirm হয়েছে, ধন্যবাদ। ঢাকার ভিতরে 2-3 কর্মদিবসের মধ্যে delivery দেওয়া হবে। Delivery charge 60 টাকা।",
        "Order confirmed। ঢাকায় 2-3 দিনে delivery, charge 60 টাকা।",
        "Apu dhonnobad! Apnar order confirm hoyeche. Dhakar bhitore 2-3 diner moddhe delivery hobe, delivery charge 60 taka.",
        "Apnar order confirm hoyeche, dhonnobad. Dhakar bhitore 2-3 kormodibosher moddhe delivery deoa hobe. Delivery charge 60 taka.",
        "Order confirmed. Dhakay 2-3 dine delivery, charge 60 taka.",
        "Thank you! Your order is confirmed. Delivery inside Dhaka takes 2-3 days, and the delivery charge is Tk 60.",
        "Thank you. Your order has been confirmed. Delivery within Dhaka will take 2-3 working days. The delivery charge is Tk 60.",
        "Order confirmed. Dhaka delivery in 2-3 days, charge Tk 60.")),
]

def spoken_text(raw):
    return re.sub(r"\[\[(\w+)\]\]", lambda m: TERMS[m.group(1)]["spoken"], raw)

def synth(text, rate=145):
    runs = re.findall(r"[ঀ-৿][ঀ-৿\s]*|[^ঀ-৿]+", text)
    parts = [np.zeros(int(SR * 0.35), dtype=np.int16)]
    for r in runs:
        r2 = r.strip()
        if not re.search(r"\w", r2):
            continue
        bn = bool(re.search(r"[ঀ-৿]", r2))
        a = speak(r2, "bn" if bn else "en-us", rate)
        parts += [a, np.zeros(int(SR * 0.10), dtype=np.int16)]
    parts.append(np.zeros(int(SR * 0.3), dtype=np.int16))
    return np.concatenate(parts)

def main():
    root = os.path.dirname(os.path.dirname(__file__))
    meta = []
    for c in CLIPS:
        audio = synth(spoken_text(c["raw"]))
        wav = f"/tmp/{c['id']}.wav"
        wf.write(wav, SR, audio)
        mp3 = os.path.join(root, "public", "audio", f"{c['id']}.mp3")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-codec:a", "libmp3lame", "-b:a", "64k", "-ac", "1", mp3], check=True)
        dur = len(audio) / SR
        meta.append(dict(id=c["id"], title=c["title"], use=c["use"], app=c["app"], persona=c["persona"], raw=c["raw"], outputs=c["out"], duration=round(dur, 1), audio=f"/audio/{c['id']}.mp3"))
        print(c["id"], round(dur, 1), "s", os.path.getsize(mp3) // 1024, "KB")
    json.dump(dict(clips=meta, terms=TERMS), open(os.path.join(root, "src", "data", "clips.json"), "w"), ensure_ascii=False, indent=1)

main()
