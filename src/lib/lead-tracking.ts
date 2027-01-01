/**
 * Where a lead came from, sent with every lead this site sends to Kyra ("Basic" tracking).
 *
 * Only two fields: the page address (Kyra reads the page and any campaign tags in it, such as
 * utm_source or gclid) and the referrer (the site that sent the visitor). Kyra adds the city and
 * device itself, from the request. No script, no cookies, nothing stored in the browser.
 *
 * Optional later ("Advanced"): the Kyra tracking script (kyra-track.js) remembers the first page
 * and campaign across pages; send `tracking: window.KyraTrack.get()` as well.
 */
export function leadSource() {
  return {
    source_url: window.location.href,
    // Client-side navigation keeps the referrer of the first page load: where the visitor came from.
    referrer: externalReferrer(),
  };
}

/** The referrer only when it's another site: a click between this site's own pages isn't a source. */
function externalReferrer() {
  try {
    const ref = document.referrer;
    return ref && new URL(ref).host !== window.location.host ? ref : "";
  } catch {
    return "";
  }
}
