import type { Billing, Device, HistoryItem, Settings, State } from "./types";
import { CLIPS, renderOutput, renderRaw } from "./engine";
import { DAY, countWords, weekStartOf } from "./util";

export const DEMO_EMAIL = "demo@whisperflow.app";
export const DEMO_PASSWORD = "Banglish@2026";
export const DEMO_NAME = "Demo User";

export const defaultSettings: Settings = {
  languageMode: "auto", script: "mixed", tone: "casual", digits: "bn", hotkey: "F8", startAtLogin: true,
  theme: "light", largeText: false, highContrast: false, reduceMotion: false, sounds: true, noiseReduction: true,
  mic: "Default microphone", retention: "30", audioOptIn: false, shareOptIn: false, appAware: false,
  weakNetwork: false, reviewBeforeInsert: false,
};
const freeBilling: Billing = { plan: "free", status: "none", interval: "monthly", trialUsed: false };

function seedHistory(now: number): HistoryItem[] {
  const picks: [number, number, "casual" | "professional" | "short", "mixed" | "roman" | "english", number][] = [
    [0, 3, "casual", "mixed", 2], [1, 26, "professional", "english", 3], [2, 30, "casual", "mixed", 3], [5, 52, "professional", "mixed", 3],
    [3, 75, "professional", "english", 4], [6, 98, "casual", "mixed", 6], [4, 121, "professional", "mixed", 5], [0, 150, "short", "roman", 6],
  ];
  return picks.map(([ci, hoursAgo, tone, script], i) => {
    const c = CLIPS[ci];
    const text = renderOutput(c, script, tone, [], "bn", DEMO_NAME);
    return { id: "seed" + i, ts: now - hoursAgo * 3600 * 1000, clipId: c.id, app: c.app, script, tone, raw: renderRaw(c, []), text, words: countWords(text), favorite: i === 1, source: "sample" as const };
  });
}
const devices: Device[] = [
  { id: "d1", name: "Office laptop (this device)", os: "Windows 11", last: "Active now", current: true },
  { id: "d2", name: "Home PC", os: "Windows 10", last: "3 days ago" },
];

export function freshState(now = Date.now()): State {
  return {
    user: null, onboarded: false, onboardingStep: 0, settings: defaultSettings,
    dictionary: [{ id: "dd1", from: "Inovace", to: "Inovace", note: "Company name" }],
    snippets: [
      { id: "s1", cue: "my bKash", text: "bKash personal: 01XXXXXXXXX (demo number)" },
      { id: "s2", cue: "email sign off", text: "Best regards,\nDemo User" },
      { id: "s3", cue: "meeting link", text: "https://meet.example.com/demo-room" },
    ],
    history: seedHistory(now), usage: { weekStart: weekStartOf(now), words: 2140 },
    billing: freeBilling, txns: [], feedback: [], devices, tour: {}, queue: [],
  };
}
export const emptyBilling = freeBilling;
