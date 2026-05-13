# pre.ceo — GPT 图像生成提示词

为了让 GPT-Image / DALL-E / Sora-Image / Midjourney 生成出与 `pre_ui` 视觉
完全一致的图,务必锁住下面这套**风格关键词**:

> **合规备注**: 以下 prompts 故意只用**几何特征描述**和**开源字体**,
> 不引用任何特定平台 (Apple / Microsoft / Google 等) 的专有视觉
> 元素或字体名. 不要在 prompt 里写 "macOS" / "Big Sur" / "iOS" /
> "SF Pro" / "SF Mono" / "Menlo" / "Monaco" / "Cupertino" 等词,
> 这些会引导模型输出可识别的专有 trade dress 并增加侵权风险.
> 详见 `docs/OPENSOURCE_DESIGN_COMPLIANCE.md`.

```
flat 2D vector illustration, minimalist developer-tool aesthetic.
A terminal-style window with rounded corners (radius 8px), a thin
chrome-style title bar across the top, and a clean white content area.
The title bar contains three small CIRCULAR DOTS arranged horizontally
in the upper-left corner — ALL THREE DOTS ARE NEUTRAL GRAY (#999999)
(NO red NO yellow NO green / NO traffic-light colors / NO platform-
specific palette). Dots are 10px diameter, NOT the 12-13px typical
of specific proprietary OS terminal apps.

Typography: a generic geometric monospace coding font (open-source
style — JetBrains Mono / Cascadia Mono / Source Code Pro / Fira Code
look). DO NOT use Menlo, Monaco, SF Mono, SF Pro, San Francisco,
New York, Courier New, or any proprietary system font.

Strict palette: white #ffffff background, light-gray #f5f5f5 panels,
mid-gray #d0d0d0 borders, body text #333333, accent colors only —
cyan #00a3a5, olive-yellow #a68f00, blue #0225c7, magenta #c930c7.
ABSOLUTELY NO red, NO green, NO orange, NO pink, NO purple other than
the specified magenta. Red-green-color-blind-friendly. Minimal, calm,
technical, terminal-density, no glow / no neon / no gradient
backgrounds, faint soft drop shadow only.

Do NOT reference, depict, or evoke any specific desktop or mobile
operating system's identifiable UI (no platform-specific icons, dock,
menu bar, traffic-light colors, system font, or app chrome).
```

把这段贴在每个 prompt 末尾即可锁风格。下面每张图给出**英文 prompt**
(GPT 主推) 与**中文 prompt** (备用)。

---

## 1. Logo (`./assets/logo.svg` 或 `logo.png`)

> 用途: 网站 favicon 已经有内联 SVG, 但如果想要更精致的主 logo, 用这个.
> 输出尺寸: 1024×1024 透明 PNG.

