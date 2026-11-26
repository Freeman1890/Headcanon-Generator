# 登录意向版1

[本机审核页面](http://127.0.0.1:3020/?auth=signin)

- Google 路径使用模拟授权页。选择测试 Gmail 可直接登录。另一个示例地址可用于演示原账号绑定。
- 邮箱路径可输入 `headcanon.review@example.test`。从顶部打开「测试收件箱」。验证码可复制回原弹窗。邮件链接需要在确认页再点击一次。
- 绑定路径先用该邮箱的验证码登录，再点右上角的链接图标。Google 会按稳定身份连接到账户原来的 ID 和积分。
- 本机预览的邮件与 Google 请求由 Miniflare 的本地夹具处理。测试收件箱仅供本机审核，测试账号随服务重启清空。

后端的 OAuth challenge、PKCE、令牌验签和邮件链接片段模式来自 `website-template` 的 `template-v1.2.0`，提交 `a9b9b9f9e2b2f947c085b83a32d9ff99f4a8a807`。按 Headcanon 的账号 Durable Object 和同源 Pages 代理接入。原账号的用户 ID、积分及订单继续沿用。

正式 Google 登录需要本站的 Google OAuth 客户端 ID 和 secret。回调路径为 `https://headcanongenerator.run/api/auth/google/callback`。将两项凭证分别以 `GOOGLE_CLIENT_ID` 和 `GOOGLE_CLIENT_SECRET` 为 JSON 键，保存到 `headcanon-commerce` 的 Cloudflare Builds 加密变量 `HEADCANON_GOOGLE_BUILD_SECRETS`。正式构建读取该变量并绑定到 Worker。发布后验证真实 Google 授权回站及两种邮件的真实收件。

审核分支将 Next.js 与配套 ESLint 配置更新到 `16.4.5`。依据为 [Next.js 11 月安全发布](https://github.com/vercel/next.js/releases/tag/v16.4.5)。正式发布流程还需执行 Cloudflare 构建检查。
