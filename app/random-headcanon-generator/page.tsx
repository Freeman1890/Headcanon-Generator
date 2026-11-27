import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navigation } from "@/components/Navigation";
import { RandomHeadcanonTool } from "@/components/RandomHeadcanonTool";
import { RANDOM_HEADCANON_PATH } from "@/lib/random-headcanon";
import { SITE_URL } from "@/lib/site";

const title = "Random Headcanon Generator";
const description = "Draw a free headcanon for one to four characters. Use your own names or leave them blank. No account, AI, or credits needed.";
const url = `${SITE_URL}${RANDOM_HEADCANON_PATH}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Headcanon Generator", type: "website" },
};

export default function RandomHeadcanonGeneratorPage() {
  return <>
    <Navigation />
    <main className="text-slate-900 dark:text-slate-100">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "WebApplication", name: title, description, url,
        applicationCategory: "EntertainmentApplication", operatingSystem: "Web",
        isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }} />
      <RandomHeadcanonTool />
      <section className="border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <h2 className="text-xl font-semibold">From a small detail to a scene</h2>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">Keep the part that makes you curious. Maybe someone recognizes the handwriting on a note, or knows which door a key opens. Decide what they do with that knowledge.</p>
          <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">These short prompts come from a fixed set of original templates. A name fills a role in the prompt; it does not look up the character or the original story.</p>
          <Link href="/guides/headcanon-generator-prompts" className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-indigo-700 hover:underline dark:text-indigo-300">See ideas for your next draft</Link>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
