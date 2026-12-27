<p align="center">
  <img src="./icon.svg" alt="Trace" width="92" />
</p>

<h1 align="center">Trace · DSH 多 Agent 实时操作面板</h1>

<p align="center">
  把主 Agent 和每个子 Agent 的推理、命令、文件写入、代码修改与工具调用，变成 DSH 右侧一块会思考、会打字、会呼吸的 JetBrains 风格工作区。
</p>

<p align="center">
  <a href="https://github.com/scpdr/dsh-trace/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/scpdr/dsh-trace/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-24a148.svg" /></a>
  <img alt="DSH 0.3.0-rc.5" src="https://img.shields.io/badge/DSH-0.3.0--rc.5-247bfd.svg" />
  <img alt="Node 22+" src="https://img.shields.io/badge/Node-22%2B-3c873a.svg" />
</p>

<p align="center">
  <img src="./docs/overview.png" alt="Trace 0.6.1 的 Agent 总览：短名芯片不挤压，每个 Agent 一个实时小窗，直接跟随自己的 Trace" width="360" />
  <img src="./docs/focus.png" alt="Trace 0.6.1 专注模式：选中 readme-checker 子 Agent 后查看它自己的实时现场" width="360" />
</p>

> 上图来自 DSH Desktop 中的实际运行截图：左边是 **Agent 总览**（每个 Agent 一个会自己滚动的实时 Trace 小窗，Agent 切换条使用短名并自动换行），右边是点选 readme-checker 子 Agent 后进入的 **专注视图**。另有 [时间线视图截图](docs/timeline.png)。

## 为什么是 Trace

Agent 干活时，过程通常淹没在很长的对话里：命令滚过去了，补丁只剩一句“已修改”，失败输出要翻很久；多个子 Agent 并行时，更难知道谁在写哪个文件、谁还在运行。Trace 把这些过程做成一个 **像 IDE 一样的右侧工作区**：

- **多 Agent 总览**：主 Agent 和每个本地子 Agent 各占一个小窗，小窗直接复用完整实时 Trace 舞台并跟随各自的事件流；点击任意小窗或「专注」，进入它自己的完整工作现场。总览不混入时间线或合并活动流。
- **实时（Live）**：当前 Agent 正在生成的推理、文件内容和命令直接出现在“编辑器”里；等待时保持当前现场，不再跳到无关文件。
- **时间线（Timeline）**：完整记录每一次操作，支持搜索、筛选、Turn 分组、Diff、真实输出和 Markdown 导出。
- **一个面板，三种平级视角**：顶栏切换「总览 / 实时 / 时间线」；总览看团队，实时看“现在在写什么”，时间线看“这一整轮到底做了什么”。

## 0.6.2：长操作详情不再把顶部图标和标题压掉

0.6.1 的滚轮交接与短名保留；0.6.2 修复总览小窗里长操作详情的裁切问题：

- **滚动整页，而不是只滚输出框**：`.trk-tool-body` / `.trk-generic-body` / `.trk-thinking-body` 都是 `flex` 居中滚动容器；旧版长内容时子项被 flex 挤压，外层没有产生可滚动高度，只有输出框自己的滚动条。现在子项保持固有高度，并用 `justify-content: safe center`，长内容从顶部开始并让整个舞台可滚。
- **总览小窗只保留一个滚动条**：小窗里的通用操作输出不再限制 `max-height`、不再内嵌滚动；图标、标题、描述和输出一起进入外层滚动，向上拉到顶就能看到原先被挡的 icon 与标题。
- **回归**：harness 中 90 行输出在旧版得到 `maxScroll=0`、icon 从 40px 被压到 26px；修复后 `maxScroll>0`，icon / 标题在顶部可见，滚到底再回到顶部仍可见。`npm test` 共 41 项通过（新增一项）。在真实 8-Agent 会话中验证：长 operation 小窗可滚回顶部看到图标与标题。

## 0.6.1：小窗滚到底后继续滚总览，Agent 短名不再挤

0.6.0 的独立 tag / GitHub Release 保持不变；0.6.1 修复总览的两个使用细节：

