# 开源设计合规说明 (Apple trade dress / 专有字体规避)

本文档记录 `pre_web` (官方网站 pre.ceo 源码) 在视觉资产、字体选型与 GPT 生图
指令上对 **Apple 专有版权 / 商业外观 (trade dress)** 与其他厂商专有字体的主
动规避. 目标: 仓库作为公开开源项目分发时, 不引入任何明确侵权风险, 也不留下
"刻意模仿 macOS / iOS UI" 的自陈证据.

参考仓: `pre_ui` (github.com/pre-ceo/pre_ui), commit `a989cee` —
本文档以该仓 `docs/OPENSOURCE_DESIGN_COMPLIANCE.md` 为模板, 针对 `pre_web`
的实际命中调整.

---

## 1. 风险背景

| 类别 | 风险 | 案例 |
|------|------|------|
| **字体许可** | **极高** | San Francisco / SF Pro / SF Mono / New York 仅限苹果生态使用; Menlo / Monaco 是 macOS 私有字体; Courier New 是 Microsoft + Adobe 专有 |
| **系统图标** | 高 | SF Symbols 等系统图标 — 不可在非 Apple 项目使用 |
| **trade dress** | 中-高 | 流量灯红黄绿配色 (#ff5f57 / #ffbd2e / #28c940), 像素级抄袭 Finder / Terminal 整体布局 |
| **自陈意图** | 中 | 项目文档/注释中 "对齐 macOS Terminal" / "macOS-style" / "Big Sur 美学" 类措辞, 在法律纠纷中可被援引为故意复刻证据 |
| **GPT 生图指令** | 中-高 | `assets/IMAGE_PROMPTS.md` 是 git tracked 的开源公开文件; 若 prompts 里直接写 "macOS Big Sur" 等, 既留下复刻意图证据, 又会引导模型输出可识别的专有 UI 元素 |
| **平台元数据** | 低 (公开标准) | `apple-mobile-web-app-*` meta tag, viewport-fit, theme-color — Apple Safari 文档公开发布鼓励使用 (本项目当前未使用) |

参考: 苹果对 "界面抄袭" 的法务历来强硬; GitHub DMCA 响应迅速, 一旦被投诉
项目可能直接下架; 严谨企业用户在引入开源组件前会跑许可证扫描, 闭源/侵权
资产会被自动排除.

---

## 2. 全仓 audit (本次 hardening 前的命中清单)

执行命令:

```bash
grep -rniE "menlo|monaco|courier|san[- ]?francisco|sf[- ]?pro|sf[- ]?mono|new[- ]?york|apple|macos|mac os|iOS|cupertino|big sur" \
  --include='*.css' --include='*.html' --include='*.js' --include='*.svg' --include='*.md' \
  . 2>/dev/null
```

**命中总数: 28** (高: 2 · 中: 26 · 低: 0)

### 高风险 (font-family 中实际使用专有字体名)

| 文件 | 行 | 措辞 |
|------|----|------|
| `css/theme.css` | 30 | `--font-mono: 'Menlo', 'Monaco', 'Courier New', monospace;` |
| `assets/favicon.svg` | 9 | `font-family="Menlo, Monaco, 'Courier New', monospace"` |

### 中风险 (注释 / 文档 / GPT prompt 自陈复刻措辞或字体名)

| 文件 | 行 | 措辞 | 类型 |
|------|----|------|------|
| `index.html` | 21 | `Dock (macOS-style vertical dock, ...)` | 注释 |
| `css/theme.css` | 1 | `沿用 pre_ui 的 macOS Terminal LIGHT 配色 token` | 注释 |
| `css/theme.css` | 67 | `=== macOS terminal chrome ===` | 注释 |
| `css/site.css` | 15 | `Dock (macOS-style 左侧固定; ...)` | 注释 |
| `css/site.css` | 74 | `=== 分隔线 (macOS dock 范式: ...) ===` | 注释 |
| `css/site.css` | 118 | `macOS dock 范式: active item 旁边一颗小点` | 注释 |
| `assets/IMAGE_PROMPTS.md` | 7-235 | 多处 `macOS Big Sur terminal window aesthetic` / `Menlo / Monaco monospace typography` / `macOS Big Sur 终端窗口美学` | GPT prompt + 模板 |

### 低风险

(无)

---

## 3. 已采取调整

### 3.1 字体链整体替换 (`css/theme.css` + `assets/favicon.svg`)

**改前** (CSS):

```css
--font-mono: 'Menlo', 'Monaco', 'Courier New', monospace;
```

**改后**:

```css
--font-mono: ui-monospace,
             'Cascadia Mono', 'Source Code Pro', 'JetBrains Mono',
             'DejaVu Sans Mono', 'Liberation Mono', Consolas, monospace;
```

SVG favicon 同步替换 `font-family` 属性.

| 字体 | 来源 | 许可 |
|------|------|------|
| `ui-monospace` | CSS Fonts L4 关键字 | 浏览器解析, 由 OS 提供默认 monospace; 不引用具体字体名 |
| `Cascadia Mono` | Microsoft (Windows Terminal) | SIL OFL 1.1 |
| `Source Code Pro` | Adobe | SIL OFL 1.1 |
| `JetBrains Mono` | JetBrains | SIL OFL 1.1 |
| `DejaVu Sans Mono` | DejaVu 项目 (Linux 常驻) | DejaVu license (MIT-like) |
| `Liberation Mono` | Red Hat | SIL OFL 1.1 |
| `Consolas` | Microsoft (Windows 内置) | 专有但用户机器自带, 不打包分发 |
| `monospace` | CSS 通用关键字 | — |

**严格不引用**: Menlo / Monaco / SF Mono / SF Pro / San Francisco / New York /
Courier New / Courier.

### 3.2 注释与措辞通用化

全部 `macOS-style` / `macOS Terminal` / `macOS dock 范式` 等具体平台表述
改为通用术语:

| 改前 | 改后 |
|------|------|
| `pre_web — 沿用 pre_ui 的 macOS Terminal LIGHT 配色 token.` | `pre_web — 沿用 pre_ui 的 terminal LIGHT 配色 token. 通用 cli prompt 范式, 不复刻任何特定平台 trade dress.` |
| `=== macOS terminal chrome ===` | `=== 终端窗口外壳 (通用 cli chrome: 圆角 + 投影 + title-bar 三圆点; 不复刻任何特定平台. 圆点尺寸 / 配色与各专有平台脱钩.) ===` |
| `Dock (macOS-style vertical dock, ...)` (HTML 注释) | `Dock (通用 vertical dock 范式, ...; 不复刻任何特定平台 trade dress, 见 docs/OPENSOURCE_DESIGN_COMPLIANCE.md)` |
| `Dock (macOS-style 左侧固定; ...)` (CSS 注释) | `Dock (左侧固定的浮动 app launcher; ...). 通用 dock 范式 (Linux GNOME/KDE/Ubuntu 等亦用类似形态), 不复刻任何特定平台 trade dress.` |
| `=== 分隔线 (macOS dock 范式: ...) ===` | `=== 分隔线 (通用 dock 范式: 在不同 group 间加一条短分割) ===` |
| `macOS dock 范式: active item 旁边一颗小点指示` | `通用 dock 范式: active item 旁边一颗小点指示` |

### 3.3 窗口 chrome 圆点 (title-bar 三圆点)

形态保留 (横排 3 个小圆点是通用 window/cli chrome 元素, 多个开源 terminal 模
拟器也采用), 但 **配色 + 尺寸** 与任何特定平台脱钩:

- **配色**: 统一 `var(--dim)` 中性灰. **严禁**复刻 Apple 流量灯的
  `#ff5f57 / #ffbd2e / #28c940` (同时满足项目本身的 "严禁红绿" 规则 — 用户
  红绿色弱).
- **尺寸**: 12px → **10px** (避开 macOS Terminal 标志性的 12-13px 尺寸).
- **CSS 注释明确写出**: "通用 window/cli 范式, 非任何特定平台独占".

### 3.4 GPT 生图指令 (`assets/IMAGE_PROMPTS.md`) — 重写

`IMAGE_PROMPTS.md` 是 git tracked 的开源公开文件, 比 CSS 注释更敏感:

1. **公开**: 任何人 clone 仓都能看到
2. **意图证据**: prompt 直白写出了我们想要的视觉; "macOS Big Sur" 写在里面
   等于自我承认是在复刻
3. **生成结果污染**: GPT 看到 "macOS Big Sur" 会更激进地输出可识别的专有
   UI 元素, 图片入仓即引入侵权风险

整篇 prompt 重写:

| 改前 | 改后 |
|------|------|
| `flat 2D vector illustration, macOS Big Sur terminal window aesthetic` | `flat 2D vector illustration, minimalist developer-tool aesthetic. A terminal-style window with rounded corners (radius 8px), a thin chrome-style title bar across the top, and a clean white content area.` |
| `Menlo / Monaco monospace typography` | `a generic geometric monospace coding font (open-source style — JetBrains Mono / Cascadia Mono / Source Code Pro / Fira Code look). DO NOT use Menlo, Monaco, SF Mono, SF Pro, San Francisco, New York, Courier New, or any proprietary system font.` |
| (无显式禁止段) | 顶部加上"合规备注", 显式列出禁止词列表, 并在每张图 prompt 末尾追加 `Do NOT reference, depict, or evoke any specific desktop or mobile operating system's identifiable UI` |
| (无收图自检) | 文末新增 "收图后的合规自检" 步骤, 收图后 grep + 视觉对比, 防止 GPT 擅自加回专有元素 |

---

## 4. 仍保留的元素 + 合规依据

### 4.1 `.terminal` 圆角 + 投影 + title-bar 三圆点形态 — **保留**

"带圆角和阴影的窗口" 是通用 GUI 范式, 不专属任何平台 (例如 Linux GNOME /
KDE, Windows 11, Web 上的 Material Design 等均采用类似元素). 整体形态 +
中性灰圆点 (10px, 非 12-13px) + 开源字体后, 与 macOS Terminal 的视觉相似度
已大幅下降, trade dress 风险可控.

### 4.2 站点 dock 形态 — **保留**

左侧浮动 dock 是跨平台通用的 app launcher 范式 (Linux GNOME / Ubuntu /
elementary OS / Plasma / Web app 等均采用), 不专属任何平台. 配色 / 尺寸 /
图标符号 (geometric unicode `⧉ ▦ ≣ $_ ▲ ▣ ★` 等, 非任何特定平台 icon font)
与 Apple Dock 视觉脱钩.

### 4.3 dock 玻璃质感 (`backdrop-filter: blur+saturate`) — **保留**

`backdrop-filter` 是 CSS Filter Effects L1 标准属性, 多个非 Apple 平台 (Linux
GNOME 41+ blur, Windows 11 mica, web app 等) 均采用半透明毛玻璃效果. 不构成
Apple 专有特征.

### 4.4 GPT prompts 中的负向引用 (禁止词列表) — **保留**

`IMAGE_PROMPTS.md` 中出现 `Menlo / Monaco / SF Pro / macOS / Big Sur` 等词
全部位于**禁止列表上下文**中 (告诉 GPT 不要生成这些, 告诉读者要规避哪些).
这是必要引用, 不构成自陈复刻意图 — 与开源软件 license header 中列出 "不允许
做 X" 同理. 与 pre_ui 合规文档采取相同处理.

---

## 5. 后续监控建议

### 5.1 pre-commit / CI lint

在仓库 pre-commit hook (或 CI) 内加一道 grep, 防止专有字体名 / 平台关键词
回潮. **要点**: 用 `font-family` 上下文限定字体名 grep, 否则会误报合规文档与
IMAGE_PROMPTS 中的禁止列表.

```bash
# 1. 禁字体名 — 仅在 font-family 内禁止, 合规文档/prompt 中的负向引用豁免
if grep -rniE "font-family[^;]*(menlo|monaco|sf[- ]?mono|sf[- ]?pro|san[- ]?francisco|new[- ]?york|courier)" \
   --include='*.css' --include='*.html' --include='*.svg' . ; then
  echo "FAIL: 禁用专有字体名出现在 font-family 中"
  exit 1
fi

# 2. 禁刻意复刻措辞 — 跨语言 (CSS / Markdown / HTML 注释)
#    豁免: 合规文档自身 (OPENSOURCE_DESIGN_COMPLIANCE.md) + IMAGE_PROMPTS.md
#    中的禁止列表上下文 (那里出现是为了告诉读者规避什么)
if grep -rniE "(对齐|复刻|模仿|aesthetic|style)[^.]*(macos|mac os|apple|iOS|big sur|cupertino)" \
   --include='*.css' --include='*.md' --include='*.html' --include='*.js' . \
   | grep -v "OPENSOURCE_DESIGN_COMPLIANCE" \
   | grep -v "IMAGE_PROMPTS"; then
  echo "FAIL: 文档/注释中出现刻意复刻特定平台的措辞"
  exit 1
fi
```

### 5.2 上游字体 vendor (可选, 增强 cross-OS 一致性)

如果未来希望脱离用户机器自带字体, 提供更一致的视觉, 可 vendor 一份开源等
宽字体 (SIL OFL):

- 推荐: **JetBrains Mono** (https://www.jetbrains.com/lp/mono/) — 专为代码
  屏幕优化, SIL OFL 1.1.
- 或: **Cascadia Mono** (https://github.com/microsoft/cascadia-code) —
  Microsoft, SIL OFL 1.1.
- 或: **Fira Code** (https://github.com/tonsky/FiraCode) — SIL OFL.

vendor 时:
1. 把 woff2 文件放 `assets/fonts/`,
2. CSS 用 `@font-face` 引入 + SRI hash,
3. 在仓库根 `LICENSE-fonts` 或 `THIRD_PARTY_LICENSES.md` 内附完整 OFL 文本
   与字体作者署名 (OFL 合规要求),
4. 同时**保留**当前的 `ui-monospace` + 系统字体 fallback 链.

### 5.3 GPT 生图后的合规自检 (新增)

任何 `IMAGE_PROMPTS.md` 列出的图生成完成后, **入仓前**:

1. **视觉对比**: 将生成图与 macOS Terminal / Finder / Safari 截图并排,
   主观判断 "一眼可识别为非 Apple 应用" 即过关.
2. **细节核查**:
   - 流量灯圆点是否被 GPT 画成红黄绿? → 必为中性灰
   - 字体形状是否过度模仿 SF Pro / Menlo / Monaco? → 看字符宽度比例
   - 窗口右上角是否出现 macOS 标志性 "三个填充态/hover 态" 圆点细节? → 不应有
   - 是否出现 dock / menu bar / system tray 等任何平台特征? → 不应有
3. **疑虑则重新生成**: 在 prompt 里强化 "NO Apple / NO macOS / NO Windows /
   NO iOS / NO Big Sur" 等禁止词.

### 5.4 文档与代码同步评审

任何新页面 / 新组件 PR review 时同步检查:

- CSS 注释 / HTML 注释中没有新增 "对齐 macOS" / "macOS-style" 类措辞
- 新增字体引用走 `var(--font-mono)`, 不内联具体字体名
- 新增 GPT prompt 沿用 `IMAGE_PROMPTS.md` 顶部的合规模板

---

## 6. 与 pre_ui 的差异

`pre_web` 是 landing page, 不是运维 console, 相比 pre_ui 范围更窄:

| 维度 | pre_ui | pre_web |
|------|--------|---------|
| **运行时** | 浏览器 SPA + Python self-proxy | 纯静态 HTML/CSS/JS, 任何 web server 都能 serve |
| **mobile meta tag** | 用 `apple-mobile-web-app-*` (合规依据: W3C/Apple 公开互操作标准) | **未使用** — landing page 不需要 "添加到主屏幕" |
| **GPT 生图** | 不涉及 — pre_ui 没有 IMAGE_PROMPTS.md | **涉及** — `assets/IMAGE_PROMPTS.md` 是 pre_web 独有合规面, 已整篇重写 |
| **dock 形态** | 无 dock — 用 tab-bar | **有 dock** — 通用范式, 与 Apple Dock 配色 / 尺寸 / 图标符号脱钩, 视觉脱钩说明已纳入本文档 §4.2 |
| **toolkit** | 零框架 vanilla JS | 零框架 vanilla JS (与 pre_ui 一致) |

`pre_web` 当前**未使用** React / Vue / Svelte 等组件库, 因此不存在第三方 UI
kit 引入 Apple 视觉资产的风险面.

---

## 7. 一句话总结

**字体走开源链, 措辞通用化, 配色脱钩 Apple trade dress, GPT 生图 prompts
显式列出禁止词并要求 GPT 不复刻任何特定平台 UI, 文档显式声明 "不复刻" 立场.**
仓库公开分发不引入明确的版权 / trade dress 侵权风险.

---

## 8. 2026-05-14 第二轮 hardening — 拆 macOS 窗口 chrome + dock

参考 pre_ui commit `9116477` 与 [`VISUAL_STYLE_GUIDE.md`](https://github.com/pre-ceo/pre_ui/blob/main/docs/VISUAL_STYLE_GUIDE.md),
sibling 项目一致性派单要求把残留的 macOS window-chrome 风范 + 上轮自留的
左侧浮动 dock 一并拆除, 改成扁平 IDE 风的 appbar + tab-bar.

### 8.1 拆除清单

| 项 | 原位置 | 处理 |
|----|--------|------|
| `.terminal` 圆角外壳 (每 section 都套) | `css/theme.css` + 每 section | **删** |
| `.title-bar` + `.wc` + `.wb` + `.tt` (三圆点 + 居中标题) | `css/theme.css` | **删** (圆点 trade dress 风险即使灰化仍属 macOS Terminal 范式) |
| `box-shadow` 在窗口外壳 | `css/theme.css` `.terminal` | **删** (无投影) |
| `border-radius: 6-8px` 在顶级 chrome | `css/theme.css` `.terminal` | **删** (平直 0 圆角) |
| `.dock` 左侧浮动 + 玻璃质感 | `css/site.css` `.dock` | **删** (整块 dock 移除) |
| `.dock-brand` / `.dock-item` / `.dock-glyph` / `.dock-sep` / `.dock-lang` | `css/site.css` + `index.html` | **删** |
| `<div class="nav-shell">` ⬢ 顶部 sticky `.terminal` nav | `index.html` | **删** |
| `<a class="nav-link">` | `index.html` | **删** → 改 `<a class="tab">` |
| `<div class="terminal">` 每 section 嵌套 | `index.html` | **删** → 每 section 直接 `<section class="section">` |
| `<div class="wc"><span class="wb"></span>...` 流量灯 | `index.html` | **删** (8 处, 每 section 头各一组) |
| `<span class="tt">title</span>` 居中标题 | `index.html` | **删** → 改 `<div class="section-head">` 左对齐 `#anchor + 元信息` |

### 8.2 加入清单 (按 pre_ui VISUAL_STYLE_GUIDE.md 同款)

| 项 | 位置 | 用途 |
|----|------|------|
| `header, nav, main, section, aside, footer { margin: 0; padding: 0; }` 全局 reset | `css/theme.css` | CLAUDE.md #8 强制: 顶级结构元素零内外距 |
| `.appbar` (平直 IDE 风) | `css/theme.css` + `index.html` | 替代窗口 title-bar — 平直 1px 下边界, 左 brand + ctx, 右辅助 (无圆角无阴影) |
| `.tab-bar` + `.tab` | `css/theme.css` + `index.html` | 顶部锚点导航, sticky on top, active 反白 + 蓝下边线 |
| `.section` + `.section-head` | `css/site.css` + `index.html` | section 容器贴边, head 左 `# anchor` + 右元信息 |
| `.status-tag.{s,e,w,b,m}` | `css/theme.css` + `index.html` | 文本风 `[ok]/[hook]/[bus]/...` 替代 pill 圆角 |
| `.term-row` | `css/theme.css` | 列表项 2 行 + 反白 + 左 cyan border (预备 class, landing 当前未渲染) |
| `scroll-margin-top: 64px` | `css/site.css` `.section` | sticky tab-bar 高度补偿, anchor 跳转避免被遮 |

### 8.3 本轮 audit (按 pre_ui VISUAL_STYLE_GUIDE.md §12 4 条)

| audit | 命中 | 说明 |
|-------|------|------|
| 1. font-family 字体禁词 | **0** | `--font-mono` 仍走 `ui-monospace` 开源链 |
| 2. `max-width + margin: auto` 居中范式 | **0** | 全宽贴边 |
| 3. `red`/`green`/`#ff****` 字面色 | **0** | 全走 `var()` |
| 4. `macos`/`apple hig`/`ios safari`/`.terminal[ {]`/`.title-bar` | **2** (反向引用) | `css/theme.css` 注释 "不复刻 macOS" / "拒 macOS 窗口范式" — 跟 pre_ui `shared/theme.css` 反向引用决策一致, 是合规防御性表述 |

**接近零命中**, 全部豁免命中均为反向声明性引用.

### 8.4 决策记录

- **dock 移除决策**: 上一版用户曾要求 macOS-Dock-style 左侧浮动 dock. 本轮派单
  来自 pre_ui (sibling 一致性要求), 明确要拆 dock 改 IDE 风 appbar — dock 形态
  本身视觉上跟 Apple Dock 关联较强 (即使配色脱钩仍有 trade dress 风险). 按
  派单优先级 (sibling 一致性 > 单仓 UI 偏好) 已拆.
- **反向引用保留**: pre_ui `theme.css` line 4/106 自己也保留 "不刻意复刻 macOS Terminal"
  / "跟 macOS 窗口范式划清界限" 这种反向声明性引用. pre_web 同款保留. 这种引用
  在法律上反而是**防御性的**: 显式声明"不复刻", 不构成自陈复刻意图.

---

_第一轮 hardening 完成: 2026-05-13 · audit 28 命中 (高 2 / 中 26 / 低 0)_
_第二轮 hardening 完成: 2026-05-14 · 4 条 audit 接近零命中_
