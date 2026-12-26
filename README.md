<p align="center">
  <img src="./icon.svg" alt="Trace" width="92" />
</p>

<h1 align="center">Trace · DSH 实时操作面板</h1>

<p align="center">
  把 Agent 的每一次推理、命令、文件写入、代码修改和工具调用，变成 DSH 右侧一块会思考、会打字、会呼吸的 JetBrains 风格工作区。
</p>

<p align="center">
  <a href="https://github.com/scpdr/dsh-trace/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/scpdr/dsh-trace/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-24a148.svg" /></a>
  <img alt="DSH 0.3.0-rc.4" src="https://img.shields.io/badge/DSH-0.3.0--rc.4-247bfd.svg" />
  <img alt="Node 22+" src="https://img.shields.io/badge/Node-22%2B-3c873a.svg" />
</p>

<p align="center">
  <img src="./docs/panel.png" alt="Trace 在 DSH 右侧边栏实时展示正在生成的代码和操作" width="360" />
</p>

> 上图是在 DSH Desktop 中实际运行本插件的截图：右侧 **实时** 工作区正在展示 Agent 重写代码时的红绿 Diff 与逐字写入动画。另有 [时间线视图截图](docs/timeline.png)。

## 为什么是 Trace

Agent 干活时，过程通常淹没在很长的对话里：命令滚过去了，补丁只剩一句“已修改”，失败的输出要翻很久。Trace 把这些过程做成一个 **像 IDE 一样的右侧工作区**：

- **实时（Live）**：当前正在生成的推理、文件内容和命令直接出现在一块“编辑器”里；等待时还能看到光标、逐字写入和生成中的代码。
- **时间线（Timeline）**：完整记录每一次操作，支持搜索、筛选、Turn 分组、Diff、真实输出和 Markdown 导出。
- **两副视角，一个面板**：实时看“现在正在写什么”，时间线看“这一整轮到底做了什么”，顶部一键切换。

## 0.3.0：像真的有人正在写代码

这一版把“实时编辑器”从展示草稿推进到模拟一次真实的编码过程：

- **逐行写入的动效**：新增行以绿色背景亮起并逐个字符敲出；正在敲的那一行有柔和的文本光晕和行首光标。积压越多速度越快，接近末尾时慢下来，像人在收尾。
- **红色删除预演**：修改/重写时，被替换掉的旧行先以红色删除行出现并轻轻淡入，紧接着新行开始绿色写入；实时头部会显示“正在重写”。
- **写代码 HUD**：编辑器上方新增一条正在书写状态带——羽毛笔图标、`正在书写 / 正在重写 / 正在生成补丁 / 正在读取原文` 标题、当前行号、字符进度，以及四格跳动的小节拍器。
- **Diff 色带**：文件内容上方新增一条 3px 的变更分布色带；绿色表示新增、红色表示删除，一眼看清这次修改集中在文件的哪个位置。
- **符号与双行号**：新增行左侧有 `+`、删除行有 `−`，配合旧/新双行号、行级背景和边框颜色，读 diff 不再只靠底色。
- **更安静的上下文**：结果稳定后，长 diff 自动保留变更前后各 3 行上下文，其余折叠为“⋯ N 行未改动”的可点击行；实时书写阶段不会折叠，保证你能看到全文如何长出来。
- **行数 / 改动统计**：底栏同时显示行数、`N 处改动`、`+新增` / `−删除` 行数，以及 0→N 的写入进度条。

所有动画都只使用 CSS transform/opacity 与 `requestAnimationFrame`；开启 `prefers-reduced-motion: reduce` 时会直接展示完整内容并关闭位移动画。

## 功能

### 实时工作区（Live Editor）

