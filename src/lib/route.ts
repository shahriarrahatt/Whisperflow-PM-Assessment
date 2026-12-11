import { useEffect, useState } from "react";
export function useRoute(): [string[], (to: string) => void] {
  const parse = () => (window.location.hash.replace(/^#\/?/, "") || "dictate").split("/");
  const [r, setR] = useState<string[]>(parse);
  useEffect(() => { const h = () => setR(parse()); window.addEventListener("hashchange", h); return () => window.removeEventListener("hashchange", h); }, []);
  return [r, (to) => { window.location.hash = "/" + to; }];
}
export const go = (to: string) => { window.location.hash = "/" + to; };
