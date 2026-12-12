"use client";
import { measure } from "@/lib/measurement";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CLARITY_ACTIVATE_EVENT } from "@/lib/clarity";

const LEGACY_CONSENT_KEY = "headcanon-analytics-consent";
const CONSENT_KEY = "headcanon-analytics-consent-v2";

export function Analytics() {
  const pathname = usePathname();
  const isSharePage = pathname === "/share" || pathname.startsWith("/share/");
  const [consent, setConsent] = useState<"accepted" | "declined" | null>(null);

  useEffect(() => {
    let savedConsent: "accepted" | "declined" | null = null;

    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved === "accepted" || saved === "declined") {
        savedConsent = saved;
      } else if (window.localStorage.getItem(LEGACY_CONSENT_KEY) === "declined") {
        savedConsent = "declined";
      }
    } catch {
      savedConsent = null;
    }

    const timer = window.setTimeout(() => setConsent(savedConsent), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (consent === "accepted" && !isSharePage) {
      window.dispatchEvent(new Event(CLARITY_ACTIVATE_EVENT));
    }
  }, [consent, isSharePage]);

  useEffect(() => {
    if (consent !== "accepted" || isSharePage || typeof IntersectionObserver === "undefined") return;
    const tool = document.querySelector("#generator, #writing-tool, [data-generator]");
    if (!tool) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        measure("generator_view");
      }
    });
    observer.observe(tool);
    return () => observer.disconnect();
  }, [consent, isSharePage, pathname]);

  if (isSharePage) {
    return null;
  }

  const chooseConsent = (value: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // The choice still applies for this page when storage is unavailable.
    }
    setConsent(value);
  };

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script
            async
            referrerPolicy="no-referrer"
            src="https://www.googletagmanager.com/gtag/js?id=G-L1SQ5EQQ4Q"
            strategy="lazyOnload"
          />
          <Script id="gtag-init" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-L1SQ5EQQ4Q', {
                page_location: location.origin + location.pathname,
                page_referrer: document.referrer ? new URL(document.referrer).origin : '',
                allow_google_signals: false,
                allow_ad_personalization_signals: false
              });
            `}
          </Script>
        </>
      )}

      {consent === null && (
        <div
          role="dialog"
          aria-label="Analytics consent"
          className="fixed bottom-3 left-3 right-3 z-50 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 sm:left-auto sm:max-w-sm"
        >
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            Allow Google Analytics and Microsoft Clarity to measure visits, tool use,
            sign-ins, purchases and scrolling. They stay off unless you agree. Read the{" "}
            <Link href="/privacy" className="text-indigo-600 underline dark:text-indigo-400">
              privacy policy
            </Link>
            .
          </p>
          <div className="mt-2.5 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => chooseConsent("declined")}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => chooseConsent("accepted")}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500"
            >
              Allow analytics
            </button>
          </div>
        </div>
      )}
    </>
  );
}
