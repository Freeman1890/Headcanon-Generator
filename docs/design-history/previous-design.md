> **历史归档，已停止生效。** 以下为 156aef4 时的原始记录，仅供追溯。文中审核状态和相对路径保留当时含义。现行要求见[根目录设计规范](../../DESIGN.md)。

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

## 全站设计意向版5

2026-12-16，本地首屏排版提案，待审核。以全站设计意向版4 的正式构建 0108965 为底稿，只在独立预览中调整首页生成器。保持 Nunito、浅网格、粉紫主色、薄荷绿示例、原有圆角与语言下拉。对照 [Notion 设计参考](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/notion/DESIGN.md)，读取于 2026-12-16，文件 SHA 为 7d306bd2713d24a35967310102d43e3585f0536a。采用简洁分隔、清晰标签和正文层级。保留本站品牌和圆角，舍弃参考的深色大横幅、负字距与专有字体。

- 桌面采用等宽两列、间距 24 px，内容、操作、说明共享行高。试用与购买或生成按钮同排，最低 50 px，手机 48 px。零积分显示单一购买按钮，保留单价、额度、一次购买和生成模型说明。支付与实际生成仍为两个动作。
- 采用上站的首页正文规范。首屏说明和示例正文桌面 17 px、手机 16 px，行高 1.6。表单标签和紧凑链接为 16 / 15 px，行高 1.5。辅助说明 14–15 px，行高 1.5。输入框保留 16 px，主按钮 18 / 17 px，示例区标题 22 / 19 px，这三组是本站适配值。
- Chrome 158 以 100% 预览，1254 × 800 的零积分状态原两按钮顶边相差 96.39 px，新版同为 588.09 px，宽高同为 517 × 50 px。卡片区域高度由 543 px 降至 431 px。390 px 使用单列。320、390、768、901、1024、1254、1440 px 交叉核对三种模拟账户、三种模式与更多选项开合共 126 组，页面未横向溢出，桌面操作对齐。两种视口验证了四语言下拉。首页其余区域的步骤、精选示例和 FAQ 展开内容当前为 14 px，另列为后续建议，不在此次首屏提案内。
- 本地预览以模拟账户展示，未连接支付或在线生成。已发布页面不变。详见 docs/homepage-design-versions.md。

## 全站设计意向版6

2026-12-16，基于全站设计意向版4（0108965）的独立审核预览。将全站设计意向版5的首屏排版延伸至首页下方各区、阅读页、创作工具、定价、帮助和现有多语言页面。保留原站 Nunito、右上角语言下拉、粉紫渐变和薄荷色示例。全部变动仅供本地审核。

- 区分阅读和操作密度。桌面与手机正文分别为 17 / 16 px，行高 1.6。卡片及紧凑表单 16 / 15 px，输入框 16 px，辅助信息 14–15 px，主按钮 18 / 17 px。使用场景与步骤、FAQ 回答、指南正文和隐私正文遵循同一阅读层级，保留长文窄栏。
- 桌面首页两栏同宽，试用与购买或生成占同一行。Chrome 1254 × 800 视口下三种模拟账户的两枚主按钮都为 517 × 50 px，顶边约 586 px。零积分展示购买，已有积分展示生成。价格页展示购买额度、每次结果和一组五条示例。场景工具在桌面展示同组五条预写示例，手机逐条看。
- 作品与收藏网格恰有四张卡片时桌面排成两行两列，手机单列。长工具链接可折行，费用示例编号不拆行。390 px 与 1254 px 实测语言下拉均有英语、西班牙语、葡萄牙语、印尼语。
- 图册和本地入口详见 docs/homepage-design-versions.md。原站业务、支付、积分与线上内容无改动。