- **小窗与外层的滚轮交接**：小窗里的代码 / 控制台 / 文本还能滚动时，滚轮只滚小窗；小窗到顶或到底之后，剩余增量交给外层总览页面，不再卡在小窗边缘导致后面的 Agent 行看不到。总览只在小窗到达边界时接管滚轮，居中位置不会误滚页面。
- **Agent 用短名显示**：优先使用子 Agent 目录里的 `name`，其次从旧会话标题 `You are <role>, a teammate` 还原角色名，再压缩过长的任务描述；完整描述保留在 tooltip 和专注视图。同名短名会自动加 `#2` 等后缀，头像取短名前两个字符。
- **芯片自动换行、按钮更好点**：`AGENTS` 切换条不再横向裁切成长串省略号，改为一排排换行；芯片和顶栏视图按钮略微加大高度与字号，保留角色色、运行脉冲和操作计数。
- **对应测试**：新增 `overviewWheelDelta` 的纯函数边界测试（像素 / 行 / 页 deltaMode、顶/底 / 中间位置、Ctrl 缩放），以及短名恢复、同名去重、切换条换行和滚轮挂载的源码契约；`npm test` 共 40 项通过，并在 Edge 中完成真实 CSS + 滚轮双向交接回归。

## 0.6.0：总览不混时间线，每个 Agent 的小窗跟随自己的 Trace

0.5.0 已作为独立版本保留（tag 与 GitHub Release 均在）；0.6.0 在它之上完成总览与时间线的彻底分家：

- **三个平级视角**：顶栏直接切换 `总览 / 实时 / 时间线`。总览只展示团队实时现场；完整历史收在「时间线」视角，不再塞进总览卡片，也不再出现合并活动流。
- **小窗就是完整实时 Trace**：每个小窗直接复用专注视图的 `TraceStage`，按该 Agent 自己的事件流渲染文件草稿 / Diff、命令输出、工具调用、推理与回复文本；0.5.0 里“最新操作 + 输出”的缩略展示已移除。
- **各自订阅、各自跟随**：每个小窗独立 retain 自己的会话、订阅自己的 live store，并维护自己的滚动位置与自动跟随；某个小窗向上滚动只暂停该小窗，出现自己的“回到…”按钮，不影响其他 Agent。
- **每个 Agent 一个颜色**：主 Agent 为钴蓝，后续成员按名册顺序使用紫、琥珀、青绿、玫红等 10 色身份色；头像、Agent 芯片、小窗边线与状态点共用同一套颜色。状态保留 `LIVE / STREAM / THINKING / IDLE / ERROR`。
- **一键专注**：点击小窗任意位置或「专注」按钮，进入该 Agent 的完整实时工作现场；专注后顶栏的「时间线」展示该 Agent 的完整历史。顶部 Agent 切换条只列团队成员，不再混入「总览」芯片；顶栏的「总览」负责返回团队。
- **0.6.0 补齐的回归**：浅色 / 深色主题、窄栏宽度与 `prefers-reduced-motion` 都完成实测。减少动态时关闭全部 48 处 CSS 动画与过渡，逐字打字直接展示全文，滚动改为即时。
- **轻量但完整**：小窗内仍保留文件行号、增删统计、终端自动滚动、工具光核与进度条、思考指示和错误提示；每个小窗固定高度，完整内容点进专注或时间线查看。

所有动画仍只使用 CSS transform/opacity 与 `requestAnimationFrame`；开启 `prefers-reduced-motion: reduce` 时会直接展示完整内容并关闭位移动画。

## 功能

### 多 Agent 总览与专注

