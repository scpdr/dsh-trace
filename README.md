<p align="center">
  <img src="./icon.svg" alt="Agent Ops" width="92" />
</p>

<h1 align="center">Agent Ops · DSH 操作时间线</h1>

<p align="center">
  把 Agent 的每一次命令、文件读写、代码修改和工具调用，变成 DSH 右侧一条实时、可读、可搜索的时间线。
</p>

<p align="center">
  <a href="https://github.com/scpdr/dsh-agent-ops/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/scpdr/dsh-agent-ops/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-24a148.svg" /></a>
  <img alt="DSH 0.3.0-rc.4" src="https://img.shields.io/badge/DSH-0.3.0--rc.4-247bfd.svg" />
  <img alt="Node 22+" src="https://img.shields.io/badge/Node-22%2B-3c873a.svg" />
</p>

<p align="center">
  <img src="./docs/panel.png" alt="Agent Ops 在 DSH 右侧边栏实时展示操作" width="360" />
</p>

> 上图是在 DSH Desktop 中实际运行本插件的截图：右侧独立标签页实时展示正在执行的 `cua_run_code`、文件读取、结果输出和状态栏。

## 为什么是 Agent Ops

Agent 干活时，过程通常淹没在很长的对话里：命令滚过去了，补丁只剩一句“已修改”，失败的输出要翻很久。Agent Ops 把这些过程重新组织成一个 **JetBrains 工具窗口式的操作面板**：

- 每个操作是一张独立卡片，有图标、工具名、动作摘要、状态、耗时、时间戳和调用 ID。
- 正在执行的操作有呼吸指示、计时器和扫描光带；完成后原地更新为成功或失败，不会闪成一条新记录。
- 终端命令保留命令文本、工作目录、退出码、stdout/stderr 和后台任务信息。
- 文件写入、编辑和补丁在工具返回了 diff 时直接渲染增删行；运行中的编辑会先用调用参数生成“预演 diff”，结果回来后自动替换为真实变更。
- 所有记录来自 DSH 的只读会话投影，不拦截工具、不修改会话日志、不改变 Agent 的行为。

## 功能

### 实时操作流

- **覆盖工具**：`pwsh` / `bash` / `shell`、`read` / `write` / `edit` / `apply_patch`、`grep` / `glob`、`web_search` / `web_fetch`、`subagent` / `workflow` / 团队任务，以及 `cua_run_code`、`todo_write`、`present` 等。未识别的工具会归入“其他”，同样展示输入和输出。
- **状态生命周期**：`running` → `done` / `error`，支持后台任务完成后的回填；卡片头部会显示最终状态。
- **Turn 分组**：按用户轮次分段，显示每轮的用户提示和操作计数，方便回看“这一轮 Agent 做了什么”。
- **活动概览**：顶部状态胶囊（LIVE / IDLE）、统计磁贴（全部 / 完成 / 执行中 / 失败）和随操作类型着色的活动刻度条。
- **状态栏**：显示实时同步状态、操作总数和投影名 `agentOperations`。

### 命令、文件与 Diff

- **终端卡片**：命令块带等宽字体、执行目录、运行时长、退出码、复制命令按钮；输出区域保留行结构，区分普通输出与错误输出。
- **文件卡片**：读取展示路径和内容预览；写入/编辑/补丁展示路径、变更文件数和增删统计。
- **Diff 视图**：真实 diff 用绿/红底色和旧/新行号列显示，自动识别新增、修改、删除文件；没有真实 diff 时从调用参数还原预演 diff，并明确标注“预演”。
- **长内容降级**：大 diff 默认只渲染前 120 行，可一键展开到 600 行；更长的内容由 host 截断，保证侧栏流畅。
- **复制**：可复制命令、路径、调用 ID、输出、单个操作的 Markdown 摘要，或整个会话的 Markdown 摘要。

### 搜索与筛选

- 顶部分类芯片：**全部 / 文件 / 命令 / 检索 / 其他**，带数量。
- 点击统计磁贴可按状态筛选，再点一次取消。
- 搜索覆盖工具名、动作摘要、路径、命令、URL、查询词、描述、调用 ID 及输出前 4000 字符；匹配文本高亮显示。
- `/` 聚焦搜索框，`Esc` 关闭设置面板；输入框内按 `Esc` 可清空搜索。
- 提供“跳到最新”浮动按钮；手动向上滚动会暂停自动跟随，滚回底部后恢复。

