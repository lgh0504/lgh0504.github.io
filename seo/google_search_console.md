# 把网站提交到 Google Search Console

> 最后修改：2026-12-30

写给执行这件事的 AI。先读[仓库说明](../README.md)和 [AGENTS.md](../AGENTS.md)。本目录会随公开仓库发布，不要在这里写账号、令牌或执行记录。

## 目标

1. 在 Google Search Console 里验证网站 `https://lgh0504.github.io/` 归用户所有。
2. 提交站点地图 `sitemap.xml`。
3. 为中英文两份报告请求收录。

做到这三步就算完成。Google 什么时候收录由它决定，不要写成“已收录”。

## 开始前确认

- **浏览器：** 用户的 Chrome 已登录 Google，并打开过 Search Console 的欢迎页。需要能操作这个浏览器的工具；连不上就告诉用户，不要改用没有登录的浏览器。
- **账号：** 用页面上已经登录的账号。如果有多个账号，问用户用哪一个。密码、验证码、两步验证都由用户自己输入。
- **网站已上线：** 下面四个网址都要返回 HTTP 200。有一个不行就先停下，告诉用户。

```bash
for u in / /sitemap.xml /research/binance-polymarket/report_en.html /research/binance-polymarket/report_zh.html; do
  curl -s -o /dev/null -w "%{http_code} $u\n" "https://lgh0504.github.io$u"
done
```

## 步骤

按钮名称以页面实际显示为准，括号里是英文界面的叫法。

### 1. 添加网站

1. 打开 <https://search.google.com/search-console/>，点“添加网站”。页面上的 Instagram、TikTok、X、YouTube 不用管。
2. 类型选**“网址前缀”（URL prefix）**。不要选“网域”（Domain），它要改 DNS，而 `github.io` 的 DNS 不归用户管。
3. 填 `https://lgh0504.github.io/`，点“继续”。`https` 和最后的 `/` 都要有。

### 2. 验证所有权

1. 选**“HTML 文件”（HTML file）**，下载 `google` 开头、`.html` 结尾的文件。
2. **先不要点“验证”**，文件还没上线，现在点会失败。页面留着别关。
3. 把文件原样放到仓库根目录，和 `index.html` 同一层。不改文件名，不改内容。
4. 打开文件看一眼：里面应该只有一行 `google-site-verification: 文件名`。不是这样就停下，告诉用户。
5. 提交并推送。**推送到公开仓库前要得到用户同意**，按明确路径只添加这一个文件，不要用 `git add .`：

```bash
cd /path/to/lgh0504.github.io
git add "googleXXXXXXXXXXXXXXXX.html"      # 换成真实文件名
git diff --cached --name-status             # 应该只有这一个文件
git commit -m "Add Google Search Console verification file"
git push origin main
```

6. 等 GitHub Pages 发布，一般一两分钟。确认网上的文件返回 200，内容和本地一样：

```bash
curl -i "https://lgh0504.github.io/googleXXXXXXXXXXXXXXXX.html"
```

7. 回到 Search Console 点“验证”（Verify），看到“所有权已验证”才算成功。

**验证文件要一直留在网站里。** 删掉以后，Google 会取消所有权。不要把它加进 `sitemap.xml` 或任何导航。

### 3. 提交站点地图

1. 左侧菜单点“站点地图”（Sitemaps）。
2. 输入 `sitemap.xml`，点“提交”（Submit）。前面的网址已经固定，不用重复填。
3. 看状态。“成功”最好；刚提交时显示“无法抓取”（Couldn't fetch）也常见，先用上面的命令确认文件能打开，过一天再看，不要反复提交。

地图里应该有 6 个网址：首页、研究目录和报告，各有中英文两版。

### 4. 请求收录两份报告

在页面顶部的“网址检查”（URL inspection）里，一次填一个：

```text
https://lgh0504.github.io/research/binance-polymarket/report_en.html
https://lgh0504.github.io/research/binance-polymarket/report_zh.html
```

1. 刚上线时显示“网址尚未收录到 Google”是正常的。
2. 点“测试实际网址”（Test live URL），确认 Google 能抓取、允许编入索引。
3. 点“请求编入索引”（Request indexing）。每个网址点一次就够，重复点不会更快，而且每天有次数限制。

## 不要做的事

- 不改报告、首页、样式、`robots.txt` 和 `sitemap.xml`。发现问题就告诉用户，由用户决定。
- 不添加其他用户，不改 Search Console 的权限，不关联 Google Analytics 或其他服务。
- 不使用“移除网址”（Removals）功能，它会让页面从搜索里消失。
- 不购买任何服务，不把网址提交到第三方收录网站。
- 遇到需要同意的新条款、人机验证或意外的页面，停下来让用户处理。

## 做完后告诉用户

| 项目 | 要写的内容 |
| --- | --- |
| 所有权验证 | 成功或失败，验证文件的名字 |
| 推送 | 提交编号，网上的文件能不能打开 |
| 站点地图 | 页面显示的状态，发现了几个网址 |
| 英文报告、中文报告 | “测试实际网址”的结果，有没有请求收录成功 |
| 没做完的 | 卡在哪一步，页面显示了什么 |

只写页面上真实看到的状态，没确认的写“未验证”。

## 以后

- **过一周左右**再用“网址检查”看两份报告有没有收录。没有收录时，先看“网页”（Pages）报告里写的原因，再决定要不要改。
- **新增报告时**不用重新验证，也不用重新提交站点地图。把新网址写进 `sitemap.xml` 并推送，再对新网址做第 4 步。
