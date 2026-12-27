import type { Metadata } from "next";
import { Analytics } from "@/components/Analytics";
import { AccountProvider } from "@/components/AccountProvider";
import { CLARITY_BOOTSTRAP } from "@/lib/clarity";
import { PAGEVIEW_BOOTSTRAP } from "@/lib/pageview";
import { SITE_URL } from "@/lib/site";
import { SiteDocument } from "@/components/SiteDocument";
import "./globals.css";
import "./reading.css";
import "./design.css";
import "./site-layout.css";

const loginReview = process.env.NODE_ENV === "development" && process.env.LOGIN_REVIEW === "1";
const randomReview = process.env.NODE_ENV === "development" && process.env.RANDOM_HEADCANON_REVIEW === "1";
const longTailReview = process.env.NODE_ENV === "development" && process.env.GSC_LONG_TAIL_REVIEW === "1";
const readingReview = process.env.READING_REVIEW === "1";
const reviewName = readingReview ? "全站设计意向版4" : longTailReview ? "长尾内容优化意向版3" : randomReview ? "随机 Headcanon 意向版2" : loginReview ? "登录意向版1" : process.env.DEEP_CONTENT_REVIEW === "1" ? "深度内容预览1" : process.env.GEO_REVIEW === "2" ? "内容质量优化预览2" : process.env.GEO_REVIEW === "1" ? "内容质量优化预览1" : process.env.CONTENT_REVIEW === "1" ? "关键词内页预览2" : process.env.KEYWORD_REVIEW === "1" ? "关键词内页预览1" : process.env.PAID_REVIEW === "1" ? "付费接入预览1" : null;

const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/web-app-manifest-512x512.png`,
  width: 512,
  height: 512,
  alt: "Headcanon Generator character, ship, and OC prompt tool",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: reviewName ? { default: `${reviewName} | Headcanon Generator`, template: `${reviewName} | %s` } : "Headcanon Generator: Character, Ship & OC Ideas + Free Tools",
  ...(reviewName ? { robots: { index: false, follow: false } } : {}),
  description:
    "Generate character, ship, and OC headcanons for fanfiction and roleplay. Use free instant generators or custom AI five-idea batches with no subscription.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "256x256", type: "image/x-icon" },
      { url: "/icon0.svg", type: "image/svg+xml" },
      { url: "/icon1.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Headcanon Generator: Character, Ship & OC Ideas + Free Tools",
    description:
      "Generate character, ship, and OC headcanons for fanfiction and roleplay. Use free instant generators or custom AI five-idea batches with no subscription.",
    url: `${SITE_URL}/`,
    siteName: "Headcanon Generator",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Headcanon Generator: Character, Ship & OC Ideas + Free Tools",
    description:
      "Generate character, ship, and OC headcanons for fanfiction and roleplay. Use free instant generators or custom AI five-idea batches with no subscription.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SiteDocument>
      <head>
        <link rel="preload" href="/fonts/nunito-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {process.env.NODE_ENV === "production" && !reviewName && (
          <script id="headcanon-pageview-bootstrap" dangerouslySetInnerHTML={{ __html: PAGEVIEW_BOOTSTRAP }} />
        )}
        {process.env.NODE_ENV === "production" && !reviewName && (
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1667029295017290"
            crossOrigin="anonymous"
          />
        )}
        {!reviewName && (
          <script
            id="headcanon-clarity-bootstrap"
            dangerouslySetInnerHTML={{ __html: CLARITY_BOOTSTRAP }}
          />
        )}
      </head>
      <body data-reading-review={readingReview?"true":undefined} className="antialiased headcanon-site" data-clarity-mask="true">
        {reviewName && <div lang="zh-CN" className="review-strip border-b border-indigo-200 bg-indigo-50 px-4 py-2 text-center text-sm text-indigo-800">
          {reviewName} · 本地预览{readingReview && " · 免费工具可用，登录、支付和在线 AI 已关闭"}{loginReview && <> · <a className="underline" href="/api/review-inbox" target="_blank" rel="noreferrer">测试收件箱</a></>}
        </div>}
        <AccountProvider>{children}</AccountProvider>
        {!readingReview && !loginReview && !randomReview && !longTailReview && <Analytics />}
      </body>
    </SiteDocument>
  );
}
