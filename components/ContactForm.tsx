"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

const SUPPORT_EMAIL = "ljt463015573+headcanon@gmail.com";

const TOPICS = [
  "Editorial correction or fandom detail",
  "Bug report or display issue",
  "Billing or credit pack question",
  "Privacy or content removal request",
  "General feedback",
] as const;

export function ContactForm() {
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [pageUrl, setPageUrl] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const subject = `[Headcanon Generator] ${topic}`;
  const formattedBody = [
    `Topic: ${topic}`,
    pageUrl.trim() ? `Page URL: ${pageUrl.trim()}` : null,
    "",
    message.trim() || "(Describe your question, correction, or issue here.)",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBody)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`To: ${SUPPORT_EMAIL}\nSubject: ${subject}\n\n${formattedBody}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 id="contact-form-heading" className="text-xl font-semibold text-slate-900 dark:text-slate-50">
        Draft a support or editorial message
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        Prepare a structured message below and open it in your email app or copy it to send manually. Nothing typed here is stored on our servers.
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {TOPICS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-page-url" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Relevant page URL (optional)
          </label>
          <input
            id="contact-page-url"
            type="url"
            value={pageUrl}
            onChange={(event) => setPageUrl(event.target.value)}
            placeholder="https://headcanongenerator.run/..."
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Share the detail you want fixed, the issue you ran into, or your order reference for billing questions."
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in email app
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Copied message
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy formatted message
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