### 与 DSH 右侧边栏的融合

- 作为右侧边栏的独立标签页 **Agent Ops** 注册，不占用对话栏，也不替换任何内置页面。
- 首次检测到某个会话有操作时自动打开一次；之后尊重用户的标签选择，不会每来一个操作就抢焦点。可在齿轮设置中关闭“自动打开面板”。
- 标签标题带运行状态小圆点；面板宽度随右侧边栏自适应（容器查询 + 窄栏紧凑模式）。
- 支持跟随最新操作（默认开）、折叠全部操作、复制 Markdown 摘要。
- 通过 Shadow DOM 隔离样式，颜色使用 DSH 的 `--dsw-*` 语义 token，并跟随浅色/深色主题。
- 动效包括运行卡片扫光、活动脉冲、列表入场、展开/收起、按钮反馈和复制成功 toast；尊重 `prefers-reduced-motion`。

## 安装

环境要求：

- DSH Desktop **0.3.0-rc.4**（Windows 实测；使用该版本的 sidebar-right 与 session projection API）
- Node.js 22+ 与 npm（仅本地构建/测试需要）

### 从源码安装到 DSH

```bash
git clone https://github.com/scpdr/dsh-agent-ops.git
cd dsh-agent-ops
npm install
npm run build
npm test
```

然后在 DSH Desktop 中把当前目录作为**本地插件 bundle**安装并启用（插件管理器 → 安装本地插件/bundle → 选择 `dsh-agent-ops` 目录），或者直接对本会话的 DSH Agent 说：

> 使用插件管理器，把 `C:\path\to\dsh-agent-ops` 作为本地插件 bundle 安装并启用。

本仓库的 `lib/` 已包含构建产物，直接作为本地 bundle 安装也可以；只有修改了 `src/` 才需要重新 `npm run build`。

安装后：

1. 打开任意一个已有操作记录或新建的会话。
2. Agent 第一次调用工具时，右侧会自动出现 **Agent Ops** 标签页；也可以点右侧栏的 `+` 手动打开。
3. 如果标签页被关闭，下次有操作时它不会强行弹出（同一会话只自动打开一次）；可点 `+` 再次打开，或在齿轮里重新开启“自动打开面板”。

### 更新

```bash
git pull
npm install
npm run build
npm test
```

DSH Desktop 热加载插件更新；如果界面没有刷新，切换一次会话或重启 DSH 即可。

## 使用

1. **看过程**：在右侧 Agent Ops 面板里，新的操作会从底部进入；运行中的卡片显示“执行中”和动态计时器。
2. **看细节**：点击卡片标题栏展开/收起；点击输出右上角“输出”折叠长输出；终端卡片可展开完整命令和 stdout/stderr。
3. **找操作**：点分类芯片或在搜索框输入路径、命令关键字、工具名、`callId`；命中的文本会高亮。
4. **看状态**：点“完成 / 执行中 / 失败”统计磁贴，只看对应状态的操作。
5. **带走结果**：在卡片底部复制命令、路径、调用 ID、输出或该项的 Markdown 摘要；在齿轮菜单里复制整个会话摘要。

