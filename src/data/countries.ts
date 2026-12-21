/**
 * Countries for phone fields (contact form, WhatsApp link tool): ISO code + dial code.
 * Names come from the browser's own region names (Intl), flags from /public/flags/<code>.png.
 * Popular markets first, then the rest A–Z.
 */
const DIAL =
  "IN91 AE971 US1 GB44 SA966 QA974 OM968 KW965 BH973 SG65 AU61 CA1 " +
  "AF93 AL355 DZ213 AS1 AD376 AO244 AI1 AG1 AR54 AM374 AW297 AT43 AZ994 BS1 BD880 BB1 BY375 BE32 BZ501 BJ229 BM1 BT975 BO591 BA387 BW267 BR55 BN673 BG359 BF226 BI257 " +
  "KH855 CM237 CV238 KY1 CF236 TD235 CL56 CN86 CO57 KM269 CG242 CD243 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1 DO1 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 " +
  "FJ679 FI358 FR33 GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 GD1 GP590 GU1 GT502 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 ID62 IR98 IQ964 IE353 IL972 IT39 " +
  "JM1 JP81 JO962 KZ7 KE254 KI686 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 MX52 FM691 MD373 " +
  "MC377 MN976 ME382 MA212 MZ258 MM95 NA264 NP977 NL31 NC687 NZ64 NI505 NE227 NG234 KP850 MK389 NO47 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1 RE262 RO40 RU7 " +
  "RW250 KN1 LC1 VC1 WS685 SM378 ST239 SN221 RS381 SC248 SL232 SX1 SK421 SI386 SB677 SO252 ZA27 KR82 SS211 ES34 LK94 SD249 SR597 SE46 CH41 SY963 TW886 TJ992 TZ255 TH66 TL670 " +
  "TG228 TO676 TT1 TN216 TR90 TM993 TC1 TV688 UG256 UA380 UY598 UZ998 VU678 VA39 VE58 VN84 VG1 VI1 YE967 ZM260 ZW263 XK383";

const POPULAR = 12;

export const regionName = (() => {
  try {
    const names = new Intl.DisplayNames(["en"], { type: "region" });
    return (code: string) => names.of(code) ?? code;
  } catch {
    return (code: string) => code;
  }
})();

export type Country = { code: string; name: string; dial: string };

export const countries: Country[] = (() => {
  const all = DIAL.trim()
    .split(/\s+/)
    .map((entry) => ({ code: entry.slice(0, 2), dial: entry.slice(2), name: regionName(entry.slice(0, 2)) }));
  const rest = all.slice(POPULAR).sort((a, b) => a.name.localeCompare(b.name));
  return [...all.slice(0, POPULAR), ...rest];
})();

export const flagSrc = (code: string) => `/flags/${code.toLowerCase()}.png`;

export const countryOptions = countries.map((c) => ({ value: c.code, label: c.name, hint: `+${c.dial}` }));
export const dialFor = (code: string) => countries.find((c) => c.code === code)?.dial ?? "91";

/** Time zones of our main markets → country. Anything else falls back to the browser language. */
const ZONES: Record<string, string> = {
  "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Qatar": "QA",
  "Asia/Muscat": "OM", "Asia/Kuwait": "KW", "Asia/Bahrain": "BH", "Asia/Singapore": "SG", "Asia/Kathmandu": "NP",
  "Asia/Katmandu": "NP", "Asia/Dhaka": "BD", "Asia/Colombo": "LK", "Asia/Karachi": "PK", "Asia/Kuala_Lumpur": "MY",
  "Asia/Jakarta": "ID", "Asia/Manila": "PH", "Asia/Bangkok": "TH", "Asia/Tokyo": "JP", "Asia/Shanghai": "CN",
  "Asia/Hong_Kong": "HK", "Europe/London": "GB", "Europe/Dublin": "IE", "Europe/Berlin": "DE", "Europe/Paris": "FR",
  "Europe/Amsterdam": "NL", "Europe/Madrid": "ES", "Europe/Rome": "IT", "Europe/Zurich": "CH", "Europe/Stockholm": "SE",
  "Africa/Johannesburg": "ZA", "Africa/Lagos": "NG", "Africa/Nairobi": "KE", "Africa/Cairo": "EG",
  "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Australia/Perth": "AU", "Australia/Brisbane": "AU",
  "Pacific/Auckland": "NZ", "America/Toronto": "CA", "America/Vancouver": "CA", "America/Sao_Paulo": "BR",
  "America/Mexico_City": "MX",
};

/**
 * The visitor's likely country, from their time zone, then their browser language (e.g. en-GB).
 * Runs in the browser only; no network call. Falls back to India.
 */
export function detectCountry(fallback = "IN"): string {
  if (typeof window === "undefined") return fallback;
  const known = (code?: string | null) => (code && countries.some((c) => c.code === code) ? code : null);
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const byZone = known(ZONES[zone]);
    if (byZone) return byZone;
    if (zone?.startsWith("America/")) {
      const byLang = navigator.languages?.map((l) => l.split("-")[1]?.toUpperCase()).find((r) => known(r));
      return byLang ?? "US";
    }
  } catch {
    /* older browsers: fall through to the language */
  }
  const byLang = navigator.languages?.map((l) => l.split("-")[1]?.toUpperCase()).find((r) => known(r));
  return byLang ?? fallback;
}
