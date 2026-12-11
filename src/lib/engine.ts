import data from "../data/clips.json";
import type { Clip, DictEntry, Digits, Script, Term, Tone } from "./types";

export const CLIPS = data.clips as unknown as Clip[];
export const TERMS = data.terms as Record<string, Term>;
const BN = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export const toBnDigits = (s: string) => s.replace(/[0-9]/g, (d) => BN[+d]);

function termForm(id: string, dict: DictEntry[]): string {
  const t = TERMS[id];
  const hit = dict.find((d) => d.from.toLowerCase() === t.wrong.toLowerCase());
  return hit ? hit.to : t.wrong;
}
function applyDict(text: string, dict: DictEntry[]): string {
  let out = text;
  for (const d of dict) {
    if (!d.from || d.from.toLowerCase() === d.to.toLowerCase()) continue;
    const esc = d.from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(esc, "gi"), d.to);
  }
  return out;
}
export function renderRaw(clip: Clip, dict: DictEntry[]): string {
  return clip.raw.replace(/\[\[(\w+)\]\]/g, (_, id) => termForm(id, dict));
}
export function renderOutput(clip: Clip, script: Script, tone: Tone, dict: DictEntry[], digits: Digits, name: string): string {
  let t = clip.outputs[script][tone].replace(/\[\[(\w+)\]\]/g, (_, id) => termForm(id, dict));
  t = applyDict(t, dict).replace(/\{\{name\}\}/g, name);
  if (script === "mixed" && digits === "bn") t = toBnDigits(t);
  return t;
}
/** Terms in this clip that the engine is unsure about (not yet in the user's dictionary). */
export function lowConfidence(clip: Clip, dict: DictEntry[]): { id: string; term: Term }[] {
  const ids = Array.from(new Set([...clip.raw.matchAll(/\[\[(\w+)\]\]/g)].map((m) => m[1])));
  return ids.filter((id) => termForm(id, dict) === TERMS[id].wrong).map((id) => ({ id, term: TERMS[id] }));
}
export const APP_LABEL: Record<string, string> = { whatsapp: "WhatsApp", slack: "Slack", gmail: "Gmail", chatgpt: "ChatGPT", messenger: "Messenger", notepad: "Notepad" };
export const SCRIPT_LABEL: Record<Script, string> = { mixed: "Bangla + English words", roman: "Roman Bangla", english: "English" };
export const TONE_LABEL: Record<Tone, string> = { casual: "Casual", professional: "Professional", short: "Short" };
