import type { Metadata } from "next";
import { Analytics } from "@/components/Analytics";
import { AccountProvider } from "@/components/AccountProvider";
import { CLARITY_BOOTSTRAP } from "@/lib/clarity";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const loginReview = process.env.NODE_ENV === "development" && process.env.LOGIN_REVIEW === "1";
const randomReview = process.env.NODE_ENV === "development" && process.env.RANDOM_HEADCANON_REVIEW === "1";
const longTailReview = process.env.NODE_ENV === "development" && process.env.GSC_LONG_TAIL_REVIEW === "1";
const reviewName = longTailReview ? "长尾内容优化意向版3" : randomReview ? "随机 Headcanon 意向版2" : loginReview ? "登录意向版1" : process.env.DEEP_CONTENT_REVIEW === "1" ? "深度内容预览1" : process.env.GEO_REVIEW === "2" ? "内容质量优化预览2" : process.env.GEO_REVIEW === "1" ? "内容质量优化预览1" : process.env.CONTENT_REVIEW === "1" ? "关键词内页预览2" : process.env.KEYWORD_REVIEW === "1" ? "关键词内页预览1" : process.env.PAID_REVIEW === "1" ? "付费接入预览1" : null;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: reviewName ? { default: `${reviewName} | Headcanon Generator`, template: `${reviewName} | %s` } : "Headcanon Generator for Fanfiction and Roleplay Ideas",
  ...(reviewName ? { robots: { index: false, follow: false } } : {}),
  description:
    "Use this headcanon generator to turn a character and fandom into a fan idea for fanfiction, roleplay, writing prompts, scene notes, and quick story starts.",
  alternates: {
    canonical: "/",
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
    title: "Headcanon Generator for Fanfiction and Roleplay Ideas",
    description:
      "Use this headcanon generator to turn a character and fandom into a fan idea for fanfiction, roleplay, writing prompts, scene notes, and quick story starts.",
    url: SITE_URL,
    siteName: "Headcanon Generator",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {!reviewName && (
          <script
            id="headcanon-clarity-bootstrap"
            dangerouslySetInnerHTML={{ __html: CLARITY_BOOTSTRAP }}
          />
        )}
      </head>
      <body className="antialiased" data-clarity-mask="true">
        {reviewName && <div lang="zh-CN" className="border-b border-indigo-200 bg-indigo-50 px-4 py-2 text-center text-sm text-indigo-800">
          {reviewName} · 本地预览{loginReview && <> · <a className="underline" href="/api/review-inbox" target="_blank" rel="noreferrer">测试收件箱</a></>}
        </div>}
        <AccountProvider>{children}</AccountProvider>
        {!loginReview && !randomReview && !longTailReview && <Analytics />}
      </body>
    </html>
  );
}
