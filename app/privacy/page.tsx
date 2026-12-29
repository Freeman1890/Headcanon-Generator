import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Headcanon Generator Data Practices",
  description:
    "Read how Headcanon Generator handles analytics, generated prompts, share links, cookies, browser data, and third-party services, plus your privacy choices.",
  openGraph: {
    title: "Privacy Policy | Headcanon Generator Data Practices",
    description: "Read how Headcanon Generator handles analytics, generated prompts, share links, cookies, browser data, and third-party services, plus your privacy choices.",
    url: `${SITE_URL}/privacy`,
    type: "website",
    siteName: "Headcanon Generator",
    images: [`${SITE_URL}/web-app-manifest-512x512.png`],
  },
  twitter: { card: "summary", title: "Privacy Policy | Headcanon Generator Data Practices", description: "Read how Headcanon Generator handles analytics, generated prompts, share links, cookies, browser data, and third-party services, plus your privacy choices.", images: [`${SITE_URL}/web-app-manifest-512x512.png`] },
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <InfoPage
      title="Privacy policy"
      intro="This policy explains what Headcanon Generator handles when you visit the site or use the generator."
      updated="December 28, 2026"
      sections={[
        {
          title: "What the site does",
          paragraphs: [
            "Headcanon Generator is a creative writing tool. Public guides, examples, the worksheet, the OC question bank, and both random prompt tools can be used without an account. AI generation requires signing in and using purchased credits.",
          ],
        },
        {
          title: "Information you provide",
          paragraphs: [
            "When AI generation is enabled, the character names, fandom or setting, brief, and selected writing options you submit are sent to Kie to produce the result. This applies to headcanons, scene premises, fictional dialogue, and plot outlines. Please do not enter your name, email address, private messages, or other personal information into these fields.",
            "We store your email address, account sessions, orders, credit transactions, and AI generation requests and results so we can deliver purchases and recover interrupted requests. AI results are private unless you choose to share a link. Keep a copy of the AI results you want to retain; your account does not include a results library.",
          ],
        },
        {
          title: "Free tools and browser worksheets",
          paragraphs: [
            "The free worksheet keeps separate existing-character and OC notes in local storage in this browser. Writing or saving a worksheet does not send its contents to an AI provider or sync them to an account. If you move text into an AI tool, it is sent for processing only when you submit a generation request. Local copies remain until you clear the worksheet, remove its saved entry or clear site data. If browser storage is blocked, you can still use the sheet for the current visit and download a text copy.",
            "The OC question bank and trope randomizer select from curated content in your browser without an AI request. Copy and download controls export the text you choose. Optional analytics and ordinary hosting request data remain subject to the practices described below.",
            "The Random Headcanon Generator fills templates in your browser without sending the names or prompts you enter to our servers. When you save a random prompt, its text and names are kept in this browser only. They are not tied to your account. You can remove saved prompts, export a text copy, or clear them by deleting this site's browser data.",
          ],
        },
        {
          title: "Third-party services",
          items: [
            <span key="cloudflare">
              Cloudflare hosts and protects the site. It may process technical request data such as IP address, headers, and browser details. See the{" "}
              <a
                href="https://www.cloudflare.com/privacypolicy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                Cloudflare privacy policy
              </a>
              .
            </span>,
            <span key="analytics">
              After you allow analytics, Google Analytics 4 may process page views, browser or device information, and events such as using a generator, exporting a card, signing in, opening checkout and confirming a credit purchase. For links we publish, we may also measure which campaign, channel and card led to a visit. We use predefined campaign labels and strip query parameters from reported page and form addresses. Purchase events use an order reference, currency and amount. These events exclude your email, prompts and generated text. See Google&apos;s{" "}
              <a
                href="https://support.google.com/analytics/answer/6004245"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                Analytics privacy guidance
              </a>
              .
            </span>,
            <span key="pageview">
              With your permission, Pageview counts visits and shows how people find the site.
              It receives the page URL and referring address, if available. We skip loading
              Pageview on share pages and when the address has a query string.
            </span>,
            <span key="clarity">
              If you allow analytics, Microsoft Clarity may collect page visits, clicks,
              scrolling, and device or browser details to produce heatmaps and session
              recordings. The site tells Clarity to mask on-page text and form inputs
              and does not start Clarity on share pages or URLs with a query string.
              We do not use Clarity for advertising. See the{" "}
              <a
                href="https://www.microsoft.com/en-us/privacy/privacystatement"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                Microsoft Privacy Statement
              </a>
              .
            </span>,
            <span key="generation">
              Kie receives the names, setting, and writing instructions you submit and routes requests to the configured text model, currently DeepSeek. See the model provider&apos;s{" "}
              <a
                href="https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                privacy policy
              </a>{" "}
              for its data practices. Model availability may change; prompts are processed by Kie and the provider used for that request.
            </span>,
            <span key="payments">Waffo processes purchases and payment records. Card details are entered on its hosted checkout, not stored by this site. We also send submitted writing inputs and generated text to Waffo Prompt Sift for safety checks. We retain check identifiers, decisions, categories, and timestamps to handle failures and appeals; these records do not duplicate the text of your prompt.</span>,
            "Cloudflare Email Service uses your email address to deliver the sign-in code or link you request. If you choose Google sign-in, Google shares your verified email and basic profile with us. We use a hashed Google account identifier to find your Headcanon account on future visits.",
          ],
        },
        {
          title: "Cookies and advertising",
          paragraphs: [
            "My Headcanons stores saved ideas, character notes, collections and writing drafts in this browser. They are not synced to an account. Other users of this browser profile may see them. You can export or remove entries, or clear site data to erase local copies. Saving an idea does not publish it. If you submit a custom AI request, the included text and character rules are processed by our generation services.",
            "An essential session cookie keeps you signed in. Session storage remembers the names and setting you entered, including when you return from checkout, and an unfinished request so checking it does not create another charge. This data stays in the current browser session. Google Analytics, Microsoft Clarity and Pageview only load after you choose Allow analytics. Google Analytics and Microsoft Clarity may then use analytics cookies. If you decline, none of these services load. Clear this site's browser data to choose again.",
            <span key="ads">
              The site loads the Google AdSense script to verify the site with Google. When your browser requests the script, Google receives connection information such as your IP address. This request is separate from your analytics choice. If the site starts showing ads, Google and its ad partners may place or read cookies or use web beacons, IP addresses, and similar identifiers to deliver ads, measure performance, and prevent fraud. Before serving ads where consent is required, we will ask for that consent and identify the relevant ad partners. See the{" "}
              <a
                href="https://support.google.com/adsense/answer/7549925"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                AdSense cookie guidance
              </a>
              .
            </span>,
          ],
        },
        {
          title: "Personalized advertising and opt-out choices",
          paragraphs: [
            <span key="iba">
              When Google AdSense serves ads on this site, Google and third-party vendors may use cookies or similar identifiers to show ads based on your prior visits to this site or other websites. You can manage or opt out of personalized advertising at any time through{" "}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                Google Ads Settings
              </a>
              , or opt out of third-party vendor cookies for personalized advertising at{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                www.aboutads.info/choices
              </a>
              . To learn how Google uses information from sites that use its services, read{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                How Google uses information from sites or apps that use our services
              </a>
              .
            </span>,
          ],
        },
        {
          title: "Children's privacy",
          paragraphs: [
            "Headcanon Generator is a general-audience creative writing resource intended for teen and adult writers (13 years of age and older, or the minimum digital consent age in your jurisdiction). We do not direct this site to children under 13 and do not knowingly collect personal information from children. If you believe a child has submitted personal information through this site, contact us and we will remove it promptly.",
          ],
        },
        {
          title: "Share links",
          paragraphs: [
            "New share links keep the generated text in the URL fragment after the # symbol. Browsers do not send that fragment to the server in an HTTP request, but anyone who receives the link can read it. Do not use the generator for private or sensitive material.",
          ],
        },
        {
          title: "Your choices and privacy requests",
          paragraphs: [
            <span key="requests">
              You can decline analytics, control cookies in your browser, and contact the site through the{" "}
              <Link href="/contact" className="text-indigo-600 underline dark:text-indigo-400">
                Contact page
              </Link>
              . You can request access to, correction of, or deletion of your account information. We may retain records needed for payments, fraud prevention, disputes, and legal obligations. Do not post personal information in a public issue.
            </span>,
          ],
        },
        {
          title: "Changes to this policy",
          paragraphs: [
            "The policy may change when the site adds a new service, analytics tool, or advertising product. The date at the top of this page shows when the text was last updated.",
          ],
        },
      ]}
    />
  );
}
