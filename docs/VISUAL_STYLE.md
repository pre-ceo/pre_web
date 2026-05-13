# pre_web 视觉风格

`pre_web` (官网 pre.ceo) 的视觉规范**单一来源**是 sibling 仓 `pre_ui` 的
[`docs/VISUAL_STYLE_GUIDE.md`](https://github.com/pre-ceo/pre_ui/blob/main/docs/VISUAL_STYLE_GUIDE.md)
(ref commit `9116477`). 本文只记录 `pre_web` 相对于该规范的**差异点**与**实例
对应**, 避免在两仓重复维护一份相同文档.

公开开源合规说明同款单一来源是
[`OPENSOURCE_DESIGN_COMPLIANCE.md`](./OPENSOURCE_DESIGN_COMPLIANCE.md), 跟
pre_ui 的同名文档对齐.

---

## 1. 核心规范 (引用 pre_ui VISUAL_STYLE_GUIDE.md)

直接照搬 — 任何修改都要在两仓同步:

| 规范节 | 状态 | pre_web 落点 |
|--------|------|--------------|
| §1 配色 token | 完全照搬 | `css/theme.css` `:root` |
| §2 字体链 (开源 monospace) | 完全照搬 | `css/theme.css` `--font-mono` |
| §3 填满优先 / 容器零 padding | 完全照搬 | `css/theme.css` `header, nav, main, section, aside, footer { margin: 0; padding: 0; }` + `css/site.css` 全 section 贴边 |
| §4 顶栏 appbar (平直 IDE 风) | 完全照搬 | `index.html` `<header class="appbar">` |
| §5 tab-bar (顶部 nav) | 完全照搬 | `index.html` `<nav class="tab-bar">`, sticky on top |
| §6 列表项 (2 行 + 反白 + 左 cyan border) | 部分采纳 — 见 §3 below | `css/theme.css` `.term-row` (landing page 当前未使用 — 留作组件预备) |
| §7 cli prompt 范式 (.pa/.pt/.if/.ab/.term-block) | 完全照搬 | hero / quickstart / findings 等 section 均用 |
| §8 状态点 .td | 完全照搬 | 当前 landing 暂未使用, theme 留 class |
| §9 状态映射 | 完全照搬 | feat-title 的 `[hook]/[bus]/[safety]/[mcp]/[notify]` 文本风 tag |
| §10 黑名单 | 完全照搬 (零命中, 见 §2 audit) | — |

---

## 2. 4 条 audit 结果 (验证规范遵守)

执行命令 (pre_ui VISUAL_STYLE_GUIDE §12):

```bash
# 1. 字体禁词
grep -rniE "font-family[^;]*(menlo|monaco|sf[- ]?mono|sf[- ]?pro|san[- ]?francisco|new[- ]?york|courier)" --include='*.css' --include='*.html' --include='*.svg' .

# 2. 居中范式
grep -rnE "max-width:[^;]+;[^}]*margin:[^;]*auto" --include='*.css' .

# 3. 红绿字面色
grep -rniE "color:[^;]*(red|green|#ff[0-9a-f]{4})" --include='*.css' .

# 4. macOS 自陈意图
grep -rniE "macos|apple hig|ios safari|\.terminal[ {]|\.title-bar" --include='*.css' --include='*.md' --include='*.html' .
```

**结果**:

| audit | 命中 | 说明 |
|-------|------|------|
| 1. 字体禁词 | 0 | `--font-mono` 走 `ui-monospace` 开源链 |
| 2. 居中范式 | 0 | 全宽贴边, 无 `max-width + margin: auto` |
| 3. 红绿字面色 | 0 | 全部走 `var(--cyan/yellow/blue/magenta/dim)` |
| 4. macOS 自陈 | 2 (反向引用) | `css/theme.css` 中 "不复刻 macOS" / "拒 macOS 窗口范式" — 跟 pre_ui `shared/theme.css` 的同款反向引用决策一致, 是合规防御性表述, 不是自陈复刻意图 |

---

## 3. pre_web 相对 pre_ui 的差异

| 维度 | pre_ui | pre_web |
|------|--------|---------|
| **运行时** | 浏览器 SPA + Python self-proxy | 纯静态 HTML/CSS/JS, 任何 web server 都能 serve |
| **页面性质** | 多 tab SPA (agents / usage / settings), 应用型 | 单页 landing site, 滚动型 |
| **tab-bar 行为** | SPA 路由切换 | anchor 锚点滚动 + scrollspy 自动高亮 active tab |
| **列表项** (`§6 .agent-row` / `.node-tab`) | landing 暂未需要, theme 中保留 `.term-row` class | 实际渲染了 6 张 feat card 网格 + 模式对照表 (而非列表) |
| **cli prompt 范式** (`§7`) | settings / usage 多处使用 | hero install 行 / quickstart 步骤 / findings 三行使用 |
| **GPT 生图** | 无 | 有 (`assets/IMAGE_PROMPTS.md` — 4 张图的双语 prompts), 已按合规规范要求 GPT 不复刻特定平台 |
| **dock 形态** | 无 | 上一版**曾**用 macOS-Dock-style 左侧浮动 dock, 本轮**已拆**, 改顺 pre_ui IDE 风 appbar + tab-bar (注: 用户曾要求 dock, 本轮按派单优先级覆盖) |
| **mobile meta** | `apple-mobile-web-app-*` (W3C 互操作标准, 合规) | 未使用 (landing page 不需要 "添加到主屏幕") |
| **Toolkit** | 零框架 vanilla JS | 与 pre_ui 一致, 零框架 vanilla JS |

---

## 4. 实例参考 (跟 pre_ui §11 表对应)

| 范式 | pre_ui 文件 | pre_web 文件 |
|------|-------------|--------------|
| appbar + tab-bar | `index.html` + `shared/components.js#appBar` | `index.html` (内联, 无组件库 — landing 单页不需要) |
| cli prompt 范式 | `js/settings.js#TEMPLATE` / `js/usage.js#TEMPLATE` | `index.html` hero / quickstart / findings sections |
| 状态 tag (文本风 `[ok]`) | `js/usage.js#statusTag` | `css/theme.css` `.status-tag.{s,e,w,b,m}` + index.html 6 张 feat / modes 表 |
| 列表项 2 行 + 反白 + 左 cyan border | `js/agents.js#rowHTML` + `css/agents.css` | `css/theme.css` `.term-row` (预备, 当前未渲染) |
| 全宽贴边 + 0 padding/margin 顶级容器 | `shared/theme.css` `header/nav/main` reset | `css/theme.css` 同款 reset + `css/site.css` `.section { padding: 0; margin: 0; }` |

---

## 5. 变更日志

| 日期 | 改动 | ref commit (pre_ui) |
|------|------|----------------------|
| 2026-05-13 | 初版 — `.terminal/.title-bar/.wb` macOS 窗口外壳 + dock | — |
| 2026-05-13 | 合规 hardening 1: 字体链开源化 + 措辞通用化 + 圆点 10px | pre_ui `a989cee` |
| 2026-05-14 | 合规 hardening 2 (本轮): **拆窗口 chrome 与 dock**, 改 appbar + tab-bar + 填满原则 + 列表项二行紧凑规范 + status-tag 文本风 | pre_ui `9116477` |
