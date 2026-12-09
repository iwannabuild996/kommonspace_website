// WhatsApp helpers: every WhatsApp link on the site goes through waUrl() so that
// the pre-filled message carries a short "Ref" code telling us where the visitor
// first came from. Visitors with no ad/UTM tag get no code (organic / direct).
//
// Codes:
//   GS  = Google Ads Search        GP  = Google Ads Performance Max
//   GD  = Google Ads Display       GY  = Google Ads YouTube
//   G   = Google Ads (type unknown, e.g. gclid only)
//   MAP = Google Business Profile / Maps listing (link tagged utm_source=gbp)
//   M   = Meta ads (utm_source=facebook/instagram/meta)
//   FB  = Facebook/Instagram click without UTM tags (fbclid only)
//
// Google Ads account-level "Final URL suffix" should be:
//   utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={network}
// ({network} is filled by Google: g/s = Search, x = Performance Max, d = Display, ytv = YouTube)

export const WHATSAPP_NUMBER = "919633611224";

const STORAGE_KEY = "ks_lead_source";
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // remember the source for 30 days

const GOOGLE_NETWORK_CODES: Record<string, string> = {
  g: "GS",
  s: "GS",
  x: "GP",
  d: "GD",
  ytv: "GY",
  yt: "GY",
  vp: "GY",
};

const META_SOURCES = ["facebook", "fb", "instagram", "ig", "meta"];

function detectSourceCode(params: URLSearchParams): string {
  const source = (params.get("utm_source") || "").toLowerCase();
  const medium = (params.get("utm_medium") || "").toLowerCase();
  const network = (params.get("utm_content") || "").toLowerCase();
  const hasGoogleClickId = ["gclid", "gbraid", "wbraid"].some((k) => params.get(k));

  if (hasGoogleClickId || (source === "google" && /cpc|ppc|paid/.test(medium))) {
    return GOOGLE_NETWORK_CODES[network] || "G";
  }
  if (source === "gbp") return "MAP";
  if (META_SOURCES.includes(source)) return "M";
  if (params.get("fbclid")) return "FB";
  if (source) return source.replace(/[^a-z0-9]/g, "").slice(0, 8).toUpperCase();
  return "";
}

export function getLeadSourceCode(): string {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return "";
    const { code, ts } = JSON.parse(raw) as { code: string; ts: number };
    if (!code || Date.now() - ts > TTL_MS) return "";
    return code;
  } catch {
    return "";
  }
}

/** Call once on page load. First touch wins: an existing, unexpired source is kept. */
export function captureLeadSource(): void {
  try {
    if (getLeadSourceCode()) return;
    const code = detectSourceCode(new URLSearchParams(window.location.search));
    if (code) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ code, ts: Date.now() }));
    }
  } catch {
    // storage unavailable (private mode etc.) - ignore
  }
}

/** Appends the lead-source reference (if any) to a WhatsApp message. */
export function withRef(text: string): string {
  const code = getLeadSourceCode();
  return code ? `${text} [Ref: ${code}]` : text;
}

/** Builds a wa.me link with the pre-filled text plus the lead-source reference. */
export function waUrl(text = "Hello KommonSpace"): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(withRef(text))}`;
}

/**
 * Opens WhatsApp in a new tab (for buttons that use onClick).
 * Done by clicking a temporary <a href="https://wa.me/..."> instead of window.open,
 * because the Google Ads "Contact - wa" tag in GTM only fires when the clicked
 * element's URL contains the WhatsApp number.
 */
export function openWhatsApp(text?: string): void {
  const url = waUrl(text);
  try {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
  } catch {
    window.open(url, "_blank");
  }
}
