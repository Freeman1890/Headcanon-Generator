// Only fixed event names and catalog data may cross the analytics boundary.
type Action = "generator_view" | "free_generate_success" | "png_export" | "login" | "begin_checkout" | "ai_generate_success";
type Fields = Record<string, string | number | {item_id:string; price:number; quantity:number}[]>;
type Queue = Window & { dataLayer?: IArguments[]; headcanonGaReady?: boolean };
const item = { item_id: "pack", price: 9.90, quantity: 1 };

export function allowsMeasurement() {
  try {
    return window.location.hostname === "headcanongenerator.run"
      && !/^\/share(?:\/|$)/.test(window.location.pathname)
      && window.localStorage.getItem("headcanon-analytics-consent-v2") === "accepted";
  } catch { return false; }
}

function push(...args: unknown[]) {
  void args;
  const queue = (window as Queue).dataLayer ??= [];
  // eslint-disable-next-line prefer-rest-params -- the Google tag consumes Arguments objects.
  queue.push(arguments);
}

function safePage() {
  return {
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer ? new URL(document.referrer).origin : "",
  };
}

// Only send campaign labels from our own published-link catalogue. Never
// forward the query, arbitrary UTM values, names, or redirect parameters.
const campaigns = [
  ["/guides/how-to-write-a-character-headcanon", "tumblr", "social", ""],
  ["/ship-headcanon-generator", "pinterest", "social", "shoebox"],
  ["/oc-backstory-generator", "pinterest", "social", "badge"],
  ["/texting-headcanon-generator", "pinterest", "social", "reply"],
  ["/", "writing_resources", "referral", ""],
] as const;

function campaignLabels() {
  const { pathname, searchParams } = new URL(location.href);
  const matches = (key: string, value: string) =>
    searchParams.getAll(key).length === 1 && searchParams.get(key) === value;
  if (!matches("utm_campaign", "night_library")) return {};
  const row = campaigns.find(([path, source, medium, content]) =>
    pathname === path && matches("utm_source", source) && matches("utm_medium", medium)
    && (content ? matches("utm_content", content) : !searchParams.has("utm_content")));
  if (!row) return {};
  return {
    campaign_source: row[1], campaign_medium: row[2], campaign_name: "night_library",
    ...(row[3] ? { campaign_content: row[3] } : {}),
  };
}

// A visible form or a verified receipt may arrive before the lazy loader.
export function initializeMeasurement() {
  if (!allowsMeasurement()) return false;
  try {
    const w = window as Queue;
    if (!w.headcanonGaReady) {
      const page = safePage();
      push("js", new Date());
      push("config", "G-L1SQ5EQQ4Q", {
        ...page, ...campaignLabels(), allow_google_signals: false, allow_ad_personalization_signals: false,
      });
      w.headcanonGaReady = true;
    }
    return true;
  } catch { return false; }
}

function enqueue(name: Action | "purchase" | "credits_granted", fields: Fields = {}) {
  if (!initializeMeasurement()) return;
  try {
    push("event", name, { ...fields, ...safePage(), language: document.documentElement.lang || "en" });
  } catch { /* Analytics must never interfere with the tool or checkout. */ }
}

export function measure(action: Action, method?: "google" | "email_code" | "email_link") {
  if (action === "begin_checkout") enqueue(action, { currency:"USD", value:9.90, items:[item] });
  else if (action === "login" && method) enqueue(action, { method });
  else enqueue(action);
}

export type PackReceipt = { orderId: string; transactionId: string; amountCents: number; credits: number; currency: string };
const pending = "headcanon-checkout-v1";
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
export function rememberCheckout(orderId: string) {
  try {
    if (!uuid.test(orderId)) return;
    sessionStorage.setItem(pending, JSON.stringify({ orderId, at: Date.now(), analytics: allowsMeasurement() }));
  } catch { /* A blocked storage area must not prevent checkout. */ }
}
export function pendingCheckout(): {orderId:string; analytics:boolean} | null {
  try {
    const data = JSON.parse(sessionStorage.getItem(pending) || "null");
    if (data && uuid.test(data.orderId) && Date.now() - data.at < 24 * 3600000 && data.at <= Date.now()) return data;
    sessionStorage.removeItem(pending);
  } catch { /* Invalid or unavailable storage. */ }
  return null;
}

// Only /api/state can supply the paid order joined to its issued credit grant.
// Never use a positive balance or payment callback parameter as proof.
export function confirmCheckout(receipt?: PackReceipt) {
  const saved = pendingCheckout();
  if (!saved || !receipt || saved.orderId !== receipt.orderId || !uuid.test(receipt.transactionId)
    || receipt.amountCents !== 990 || receipt.currency !== "USD" || receipt.credits !== 100) return false;
  try {
    sessionStorage.removeItem(pending);
    if (saved.analytics === true && allowsMeasurement()) {
      const key = "headcanon-confirmed-pack-v1";
      const reported = JSON.parse(localStorage.getItem(key) || "[]");
      if (!Array.isArray(reported) || reported.includes(receipt.transactionId)) return true;
      localStorage.setItem(key, JSON.stringify([...reported.slice(-19), receipt.transactionId]));
      enqueue("purchase", {transaction_id:receipt.transactionId, currency:"USD", value:9.9, items:[item]});
      enqueue("credits_granted", { credits: receipt.credits });
    }
  } catch { /* If deduplication is unavailable, skip the optional event. */ }
  return true;
}
