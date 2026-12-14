type Params = Record<string, string | number | boolean | undefined>;
declare global {
  interface Window { dataLayer?: unknown[] }
}
// Pushes every key, including undefined ones, so GTM clears values left from earlier events.
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  (window.dataLayer ||= []).push({ event, ...params });
}
