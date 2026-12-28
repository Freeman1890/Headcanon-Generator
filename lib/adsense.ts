export const ADSENSE_CLIENT = "ca-pub-1667029295017290";

export const ADSENSE_SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

export const AD_EXCLUDED_EXACT_PATHS = new Set<string>([
  "/my-headcanons",
  "/contact",
  "/pricing",
  "/privacy",
  "/terms",
  "/signin",
  "/login",
]);

export const AD_EXCLUDED_PREFIXES = ["/share", "/api", "/auth"] as const;

export function shouldLoadAdSense(pathname: string | null | undefined): boolean {
  if (!pathname) return true;
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  if (AD_EXCLUDED_EXACT_PATHS.has(normalized)) {
    return false;
  }
  for (const prefix of AD_EXCLUDED_PREFIXES) {
    if (normalized === prefix || normalized.startsWith(`${prefix}/`)) {
      return false;
    }
  }
  return true;
}
