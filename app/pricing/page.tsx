import { ArrowRight, Layers } from "lucide-react";
import { PackButton } from "@/components/AccountProvider";
import { gojoExamples } from "@/lib/preview-examples";
import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing | Headcanon Generator Credits",
  description:
    "One payment of US$9.90 buys 100 nonexpiring credits. Each credit generates five writing ideas. No subscription or automatic renewal.",
  openGraph: {
    title: "Pricing | Headcanon Generator Credits",
    description:
      "One payment of US$9.90 buys 100 nonexpiring credits. Each credit generates five writing ideas. No subscription or automatic renewal.",
    url: `${SITE_URL}/pricing`,
    type: "website",
    siteName: "Headcanon Generator",
    images: [`${SITE_URL}/web-app-manifest-512x512.png`],
  },
  twitter: {
    card: "summary",
    title: "Pricing | Headcanon Generator Credits",
    description:
      "One payment of US$9.90 buys 100 nonexpiring credits. Each credit generates five writing ideas. No subscription or automatic renewal.",
    images: [`${SITE_URL}/web-app-manifest-512x512.png`],
  },
  alternates: { canonical: `${SITE_URL}/pricing` },
};

export default function PricingPage() {
  return (
    <InfoPage
      title="100 credits for $9.90"
      intro="Pay once. No subscription. Credits never expire."
      feature={
        <div className="price-grid">
          <section className="price-card">
            <div className="example-head">
              <Layers size={32} />
              <h2>What you get</h2>
            </div>
            <ul className="pack-metrics">
              <li>1 credit = 5 English results</li>
              <li>100 successful batches</li>
              <li>500 results in total</li>
            </ul>
            <p>Choose one type per batch.</p>
            <p className="pack-types">Headcanons · Scenes · Dialogue · Plots</p>
            <PackButton />
            <p className="price-note">Failed requests don’t cost credits.</p>
            <Link href="/#generator" className="price-link">
              Try 2 free ideas <ArrowRight size={19} />
            </Link>
          </section>
          <section className="price-card">
            <div className="example-head">
              <h2>Preview one batch</h2>
              <span className="sample-label custom">5 sample headcanons</span>
            </div>
            <p>Gojo Satoru · Comfort a student after an exam</p>
            <ol className="batch-list">
              {gojoExamples.map((line, i) => (
                <li key={line}>
                  <span>0{i + 1}</span>
                  {line}
                </li>
              ))}
            </ol>
            <div className="price-disclosure">
              <span>Illustrative examples · AI output in English</span>
              <span>DeepSeek V4.1 Flash</span>
            </div>
          </section>
        </div>
      }
      updated="December 13, 2026"
      sections={[
        {
          title: "What the credit pack includes",
          items: [
            "100 credits for US$9.90, added to your signed-in account after payment is confirmed. No subscription, automatic renewal, or expiry date.",
            "One credit per successful batch of five results: headcanons, scene premises, fictional dialogue snippets, or compact plot outlines.",
            "100 successful batches, or 500 individual results, if you use the full pack.",
            "No extra credit charge for copying a result or checking an unfinished request. A new batch costs another credit.",
            "Failed or interrupted requests do not consume a credit.",
          ],
        },
        {
          title: "Buying credits",
          paragraphs: [
            "Sign in, then choose the $9.90 / 100 pack in the account menu or select Buy 100 credits in the generator. The pack is a one-time purchase, not a subscription.",
            "Waffo hosts checkout and shows any applicable taxes before payment. Credits are added after payment is confirmed. We do not store your card details.",
            <span key="generator">
              Visit the{" "}
              <Link href="/#generator" className="text-indigo-600 underline dark:text-indigo-400">
                generator
              </Link>{" "}
              to sign in, buy credits, or use your existing balance.
            </span>,
          ],
        },
        {
          title: "Free tools",
          paragraphs: [
            "Guides, examples, the character worksheet, curated OC questions, and the trope randomizer are free. You do not need a credit pack to use them.",
          ],
        },
        {
          title: "Payment help and refunds",
          paragraphs: [
            "For a missing credit pack, duplicate charge, or refund request, email ljt463015573+headcanon@gmail.com with your account email and order reference. Do not send card details. We check the payment record and credit usage before resolving the request. Confirmed refunds remove the associated unused credits. Your applicable consumer rights are not excluded.",
            <span key="policies">
              Read the{" "}
              <Link href="/terms" className="text-indigo-600 underline dark:text-indigo-400">
                Terms of use
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-indigo-600 underline dark:text-indigo-400">
                Privacy policy
              </Link>{" "}
              before purchasing.
            </span>,
          ],
        },
      ]}
    />
  );
}
