import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LocaleFooter } from "@/components/LocaleFooter";
import { JsonLd } from "@/components/JsonLd";
import { LocaleGeneratorTool } from "@/components/LocaleGeneratorTool";
import { Navigation } from "@/components/Navigation";
import {
  getLocaleAlternates,
  getLocaleBundle,
  getLocalePath,
  getLocaleTool,
  LOCALIZED_TOOL_SLUGS,
  type LocalizedToolSlug,
  type SupportedLocale,
} from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

export function buildLocaleHomeMetadata(locale: SupportedLocale): Metadata {
  const bundle = getLocaleBundle(locale);
  const url = `${SITE_URL}${getLocalePath(locale)}`;
  return {
    title: bundle.home.metaTitle,
    description: bundle.home.metaDescription,
    alternates: {
      canonical: url,
      languages: getLocaleAlternates("/"),
    },
    openGraph: {
      title: bundle.home.metaTitle,
      description: bundle.home.metaDescription,
      url,
      siteName: "Headcanon Generator",
      locale: bundle.ui.langTag,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/web-app-manifest-512x512.png`,
          width: 512,
          height: 512,
          alt: bundle.home.h1,
        },
      ],
    },
  };
}

export function buildLocaleToolMetadata(
  locale: SupportedLocale,
  slug: LocalizedToolSlug
): Metadata {
  const bundle = getLocaleBundle(locale);
  const tool = getLocaleTool(locale, slug);
  const url = `${SITE_URL}${getLocalePath(locale, slug)}`;
  return {
    title: tool.metaTitle,
    description: tool.metaDescription,
    alternates: {
      canonical: url,
      languages: getLocaleAlternates(`/${slug}`),
    },
    openGraph: {
      title: tool.metaTitle,
      description: tool.metaDescription,
      url,
      siteName: "Headcanon Generator",
      locale: bundle.ui.langTag,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/web-app-manifest-512x512.png`,
          width: 512,
          height: 512,
          alt: tool.title,
        },
      ],
    },
  };
}

