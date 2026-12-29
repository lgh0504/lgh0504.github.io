# Guanhao Liu 研究站的 SEO 发布规范

适用于 `research/<slug>/` 中的公开研究报告。每次新增或更新内容，结合[仓库说明](../README.md)和[逐篇检查清单](checklist.md)使用。规范中的示例仅供复制和替换。网站不读取本目录，不要把本目录加入导航或站点地图。

每次发布请按[新文章上线指南](publishing_guideline.md)依次执行准备、验收、部署和收录复查。

## 1. 确定读者会问什么

动笔前把文章想回答的问题分别写成读者会使用的中文和英文。下面是一组写作示例，未测量搜索量。

| 项目 | 中文 | English |
| --- | --- | --- |
| 读者的问题 | Polymarket 上线 NEX 后，原来的 BTC 延迟套利策略还有效吗？ | Did BTC latency arbitrage still work after Polymarket launched NEX? |
| 文章标题 | Polymarket NEX 上线前后，BTC 延迟套利回测发生了什么变化？ | BTC latency arbitrage on Polymarket before and after NEX |
| 相关用语 | 盘口失衡、撮合延迟、回测 | order book imbalance, matching latency, backtest |

标题和开篇要能回答同一个问题。用原始证据说明范围、方法、主要结果与限制。写清时间段、市场、计量单位和费用假设，区分回测与实盘。每张重要图表配正文结论和图注，数字不要只留在图片里。保留署名、方法说明、可核查来源及必要的免责声明。

目录里的 `data-keywords` 只为本站搜索服务。自然使用专业词和读者常用词，不重复堆词，不填 `meta keywords`。参考 [Google SEO 入门](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)。

## 2. 为每个语言版本留一个稳定网址

| 页面 | 英文正式网址 | 中文正式网址 |
| --- | --- | --- |
| 首页 | `https://lgh0504.github.io/` | `https://lgh0504.github.io/index-zh.html` |
| 研究目录 | `https://lgh0504.github.io/research/` | `https://lgh0504.github.io/research/index-zh.html` |
| 正文 | `https://lgh0504.github.io/research/<slug>/report_en.html` | `https://lgh0504.github.io/research/<slug>/report_zh.html` |

- 从相应语言的目录用普通 `<a href>` 直达报告。正文、切换按钮和返回链接使用相对路径，便于直接打开本地文件。
- 搜索元数据使用带 `https://` 的完整正式网址。每页只设一个 `canonical`，中英文分别指向自己。两页的 `hreflang` 集合相同，含自身和对方，`x-default` 指向英文。缺少译文时省略不存在的地址与按钮，译文补齐后两边一起改。[语言版本](https://developers.google.com/search/docs/specialty/international/localized-versions)和[规范网址](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- 用一个清晰的文章主标题，章节使用 `h2`、`h3`。原始 HTML 包含完整正文。折叠或分页属于阅读功能，关闭脚本后所有章节仍可读。保留 `#c1`、`#c1-2` 一类深链接，不把[片段标识符](https://developers.google.com/search/docs/crawling-indexing/url-structure)当独立收录页。
- 专题节选直接链接原文锚点。只有确实包含独立分析和完整上下文的文章才另设网址。TXT 是辅助阅读版，目录主链接指向 HTML。

## 3. 文章 head 模板

以下是示例项目的英文版。替换 `sample-study` 及示例文案，合并进原有 `head`，避免重复标签。中文版改用 `lang="zh-CN"`、中文标题和摘要，把 `canonical` 改为对应的 `report_zh.html`，保留三条相同的 `alternate`。

```html
<title>Study title · Guanhao Liu</title>
<meta name="description" content="A short account of the question, evidence and result.">
<link rel="canonical" href="https://lgh0504.github.io/research/sample-study/report_en.html">
<link rel="alternate" hreflang="en" href="https://lgh0504.github.io/research/sample-study/report_en.html">
<link rel="alternate" hreflang="zh-CN" href="https://lgh0504.github.io/research/sample-study/report_zh.html">
<link rel="alternate" hreflang="x-default" href="https://lgh0504.github.io/research/sample-study/report_en.html">
```

### 可选的 Article 结构化数据

研究文章可在 `head` 内加入以下 JSON-LD。示例假定页面可见署名为 Guanhao Liu，使用其他署名时按实替换。中文版同步修改 `headline`、`description`、`inLanguage` 和 `mainEntityOfPage`。

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Study title",
  "description": "A short account of the question, evidence and result.",
  "inLanguage": "en",
  "mainEntityOfPage": "https://lgh0504.github.io/research/sample-study/report_en.html",
  "author": {
    "@type": "Person",
    "name": "Guanhao Liu",
    "url": "https://lgh0504.github.io/"
  }
}
</script>
```

按 [Google Article 文档](https://developers.google.com/search/docs/appearance/structured-data/article)补充可验证的字段。日期用 ISO 8601，具体时间写明时区。首次公开日期写 `datePublished`，实质更新日期写 `dateModified`，并在页面上显示相符的时间。不要使用样本期、文件修改时间或每次构建的时间代替。代表性配图有公开可抓取的网址时再写 `image`。不确定的字段先省略。

## 4. 站点地图与爬虫

对准备公开的页面，按第 2 节的正式网址维护仓库根目录 `sitemap.xml`。以下只演示一对正文，整站还要包含首页、研究目录和其余公开文章的每种语言版本。每个网址只列一次。新建时写合法 XML，已有文件只增改相关条目。

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://lgh0504.github.io/research/sample-study/report_en.html</loc></url>
  <url><loc>https://lgh0504.github.io/research/sample-study/report_zh.html</loc></url>
</urlset>
```

排除查询参数、章节锚点、重复 TXT、草稿、占位文件、`notes/` 预留目录和维护文档。仅在能确认实质修改时间时填 `lastmod`。在根目录 `robots.txt` 中可声明 `Sitemap: https://lgh0504.github.io/sitemap.xml`，先确认地图确实存在。参见 [Google 站点地图](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)。

| 渠道 | 核查搜索可见性 | 用户访问与训练策略 |
| --- | --- | --- |
| [Google](https://developers.google.com/search/docs/appearance/ai-features) | 检查 Googlebot 能访问正文，页面可索引并允许显示摘要 | 用 Search Console 检查索引和 Google 选定的规范网址 |
| [ChatGPT](https://developers.openai.com/api/docs/bots/) | 确认未阻止 OAI-SearchBot | ChatGPT-User 对应用户访问，GPTBot 涉及训练 |
| [Claude](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) | 确认未阻止 Claude-SearchBot | Claude-User 对应用户访问，ClaudeBot 涉及训练 |

检查实际生效的爬虫规则、HTTP 响应头、页面 robots 标签及托管层限制。不要为了可搜索性擅自改变训练偏好。不要用 [robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) 隐藏私密内容。仓库公开，未链接的文件也可能被直接访问。

## 5. 验证

逐项执行[发布检查清单](checklist.md)，按语言记录结果。能访问链接不代表搜索已收录，收录也不保证排名或 AI 引用。只做本地维护时，线上检查一律标为待验证。
