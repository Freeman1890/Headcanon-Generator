"use client";

import { usePathname } from "next/navigation";
import { ADSENSE_SCRIPT_SRC, shouldLoadAdSense } from "@/lib/adsense";

export function AdSenseScript() {
  const pathname = usePathname();
  if (!shouldLoadAdSense(pathname)) {
    return null;
  }
  return (
    <script
      async
      src={ADSENSE_SCRIPT_SRC}
      crossOrigin="anonymous"
    />
  );
}