- **文件实时预览**：`write` / `edit` / `apply_patch` 的参数一到达就解析出草稿 diff；多文件补丁显示标签页，正在流式写入的文件自动切到前台，支持在标签间手动切换。
- **类 JetBrains 编辑器细节**：面包屑路径、文件图标与类型徽标、行号、旧/新双行号、增删背景色和轻量的语法着色；Markdown、JS/TS/JSX/TSX、JSON、CSS、HTML、Python、Shell、PowerShell、YAML、SQL 等常见扩展名都可识别。
- **打字机节奏**：新增文本按光标位置逐字出现，光标做柔和的呼吸闪烁；流式内容停止后自动补齐全文。
- **流式工具调用**：命令、检索或任意其他工具在参数生成期间就能看到草稿标题、路径/命令/查询和实时字符数，不必等结果返回。
- **推理与文本**：展示正在书写的分析/说理段落，以及“模型正在准备下一步”的占位状态，界面不会在思考间隙突然空白。
- **命令输出与控制台**：命令结束时切换到终端视图，显示工作目录、退出码、stdout/stderr 和长输出降级。
- **最近操作抽屉**：底部“执行轨迹”状态条始终显示总数和最新操作；点击“最近操作”可展开最近 8 条，点击任意一条进入完整时间线。
- **自动跟随**：打开时自动跟随最新内容/代码位置；向上滚动后暂停，回到底部自动恢复。可在标题栏切换。

### 操作时间线（Timeline）

- **覆盖工具**：`pwsh` / `bash` / `shell`、`read` / `write` / `edit` / `apply_patch`、`grep` / `glob`、`web_search` / `web_fetch`、`subagent` / `workflow` / 团队任务，以及 `cua_run_code`、`todo_write`、`present` 等。未识别的工具归入“其他”，同样展示输入和输出。
- **卡片与分组**：每项操作有图标、工具名、动作摘要、状态、耗时、时间戳和调用 ID；按用户轮次分组，支持折叠。
- **状态生命周期**：`running` → `done` / `error`，支持后台任务完成后的回填；当前运行项有脉冲指示与实时计时器。
- **Diff 与终端**：真实 diff 优先；没有真实 diff 时显示调用参数生成的预演并明确标注。终端卡片保留命令、cwd、退出码、stdout/stderr、后台任务信息和输出折叠。
- **活动概览**：顶部状态胶囊（LIVE / STREAM / IDLE）和分类/状态统计磁贴，随操作类型着色的活动刻度条。
- **搜索与筛选**：全部 / 文件 / 命令 / 检索 / 其他分类芯片；点击统计磁贴按状态过滤；搜索高亮工具名、摘要、路径、命令、URL、查询词、调用 ID 和输出。
- **复制与摘要**：可复制命令、路径、调用 ID、输出，或某一项/整个会话的 Markdown 摘要。

### 与 DSH 的融合

- 作为右侧边栏独立标签页 **Trace** 注册，不占用对话栏，也不替换内置页面。
- 首次检测到某个会话有操作时自动打开一次；之后尊重用户的标签选择，不会每个操作都抢焦点。可在齿轮设置中关闭“自动打开面板”。
- 标签标题带运行状态小圆点；面板随右侧边栏宽度自适应（容器查询 + 窄栏紧凑模式）。
- 通过 Shadow DOM 隔离样式，颜色使用 DSH 的 `--dsw-*` 语义 token，并跟随浅色/深色主题。
- 动效包括卡片扫光、活动脉冲、列表入场、光标呼吸、逐行打字、删除淡出、书写节拍器、Diff 色带、按钮反馈和复制成功 toast；尊重 `prefers-reduced-motion`。

## 安装

环境要求：

- DSH Desktop **0.3.0-rc.4**（Windows 实测；使用该版本的 sidebar-right 与 session projection API）
- Node.js 22+ 与 npm（仅本地构建/测试需要）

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
3. 默认进入 **实时** 视图；点顶部的 **时间线** 查看全部操作与搜索筛选，再点回 **实时**。
4. 如果标签页被关闭，下次有操作时它不会强行弹出（同一会话只自动打开一次）；可点 `+` 再次打开，或在齿轮里重新开启“自动打开面板”。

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

DSH Desktop 会热加载插件更新（0.3.0 已在 0.3.0-rc.4 上实测）；如果界面没有刷新，在插件管理器里重新启用 Trace，或重启 DSH 即可。

