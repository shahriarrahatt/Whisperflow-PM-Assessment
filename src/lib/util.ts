export const DHAKA_OFFSET = 6 * 3600 * 1000;
export const WEEK_MS = 7 * 24 * 3600 * 1000;
export const FREE_LIMIT = 8000;

/** Start of the current usage week: most recent Sunday 00:00 Bangladesh time (UTC+6). */
export function weekStartOf(now: number): number {
  const shifted = now + DHAKA_OFFSET;
  const d = new Date(shifted);
  const dayStart = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const sunday = dayStart - d.getUTCDay() * 24 * 3600 * 1000;
  return sunday - DHAKA_OFFSET;
}
export const uid = (p = "id") => p + "_" + Math.random().toString(36).slice(2, 9);
export const fmtDate = (ts: number, withTime = true) =>
  new Date(ts).toLocaleString("en-GB", { timeZone: "Asia/Dhaka", day: "2-digit", month: "short", year: "numeric", ...(withTime ? { hour: "2-digit", minute: "2-digit", hour12: true } : {}) });
export const fmtDay = (ts: number) => new Date(ts).toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka", weekday: "long", day: "numeric", month: "short" });
export const taka = (n: number) => "৳" + n.toLocaleString("en-IN");
export const countWords = (t: string) => t.split(/\s+/).filter((w) => w && !/^[•\-–]$/.test(w)).length;
export const DAY = 24 * 3600 * 1000;
export function hash(s: string) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
export function download(name: string, content: string, type = "text/plain") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