- **团队名册**：以当前根会话为起点，从 `subagentCatalog` 投影和会话列表的投影缓存构建本地 Agent 树；忽略 `external` 外部 Agent，避免把不属于当前会话的成员混进团队。
- **三视角顶栏**：多 Agent 会话时顶栏出现 `总览 / 实时 / 时间线` 三个平级按钮；总览是团队现场，实时是单个 Agent 的实时编辑器，时间线是单个 Agent 的完整操作历史。从总览点实时或时间线会打开主 Agent 的对应视图。
- **Agent 切换条**：团队存在两个及以上 Agent 时，总览、实时、时间线顶部出现 `AGENTS` 切换条：主 Agent 和每个子 Agent 各自带颜色圆点、运行脉冲和操作数；芯片显示短名并自动换行，完整任务名放在 tooltip。总览不在 Agent 芯片里重复出现。
- **总览指标**：`AGENTS`（运行中数量）、`OPERATIONS`（执行中数量）、`FILES`（命令次数）和 `ATTENTION`（需要查看的失败操作）；统计来自所有 Agent 的聚合。
- **Agent 实时小窗**：每个成员显示名字 / 别名、状态、一个完整的独立实时舞台（与专注视图同一个 `TraceStage`）以及操作 / 文件 / 命令统计。舞台跟随该 Agent 的 live store 切换文件、控制台、工具、推理和错误现场；等待模型时保留上一份 durable 现场。
- **小窗内自动跟随**：文件、命令输出和推理文本各自滚动；当用户在小窗中向上滚动，该小窗暂停跟随并显示跳转按钮。多个小窗的滚动位置与跟随状态互不干扰。
- **滚轮交还总览**：小窗滚到边界后继续滚动会把剩余增量交给总览页面；小窗仍在中间时则先滚小窗，方便一路滚到后面的 Agent 行。
- **专注**：点击任意小窗或「专注」进入该 Agent 的实时工作现场；如果当前偏好是时间线，也会切到实时视图。专注子 Agent 时保留其会话连接，切回总览不丢团队上下文。
- **自动回退**：当前选中的子 Agent 不在名册中时，自动回到总览（单人会话则回到主 Agent）。

### 实时工作区（Live Editor）

- **文件实时预览**：`write` / `edit` / `apply_patch` 的参数一到达就解析出草稿 diff；多文件补丁显示标签页，正在流式写入的文件自动切到前台，支持在标签间手动切换。
- **完整文件视图**：实时文件不再截断为前若干行；默认自动换行，长行完整显示。工具栏有“换行”与“仅看改动”开关，方便在完整上下文和最小 diff 之间切换。
- **类 JetBrains 编辑器细节**：面包屑路径、文件图标与类型徽标、行号、旧/新双行号、增删背景色和轻量语法着色；Markdown、JS/TS/JSX/TSX、JSON、CSS、HTML、Python、Shell、PowerShell、YAML、SQL 等常见扩展名都可识别。
- **打字机节奏**：新增文本按光标位置逐字出现，光标做柔和呼吸；流式内容停止后自动补齐全文。写入积压越多速度越快，接近末尾时慢下来。
- **红色删除预演**：修改/重写时，被替换的旧行先以红色删除行出现，紧接着新行绿色写入；头部显示“正在重写”。
- **写代码 HUD 与 Diff 色带**：`正在书写 / 正在重写 / 正在生成补丁 / 正在读取原文` 状态带、当前行号、字符进度和跳动节拍器；文件上方有 3px 的增删分布色带。
- **流式工具调用**：`LIVE TOOL CALL` 舞台按行为着色，展示旋转光核、粒子、命令参数流、三阶段进度和实时字符数；参数尚未完整时已解析字段先显示，不会整块消失。
- **推理与文本**：展示正在书写的分析/说理段落和光标；两步之间的思考间隙保留上一份 durable 现场，不跳去无关文件。
- **命令输出与控制台**：命令结束时原地切到终端视图，显示工作目录、退出码、stdout/stderr 和长输出降级；超长输出会被截断并给出提示。
- **最近操作抽屉**：底部“执行轨迹”状态条显示当前 Agent 的操作总数和最新操作；点击“最近操作”展开最近 8 条，点击任意一条进入完整时间线。
- **自动跟随与回到底部**：
  - 开启自动跟随时，停在底部就会跟随新事件、新行和新字符；
  - 用户向上滚动后暂停跟随，不抢滚动条；
  - 底部按钮按场景显示“回到生成位置”“回到末尾并跟随”“跳到最新输出”“回到最新内容”“跳到最新”；
  - 关闭跟随后，按钮会同时重新开启跟随。

