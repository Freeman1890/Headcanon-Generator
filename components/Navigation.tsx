"use client";

import { Check, ChevronDown, Globe, Menu, Sparkle, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { languageLinks, pageLanguage, localizedNav } from "@/lib/locales/navigation";
import { AccountMenu } from "@/components/AccountProvider";

const englishLinks = [
  { href: "/my-headcanons", label: "My Headcanons" },
  { href: "/#generator", label: "Create" },
  { href: "/fandoms", label: "Fandoms" },
  { href: "/#writing-tools", label: "Tools" },
  { href: "/guides", label: "Guides" },
];

export function Navigation() {
  const pathname = usePathname();
  const current = pageLanguage(pathname);
  const text = current.code === "en" ? null : localizedNav[current.code];
  const home = text ? "/" + current.code : "/";
  const languages = languageLinks(pathname);
  const onlyEnglish = current.code === "en" && languages[0].href !== pathname;
  const navLinks = text
    ? [
        { href: "#generator", label: text.generator },
        { href: home + "#tools", label: text.tools },
        { href: "#faq", label: text.faq },
      ]
    : englishLinks;
  const [menu, setMenu] = useState<"language" | "navigation" | null>(null);
  const header = useRef<HTMLElement>(null);
  const language = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLButtonElement>(null);
  const open = menu === "language";
  const mobile = menu === "navigation";
  const close = () => setMenu(null);

  useEffect(() => {
    if (!menu) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenu(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        (menu === "language" ? language : nav).current?.focus();
        setMenu(null);
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);

  const links = navLinks.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      prefetch={false}
      onClick={close}
      aria-current={href === pathname ? "page" : undefined}
    >
      {label}
    </Link>
  ));
  return (
    <header ref={header} className="site-header">
      <nav className="site-row">
        <Link href={home} className="wordmark" onClick={close}>
          <span aria-hidden="true">
            <Sparkle />
            <Sparkle />
          </span>
          Headcanon Generator
        </Link>
        <div className="site-links">{links}</div>
        <div className="language-switch">
          <button
            ref={language}
            type="button"
            aria-label={(text?.language ?? "Language") + " · " + current.title}
            aria-expanded={open}
            aria-controls="languages"
            onClick={() => setMenu(open ? null : "language")}
          >
            <Globe size={20} />
            <span>{current.title}</span>
            <ChevronDown size={17} />
          </button>
          <div id="languages" hidden={!open}>
            {onlyEnglish && <p>This page is in English. Other languages open their homepage.</p>}
            {languages.map((loc) => (
              <Link
                key={loc.lang}
                lang={loc.lang}
                hrefLang={loc.lang}
                prefetch={false}
                href={loc.lang === current.lang ? pathname : loc.href}
                aria-current={loc.lang === current.lang ? "page" : undefined}
                onClick={(event) => {
                  if (loc.lang === current.lang) event.preventDefault();
                  close();
                }}
              >
                {loc.title}
                {loc.lang === current.lang && <Check size={19} />}
              </Link>
            ))}
          </div>
        </div>
        <div className="account-slot" onFocus={close}>
          <AccountMenu
            loginLabel={text?.login}
            logoutLabel={text?.logout}
            purchaseNote={text?.purchaseNote}
          />
        </div>
        <button
          ref={nav}
          type="button"
          className="nav-toggle"
          aria-label={text?.menu ?? "Toggle menu"}
          aria-expanded={mobile}
          aria-controls="mobile-navigation"
          onClick={() => setMenu(mobile ? null : "navigation")}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </nav>
      <div id="mobile-navigation" hidden={!mobile}>
        {links}
        {!text && (
          <Link onClick={close} href="/#faq">
            FAQ
          </Link>
        )}
        <Link onClick={close} href="/pricing">
          {text?.pricing ?? "Pricing"}
        </Link>
        <AccountMenu
          loginLabel={text?.login}
          logoutLabel={text?.logout}
          purchaseNote={text?.purchaseNote}
        />
      </div>
    </header>
  );
}