### 卡片字段速查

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
src/index.js          Host：只读 session projection `agentOperations`
src/client/index.jsx  Client：右侧边栏标签页、搜索、Diff、动画与主题样式
src/client/prefs.js   本地偏好（自动打开、自动跟随）
scripts/build.mjs     构建 lib/index.js 与 lib/client.js
scripts/wrap.mjs      把 esbuild 的 CJS 输出包成 DSH 客户端插件 envelope
test/host.test.mjs    Projection reducer 的单元测试
lib/                  可直接加载的发布产物（已提交）
```

### Host 半部

- 导出 `name = 'dsh-agent-ops'` 与 `inject = ['sessionProjections']`。
- 向 `sessionProjections` 注册 key 为 **`agentOperations`** 的加法投影，提供 `stateSchema`、`wire` 视图、`initial` 和 `reduce`。
- 从持久化事件流中聚合 `tool/call`、`tool/result`、`turn/start`、`user/message` 等事件；不写会话日志，不修改其他服务。
- 对输出（36,000 字符）、diff（24,000 字符）、用户提示（4,000 字符）、操作数（最近 500 条）和轮次数（最近 250 个）做上限保护。
- 参数和结果字段名做兼容归一化：兼容 `command` / `cmd`、`path` / `file_path` / `filePath`、`diff` / `patch` / `unified_diff` 等常见命名。

### Client 半部

- 通过 `ctx.inject(['sidebarRight', 'sidebarRightTabs'], ...)` 注入右侧边栏能力。
- 注册标签 kind `agent-operations`、tab id `dsh-agent-ops:agent-operations`，并挂载：
  - `sidebar.right.pane.tab`：`AgentOpsPanel`
  - `sidebar.right.pane.tab.title`：`AgentOpsTitle`（带运行中状态点）
- 用 `sessions.binding(sessionId).session.projections.faceOf('agentOperations')` 订阅 wire 视图，实现实时更新。
- 用 `sidebarRight.openTab(...)` 在每个会话首次出现操作时自动打开一次；`localStorage` 持久化“自动打开”和“自动跟随”偏好，并跨标签页同步。
- 用 Shadow DOM 隔离全部 CSS，所有颜色/圆角/边框回退到 DSH 主题 token（`--dsw-alias-*` 等），自动适配浅色、深色和自定义主题。
- 所有动画基于 CSS transform/opacity 或低成本的伪元素扫光，并尊重 `prefers-reduced-motion: reduce`。

### 数据流

```
DSH session event log
        │  （只读）
        ▼
Host projection `agentOperations` ── wire view ──▶ Client `faceOf(...).subscribe`
                                                         │
                                                         ▼
                                         右侧边栏 Agent Ops 面板
                                         卡片 / Diff / 搜索 / 复制
```

## 开发与测试

```bash
npm run dev     # 监听 src/client 变化，增量构建 lib/client.js
npm run build   # 构建 host 副本 + client bundle
npm test        # node:test：host projection reducer 测试
npm run wrap    # 手动重新封装 lib/.client.raw.cjs → lib/client.js
```

发布前检查清单：

- [ ] `npm test` 通过
- [ ] `npm run build` 后 `lib/` 与源码一致（CI 会检查）
- [ ] 在 DSH Desktop 中重新加载插件，实际触发命令、文件修改、失败工具和长输出
- [ ] 浅色/深色主题、窄栏宽度、`prefers-reduced-motion` 下可读
- [ ] `package.json` 版本号已更新并打 tag

## 兼容性、隐私与限制

- **只读**：Agent Ops 不会拦截、重放或修改任何工具调用，也不会向模型注入任何内容。
- **无遥测、无网络请求**：插件本身不发起网络请求；所有操作数据来自当前会话的本地投影。只有用户主动点击“复制”时才会写入系统剪贴板。
- **仅当前会话**：每个会话的投影相互独立；不会跨会话展示操作。
- **历史范围**：最多保留最近 500 条操作和 250 个轮次；超长输出/diff 会被截断并显示省略提示。
- **不是交互式终端**：终端卡片是执行记录与输出查看器，不能在其中输入 stdin。
- **兼容窗口**：面向 DSH Desktop 0.3.0-rc.4 的 sidebar-right / projection 接口；DSH 后续版本若调整 API 可能需要更新。
- **未在 macOS/Linux 的 DSH 桌面端单独验证**；构建与 CI 在 Linux 上运行，实际 UI 验证在 Windows 完成。

## 许可证

[MIT](LICENSE) © 2026 scpdr

## English

**Agent Ops** is a DSH plugin that adds a JetBrains-inspired **live operation timeline** to the right sidebar. It turns the session's tool calls into readable cards with commands, outputs, file changes, unified diffs, status, timing and copy actions. Search, category/status filters, turn grouping, auto-open/auto-follow preferences and light/dark DSH theming are built in. The host half is a read-only additive session projection (`agentOperations`); the client half registers the `Agent Ops` right-sidebar tab. No network calls, no telemetry, no tool interception.

Tested with DSH Desktop 0.3.0-rc.4 on Windows. Build with Node.js 22+:

```bash
git clone https://github.com/scpdr/dsh-agent-ops.git
cd dsh-agent-ops
npm install && npm run build && npm test
```

Install the directory as a local DSH plugin bundle and enable it. Screenshot and full details are above (Chinese).