## 使用

1. **看现在**：实时视图会显示正在推理的段落、正在生成的文件草稿或工具输入。多文件补丁期间，新文件会自动切到前台，也可以点文件标签手动查看。
2. **看结果**：工具返回后，同一块区域原地切换为真实修改后的 Diff、命令输出或错误信息，不会把正在看的内容突然重置成空列表。
3. **看历史**：展开底部“最近操作”抽屉快速扫最近 8 条；或切到 **时间线** 查看完整 Turn 分组、搜索、筛选和导出。
4. **自动跟随**：打开标题栏右侧的跟随开关后，新内容会保持滚到底部/最新行；向上滚动会暂停，点“跳回最新”或滚回底部恢复。
5. **带走结果**：在时间线卡片底部复制命令、路径、调用 ID、输出或该项 Markdown；在齿轮菜单复制整轮摘要。

### 实时阶段速查

| 阶段 | 你在面板里看到什么 |
| --- | --- |
| 推理 | “正在思考”的虚线占位、逐字出现的文本和光标 |
| 写文件 / 编辑 / 补丁 | 文件标签页、面包屑、新增/删除/上下文行、旧/新行号和实时字符数 |
| 正在写代码 | 绿色新增行逐字敲出、红色删除行淡出、当前行光晕、写代码 HUD、Diff 色带 |
| 参数未完整到达 | 已经解析出的字段先显示并逐字增长，不会因为 JSON 暂时不合法而整块消失 |
| 命令运行中 | 命令块、工作目录和扫描光带；完成后原地切为控制台输出 |
| 普通工具调用 | 工具图标、标题、目标路径/命令/查询和实时生成状态 |
| 等待下一步 | “模型正在准备下一步”占位与骨架线，避免界面空白 |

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
src/index.js                Host：只读 session projection `agentOperations`
src/client/index.jsx        Client：右侧边栏标签页、模式切换与实时订阅根组件
src/client/track-model.js   纯数据层：流式 JSON 修复、草稿 Diff、live store 与阶段推导
src/client/track-view.jsx  实时编辑器 / 时间线 / 文件与代码渲染
src/client/styles-track.js  JetBrains 风格实时工作区样式
src/client/prefs.js         本地偏好（自动打开、自动跟随，兼容旧 key）
scripts/build.mjs           构建 lib/index.js 与 lib/client.js
scripts/wrap.mjs            把 esbuild 的 CJS 输出包成 DSH 客户端插件 envelope
test/host.test.mjs          Projection reducer 的单元测试
test/track-model.test.mjs   流式解析、Diff、阶段推导、逐字揭示的单元测试
lib/                        可直接加载的发布产物（已提交）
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
- 时间线使用 `sessions.binding(sessionId).session.projections.faceOf('agentOperations')` 订阅 wire 视图。
- 实时模式另外经 `sessions` 服务订阅当前会话的原始事件流（`assistant/chunk`、`tool/call`、`tool/result` 等）来构建 live stage；事件流不可用时会退回到投影里最近一项操作，不影响时间线。
- 用 `sidebarRight.openTab(...)` 在每个会话首次出现操作时自动打开一次；`localStorage` 持久化“自动打开”和“自动跟随”偏好并跨标签页同步。
- 用 Shadow DOM 隔离全部 CSS，颜色/圆角/边框回退到 DSH 主题 token（`--dsw-alias-*` 等），自动适配浅色、深色和自定义主题。
- 所有动画基于 CSS transform/opacity、requestAnimationFrame 或低成本的伪元素扫光，并尊重 `prefers-reduced-motion: reduce`。

### 数据流

```
DSH session event log ──（只读）──▶ Host projection `agentOperations`
        │                                    │ wire view
        │                                    ▼
        └─ 实时会话事件流 ──▶ live store ──▶ 右侧边栏 Trace
                                             ├─ 实时：编辑器 / 草稿 Diff / 控制台 / 最近操作抽屉
                                             └─ 时间线：卡片 / 搜索 / 筛选 / 复制与导出
```

