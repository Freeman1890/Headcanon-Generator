"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { languageLinks, pageLanguage, localizedNav } from "@/lib/locales/navigation";
import { cn } from "@/lib/utils";
import { AccountMenu } from "@/components/AccountProvider";

const englishLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#showcase", label: "Examples" },
  { href: "/fandoms", label: "Fandoms" },
  { href: "/#writing-tools", label: "Tools" },
  { href: "/guides", label: "Guides" },
  { href: "/#faq", label: "FAQ" },
];

export function Navigation() {
  const pathname = usePathname();
  const { code } = pageLanguage(pathname);
  const text = code === "en" ? null : localizedNav[code];
  const home = code === "en" ? "/" : "/" + code;
  const localeLinks = languageLinks(pathname);
  const navLinks = text ? [
    { href: "#generator", label: text.generator },
    { href: home + "#tools", label: text.tools },
    { href: "#faq", label: text.faq },
  ] : englishLinks;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-950/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={home}
          className="max-w-[10rem] text-base font-semibold text-slate-900 dark:text-slate-50 sm:max-w-none sm:text-lg"
        >
          Headcanon Generator
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={link.href.startsWith('#') ? false : undefined}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-1 border-l border-slate-200 pl-3 dark:border-slate-800" aria-label={text?.language ?? "Language switcher"}>
            {localeLinks.map((loc) => (
              <Link prefetch={false}
                key={loc.href}
                href={loc.href}
                hrefLang={loc.lang}
                lang={loc.lang}
                aria-current={loc.href === pathname ? "page" : undefined}
                title={loc.title}
                className="rounded px-1.5 py-1 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
              >
                {loc.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
        <AccountMenu loginLabel={text?.login} logoutLabel={text?.logout} purchaseNote={text?.purchaseNote} />
        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-lg lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={text?.menu ?? "Toggle menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        inert={!mobileOpen}
        className={cn(
          "overflow-hidden transition-all duration-200 lg:hidden",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-1 border-t border-slate-200 px-4 py-4 dark:border-slate-800">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={link.href.startsWith('#') ? false : undefined}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex flex-wrap gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
            {localeLinks.map((loc) => (
              <Link prefetch={false}
                key={loc.href}
                href={loc.href}
                hrefLang={loc.lang}
                lang={loc.lang}
                aria-current={loc.href === pathname ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300"
              >
                {loc.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
