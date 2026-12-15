# 同人阅读与创作预览版本清单

## 同人阅读与创作意向版1

- 2026-12-15，第一、第二阶段本地审核，未发布。保留原项目与历史版本。
- 本地入口 [同人阅读与创作意向版1](http://127.0.0.1:3048/fandoms)。预览的标题和页首显示版本名，禁止索引，关闭正式统计与在线交易。
- 工作目录 `~\.codex\worktrees\headcanon-20261215\headcanon-generator`
- 本地分支 `codex/headcanon-reading-creation`，起点 `572c5bc31d086c0ca491f081b2e976c2a380b912`。本次交付为工作区修改，未推送。
- 目录、作品阅读区与角色页保留现有网址。30 个角色和配对新增 242 条英文短设定，结合既有文章共 474 条可抽取内容。28 个作品另有 112 条场景模板。免费结果优先使用角色、配对和作品内容，OC 使用独立通用模板。
- My Headcanons 支持浏览器本地收藏、按人物、作品、关系、文件夹和草稿筛选，可编辑、导出、删除并撤销。首读保留旧随机收藏。工作表草稿按收藏 ID 隔离，传入相似创作或场景生成时使用标签页内草稿，不在地址栏拼接正文。
- 分享卡采用原有 1080 × 1350 PNG 规格。8 个指定风格加任意风格，原作设定独立，最多 600 字符的角色背景与规则仅用于在线 AI。价格保持原有规则。
- 主要文件为 `app/fandoms/page.tsx`、`components/ReadingRoom.tsx`、`lib/reading-shelf.ts`、`lib/reading.ts`、`lib/instant-headcanon.ts`、`components/IdeaActions.tsx`、`components/Notebook.tsx`、`lib/notebook.ts` 和 `commerce/src/server/text-generation.ts`。

### 重启本地预览

仅在 3048 端口空闲时，从此工作目录执行以下命令。依赖已在本地准备好。

```powershell
$env:READING_REVIEW='1'
$env:NEXT_TELEMETRY_DISABLED='1'
node node_modules/next/dist/bin/next dev --webpack -H 127.0.0.1 -p 3048
```

### 验证与发布边界

在未设置 READING_REVIEW 的独立终端依次运行 `npm run prelaunch` 与 `node node_modules/next/dist/bin/next build --webpack` 可做本地检查。正式构建不应带中文预览标识，私人收藏页保留 noindex，不进站点地图。不得将预览变量写入生产环境。用户通过审核后才能走仓库 main 与 Cloudflare Builds 正式链路。上线前须核对处理 /api/generate 的 commerce 服务能同步接受 tone、canon、context 等参数，避免前后端版本不匹配。审核阶段未进行生产账户、真实支付、扣点或模型请求。

### 正式站 GSC 基线

2026-09-14 至 2026-12-13 的网页报告。目录 2 次展示、0 次点击，Gojo 691 / 12，Stelle 170 / 1，PHIGHTING! 363 / 15。四个网址在检查时都已编入索引。此数据来自改版前正式站，不能用来证明新版本已带来流量或 AI 引用变化。
