"use client";

import { usePathname } from "next/navigation";
import { pageLanguage } from "@/lib/locales/navigation";

// Next also renders this boundary into the initial HTML of each static route.
// Derive the language during render so client-side navigation updates it too.
export function SiteDocument({ children }: { children: React.ReactNode }) {
  const { lang } = pageLanguage(usePathname());
  return <html lang={lang}>{children}</html>;
}
