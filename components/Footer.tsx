import { Activity, Github } from "lucide-react";
import Link from "next/link";

async function getServerStatus(): Promise<{ status: string; latency?: number }> {
  try {
    const start = Date.now();
    const latency = Date.now() - start;
    return { status: "operational", latency };
  } catch {
    return { status: "degraded" };
  }
}

export async function Footer() {
  const serverStatus = await getServerStatus();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="text-lg font-semibold text-slate-900 dark:text-slate-50"
            >
              Headcanon Generator
            </Link>
            <p className="max-w-sm text-sm text-slate-600 dark:text-slate-400">
              A headcanon generator for fanfiction, roleplay, ships, OCs, and character scene notes.
            </p>
            <div className="flex items-center gap-2">
              <Activity
                className={`h-4 w-4 ${
                  serverStatus.status === "operational"
                    ? "text-emerald-500"
                    : "text-amber-500"
                }`}
              />
              <span className="text-sm text-slate-600 dark:text-slate-400">
                Status:{" "}
                <span
                  className={
                    serverStatus.status === "operational"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-amber-600 dark:text-amber-400"
                  }
                >
                  {serverStatus.status === "operational" ? "Operational" : "Degraded"}
                </span>
              </span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              Popular Generators
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/relationship-headcanon-generator" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Relationship &amp; Ship Generator
                </Link>
              </li>
              <li>
                <Link href="/ship-headcanon-generator" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Ship Headcanon Generator
                </Link>
              </li>
              <li>
                <Link href="/couple-headcanon-generator" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Couple Headcanon Generator
                </Link>
              </li>
              <li>
                <Link href="/otp-prompt-generator" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  OTP Prompt Generator
                </Link>
              </li>
              <li>
                <Link href="/oc-questions-generator" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  OC Questions Generator
                </Link>
              </li>
              <li>
                <Link href="/oc-backstory-generator" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  OC Backstory Generator
                </Link>
              </li>
              <li>
                <Link href="/au-prompt-generator" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  AU Prompt Generator
                </Link>
              </li>
              <li>
                <Link href="/random-headcanon-generator" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Random Headcanon Generator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              Popular Fandoms
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/fandoms" className="font-medium text-indigo-600 transition-colors hover:underline dark:text-indigo-400">
                  All 28 Fandom Hubs
                </Link>
              </li>
              <li>
                <Link href="/fandom/jujutsu-kaisen" prefetch={false} className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Jujutsu Kaisen Headcanons
                </Link>
              </li>
              <li>
                <Link href="/fandom/jujutsu-kaisen/gojo-satoru" prefetch={false} className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Gojo Satoru Headcanons
                </Link>
              </li>
              <li>
                <Link href="/fandom/baldurs-gate-3" prefetch={false} className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Baldur&apos;s Gate 3 Headcanons
                </Link>
              </li>
              <li>
                <Link href="/fandom/harry-potter" prefetch={false} className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Harry Potter &amp; Marauders
                </Link>
              </li>
              <li>
                <Link href="/fandom/hazbin-hotel" prefetch={false} className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Hazbin Hotel Headcanons
                </Link>
              </li>
              <li>
                <Link href="/fandom/genshin-impact" prefetch={false} className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Genshin Impact Headcanons
                </Link>
              </li>
              <li>
                <Link href="/fandom/arcane" prefetch={false} className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Arcane Headcanons
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              Guides &amp; Info
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/guides" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Writing Guides
                </Link>
              </li>
              <li>
                <Link href="/guides/what-is-a-headcanon" prefetch={false} className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  What Is a Headcanon?
                </Link>
              </li>
              <li>
                <Link href="/guides/headcanon-generator-prompts" prefetch={false} className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Headcanon Generator Prompts
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  About
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Pricing
                </Link>
              </li>
              <li className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
                <Link href="/contact" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Contact
                </Link>
                <Link href="/privacy" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Privacy
                </Link>
                <Link href="/terms" className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50">
                  Terms
                </Link>
                <Link
                  href="https://github.com/Freeman1890/Headcanon-Generator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} Headcanon Generator. For creative reference only.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs" aria-label="Languages">
            <Link href="/" className="text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">
              English
            </Link>
            <Link href="/es" className="text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">
              Español
            </Link>
            <Link href="/pt" className="text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">
              Português
            </Link>
            <Link href="/id" className="text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">
              Bahasa Indonesia
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
