# Headcanon paid feature integration

Version: 付费接入预览1. Prepared 2026-10-24.

Keep STYLE_GUIDE.md and the existing white/slate surfaces, indigo actions,
system font, logo, navigation, generator and result cards. No redesign.

Reference actually read: VoltAgent/awesome-design-md,
design-md/notion/DESIGN.md, retrieved 2026-10-24. Adopt only flat reading
surfaces, clear headings, visible labels, 44px targets and restrained dividers.
Reject its branding, font, negative letter spacing, decorative hero, multi-tier
pricing and nested cards. New dialogs use 8px radius and zero letter spacing.

Only necessary additions: sign-in dialog, credit balance, one purchase action,
generation mode and second-character input, and actionable error states.
Paid results reuse the existing cards. Static examples remain public.

Preview title and version bar: 付费接入预览1, enabled only by PAID_REVIEW=1.
Previous content preview remains in the original worktree, outside this release.
Actual verification is recorded in docs/paid-feature.md after checks.

## Keyword content review

Version: 关键词内页预览1. Prepared 2026-10-24, local only.
Reference re-read: https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/notion/DESIGN.md
on 2026-10-24. Retain the existing light surfaces, indigo actions and system
font. Adopt readable body leading, restrained separators and 44px labeled
controls. Reject the reference's brand colors, negative letter spacing, large
marketing hero, 12px cards, proprietary assets and pricing tiers.

Reuse the existing fandom page layout for three original writing collections.
Use 8px repeated example cards and zero letter spacing in new elements. Keep
the generator's three main modes and purchase path unchanged. Put optional
relationship, tone and scene choices in a native disclosure below the inputs.
No artwork, logo or font replacement. Fictional examples are labeled as such;
source links verify the franchise context, not the invented habits.

KEYWORD_REVIEW=1 enables the matching title, local-only version bar and noindex.
Keep the preceding 付费接入预览1 directory unchanged. Record browser checks and
candidate onpage results in docs/keyword-content-review.md.

## 关键词内页预览2

Local-only continuation, 2026-10-24. Keep 关键词内页预览1 unchanged in its own
directory. CONTENT_REVIEW=1 enables this version's title, bar and noindex.
Reuse the same Notion reference already read in this task context and the
existing STYLE_GUIDE. Six utility-first pages use flat sections, native
selects, 44px targets, 8px-or-smaller controls, system fonts, slate text and
indigo actions. Put the working tool before supporting prose, not inside a
marketing hero. Add no logo, theme, decorative illustration or pricing tier.
Use original curated questions/tropes and an editable worksheet; label them
free and finite. AI scenario/dialogue/plot tools reuse existing Kie billing,
but display distinct results and honest limits. No production release here.

## 深度内容预览1

Local review only, 2026-10-30. Re-read the Notion DESIGN.md reference from
awesome-design-md on this date. Retain the current system font, slate text,
white reading surfaces and indigo links. Adopt flat reading sections, thin
dividers, explicit table headers and 44px action targets. Reject the reference's
brand assets, marketing composition, negative tracking and nested cards.

Worked examples use definition lists and short scene excerpts. Comparison
tables carry captions and row headers. Input recipes reuse the existing
copy control and query-prefill parser; loading an example never generates
or purchases anything. Preserve all preceding preview directories.
DEEP_CONTENT_REVIEW=1 supplies the title, version bar, noindex and isolated
development cache. Production metadata remains unchanged unless the page's
actual content has changed. No payment or model configuration is modified.

## 登录意向版1

Approved visual reference: `../headcanon-login-review/login-overview.png`
and `login-states.png`. The existing site's system font, white dialog,
indigo action, 384px desktop width, 44px controls, 8px radius, and current
navigation define the implementation. The Notion reference
(`VoltAgent/awesome-design-md/design-md/notion/DESIGN.md`, read 2026-11-26)
informed visible labels and flat dividers. Its brand colors, fonts, and
marketing layout were excluded. The Google logo is from Google's published
brand asset pack and sits inside the approved outlined button.

The dialog scrolls on short viewports. OTP feedback appears below the code
input. The email-link confirmation page uses the same type, radius, and primary
button. Chrome review covered desktop, 390px, and 320px widths.

## 随机 Headcanon 意向版2

The local implementation follows `../headcanon-random-preview-2.png` for
the four review states and `../headcanon-random-preview-1.png` for the
desktop and mobile layout. It keeps the current navigation, pale grid,
indigo action, 8px controls and one-column result flow. The cast selector
switches between one to four names, with readable defaults for blank fields.

Draws use local authored templates; rerolls skip the previous template.
Saved random ideas stay in this browser and can be removed or exported.
The existing guide's canon-boundary example only loads the AI form.
No generation, payment, or account backend was changed.

Run the review route with `RANDOM_HEADCANON_REVIEW=1` in development.
It applies the review title and bar, disables analytics and indexing, and
uses a separate build directory. This is not a production release.
