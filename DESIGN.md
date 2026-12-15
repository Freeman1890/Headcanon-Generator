# Headcanon Generator 现行设计规范

**全站设计意向版6 · 已上线**　2026-12-16 01:01（北京时间）
[正式站](https://headcanongenerator.run/) · [GitHub main 代码基线 156aef4](https://github.com/Freeman1890/Headcanon-Generator/commit/156aef4fe8ae1cbc44e0a372e4f02d88aedb6939) · [Pages 部署成功](https://github.com/Freeman1890/Headcanon-Generator/runs/152729620853)

本文件是整站唯一现行设计依据。用户最新明确要求优先。新内页、语言、工具、弹窗沿用对应角色和组件。只调整字体族时保留字号、字重、字距、行高和布局，只调整字重时保留其余属性。发生冲突时保留已批准的目标，标明实现差异和影响范围。

## 使用场景与组件

- 首页让读者先看到免费模板与按故事规则生成的差异，保留五条预写示例和模型披露。桌面输入与预览两栏等宽，常规间距 24 px。901–1100 px 时缩至 16 px。左右主操作顶边、宽和高的差值各不超过 1 CSS px，说明文字独占下一行。
- 未登录时说明需要登录。零积分且可购买时，右侧只展示购买操作。已有积分时展示生成操作和成功后的余额。待确认请求优先查询原请求，暂停购买或发生错误时提示必须可读。左侧始终保留免费试用。首页和关系页共享这组操作。
- 900 px 及以下，生成器改用单列，示例在表单之前。浮动预览避开输入区域和键盘。右上角语言入口用下拉框，窄屏保留，长译文允许换行。
- 作品与收藏的四张卡片在宽屏按 2 × 2 排列，手机单列。阅读与指南采用窄正文栏。创作工具桌面可看一组五条示例，移动端逐条切换。价格页分别展示购买总量和一次生成的五条结果。金额、额度与模型从实际产品配置核实，不能照抄历史样稿。
- 颜色、字库与基础组件见 [design.css](app/design.css)，全站用途、尺寸、断点和局部例外见 [site-layout.css](app/site-layout.css)，阅读组件见 [reading.css](app/reading.css)。保留白底、浅网格、粉紫渐变标题、蓝紫主按钮、薄荷绿免费示例与淡紫定制示例。新页面复用 `--ink`、`--dim`、`--splash`、`--button`、`--mint`、`--stroke` 等变量。卡片圆角常规 17 px、手机 15 px，主操作 10 px。保留可见焦点与键盘操作。

## 排版

使用项目本地 Nunito 可变字库，缺字回退到 ui-rounded、系统无衬线字体。下表按桌面 / 手机列出，不从旧的系统字体规范继承。机器验收配置在本页下方，与本表同时维护。

| 用途 | 桌面 / 手机字号 | 规则 |
|---|---|---|
| 正文、首屏说明、步骤、展开的 FAQ、文章与角色阅读 | 17 / 16 px | 行高 1.6，正文通常 400。对应 --copy 和 --reading |
| 紧凑卡片、表格、表单标签 | 16 / 15 px | 行高 1.5，长卡片可至 1.55。对应 --compact 和 --dense |
| 说明、余额、模型、页脚 | 14–15 px | 操作说明 14 px，行高 1.5–1.55 |
| 生成器输入文字 | 16 / 16 px | 字重 600 |
| 首页、关系页并列主按钮 | 18 / 17 px | 字重 800，行高 1.3，最小高度 50 / 48 px |
| 价格卡购买、创作工具与本地化紧凑操作 | 16 / 15 px | 现行紧凑按钮字重 800，高度至少 50 / 48 px |
| 首屏主标题 | 桌面 42–66 px，≤620 px 时 35–48 px | 字重 900，字距 −0.02em，桌面高度 ≤820 px 时 52 px |
| 普通内页主标题 | 38–48 / 31–38 px | 字重 850，字距 −0.018em。价格页独立使用 40–54 / 36 px |
| 分区标题、子标题 | 27 / 23 px、20 / 18 px | 常规字重 800、750。示例标题 22 / 19 px，≤365 px 时 17 px |
| 登录弹窗 | 标题 20 px，邮箱输入 14 px | 本次实测的独立旧控件。新增生成器输入框不得套用弹窗值 |

## 排版复测与维护边界

首页与关系页共用生成器的字号规则。内页的通用紧凑样式须排除生成器主按钮和输入框，防止再次覆盖组件字号。基于 156aef4 修复后，Chrome 本地复测 12 个页面的 351 项检查全部通过。另在 900 px 与 901 px 两侧确认主按钮从 17 px 切换至 18 px，输入框保持 16 px。

交付同一视觉版本时复核首页、代表性内页和手机视图。覆盖操作区、展开 FAQ、长译文、焦点和错误状态。自动结果只说明配置内项目，加载、重试、浮窗遮挡与真实业务链路需按任务单独验证。保留新旧对照，发布核验后再更新顶部版本与[版本清单](docs/homepage-design-versions.md)。

## 参考与历史

[Notion 主参考](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/notion/DESIGN.md) 于 2026-12-16 核对，文件 SHA 为 `7d306bd2713d24a35967310102d43e3585f0536a`。采用清晰标签、阅读层次与轻分隔，保留本站配色和圆角，舍弃参考品牌、专有字体和大型横幅。参考 [Pimg](https://pimg.app/) 的字形并按本站任务限制粗体用途。具体历史选择见[历次提案](docs/design-history/previous-design.md)与[旧样式指南](docs/design-history/previous-style-guide.md)，归档不参与现行判定。

## 自动验收配置

使用「上站」的 `scripts/validate-project.ps1 -TypographyOnly` 在本地候选构建验证。按文字用途判断，页面规则通过选择器绑定角色，账户仅用模拟响应。每次只需维护此处一份配置。宽度按 CSS px，间距按 em，行高按倍数。路径重复表示检查不同状态。新增模板同时增加相应测试。

~~~json typography
{
  "schema": 1,
  "version": "全站设计意向版6",
  "widths": [
    1254,
    390,
    320
  ],
  "mobileMax": 900,
  "font": "Nunito",
  "webFont": "Nunito",
  "storage": {
    "headcanon-analytics-consent-v2": "declined"
  },
  "roles": {
    "body": {"size":17,"line":1.6,"mobile":{"size":16}},
    "card": {"size":16,"line":[1.5,1.55],"mobile":{"size":15}},
    "note": {"size":14,"line":[1.5,1.55]},
    "input": {"size":16,"weight":600},
    "action": {"size":18,"line":1.3,"weight":800,"minHeight":50,"mobile":{"size":17,"minHeight":48}},
    "compactAction": {"size":16,"weight":800,"minHeight":50,"mobile":{"size":15,"minHeight":48}},
    "hero": {"size":[42,66],"weight":900,"spacing":-0.02,"mobile":{"size":[35,48]}},
    "title": {"size":[38,48],"weight":850,"spacing":-0.018,"mobile":{"size":[31,38]}},
    "section": {"size":27,"weight":800,"line":1.25,"mobile":{"size":23}},
    "previewTitle": {"size":22,"weight":800,"mobile":{"size":[17,19]}},
    "index": {"maxLines":1},
    "loginTitle": {"size":20,"weight":800},
    "loginInput": {"size":14,"weight":600},
    "language": {"size":15,"weight":700,"mobile":{"size":14}},
    "priceTitle": {"size":[40,54],"weight":850,"mobile":{"size":36}},
    "notice": {"size":14}
  },
  "states": {
    "guest": {"mock":{"/api/state":{"user":null,"balance":0,"reserved":0,"capabilities":{"payments":true,"generation":true,"email":true,"google":true}}},"wait":"header button:has-text('Sign in'):visible","expectedText":"Generate 5"},
    "zero": {"mock":{"/api/state":{"user":{"id":"fixture","name":"Sample","email":"sample@example.invalid"},"balance":0,"reserved":0,"capabilities":{"payments":true,"generation":true,"email":true,"google":true}}},"wait":".custom-controls button:has-text('Buy 100')","expectedText":"Buy 100"},
    "paid": {"mock":{"/api/state":{"user":{"id":"fixture","name":"Sample","email":"sample@example.invalid"},"balance":8,"reserved":0,"capabilities":{"payments":true,"generation":true,"email":true,"google":true}}},"wait":".custom-controls:has-text('Balance: 8')","expectedText":"Generate 5"},
    "paused": {"mock":{"/api/state":{"user":{"id":"fixture","name":"Sample","email":"sample@example.invalid"},"balance":0,"reserved":0,"capabilities":{"payments":false,"generation":true,"email":true,"google":true}}},"wait":".custom-controls [role=status]","expectedText":"Generate 5"}
  },
  "pages": [
    {"path":"/","checks":[["hero",".studio-heading h1"],["body",".studio-heading p"],["body","#features ol li p.text-sm"],["card","#featured-examples article p:last-child"],["body","#faq [role=region] div"],["body","#headcanon-basics section>p"],["section","#features h2"],["previewTitle",".example-head h2"],["language",".language-switch button[aria-controls=languages]"],["note",".generation-model"],["note","footer a"]],"open":[["#faq button","#faq [role=region]"]]},
    {"path":"/","states":["zero","paid","guest","paused"],"pair":[".free-controls button",".custom-controls button"],"checks":[["action",".free-controls button, .custom-controls button"],["input",".generator-fields input.generator-input"],["note",".action-note"],["body",".sample-copy"]]},
    {"path":"/relationship-headcanon-generator","states":["zero","paid","guest","paused"],"pair":[".free-controls button",".custom-controls button"],"checks":[["action",".free-controls button, .custom-controls button"],["input",".generator-fields input.generator-input"],["note",".action-note"],["body",".sample-copy"]]},
    {"path":"/","states":["paused"],"checks":[["notice",".custom-controls [role=status]"]]},
    {"path":"/","states":["guest"],"open":[["header button:has-text('Sign in'):visible","dialog[open]"]],"checks":[["loginTitle","#signin-title"],["loginInput","dialog[open] input"]]},
    {"path":"/guides/what-is-a-headcanon","checks":[["title","main h1"],["body","article section p"],["section","article section h2"]]},
    {"path":"/fandom/jujutsu-kaisen/gojo-satoru","checks":[["body",".character-list .hc-story>p"]]},
    {"path":"/privacy","checks":[["body","section p"]]},
    {"path":"/pricing","checks":[["priceTitle","main h1"],["index",".price-card .batch-list li>span"],["compactAction",".price-card .design-button"],["body",".price-card .batch-list li"]]},
    {"path":"/scenario-headcanon-generator","checks":[["body",".writing-examples .batch-list li, .writing-studio .sample-copy"],["compactAction",".writing-studio form>button"]]},
    {"path":"/fandoms","checks":[["title","main h1"],["card",".hc-story>p"]]},
    {"path":"/my-headcanons","checks":[["title","main h1"],["body",".hc-intro"]]},
    {"path":"/es","checks":[["title","main h1"],["compactAction",".locale-generator form button[type=submit]"]]},
    {"path":"/pt/relationship-headcanon-generator","checks":[["title","main h1"],["compactAction",".locale-generator form button[type=submit]"]]},
    {"path":"/id","checks":[["title","main h1"],["compactAction",".locale-generator form button[type=submit]"]]}
  ]
}
~~~