export function LocaleHomePage({ locale }: { locale: SupportedLocale }) {
  const bundle = getLocaleBundle(locale);
  const url = `${SITE_URL}${getLocalePath(locale)}`;
  const toolList = LOCALIZED_TOOL_SLUGS.map((slug) => bundle.tools[slug]);

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: bundle.home.h1,
      description: bundle.home.metaDescription,
      url,
      inLanguage: bundle.ui.langTag,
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
        { "@type": "ListItem", position: 1, name: "Headcanon Generator", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: bundle.ui.nativeName, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: bundle.home.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <>
      <Navigation />
      <main lang={bundle.ui.langTag} className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <JsonLd data={schemas} />

        <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              {bundle.home.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
              {bundle.home.h1}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              {bundle.home.intro}
            </p>
          </div>
        </section>

        <LocaleGeneratorTool
          ui={bundle.ui}
          heading={bundle.home.generatorHeading}
          subheading={bundle.home.generatorSubheading}
          initialMode="character"
          allowModeSwitch
          promptsByMode={bundle.home.prompts}
        />

        <section id="tools" className="scroll-mt-20 border-b border-slate-200 py-14 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {bundle.ui.toolsSectionTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              {bundle.ui.toolsSectionSubtitle}
            </p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {toolList.map((tool) => (
                <article
                  key={tool.slug}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-5 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-indigo-700"
                >
                  <div>
                    <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {tool.eyebrow}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-50">
                      <Link prefetch={false} href={getLocalePath(locale, tool.slug)} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                        {tool.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {tool.intro}
                    </p>
                  </div>
                  <Link prefetch={false}
                    href={getLocalePath(locale, tool.slug)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {tool.title}
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 py-14 dark:border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 md:grid-cols-3">
              {bundle.home.guideSections.map((section) => (
                <article key={section.title} className="border-t border-slate-200 pt-5 dark:border-slate-800">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {section.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {bundle.ui.faqSectionTitle}
            </h2>
            <div className="mt-6 space-y-6">
              {bundle.home.faqs.map((faq) => (
                <section key={faq.q} className="border-b border-slate-200 pb-5 dark:border-slate-800">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-50">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {faq.a}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <LocaleFooter locale={locale} />
    </>
  );
}

export function LocaleToolPage({
  locale,
  slug,
}: {
  locale: SupportedLocale;
  slug: LocalizedToolSlug;
}) {
  const bundle = getLocaleBundle(locale);
  const tool = getLocaleTool(locale, slug);
  const homeUrl = `${SITE_URL}${getLocalePath(locale)}`;
  const url = `${SITE_URL}${getLocalePath(locale, slug)}`;
  const otherTools = LOCALIZED_TOOL_SLUGS.filter((item) => item !== slug).map(
    (item) => bundle.tools[item]
  );

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tool.title,
      description: tool.metaDescription,
      url,
      inLanguage: bundle.ui.langTag,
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
        { "@type": "ListItem", position: 1, name: bundle.ui.homeLabel, item: homeUrl },
        { "@type": "ListItem", position: 2, name: tool.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: tool.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <>
      <Navigation />
      <main lang={bundle.ui.langTag} className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <JsonLd data={schemas} />

        <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <nav className="mb-5 text-sm text-slate-500" aria-label="Breadcrumb">
              <Link prefetch={false} href={getLocalePath(locale)} className="hover:text-indigo-600 hover:underline">
                {bundle.ui.homeLabel}
              </Link>
              <span aria-hidden="true"> / </span>
              <span>{tool.title}</span>
            </nav>
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              {tool.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
              {tool.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {tool.intro}
            </p>
          </div>
        </section>

        <LocaleGeneratorTool
          ui={bundle.ui}
          heading={tool.title}
          subheading={tool.eyebrow}
          initialMode={tool.mode}
          fixedPrompts={tool.prompts}
        />

        <section className="border-b border-slate-200 py-14 dark:border-slate-800">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {bundle.ui.tipsSectionTitle}
            </h2>
            <div className="mt-7 grid gap-8 md:grid-cols-2">
              {tool.tips.map((tip) => (
                <article key={tip.title} className="border-t border-slate-200 pt-5 dark:border-slate-800">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-50">{tip.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {tip.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {bundle.ui.sceneGuide && (
          <section className="border-b border-slate-200 bg-slate-50/70 py-14 dark:border-slate-800 dark:bg-slate-900/40">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                {bundle.ui.sceneGuide.heading}
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {bundle.ui.sceneGuide.intro}
              </p>
              <div className="mt-7 grid gap-6 md:grid-cols-2">
                {bundle.ui.sceneGuide.steps.map((step) => (
                  <article key={step.title} className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-50">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {step.body}
                    </p>
                  </article>
                ))}
              </div>
              <div className="mt-8 rounded-xl border border-indigo-200/70 bg-indigo-50/60 p-5 dark:border-indigo-900/60 dark:bg-indigo-950/30">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                  {bundle.ui.sceneGuide.canonNoteTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {bundle.ui.sceneGuide.canonNoteBody}
                </p>
              </div>
            </div>
          </section>
        )}

        <section id="faq" className="scroll-mt-20 border-b border-slate-200 py-14 dark:border-slate-800">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {bundle.ui.faqSectionTitle}
            </h2>
            <div className="mt-6 space-y-6">
              {tool.faqs.map((faq) => (
                <section key={faq.q} className="border-b border-slate-200 pb-5 dark:border-slate-800">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-50">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {faq.a}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
              {bundle.ui.moreToolsTitle}
            </h2>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {otherTools.map((item) => (
                <Link prefetch={false}
                  key={item.slug}
                  href={getLocalePath(locale, item.slug)}
                  className="inline-flex items-center gap-1.5 font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {item.title}
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              ))}
              <Link
                href={`/${slug}`}
                className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-indigo-600 hover:underline dark:text-slate-400"
              >
                {bundle.ui.englishVersionLabel}
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <LocaleFooter locale={locale} slug={slug} />
    </>
  );
}
