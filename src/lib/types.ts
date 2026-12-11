export type Script = "mixed" | "roman" | "english";
export type Tone = "casual" | "professional" | "short";
export type LangMode = "auto" | "bangla" | "english";
export type Digits = "bn" | "en";
export type AppId = "whatsapp" | "slack" | "gmail" | "chatgpt" | "messenger" | "notepad";

export interface Term { wrong: string; right: string; spoken: string; alts: string[] }
export interface Clip {
  id: string; title: string; use: string; app: AppId; persona: string; raw: string;
  outputs: Record<Script, Record<Tone, string>>; duration: number; audio: string;
}

export interface Settings {
  languageMode: LangMode; script: Script; tone: Tone; digits: Digits;
  hotkey: string; startAtLogin: boolean; theme: "light" | "dark"; largeText: boolean; highContrast: boolean;
  reduceMotion: boolean; sounds: boolean; noiseReduction: boolean; mic: string;
  retention: "off" | "7" | "30" | "90"; audioOptIn: boolean; shareOptIn: boolean; appAware: boolean;
  weakNetwork: boolean; reviewBeforeInsert: boolean;
}
export interface DictEntry { id: string; from: string; to: string; note?: string }
export interface Snippet { id: string; cue: string; text: string }
export interface HistoryItem {
  id: string; ts: number; clipId?: string; fileName?: string; app: AppId; script: Script; tone: Tone;
  raw: string; text: string; words: number; favorite: boolean; deletedAt?: number; source: "sample" | "file" | "mic";
}
export interface Txn {
  id: string; ts: number; desc: string; amount: number; method: string; status: "success" | "failed" | "refunded";
  ref: string; company?: string;
}
export interface Billing {
  plan: "free" | "pro"; status: "none" | "active" | "past_due" | "ending" | "paused";
  interval: "monthly" | "annual"; renewsAt?: number; endsAt?: number; graceEndsAt?: number; pausedUntil?: number;
  method?: { type: "bkash" | "card"; label: string }; coupon?: string; trialUsed: boolean;
}
export interface Feedback { id: string; ts: number; clipId?: string; reason: string; note: string }
export interface Device { id: string; name: string; os: string; last: string; current?: boolean }
export interface State {
  user: { email: string; name: string } | null;
  onboarded: boolean; onboardingStep: number;
  settings: Settings; dictionary: DictEntry[]; snippets: Snippet[]; history: HistoryItem[];
  usage: { weekStart: number; words: number };
  billing: Billing; txns: Txn[]; feedback: Feedback[]; devices: Device[];
  tour: Record<string, boolean>;
  queue: { id: string; clipId?: string; fileName?: string; ts: number }[];
}