## 开发与测试

```bash
npm run dev     # 监听 src/client 变化，增量重建 lib/client.js
npm run build   # 构建 host 副本 + client bundle
npm test        # node:test：host reducer + track-model 单元测试
npm run wrap    # 手动重新封装 lib/.client.raw.cjs → lib/client.js
```

> 在受限的自动化环境里，若 esbuild 的 JS API 因 `spawn EPERM` 无法启动，可直接用同目录的 `node_modules/@esbuild/win32-x64/esbuild.exe` 执行上面的客户端打包命令，再执行 `npm run wrap`（Windows 示例；其他平台使用对应的 `@esbuild/<platform>-<arch>` 二进制）。

发布前检查清单：

本次 0.3.0 发布已在 DSH Desktop 0.3.0-rc.4（Windows）中实测：真实工具调用、文件补丁、500 条操作快照、实时/时间线切换与插件热重载。未勾选的条目仍属于待验证范围。

- [x] `npm test` 通过（host 12 项 + track-model 15 项）
- [x] `npm run build` 后 `lib/` 与源码一致（GitHub Actions CI 已通过）
- [x] 在 DSH Desktop 中重新加载插件，实际查看命令、文件写入与补丁、实时/时间线切换
- [ ] 浅色主题、窄栏宽度与 `prefers-reduced-motion` 下的完整可读性回归
- [x] `package.json` 版本号已更新并打 tag `v0.3.0`

## 兼容性、隐私与限制

- **只读**：Trace 不会拦截、重放或修改任何工具调用，也不会向模型注入任何内容。
- **无遥测、无网络请求**：插件本身不发起网络请求；所有操作数据来自当前会话的本地状态。只有用户主动点击“复制”时才会写入系统剪贴板。
- **仅当前会话**：每个会话的投影相互独立；不会跨会话展示操作。
- **历史范围**：最多保留最近 500 条操作和 250 个轮次；超长输出/diff 会被截断并显示省略提示。
- **不是交互式终端**：终端卡片是执行记录与输出查看器，不能在其中输入 stdin。
- **实时草稿与最终结果可能有差异**：实时视图显示的是从流式参数/事件推导出的草稿；工具返回后以真实 Diff 和输出为准。
- **兼容窗口**：面向 DSH Desktop 0.3.0-rc.4 的 sidebar-right / projection / session 事件接口；DSH 后续版本若调整 API 可能需要更新。
- **未在 macOS/Linux 的 DSH 桌面端单独验证**；构建与 CI 在 Linux 上运行，实际 UI 验证在 Windows 完成。

## 许可证

[MIT](LICENSE) © 2026 scpdr

## English

**Trace** is a DSH plugin that adds a JetBrains-inspired **live workspace** to the right sidebar. In **Live** view it shows what the agent is doing *right now* — streamed reasoning prose, partially generated file contents with line numbers and syntax highlighting, file tabs, typewriter reveal and a blinking caret, tool-call drafts, and command console output. Version 0.3 adds a writing HUD, a diff heat-strip, `+` / `−` sign gutters, green per-line typing, red deletion previews, current-line glow and compact diff context folding. A dock at the bottom expands to the most recent operations. **Timeline** view keeps the full searchable history: cards with commands, outputs, file changes, unified diffs, status, timing and copy actions. Search, category/status filters, turn grouping, auto-open/auto-follow preferences and light/dark DSH theming are built in. The host half is a read-only additive session projection (`agentOperations`); the client half registers the `Trace` right-sidebar tab and reads the current session's event stream for live stages. No network calls, no telemetry, no tool interception.

Tested with DSH Desktop 0.3.0-rc.4 on Windows. Build with Node.js 22+:

```bash
git clone https://github.com/scpdr/dsh-trace.git
cd dsh-trace
npm install && npm run build && npm test
```

Install the directory as a local DSH plugin bundle and enable it. Screenshot and full details are above (Chinese).