### 操作时间线（Timeline）

- **覆盖工具**：`pwsh` / `bash` / `shell`、`read` / `write` / `edit` / `apply_patch`、`grep` / `glob`、`web_search` / `web_fetch`、`subagent` / `workflow` / 团队任务，以及 `cua_run_code`、`todo_write`、`present` 等；未识别的工具归入“其他”，同样展示输入和输出。
- **卡片与分组**：每项操作有分类色图标、工具名、动作摘要、状态、耗时、时间戳和调用 ID；按用户轮次分组，支持折叠。
- **状态生命周期**：`running` → `done` / `error`，支持后台任务完成后的回填；当前运行项有脉冲指示与实时计时器。
- **Diff 与终端**：真实 diff 优先；没有真实 diff 时显示由调用参数生成的预演并明确标注。终端卡片保留命令、cwd、退出码、stdout/stderr、后台任务信息和输出折叠。
- **搜索与筛选**：全部 / 文件 / 命令 / 检索 / 其他分类芯片；点击统计磁贴按状态过滤；搜索高亮工具名、摘要、路径、命令、URL、查询词、调用 ID 和输出。
- **复制与摘要**：可复制命令、路径、调用 ID、输出，或某一项/整个会话的 Markdown 摘要。

### 与 DSH 的融合

- 作为右侧边栏独立标签页 **Trace** 注册，不占用对话栏，也不替换内置页面。
- 首次检测到某个会话有操作时自动打开一次；之后尊重用户的标签选择，不会每个操作都抢焦点。可在齿轮设置中关闭“自动打开面板”。
- 标签标题显示运行状态小圆点与当前运行中的操作数；团队存在时也会显示成员数。
- 面板随右侧边栏宽度自适应（容器查询 + 窄栏紧凑模式）。
- 通过 Shadow DOM 隔离样式，颜色使用 DSH 的 `--dsw-*` 语义 token，并跟随浅色/深色主题。
- 动效包括卡片扫光、活动脉冲、列表入场、光标呼吸、逐行打字、删除淡出、书写节拍器、Diff 色带、工具光核、粒子、按钮反馈和复制成功 toast；尊重 `prefers-reduced-motion`。

### 行为色彩

| 行为 | 主色 | 示例 |
| --- | --- | --- |
| 文件 | `#4c9ff5` 蓝 | 读取、写入、修改代码、补丁 |
| 命令 | `#e0a24a` 琥珀 | `pwsh` / `bash` / shell |
| 检索 | `#a78bfa` 紫 | `grep`、`glob`、搜索内容 |
| 网络 | `#35b8a2` 青 | `web_search`、`web_fetch` |
| 智能体 | `#e071ad` 粉 | `subagent`、`workflow`、团队任务 |
| 其他 | `#8792a2` 灰蓝 | CUA、todo、present 与未知工具 |

颜色会出现在小窗边线、阶段标签、工具光核、代码与命令舞台、时间线卡片和切换芯片里；每个 Agent 另外拥有一套独立的 10 色身份色。

## 安装

环境要求：

- DSH Desktop **0.3.0-rc.5**（Windows 实测；使用该版本的 sidebar-right、session projection 与 session list API）
- Node.js 22+ 与 npm（仅本地构建/测试需要）

### 从插件市场安装

