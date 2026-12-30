import { GeneratePage } from "@/components/GeneratePage";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { FAQ_ITEMS } from "@/components/SeoSection";
import { getLocaleAlternates } from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

const HOME_TITLE =
  process.env.READING_REVIEW === "1" ? "全站设计意向版4 | Headcanon Generator" :
  process.env.DEEP_CONTENT_REVIEW === "1"
    ? "深度内容预览1 | Headcanon Generator"
    : process.env.GEO_REVIEW === "2"
      ? "内容质量优化预览2 | Headcanon Generator"
      : process.env.GEO_REVIEW === "1"
        ? "内容质量优化预览1 | Headcanon Generator"
        : process.env.CONTENT_REVIEW === "1"
          ? "关键词内页预览2 | Headcanon Generator"
          : process.env.KEYWORD_REVIEW === "1"
            ? "关键词内页预览1 | Headcanon Generator"
            : process.env.PAID_REVIEW === "1"
              ? "付费接入预览1 | Headcanon Generator"
              : "Headcanon Generator: Character, Ship & OC Ideas + Free Tools";

const HOME_DESCRIPTION =
  "Use this free headcanon generator for instant character, ship, and OC templates, or get custom AI ideas with pay-as-you-go credits. No subscription.";
const APP_DESCRIPTION =
  "Generate character, ship, and OC headcanons for fanfiction and roleplay. Use free instant generators or custom AI five-idea batches with no subscription.";

export const metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: getLocaleAlternates("/"),
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: "Headcanon Generator",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/web-app-manifest-512x512.png`,
        width: 512,
        height: 512,
        alt: "Headcanon Generator character, ship, and OC prompt tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [`${SITE_URL}/web-app-manifest-512x512.png`],
  },
};

export default function Home() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Headcanon Generator",
      url: `${SITE_URL}/`,
      applicationCategory: "EntertainmentApplication",
      featureList: ["Free template-based instant ideas", "Five custom ideas per credit with DeepSeek V4.1 Flash"],
      operatingSystem: "Web",
      description: APP_DESCRIPTION,
      offers: [
        {
          "@type": "Offer",
          name: "Free instant template headcanon and OC generators",
          price: "0",
          priceCurrency: "USD",
          url: `${SITE_URL}/random-headcanon-generator`,
        },
        {
          "@type": "Offer",
          name: "100 AI headcanon generation credits (one-time, no expiry)",
          price: "9.90",
          priceCurrency: "USD",
          url: `${SITE_URL}/#generator`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Headcanon Generator",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/web-app-manifest-512x512.png`,
      sameAs: ["https://github.com/Freeman1890/Headcanon-Generator"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <GeneratePage />
      <Footer />
    </>
  );
}
