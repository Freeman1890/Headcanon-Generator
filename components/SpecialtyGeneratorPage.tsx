import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navigation } from "@/components/Navigation";
import { SpecialtyGeneratorTool } from "@/components/SpecialtyGeneratorTool";
import { findSpecialtyGenerator } from "@/lib/specialty-generators";
import { getLocaleAlternates } from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

export function specialtyGeneratorMetadata(slug: string): Metadata {
  const config = findSpecialtyGenerator(slug);
  const url = `${SITE_URL}${config.path}`;
  const languages = getLocaleAlternates(config.path);
  return {
    title: config.metaTitle,
    description: config.metaDescription,
    alternates: {
      canonical: url,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title: config.metaTitle,
      description: config.metaDescription,
      url,
      siteName: "Headcanon Generator",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/web-app-manifest-512x512.png`,
          width: 512,
          height: 512,
          alt: config.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: config.metaTitle,
      description: config.metaDescription,
      images: [`${SITE_URL}/web-app-manifest-512x512.png`],
    },
  };
}

export function SpecialtyGeneratorPage({ slug }: { slug: string }) {
  const config = findSpecialtyGenerator(slug);
  const url = `${SITE_URL}${config.path}`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: config.title,
      description: config.metaDescription,
      url,
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Web",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        url,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: config.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: config.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  const previewExamples = config.prompts.slice(0, 6);

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <JsonLd data={schemas} />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-indigo-600 hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span>{config.title}</span>
          </nav>

          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              {config.eyebrow}
            </p>
            <h1 className="mt-2 break-words text-3xl font-bold leading-tight sm:text-4xl">
              {config.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {config.intro}
            </p>
          </div>

          <SpecialtyGeneratorTool config={config} />
        </div>

        <section className="border-y border-slate-200 bg-slate-50/70 py-12 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-semibold">Sample {config.title.toLowerCase()} prompts</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Original writing starters you can adapt directly or customize with names above:
            </p>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {previewExamples.map((item) => (
                <li key={item.id}>
                  {item.label ? <strong className="font-semibold">{item.label}: </strong> : null}
                  {item.template.replaceAll("{1}", "Character A").replaceAll("{2}", "Character B")}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
          {config.guideSections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <section className="border-t border-slate-200 py-12 dark:border-slate-800">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold">Frequently asked questions</h2>
            <div className="mt-6 divide-y divide-slate-200 dark:divide-slate-800">
              {config.faqs.map((faq) => (
                <details key={faq.q} className="py-4" open>
                  <summary className="min-h-11 cursor-pointer py-2 font-medium">
                    {faq.q}
                  </summary>
                  <p className="pb-2 pt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 py-10 dark:border-slate-800">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-semibold">Explore more free &amp; AI generators</h2>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {config.relatedPaths.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-11 items-center gap-1.5 text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              ))}
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-1.5 text-indigo-600 hover:underline dark:text-indigo-400"
              >
                AI Headcanon Generator
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