在 DSH Desktop 的 **插件市场（dshmarket）** 中搜索 **Trace** 并一键安装。市场条目来自社区精选目录 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)，收录申请见 [awesome-dsh-plugin#27000](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/27000)；合并后会自动出现在 dshmarket 中。

### 从 GitHub Release 安装（免构建）

从 [Releases](https://github.com/scpdr/dsh-trace/releases/latest) 下载最新的 `dsh-trace-*.tgz`。它是预构建的标准 npm 包 tarball：目录收录后 dshmarket 会直接提供一键安装；也可以解压后把 `package/` 目录作为本地插件 bundle 加载。

### 从源码安装到 DSH

```bash
git clone https://github.com/scpdr/dsh-trace.git
cd dsh-trace
npm install
npm run build
npm test
```

然后在 DSH Desktop 中把当前目录作为**本地插件 bundle**安装并启用（插件管理器 → 安装本地插件/bundle → 选择 `dsh-trace` 目录），或者直接对本会话的 DSH Agent 说：

> 使用插件管理器，把 `C:\path\to\dsh-trace` 作为本地插件 bundle 安装并启用。

本仓库的 `lib/` 已包含构建产物，直接作为本地 bundle 安装也可以；只有修改了 `src/` 才需要重新 `npm run build`。

安装后：

1. 打开任意一个已有操作记录或新建的会话。
2. Agent 第一次调用工具时，右侧会自动出现 **Trace** 标签页；也可以点右侧栏的 `+` 手动打开。
3. 默认进入 **实时** 视图；如果当前会话有多个 Agent，默认先看到 **Agent 总览**。每个 Agent 的小窗会直接跟随它自己的实时 Trace；点击任意小窗或「专注」即可进入该 Agent 的完整工作现场，点顶栏「总览」回到团队。
4. 顶栏的 **总览 / 实时 / 时间线** 是三个平级视角：总览只看团队实时现场；实时看当前 Agent 正在写的内容；时间线查看该 Agent 的完整操作历史。总览中不混入时间线或合并活动流。
5. 如果标签页被关闭，下次有操作时它不会强行弹出（同一会话只自动打开一次）；可点 `+` 再次打开，或在齿轮里重新开启“自动打开面板”。

### 从 Agent Ops 迁移

0.3.0 将插件更名为 **Trace**，仓库地址也从 `dsh-agent-ops` 迁到 `dsh-trace`：

- 旧仓库会通过 GitHub 重定向到新地址。
- 会话投影的 key 仍是 `agentOperations`，因此已保存的会话历史无需重建。
- 旧的右侧标签页/插件条目需要替换为 `dsh-trace`。
- 自动打开、自动跟随、视图模式等本地偏好会从旧的 `dsh-agent-ops:*` key 自动读取，并在下次写入时迁移到 `dsh-trace:*`。

### 更新

```bash
git pull
npm install
npm run build
npm test
```

DSH Desktop 会热加载插件更新（0.6.2 已在 0.3.0-rc.5 上实测）；如果界面没有刷新，在插件管理器里重新启用 Trace，或重启 DSH 即可。

## 使用

1. **看团队**：有多个 Agent 时先看总览；顶部统计告诉你团队整体进度，下面的每个小窗则分别显示该 Agent 正在写的文件、正在跑的命令或正在思考的内容。
2. **看某个 Agent**：点击任意小窗、切换条里的 Agent 芯片或「专注」；右侧只展示它的实时/时间线操作。顶栏「总览」随时回到团队，子 Agent 的连接会在切回时释放。
3. **看现在**：实时视图显示当前 Agent 正在推理的段落、正在生成的文件草稿或工具输入。多文件补丁期间，新文件会自动切到前台，也可以点文件标签手动查看。
4. **看结果**：工具返回后，同一块区域原地切换为真实修改后的 Diff、命令输出或错误信息，不会把正在看的内容突然重置成空列表。
5. **看历史**：点顶栏 **时间线** 查看完整 Turn 分组、搜索、筛选和导出；实时视图底部仍保留“最近操作”抽屉，可快速扫最近 8 条。
6. **控制跟随**：停在底部时自动跟随；向上滚动暂停，底部出现跳转按钮；点击后回到最新内容并恢复跟随。
7. **带走结果**：在时间线卡片底部复制命令、路径、调用 ID、输出或该项 Markdown；在齿轮菜单复制整轮摘要。

### 实时阶段速查

| 阶段 | 你在面板里看到什么 |
| --- | --- |
| 推理 | “正在思考”的虚线占位、逐字出现的文本和光标 |
| 写文件 / 编辑 / 补丁 | 文件标签页、面包屑、新增/删除/上下文行、旧/新行号和实时字符数 |
| 正在写代码 | 绿色新增行逐字敲出、红色删除行淡出、当前行光晕、写代码 HUD、Diff 色带 |
| 参数未完整到达 | `LIVE TOOL CALL` 舞台：分类色光核、粒子、参数流、三阶段进度与字符计数 |
| 命令运行中 | 命令块、工作目录和扫描光带；完成后原地切为控制台输出 |
| 等待下一步 | 保留上一份真实文件 / 控制台 / 文本现场，不跳到无关文件 |
| 用户向上滚动 | 暂停自动跟随，底部出现“回到生成位置 / 回到末尾并跟随 / 跳到最新输出”等按钮 |

### 时间线字段速查

| 字段 | 说明 |
| --- | --- |
| 工具名 | 原始工具名，例如 `pwsh`、`apply_patch`、`cua_run_code` |
| 动作摘要 | 例如“运行命令”“读取文件”“修改代码”“搜索内容” |
| 状态 | 执行中 / 完成 / 失败；后台任务完成会回填到原卡片 |
| 耗时 | 运行中实时计时；结束后显示最终毫秒数或秒数 |
| 时间戳 | 调用开始时间（本地时区） |
| `callId` | 工具调用 ID，可复制用于排查 |
| `turn` | 所属用户轮次；没有 turn 元数据时归入“会话” |
| 输出 | 工具返回的文本；错误输出有单独样式 |
| Diff | 真实变更优先；无真实 diff 时显示调用参数还原的预演并标注 |

## 架构

```
src/index.js                   Host：只读 session projection `agentOperations`
src/client/index.jsx           Client：右侧边栏标签页、多 Agent 工作台与实时订阅根组件
src/client/track-model.js      纯数据层：流式 JSON 修复、草稿 Diff、live store 与阶段推导
src/client/track-view.jsx      实时编辑器 / 时间线 / 文件与代码渲染
src/client/agents-model.js     多 Agent 纯数据：名册聚合、颜色、总览统计与选择归一化
src/client/agents.jsx          Agent 切换条、总览小窗网格与 useAgentUniverse
src/client/use-projection.js   agentOperations 订阅、session list 订阅与子会话 retain
src/client/styles-track.js     JetBrains 风格实时工作区与多 Agent 样式
src/client/prefs.js            本地偏好（自动打开、自动跟随，兼容旧 key）
scripts/build.mjs              构建 lib/index.js 与 lib/client.js
scripts/wrap.mjs               把 esbuild 的 CJS 输出包成 DSH 客户端插件 envelope
test/host.test.mjs             Projection reducer 的单元测试（12 项）
test/track-model.test.mjs      流式解析、Diff、阶段推导、逐字揭示（16 项）
test/agents-model.test.mjs     多 Agent 聚合、实时投影形状、颜色、短名、选择、滚轮交接与总览小窗契约（13 项）
lib/                           可直接加载的发布产物（已提交）
```

### Host 半部

- 导出 `name = 'dsh-trace'` 与 `inject = ['sessionProjections']`。
- 向 `sessionProjections` 注册 key 为 **`agentOperations`** 的加法投影，提供 `stateSchema`、`wire` 视图、`initial` 和 `reduce`。
- 从持久化事件流中聚合 `tool/call`、`tool/result`、`turn/start`、`user/message` 等事件；不写会话日志，不修改其他服务。
- 对输出（36,000 字符）、diff（24,000 字符）、用户提示（4,000 字符）、操作数（最近 500 条）和轮次数（最近 250 个）做上限保护。
- 参数和结果字段名做兼容归一化：兼容 `command` / `cmd`、`path` / `file_path` / `filePath`、`diff` / `patch` / `unified_diff` 等常见命名。

### Client 半部

- 通过 `ctx.inject(['sidebarRight', 'sidebarRightTabs'], ...)` 注入右侧边栏能力。
- 注册标签 kind `trace-operations`、tab id `dsh-trace:trace-operations`，并挂载 `sidebar.right.pane.tab` 与带运行中状态点的 `sidebar.right.pane.tab.title`。
- 时间线使用 `sessions.binding(sessionId).session.projections.faceOf('agentOperations')` 订阅 wire 视图；`useProjection` 会把快照绑定到所属 Session，切换 Agent 时不会短暂显示上一个 Agent 的数据。
- 实时模式另外经 `sessions` 服务订阅当前会话的原始事件流（`assistant/chunk`、`tool/call`、`tool/result` 等）来构建 live stage；事件流不可用时会退回到投影里最近一项操作，不影响时间线。
- 多 Agent 名册从根会话的 `subagentCatalog` 与 `sessions.list.getSnapshot()` 的 `projectionsBySession[id].values` 读取；每个 `values` 是投影 key 映射（`agentOperations`、`subagentCatalog` 等），不是扁平的 operations 对象。
- 专注子 Agent 时，`useProjection(..., { retain: true })` 先 `sessions.retain` 再读取，并在 retain 就绪后立即重读，避免等待下一次轮询；切换后旧快照被丢弃。
- 团队处于运行状态时，`useAgentUniverse` 会定时调用 `sessions.refreshProjections` 刷新各 Agent；标题栏复用同一份名册但不重复轮询。
- 用 `sidebarRight.openTab(...)` 在每个会话首次出现操作时自动打开一次；`localStorage` 持久化“自动打开”和“自动跟随”偏好并跨标签页同步。
- 用 Shadow DOM 隔离全部 CSS，颜色/圆角/边框回退到 DSH 主题 token（`--dsw-alias-*` 等），自动适配浅色、深色和自定义主题。
- 所有动画基于 CSS transform/opacity、requestAnimationFrame 或低成本的伪元素扫光，并尊重 `prefers-reduced-motion: reduce`。

### 数据流

```
DSH session event log ──（只读）──▶ Host projection `agentOperations`
        │                                    │ wire view
        │                                    ▼
        └─ 实时会话事件流 ──▶ live store ──▶ 右侧边栏 Trace
                                             ├─ Agent 总览：名册 / 指标 / 每个 Agent 的实时小窗
                                             ├─ 实时：编辑器 / 草稿 Diff / 控制台 / 工具舞台
                                             └─ 时间线：卡片 / 搜索 / 筛选 / 复制与导出

sessions.list.getSnapshot() ──▶ subagentCatalog + 各 Session 投影缓存 ──▶ Agent 名册
sessions.retain(childId) ─────▶ 专注子 Agent 的实时投影 / 事件流
```

## 开发与测试

```bash
npm run dev     # 监听 src/client 变化，增量重建 lib/client.js
npm run build   # 构建 host 副本 + client bundle
npm test        # node:test：host reducer + track-model + agents-model，共 41 项
npm run wrap    # 手动重新封装 lib/.client.raw.cjs → lib/client.js
```

> 在受限的自动化环境里，若 esbuild 的 JS API 因 `spawn EPERM` 无法启动，可直接用同目录的 `node_modules/@esbuild/win32-x64/esbuild.exe` 执行上面的客户端打包命令，再执行 `npm run wrap`（Windows 示例；其他平台使用对应的 `@esbuild/<platform>-<arch>` 二进制）。

发布前检查清单：

0.6.2 已在 DSH Desktop 0.3.0-rc.5（Windows）中实测：长操作详情的顶部图标 / 标题在小窗中可见，滚动可回到顶部；顶栏三视角、总览每个 Agent 的完整实时小窗（短名、换行芯片、各自跟随）、点击小窗 / 专注切换与返回总览、小窗到边界后的双向滚轮交接及 `prefers-reduced-motion` 在真实 CSS + DOM harness 中验证。0.6.0 已完成浅色 / 深色主题与窄栏宽度的实际截图回归，相关 CSS / 源码契约仍保留在测试中。

- [x] `npm test` 通过（host 12 项 + track-model 16 项 + agents-model 13 项，共 41 项）
- [x] `npm run build` 后 `lib/` 与源码一致；CI 状态见上方 badge
- [x] 在 DSH Desktop 中重新加载插件，实际查看每个 Agent 的实时小窗、点击小窗与「专注」进入对应 Agent，并返回总览
- [x] 0.6.2 长操作小窗的 icon / 标题可达、单滚动条；0.6.1 滚轮交接、短名与换行芯片；浅色 / 深色、窄栏与 `prefers-reduced-motion` 的既有回归
- [x] `package.json` 版本号已更新并打 tag `v0.6.2`

## 兼容性、隐私与限制

- **只读**：Trace 不会拦截、重放或修改任何工具调用，也不会向模型注入任何内容。
- **无遥测、无网络请求**：插件本身不发起网络请求；所有操作数据来自当前会话与本地会话列表状态。只有用户主动点击“复制”时才会写入系统剪贴板。
- **仅当前会话的 Agent 树**：Trace 展示当前根会话及其本地子 Agent，不跨会话聚合；`external` 外部 Agent 不进入名册。
- **历史范围**：每个会话最多保留最近 500 条操作和 250 个轮次；超长输出/diff 会被截断并显示省略提示。实时文件预览不按行数切片，但仍受投影的 diff 字符上限约束。
- **不是交互式终端**：终端卡片是执行记录与输出查看器，不能在其中输入 stdin。
- **实时草稿与最终结果可能有差异**：实时视图显示的是从流式参数/事件推导出的草稿；工具返回后以真实 Diff 和输出为准。
- **兼容窗口**：面向 DSH Desktop 0.3.0-rc.5 的 sidebar-right / projection / session 事件接口；DSH 后续版本若调整 API 可能需要更新。
- **未在 macOS/Linux 的 DSH 桌面端单独验证**；构建与 CI 在 Linux 上运行，实际 UI 验证在 Windows 完成。

## 许可证

[MIT](LICENSE) © 2026 scpdr

## English

**Trace** is a DSH plugin that adds a JetBrains-inspired **live workspace** to the right sidebar. Version 0.6 keeps 0.5.0's per-Agent mini windows as a tagged release and completes the separation of overview and history: the top bar now has three peer views — **Overview**, **Live** and **Timeline**. Overview is a team-only live monitor with one compact `TraceStage` per local Agent (file drafts, diffs, terminal output, tool calls, reasoning and reply text); it never mixes in a timeline or merged activity feed. Every window subscribes to its own session, retains its child session and auto-follows its own scroll position; scrolling up in one window pauses only that window and reveals a jump-back button. Click a window or its Focus button to open that Agent's full live view, then switch to Timeline for its complete history; Overview takes you back. While the model is thinking between steps, the last durable scene stays in place instead of jumping to an unrelated file. **Live** view offers complete file drafts with line numbers and syntax highlighting, typewriter reveal, red/green diffs, console output, a color-coded `LIVE TOOL CALL` stage and jump-back controls. **Timeline** keeps the full searchable history with commands, outputs, unified diffs, filters, turn grouping, timing and copy actions. The host half is a read-only additive session projection (`agentOperations`); the client half registers the `Trace` right-sidebar tab, reads each session's event stream for live stages, and reads `subagentCatalog` / per-session projections from the shared session list for the team roster. Version 0.6.1 adds compact teammate names (catalog name or recovered role first, with the full task description in the tooltip and focused view), wraps the Agent switcher instead of clipping labels, and hands a wheel gesture from a mini trace at its top/bottom edge through to the overview page so lower Agent rows stay reachable. Version 0.6.2 fixes long generic operation cards: their icon and title are no longer squeezed out by centered flex scrolling, and mini overview stages scroll as one surface. `npm test` now covers 41 checks. Light/dark themes, narrow widths and `prefers-reduced-motion` were regression-tested for 0.6.0, and those contracts remain covered. No network calls, no telemetry, no tool interception.

Tested with DSH Desktop 0.3.0-rc.5 on Windows. Build with Node.js 22+:

```bash
git clone https://github.com/scpdr/dsh-trace.git
cd dsh-trace
npm install && npm run build && npm test
```

Install the directory as a local DSH plugin bundle and enable it. Screenshots and full details are above (Chinese).

From DSH Desktop you can also install Trace through **dshmarket** (search for **Trace**), or download the prebuilt `dsh-trace-*.tgz` from [Releases](https://github.com/scpdr/dsh-trace/releases/latest). Catalog submission: [awesome-dsh-plugin#27000](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/27000).
