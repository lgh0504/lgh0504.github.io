# Guanhao Liu · Research

[个人网站](https://lgh0504.github.io/)收录预测市场与交易机制研究。首页默认英文，右上角切换中文。

本仓库直接提供静态 HTML、CSS 和 JavaScript。**直接打开 `index.html` 即可预览**，无需安装依赖、运行构建或启动数据库。AI 助手开始修改前请读 [AGENTS.md](AGENTS.md)。

## 站点结构

| 位置 | 用途 |
| --- | --- |
| `index.html`、`index-zh.html` | 英文、中文首页。新增报告通常不改首页 |
| `research/index.html`、`research/index-zh.html` | 英文、中文研究目录。每条记录直接写在 HTML 里 |
| `research/<slug>/` | 每个研究项目一个目录，中英文报告、纯文本与项目图表放在一起 |
| `notes/` | 预留给个人笔记。暂不创建网页或导航入口 |
| `assets/personal.css`、`assets/catalog.js` | 主页和目录样式、搜索、筛选与计数 |
| `assets/reader.css`、`assets/reader.js` | 可复用的阅读页样式、手机目录与跨语言章节定位 |
| `sitemap.xml`、`robots.txt` | 给搜索引擎的网址清单和爬虫规则。新增、改名或移除公开页面时，同步改 `sitemap.xml` |
| `.nojekyll` | 保留这个空文件，按静态文件发布 |
| [seo/README.md](seo/README.md)、[seo/checklist.md](seo/checklist.md) | 逐篇 SEO 规范、双语元数据模板与 Google、ChatGPT、Claude 搜索验证 |
| `README.md`、`AGENTS.md` | 维护说明。网站不加载这两个文件 |

## 内容归类

- **研究**　围绕具体问题开展的分析、实验、回测与结论放入 `research/`。同一项目的译文、更新和节选共用同一目录，独立研究另建同级目录。仅供该项目使用的图片留在项目内，共用样式和脚本放在根目录的 `assets/`。
- **笔记**　个人随笔、开发记录和日常观察归入 `notes/`。启用后按 `notes/<slug>/` 组织，一篇笔记及其附件放在一起。暂不向网站添加笔记。
- **占位**　空目录用 `.gitkeep` 保留，加入首批正式文件时移除对应占位文件。不要将空目录登记到研究列表。

## 新增一个研究项目

先阅读[本站 SEO 规范](seo/README.md)，交付前执行[逐篇检查清单](seo/checklist.md)。下方正文示例的规范网址和语言元数据使用完整正式网址，阅读链接和资源路径继续使用相对路径。

### 1. 整理文件

选一个稳定的英文短名作为 `slug`，使用小写字母、数字和连字符。下文使用 `sample-study` 演示，实际添加时替换所有示例名称、标题、摘要、关键词、章节和正文。已发布的路径和章节 ID 尽量保持不变。

```text
research/sample-study/
├── report_en.html
├── report_zh.html
├── report_en.txt
├── report_zh.txt
└── figure-1.png
```

HTML 是正文，TXT 是同语言可单独阅读的文字版。若无 TXT 或独立图片，省略相应文件和链接。内嵌图表可以保留。只放已确认可以公开的文件，连同页面源码、图片、附件和提交历史一起检查。

### 2. 准备阅读页

已有完整 HTML 时，保留正文、署名、图表、脚注和已有交互，核对语言切换、章节锚点、返回研究目录和 TXT 相对路径。已有独立样式的报告可沿用原排版。新建页面时可套用下面的最小结构。

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Study title · Guanhao Liu</title>
  <meta name="description" content="One sentence about the research question.">
  <link rel="canonical" href="https://lgh0504.github.io/research/sample-study/report_en.html">
  <link rel="alternate" hreflang="en" href="https://lgh0504.github.io/research/sample-study/report_en.html">
  <link rel="alternate" hreflang="zh-CN" href="https://lgh0504.github.io/research/sample-study/report_zh.html">
  <link rel="alternate" hreflang="x-default" href="https://lgh0504.github.io/research/sample-study/report_en.html">
  <link rel="stylesheet" href="../../assets/reader.css">
  <script defer src="../../assets/reader.js"></script>
</head>
<body>
  <header>
    <a class="return" href="../index.html">← Research</a>
    <a href="report_en.txt" download>TXT</a>
    <a class="language" href="report_zh.html" lang="zh-CN" hreflang="zh-CN">中文</a>
  </header>
  <div class="page">
    <aside>
      <button type="button" class="contents" aria-controls="contents" aria-expanded="false" hidden>Contents</button>
      <nav id="contents" aria-label="Chapters">
        <a href="#c1">1. Method</a>
      </nav>
    </aside>
    <main>
      <h1>Study title</h1>
      <h2 id="c1">1. Method</h2>
      <p>Chapter text.</p>
    </main>
  </div>
</body>
</html>
```

中文版使用 `lang="zh-CN"`，`canonical` 指向中文版完整网址，返回 `../index-zh.html`，TXT 指向 `report_zh.txt`，切换按钮改为 `<a class="language" href="report_en.html" lang="en" hreflang="en">EN</a>`。翻译标题、描述、目录、无障碍标签和正文。两版的 `alternate` 关系与章节 ID 一致。例如两版的第 1 章都用 `#c1`，第 1.2 节都用 `#c1-2`。原报告从第 0 章开始时保留 `#c0`。

### 3. 把报告登记到两个研究目录

在 `research/index.html` 和 `research/index-zh.html` 的 `<!-- entries:start -->` 与 `<!-- entries:end -->` 之间，各插入一个同 ID 的 `article`。新报告放在前面。更新已有报告时替换对应记录。**只复制文件不会自动生成条目。**

以下链接相对于 `research/` 下的目录页，路径直接从项目短名开始。正文返回同语言目录页用 `../index.html` 或 `../index-zh.html`，引用共享资源用 `../../assets/`。

英文目录的条目示例

```html
<article class="study" id="sample-study" data-kind="report" data-keywords="主题关键词">
  <div class="about-report">
    <div class="topic">Full report<span>Topic</span></div>
    <h2><a href="sample-study/report_en.html">Study title</a></h2>
    <p class="abstract">Research question and main finding.</p>
  </div>
  <div class="read-links">
    <a class="primary" href="sample-study/report_en.html">Read report →</a>
    <details class="chapters">
      <summary>Chapters <span>(1)</span> ⌄</summary>
      <ol>
        <li data-keywords="研究方法">
          <a href="sample-study/report_en.html#c1"><span class="number">01</span>Method</a>
        </li>
      </ol>
    </details>
    <a href="sample-study/report_en.txt">TXT</a>
  </div>
</article>
```

中文目录的对应条目

```html
<article class="study" id="sample-study" data-kind="report" data-keywords="topic keywords">
  <div class="about-report">
    <div class="topic">完整报告<span>研究主题</span></div>
    <h2><a href="sample-study/report_zh.html">报告标题</a></h2>
    <p class="abstract">用一两句话说明研究问题和主要发现。</p>
  </div>
  <div class="read-links">
    <a class="primary" href="sample-study/report_zh.html">阅读全文 →</a>
    <details class="chapters">
      <summary>章节目录 <span>1 章</span> ⌄</summary>
      <ol>
        <li data-keywords="method">
          <a href="sample-study/report_zh.html#c1"><span class="number">01</span>研究方法</a>
        </li>
      </ol>
    </details>
    <a href="sample-study/report_zh.txt">TXT</a>
  </div>
</article>
```

- **章节**　每章对应一行 `li`。无章节时删掉整个 `details`。搜索会读取可见文字和 `data-keywords`，可填写另一种语言的真实同义词。
- **缩略图**　在 `.about-report` 和 `.read-links` 之间加入 `<a class="figure-link" href="sample-study/report_en.html" tabindex="-1" aria-hidden="true"><img src="sample-study/figure-1.png" alt=""></a>`。中文条目换成中文报告地址。正文中的图表要有描述内容的替代文本。
- **专题节选**　按需另加一条记录，使用独立 ID（如 `sample-study-method`）、`data-kind="excerpt"` 和明确的节选标签。标题、图片与阅读链接都指向对应正文锚点。省略章节列表和全文 TXT。节选单独计数。
- **空目录**　没有记录时显示空目录提示。出现首条记录后自动隐藏提示并启用搜索。保留两处注释、空目录提示和筛选控件，无需维护计数或另建数据文件。

## 预览和发布

1. 直接打开 `index.html`，沿首页、研究目录、正文、章节、TXT、返回目录走一遍。检查中英文切换、手机和桌面排版。测试能搜到的关键词、无结果和重置。禁用 JavaScript 后正文与链接仍应可读。
2. 用 `git status --short` 核对范围。按具体路径暂存本次改动，执行 `git diff --cached --name-status` 和 `git diff --cached --check`。单独核对新增文件和图片，避免带入草稿、私有数据、编辑器配置或本机路径。
3. 只有明确要求上线时才提交并推送到 `main`。当前 [Pages 设置](https://github.com/lgh0504/lgh0504.github.io/settings/pages) 使用该分支根目录。推送后检查[部署记录](https://github.com/lgh0504/lgh0504.github.io/actions)与线上链接。仅在本地预览时无需推送。

**公开范围**　GitHub 会在仓库首页显示 [README](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)。本站使用 `index.html` 作为首页。根目录是 [Pages 发布源](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)，未放进导航的文件也可能通过直接地址访问。请把两份说明当作公开文档。

主题基于 Clean Blog 和 Bootstrap，许可见 [Clean Blog](assets/LICENSE) 与 [Bootstrap](assets/bootstrap-LICENSE)。
