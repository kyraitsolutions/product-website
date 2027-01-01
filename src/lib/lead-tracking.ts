/**
 * Where the visitor came from, sent as `tracking` with every lead this site sends to Kyra, so the
 * lead's "Where they came from" card shows the page, campaign, first visit and visits.
 *
 * The Kyra tracking script (kyra-track.js, loaded in the root layout) remembers the first visit's
 * landing page, referrer and campaign across pages; KyraTrack.get() returns it in the shape the
 * webhook reads (crm-backend utils/lead-tracking.util.ts). If the script hasn't loaded (blocked,
 * or not deployed yet), this page's own details are sent instead. Kyra adds the place and device
 * from the request itself.
 */
type Tracking = Record<string, unknown>;

declare global {
  interface Window {
    KyraTrack?: { version?: number; get: () => Tracking };
  }
}

export function leadTracking(): Tracking {
  try {
    const fromScript = window.KyraTrack?.get();
    if (fromScript && typeof fromScript === "object") return fromScript;
  } catch {
    /* fall back to this page's details */
  }

  const params = new URLSearchParams(window.location.search);
  const param = (key: string) => (params.get(key) ?? "").slice(0, 200);
  let timezone = "";
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  } catch {
    /* no Intl */
  }
  return {
    pageUrl: window.location.href,
    pageTitle: document.title,
    // Client-side navigation keeps the referrer of the first page load: where the visitor came from.
    referrer: document.referrer,
    utm: { source: param("utm_source"), medium: param("utm_medium"), campaign: param("utm_campaign"), term: param("utm_term"), content: param("utm_content") },
    clickIds: { gclid: param("gclid"), fbclid: param("fbclid"), msclkid: param("msclkid") },
    language: navigator.language ?? "",
    timezone,
    screen: window.screen ? `${window.screen.width}x${window.screen.height}` : "",
  };
}