**English prompt:**
> A minimalist square app icon, flat 2D vector illustration. The icon
> shows a small generic terminal-style window: rounded corners, a thin
> chrome title bar with THREE NEUTRAL GRAY CIRCULAR DOTS (NO red NO
> yellow NO green — all three dots are gray #999999, 10px diameter).
> Inside the window body, the lowercase word **"pre"** is centered in
> bold geometric monospaced coding-font style (open-source font feel —
> NOT Menlo / Monaco / SF Mono / Courier New / any proprietary system
> font), color blue `#0225c7`. To the right of "pre", a single small
> cyan `#00a3a5` solid circle (4px diameter at reference size) like a
> status LED. Subtle soft drop shadow on the window. White `#ffffff`
> background. Strict palette: cyan #00a3a5, olive-yellow #a68f00, blue
> #0225c7, magenta #c930c7, neutral grays only. ABSOLUTELY NO red, NO
> green. Red-green-color-blind-friendly. No glow, no neon, no gradient,
> no extra glyphs. Do NOT evoke any specific operating system's app
> icon style.

**中文 prompt:**
> 极简方形 app 图标, 扁平 2D 矢量风. 图标里是一个通用终端样式窗口:
> 圆角, 顶部一条细 chrome 标题栏, 标题栏左上有**三个中性灰圆点**
> (**不要**红黄绿配色, 三个圆点均为灰 #999999, 直径 10px). 窗口正中是
> 小写 **"pre"** 三个字母, 加粗几何等宽编码字体风格 (像 JetBrains Mono /
> Cascadia Mono / Source Code Pro 等开源字体的感觉, **不要**用 Menlo /
> Monaco / SF Mono / Courier New 等专有字体). 颜色蓝 `#0225c7`. "pre"
> 右侧紧跟一个小青色 `#00a3a5` 实心圆 (像状态 LED). 窗口带极淡阴影.
> 背景纯白 `#ffffff`. 严格配色: 青 #00a3a5, 橄榄黄 #a68f00, 蓝 #0225c7,
> 品红 #c930c7, 加中性灰. **严禁**红色, **严禁**绿色 (红绿色弱友好).
> 不要光晕, 不要霓虹, 不要渐变背景, 不要多余字符. **不要**模仿任何特定
> 操作系统的 app 图标风格.

---

## 2. OG Image (`./assets/og-image.png`)

> 用途: <meta property="og:image"> — Twitter / Slack / 微信 / Discord
> 分享卡片. 输出尺寸: **1200×630 PNG**.

**English prompt:**
> 1200×630 horizontal banner illustration for an open-source developer
> tool. Flat 2D vector style, minimalist developer-tool aesthetic. A
> single large generic terminal-style window dominates the canvas,
> centered. The window has rounded corners and a thin chrome title bar
> with THREE NEUTRAL GRAY CIRCULAR DOTS (NO red NO yellow NO green; all
> three dots are gray #999999, 10px diameter). The title bar shows
> "pre.ceo — control plane — zsh" in centered gray text in geometric
> open-source monospace font (NOT Menlo / Monaco / SF Mono / SF Pro).
> Inside the terminal body, three lines of monospace text on a white
> background:
>
> Line 1 (cyan #00a3a5): `❯ pre bus start`
> Line 2 (gray #999999): `# master + node up · 3 agents online`
> Line 3 (blue #0225c7, bold): `Claude Code Agent Governance & Multi-Agent Bus`
>
> Below the three lines, a tiny inline status row with three small pill
> badges: a cyan "supervised" pill, an olive-yellow "autonomous" pill, a
> magenta "freerun" pill. Soft drop shadow under the terminal. Background
> is white #ffffff with a very subtle radial wash of cyan in the top-left
> corner (5% opacity) and blue in the bottom-right corner (4% opacity).
> Strict palette only: cyan #00a3a5, olive-yellow #a68f00, blue #0225c7,
> magenta #c930c7, body #333333, grays #999999 / #d0d0d0. ABSOLUTELY NO
> red, NO green, NO orange. Red-green-color-blind-friendly. No glow, no
> neon, no decorative shapes, plenty of breathing room. Do NOT evoke any
> specific operating system's terminal application UI.

**中文 prompt:**
> 1200×630 横版 banner, 开源开发工具的封面卡片. 扁平 2D 矢量, 极简开发者
> 工具美学. 一只大的通用终端样式窗口居中. 窗口圆角, 顶部细 chrome 标题栏
> 含**三个中性灰圆点** (**严禁**红黄绿配色, 均为灰 #999999, 直径 10px),
> 灰色居中文字 "pre.ceo — control plane — zsh", 用几何开源等宽编码字体
> (**不要** Menlo / Monaco / SF Mono / SF Pro). 窗口内白底, 三行等宽字:
>
> 第 1 行 (青 #00a3a5): `❯ pre bus start`
> 第 2 行 (灰 #999999): `# master + node up · 3 agents online`
> 第 3 行 (蓝 #0225c7, 加粗): `Claude Code Agent Governance & Multi-Agent Bus`
>
> 三行下方一排小状态 pill: 青色 "supervised", 橄榄黄 "autonomous", 品红
> "freerun". 终端下方有淡淡阴影. 整体背景白 #ffffff, 左上角极淡青色径向
> 渐隐 (5% 透明度), 右下角极淡蓝色径向渐隐 (4%). **严格只用**这套配色:
> 青 #00a3a5, 橄榄黄 #a68f00, 蓝 #0225c7, 品红 #c930c7, body #333333,
> 灰 #999999 / #d0d0d0. **严禁**红绿橙. 红绿色弱友好. 不要光晕, 不要霓虹,
> 不要额外装饰图形, 留白多. **不要**模仿任何特定操作系统的终端 app UI.

---

## 3. GUI 预览截图 (`./assets/gui-preview.png`)

> 用途: index.html 的 "Browser GUI" 章节, 替换那个虚线占位框.
> 输出尺寸: **1760×1100 PNG** (2x retina for ~880×550 显示尺寸).
> ⚠️ 如果你能直接打开 pre_ui 跑一次截图, **强烈建议**用真实截图代替 GPT
> 生成 — 真实截图比 AI 画的更可信. 下面的 prompt 是兜底.

**English prompt:**
> A 1760×1100 product screenshot mockup of a developer operator console,
> "pre_ui · CEO console". Flat 2D vector style mimicking a real browser
> screenshot. White #ffffff background. The entire viewport is wrapped in
> a single generic terminal-style window: thin chrome title bar at top
> with THREE NEUTRAL GRAY CIRCULAR DOTS (NO red NO yellow NO green; all
> three are gray #999999, 10px diameter), title text in gray reading
> "pre · CEO — agents — zsh", a tiny clock "14:22:07" on the right. All
> text uses a geometric open-source monospace coding font (NOT Menlo,
> NOT Monaco, NOT SF Mono, NOT SF Pro, NOT Courier New). Below the title
> bar, a horizontal tab bar with three tabs — "agents" (active, blue
> underline #0225c7), "usage", "settings" — in light-gray #f5f5f5
> background.
>
> Main content area split into two columns:
>
> Left column (320px wide, light-gray #f5f5f5 background, one-pixel border
> #d0d0d0): an agent list with 5 rows. Each row shows a 6px colored status
> dot, the agent name in monospace, a small pill badge, and timestamp:
>   • "node-A/worker-01" with cyan dot, pill "supervised" cyan, time
>     "14:21".
>   • "node-A/worker-02" with olive-yellow dot, pill "autonomous"
>     olive-yellow, time "14:18".
>   • "node-B/ceo-1" with magenta dot, pill "ceo" magenta, time "14:19".
>   • "node-B/freerun-3" with olive-yellow dot, pill "freerun" magenta,
>     time "14:15".
>   • "node-C/observer" with gray dot, pill "offline" gray, time "13:58".
>
> Right column (the rest, white #ffffff): a chat / activity panel showing
> three messages in monospace, each prefixed with a small colored arrow:
>   • cyan ❯ "Tool call: Bash — git status → ALLOW (whitelist)"
>   • olive-yellow ❯ "Governor verdict cached: 3 reuses"
>   • magenta ❯ "WARNING: pre/findings/WARNING-perf-regression.md"
> At the bottom of the right column, a single-line text input field with
> a blue #0225c7 send button labeled "send".
>
> All typography in geometric open-source monospace at 11–13px. Strict
> palette only: cyan #00a3a5, olive-yellow #a68f00, blue #0225c7, magenta
> #c930c7, body #333333, grays. ABSOLUTELY NO red, NO green, NO orange.
> Red-green-color-blind-friendly. Calm, technical, minimal, no decorative
> shapes, no glow. Do NOT depict any specific operating system's window
> chrome, menu bar, dock, or app icons.

**中文 prompt:**
> 1760×1100 的开发者运维控制台产品截图 mock, 标题 "pre_ui · CEO console".
> 扁平 2D 矢量风, 像真截图. 整个视口外面套一个通用终端样式窗口: 顶部细
> chrome 标题栏带**三个中性灰圆点** (**严禁**红黄绿, 均为灰 #999999, 直径
> 10px), 灰色居中标题 "pre · CEO — agents — zsh", 右上角小时钟
> "14:22:07". 全部文字使用几何开源等宽编码字体 (**不要** Menlo / Monaco /
> SF Mono / SF Pro / Courier New). 标题栏下方一排 tab bar, 三个 tab:
> "agents" (active, 下划线蓝 #0225c7), "usage", "settings", 背景浅灰
> #f5f5f5.
>
> 主体内容两栏:
>
> 左栏 (320px 宽, 浅灰 #f5f5f5 背景, 1px 边框 #d0d0d0): agent 列表 5 行,
> 每行: 6px 彩色状态圆点 + 等宽字体 agent 名 + 小 pill 徽章 + 时间戳:
>   • "node-A/worker-01" 青色点, 青色 "supervised" pill, "14:21"
>   • "node-A/worker-02" 橄榄黄点, 橄榄黄 "autonomous" pill, "14:18"
>   • "node-B/ceo-1" 品红点, 品红 "ceo" pill, "14:19"
>   • "node-B/freerun-3" 橄榄黄点, 品红 "freerun" pill, "14:15"
>   • "node-C/observer" 灰点, 灰色 "offline" pill, "13:58"
>
> 右栏 (剩余空间, 白底): 聊天 / 活动面板, 三条等宽字体消息, 每条前面有
> 小彩色箭头:
>   • 青色 ❯ "Tool call: Bash — git status → ALLOW (whitelist)"
>   • 橄榄黄 ❯ "Governor verdict cached: 3 reuses"
>   • 品红 ❯ "WARNING: pre/findings/WARNING-perf-regression.md"
> 右栏底部单行输入框, 跟一个蓝 #0225c7 的 "send" 按钮.
>
> 全部字体几何开源等宽编码字体, 11–13px. 严格只用这套配色: 青 #00a3a5,
> 橄榄黄 #a68f00, 蓝 #0225c7, 品红 #c930c7, body #333333, 灰. **严禁**
> 红绿橙. 红绿色弱友好. 冷静技术, 极简, 不要装饰图形, 不要光晕.
> **不要**画任何特定操作系统的窗口 chrome / 菜单栏 / dock / app 图标.

---

## 4. Architecture 插图 (可选, `./assets/architecture-illustration.png`)

> 用途: 如果觉得 ASCII 图不够 "官网", 可生成一张更精致的同款架构插图.
> 不强求 — 当前 ASCII 已经够用. 输出尺寸: **1600×900 PNG**.

**English prompt:**
> A 1600×900 architecture diagram illustration for an open-source agent
> orchestration framework called "pre". Flat 2D vector style, minimalist
> developer-tool aesthetic, isometric-leaning but mostly straight-on.
> White #ffffff background. All text uses a geometric open-source
> monospace coding font (NOT Menlo / Monaco / SF Mono / SF Pro / Courier
> New). Strict palette only: cyan #00a3a5, olive-yellow #a68f00, blue
> #0225c7, magenta #c930c7, grays #999999 / #d0d0d0, body #333333.
> ABSOLUTELY NO red, NO green, NO orange. Red-green-color-blind-friendly.
>
> Layout (left to right):
>   1. On the far left, a stylized "Claude Code Agent" box (rounded
>      rectangle, light gray fill, dark border, blue label).
>   2. Two arrows leave the agent box:
>        - Top arrow labeled "Tool call" goes to a vertical stack of FIVE
>          small rounded rectangles representing the PreToolUse pipeline:
>          "Blacklist" (magenta), "Supply-chain" (olive-yellow),
>          "Whitelist" (cyan), "Cache" (cyan), "Governor (LLM)" (blue).
>        - Bottom arrow labeled "Stop" goes to a single rounded rectangle
>          "Stop Hook (observer)" in olive-yellow.
>   3. In the middle column, both pipelines converge on a stylized
>      "pre_mcp" box (cyan border) connected via "MCP stdio" arrow.
>   4. On the right, a large hub labeled "Master" (magenta border, bold)
>      with three branches going to "Node A", "Node B", "Node C" boxes
>      (blue border). Each Node has one or two "Driver" sub-boxes (gray
>      border) attached. A separate horizontal arrow from "Master" labeled
>      "HTTP" goes UP to a small box "Browser GUI (pre_ui)" (blue border).
>
> All boxes use geometric open-source monospace labels at small size.
> Arrows are thin, dark gray, with arrowheads. Soft drop shadows under
> each box. Lots of whitespace between sections. No glow, no neon, no
> gradient backgrounds. Do NOT depict any specific operating system's
> visual elements.

**中文 prompt:**
> 1600×900 架构图插画, 开源 agent 编排框架 "pre". 扁平 2D 矢量, 极简
> 开发者工具美学, 略带 isometric 但基本正视图. 白底 #ffffff. 全部文字
> 使用几何开源等宽编码字体 (**不要** Menlo / Monaco / SF Mono / SF Pro /
> Courier New). **严格只用**: 青 #00a3a5, 橄榄黄 #a68f00, 蓝 #0225c7,
> 品红 #c930c7, 灰 #999999 / #d0d0d0, body #333333. **严禁**红绿橙. 红绿
> 色弱友好.
>
> 布局 (左到右):
>   1. 最左是一个 "Claude Code Agent" 圆角矩形 (浅灰填充, 深色边框, 蓝色
>      标签).
>   2. 两条箭头从 agent 出发:
>        - 上箭头 "Tool call" 接到 PreToolUse 5 段流水线 (竖向叠 5 个小
>          圆角矩形): "Blacklist" (品红), "Supply-chain" (橄榄黄),
>          "Whitelist" (青), "Cache" (青), "Governor (LLM)" (蓝).
>        - 下箭头 "Stop" 接一个 "Stop Hook (observer)" 圆角矩形 (橄榄黄).
>   3. 中间一列两条流水线汇合到 "pre_mcp" 盒子 (青色边框), 用 "MCP stdio"
>      箭头连接.
>   4. 右边一个大的 "Master" hub (品红边框, 加粗), 三个分支接到 "Node A"
>      "Node B" "Node C" (蓝色边框). 每个 Node 下面挂 1-2 个 "Driver" 子
>      盒 (灰色边框). 另有一条水平箭头从 "Master" 向**上**, 标 "HTTP",
>      接到 "Browser GUI (pre_ui)" 小盒 (蓝色边框).
>
> 所有盒子用几何开源等宽编码字体标签, 字号小. 箭头细, 深灰色, 带箭头
> 头. 每个盒子下面淡淡阴影. section 之间留白多. 不要光晕, 不要霓虹,
> 不要渐变背景. **不要**画任何特定操作系统的视觉元素.

---

## 生成完之后

放进 `./assets/` 目录,文件名分别为:

| 文件 | 用途 | HTML / CSS 引用位置 |
|---|---|---|
| `logo.svg` 或 `logo.png` | 主 logo (可选, 当前用 inline favicon.svg) | 暂未引用; 想加可在 `.dock-brand` 内嵌入 `<img>` |
| `og-image.png` | OG / Twitter card | `<meta property="og:image" content="./assets/og-image.png">` |
| `gui-preview.png` | GUI 章节预览图 | 替换 `index.html` 中 `#gui-placeholder` 的 div, 改成 `<img src="./assets/gui-preview.png" alt="pre_ui screenshot">` |
| `architecture-illustration.png` | (可选) 替代 ASCII 架构图 | 替换 `.arch-body` 里的 `<pre>` 块 |

放好后直接刷新 `index.html` 即可看到效果。

## 收图后的合规自检

生成的图入仓前 grep 一遍, 确认 GPT 没擅自加回专有元素:

```bash
# 1. 看图里有没有 macOS/Apple/Windows 风格的可识别 UI
# 2. 字体形状是否与 SF Pro / Menlo / Monaco 高度相似 (圆点字宽是否过度模仿)
# 3. 流量灯圆点是否被 GPT 画成红黄绿 (必为中性灰)
# 4. 必要时重新生成 + 调整 prompt 强调 "NO Apple / NO macOS / NO Windows"
```

任何疑虑 → 重新生成, 不要带风险入仓.
