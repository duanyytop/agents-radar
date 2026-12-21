# ADE 生态日报 2026-12-21

> Issues: 500 | PRs: 500 | 覆盖项目: 10 个 | 生成时间: 2026-12-21 01:31 UTC

- [Orca](https://github.com/stablyai/orca)
- [T3 Code](https://github.com/pingdotgg/t3code)
- [Paseo](https://github.com/getpaseo/paseo)
- [Orchestrator](https://github.com/OrchestratorInc/agent-orchestrator)
- [Paradev](https://github.com/ParadevAI/Paradev)
- [cmux](https://github.com/manaflow-ai/cmux)
- [Emdash](https://github.com/generalaction/emdash)
- [Maestro](https://github.com/RunMaestro/Maestro)
- [Nimbalyst](https://github.com/nimbalyst/nimbalyst)
- [Zeron](https://github.com/zeronsh/zeron)

---

## Orca 项目深度报告

⚠️ 摘要生成失败。

---

## 横向生态对比

⚠️ 横向对比生成失败。

---

## 同赛道项目详细报告

<details>
<summary><strong>T3 Code</strong> — <a href="https://github.com/pingdotgg/t3code">pingdotgg/t3code</a></summary>

# **T3 Code 项目简报 – 2026-12-21**

---

### **1. 今日概览**  
T3 Code 在其夜间开发周期中展现出强劲势头，过去 24 小时内发布了 **四个新版本** —— v0.1.18-nightly.20261220.6546 至 .6504，反映出快速迭代与活跃的功能集成。项目保持高贡献者参与度（每版 21–24 位贡献者），社区互动持续活跃，今日共更新 **50 个问题** 和 **50 个 PR**，其中 33 个问题关闭，7 个 PR 合并。当前工作重点集中在用户体验优化、语音/语音功能增强、安全改进以及性能优化，尤其在长线程处理、移动端响应性及代理编排稳定性方面。

---

### **2. 版本发布**  
**最新版本：v0.1.18-nightly.20261220.6546 至 .6504**  
*所有版本均属于持续更新的 `nightly` 渠道；未报告任何破坏性变更。*

#### 主要更新：
- ✅ **待关注通知**：用户现在可选择仅在对话需要其输入时接收桌面提醒，而非每轮完成后都触发。  
  → [问题 #61359](https://github.com/pingdotgg/t3code/issues/61359) | [PR #61557](https://github.com/pingdotgg/t3code/pull/61557)
- ✅ **转录模型搜索**：通过支持的语言和格式过滤，提升转录模型的发现效率。  
  → [PR #59471](https://github.com/pingdotgg/t3code/pull/59471)
- ✅ **消息中的密钥**：可在创作器中附加密钥，而无需在聊天历史中暴露具体值。  
  → [PR #61546](https://github.com/pingdotgg/t3code/pull/61546)
- ✅ **项目提及排序**：`@` 菜单中，精确匹配项现优先于部分匹配项显示。  
  → [PR #59120](https://github.com/pingdotgg/t3code/pull/59120)
- ✅ **Windows 截图与 sudo 密码复用**：增强对 Windows 环境的支持，减少特权操作中的摩擦。
- ✅ **长线程与 Codex 响应速度提升**：长运行线程加载更快；慢速 Codex 恢复不再阻塞其他线程。  
  → [PR #59205](https://github.com/pingdotgg/t3code/pull/59205), [PR #61586](https://github.com/pingdotgg/t3code/pull/61586)

> 📌 **迁移提示**：无破坏性变更。夜间构建用于测试；用户应预期存在不稳定性。建议开发者及早期使用者使用。

---

### **3. 项目进展**  
今日合并 **7 个 PR**，推动核心流程的关键改进：

| PR | 变更内容 | 状态 |
|----|------|--------|
| [#61586](https://github.com/pingdotgg/t3code/pull/61586) | 移动端流式回复仅预加载当前 Markdown 块 —— 提升长响应下的性能 | ✅ 已合并 |
| [#61557](https://github.com/pingdotgg/t3code/pull/61557) | 子代理扩展范围限定于启动组 —— 避免跨时间线段导致的可见性混乱 | ✅ 已合并 |
| [#61546](https://github.com/pingdotgg/t3code/pull/61546) | 在 Windows 上，已保存密钥现仅限当前用户与 SYSTEM 访问 —— 加强安全性 | ✅ 已合并 |
| [#61585](https://github.com/pingdotgg/t3code/pull/61585) | 解绑 T3 Connect 不再向新链接发送过期的线程移除请求 —— 防止同步冲突 | ✅ 已合并 |
| [#61587](https://github.com/pingdotgg/t3code/pull/61587) | 仓库查找现支持 Cursor Origin URL（如 `cursor.com/codebase/...`） | ✅ 已合并 |
| [#59205](https://github.com/pingdotgg/t3code/pull/59205) | Web/Desktop 端通过缓存最多六个聊天记录，加快最近线程加载速度 | ✅ 已合并 |
| [#61535](https://github.com/pingdotgg/t3code/pull/61535) | 当存在 `UNTR` 或 `FSMN` 扩展时，Git 索引标志扫描改为进程内执行 —— 减少进程创建开销 | ✅ 已合并 |

这些合并表明项目聚焦于 **性能**、**安全**、**用户体验一致性** 与 **跨平台可靠性**。

---

### **4. 社区热点话题**  
按参与度排序的热门问题与 PR 反映出关键痛点与新兴功能需求：

| 问题/PR | 标题 | 参与度 | 链接 |
|--------|------|------------|------|
| [#29099](https://github.com/pingdotgg/t3code/issues/29099) | 0.1.6 版本中模型选择器截断名称/提供方 | 12 条评论，5 个 👍 | [查看问题](https://github.com/pingdotgg/t3code/issues/29099) |
| [#51981](https://github.com/pingdotgg/t3code/issues/51981) | Linux 系统密钥环锁定时 GitHub PR 无法加载 | 5 条评论，5 个 👍 | [查看问题](https://github.com/pingdotgg/t3code/issues/51981) |
| [#61582](https://github.com/pingdotgg/t3code/issues/61582) | iPhone 应用在对话转移后仍发送离线消息 | 1 条评论，0 个 👍 | [查看问题](https://github.com/pingdotgg/t3code/issues/61582) |
| [#61574](https://github.com/pingdotgg/t3code/issues/61574) | 使用 Cohere Transcribe 2 Q4_K_M GGUF 时语音失败 | 0 条评论，0 个 👍 | [查看问题](https://github.com/pingdotgg/t3code/issues/61574) |
| [#61545](https://github.com/pingdotgg/t3code/issues/61545) | 唤醒选项仅在 Web/Desktop 可编辑，移动端不可用 | 0 条评论，0 个 👍 | [查看问题](https://github.com/pingdotgg/t3code/issues/61545) |

> 🔍 **分析**：  
> - **模型选择器截断问题 (#29099)** 反映出用户对模型选择可发现性与可用性的日益关注——尤其是随着更多厂商与变体加入。  
> - **Linux 密钥环锁定问题 (#51981)** 暗示系统级认证流程集成存在深层挑战，可能影响企业用户。  
> - **移动端同步问题 (#61582, #61545)** 表明跨设备一致性仍存在明显短板，尤其对依赖 T3 Connect 的 iOS 用户而言。

---

### **5. 问题与稳定性**  
今日报告的严重问题覆盖多个平台与工作流：

| 问题 | 严重性 | 影响 | 是否有修复 PR？ |
|-----|----------|--------|--------|
| [#51981](https://github.com/pingdotgg/t3code/issues/51981) | 高 | 若密钥环被锁定，Linux 上无法加载 GitHub PR | ❌ 尚无修复 |
| [#61582](https://github.com/pingdotgg/t3code/issues/61582) | 高 | iPhone 在线程转移后发送上下文错误的消息 | ❌ 尚无修复 |
| [#61574](https://github.com/pingdotgg/t3code/issues/61574) | 中 | 使用特定 GGUF 模型时语音命令失败 | ❌ 尚无修复 |
| [#61484](https://github.com/pingdotgg/t3code/issues/61484) | 中 | 通过 MCP (`mcp:-prefixed`) 创建的项目在移动端选择器中缺失 | ❌ 尚无修复 |
| [#61513](https://github.com/pingdotgg/t3code/issues/61513) | 中 | 草稿 PR 检查项错误标记为通过 | ✅ 已在代码审查中通过 PR #61513 修复 |
| [#60505](https://github.com/pingdotgg/t3code/issues/60505) | 中 | WSL2/Linux 上出现虚假“内存不足”警告 | ❌ 尚无修复 |

> ⚠️ **注意**：尽管近期活动频繁，但多个高危问题仍未解决。边缘场景（移动端、Linux、大型仓库）下的稳定性仍是挑战。

---

### **6. 功能请求与路线图信号**  
用户驱动的功能请求揭示强烈兴趣方向：

- **聊天中支持 LaTeX 渲染** ([#61359](https://github.com/pingdotgg/t3code/issues/61359)) —— 自 2026 年 12 月起提出，当前已关闭但仍在考虑中。  
- **全局默认推理强度设置** ([#61414](https://github.com/pingdotgg/t3code/issues/61414)) —— 用户希望设置通用默认值（如“高”），而非逐模型配置。  
- **唤醒状态追踪** ([#57440](https://github.com/pingdotgg/t3code/issues/57440)) —— 支持用户“静音”线程并持续追踪直至关闭，避免反馈丢失。  
- **跨多项目拉取请求视图** ([#59120](https://github.com/pingdotgg/t3code/issues/59120)) —— 全栈开发工作流中高度期待的功能。

> 🚀 **预测**：这些功能极有可能纳入 **v0.1.19** 版本，尤其是 LaTeX 支持与全局推理默认设置。

---

### **7. 用户反馈摘要**  
真实用户痛点持续浮现：

- **模型可发现性差**：由于界面截断，用户难以识别完整模型名（如“DeepSeek V...”），影响信任与选择。  
- **跨设备同步失败**：iPhone 用户报告向过期线程发送消息，暴露出移动端客户端同步逻辑缺陷。  
- **移动端限制**：关键用户体验缺口存在（如唤醒选项仅限 Web/Desktop），表明移动端体验滞后。  
- **安全顾虑**：密钥管理与访问控制（尤其在 Windows 上）是高级用户的首要关注点。  
- **性能困扰**：大型仓库在执行 `git status` 刷新时引发 CPU 爆升（[#60947](https://github.com/pingdotgg/t3code/issues/60947)），且长线程延迟问题虽经修复仍偶发。

> 💬 **情绪倾向**：复杂。尽管用户赞赏快速创新，但对 **跨平台行为不一致**、**缺乏打磨** 以及 **未解决的回归问题** 表现出日益增长的不满。

---

### **8. 待办清单监控**  
长期存在、影响重大的问题亟需维护者关注：

| 问题 | 状态 | 持续时间 | 优先级 |
|------|--------|----------|----------|
| [#29099](https://github.com/pingdotgg/t3code/issues/29099) | 打开 | 1 个月 | ⭐⭐⭐⭐⭐ |
| [#51981](https://github.com/pingdotgg/t3code/issues/51981) | 打开 | 12 天 | ⭐⭐⭐⭐☆ |
| [#45518](https://github.com/pingdotgg/t3code/issues/45518) | 打开 | 1 个月 | ⭐⭐⭐⭐☆ |
| [#44499](https://github.com/pingdotgg/t3code/issues/44499) | 打开 | 1.5 个月 | ⭐⭐⭐⭐☆ |
| [#61484](https://github.com/pingdotgg/t3code/issues/61484) | 打开 | 1 天 | ⭐⭐⭐☆☆ |

> 🔎 **建议**：优先处理 **模型选择器 UI 重构 (#29099)** 与 **Linux 密钥环问题 (#51981)** —— 两者均影响核心流程且社区关注度极高。

---

✅ **最终评估**：T3 Code 正处于激进功能拓展与稳定化并行阶段，贡献者动力充沛。然而，**跨平台一致性**、**移动端用户体验** 与 **核心稳定性** 仍是关键瓶颈。下一稳定版本应优先修复高影响问题，并改善基础用户体验。

</details>

<details>
<summary><strong>Paseo</strong> — <a href="https://github.com/getpaseo/paseo">getpaseo/paseo</a></summary>

# **Paseo Project Digest – 2026-12-21**

---

### **1. Today's Overview**  
The Paseo project remains highly active, with 50 issues and 50 pull requests updated in the past 24 hours—indicating robust developer engagement and ongoing feature development. The release of two new Nightly builds (**v0.22.2-nightly.20261220.1** and **.2**) underscores rapid iteration, particularly around performance optimizations and platform-specific fixes. A strong focus on stability and responsiveness is evident through a surge in high-priority (P1/P2) bug reports related to agent behavior, UI rendering, and cross-platform compatibility, especially on Windows and mobile devices.

---

### **2. Releases**  
- **v0.22.2-nightly.20261220.2**  
  [GitHub Commit](https://github.com/getpaseo/paseo/commit/eb79cbc337b13654012ef27c3dca12c4cbb7322c)  
  Built: 2026-12-20T22:10:10.888Z  
  *Note:* This is a **Nightly build**, derived from `main` branch. It may contain breaking changes or instability. Not recommended for production use.

- **v0.22.2-nightly.20261220.1**  
  [GitHub Commit](https://github.com/getpaseo/paseo/commit/663aa4ae4f2e161da20a8c714a60b9b65d23fa2a)  
  Built: 2026-12-20T02:10:38.422Z  

> ✅ **Migration Note:** Users relying on Paseo for daily workflows should stick to stable releases. Nightlies are intended for testing bleeding-edge features and debugging.

---

### **3. Project Progress**  
**Merged/Closed PRs (Today):**  
- [#8444](https://github.com/getpaseo/paseo/pull/8444): Fixed critical deadlock during **Claude agent rewinding** (#8209). Offloads heavy transcript fork to a separate thread—resolves daemon freeze.
- [#8834](https://github.com/getpaseo/paseo/pull/8834): Added **hardware Return key support on Android** for composer submission (fixes UX gap on DeX/tablet).
- [#8836](https://github.com/getpaseo/paseo/pull/8836): Corrected **Kimi & Grok provider marks** in UI (previously misattributed).
- [#8815](https://github.com/getpaseo/paseo/pull/8815): Ensured **Pi runtime stays alive** while idle if lifecycle not finished (critical for long-running agents).
- [#8725](https://github.com/getpaseo/paseo/pull/8725): Added **dismiss button to timed toasts**—improves user control over transient notifications.
- [#8311](https://github.com/getpaseo/paseo/pull/8311): Exposed **workspace grouping logic to client plugins**—enables richer plugin-driven workspace organization.

> 🔧 These merges reflect a shift toward **stability, UX polish, and plugin extensibility**, with strong emphasis on fixing edge-case crashes and improving interactivity.

---

### **4. Community Hot Topics**  
Top 5 most commented issues today highlight urgent usability and platform pain points:

| Issue | Comments | Link | Key Insight |
|------|---------|------|-----------|
| [#7235](https://github.com/getpaseo/paseo/issues/7235) | 15 | Skills composer pill opens duplicate popovers | **UI glitch**: Single click triggers two identical modals—frustrating and visually noisy. Likely due to event listener duplication. |
| [#11649](https://github.com/getpaseo/paseo/issues/11649) | 10 | Steer cancels running command → "Tool call failed" | **Critical workflow break**: Mid-turn steering fails silently; agent loses state. High impact for developers using real-time tool orchestration. |
| [#13827](https://github.com/getpaseo/paseo/issues/13827) | 3 | OpenCode context timeout kills active turns on Windows | **Platform-specific regression**: Daemon stalls >5s → timeouts. Root cause: periodic background probes blocking event loop. |
| [#14237](https://github.com/getpaseo/paseo/issues/14237) | 1 | Switching chats mid-dictation loses transcript | **Voice mode fragility**: Dictated text vanishes when switching chats—loss of user input during hands-free workflows. |
| [#14239](https://github.com/getpaseo/paseo/issues/14239) | 1 | Duplicate projectKey breaks cross-host grouping | **Data integrity issue**: Worktree-based workspaces create duplicate project keys, fragmenting session history across hosts. |

> 📌 **Underlying Need:** Users demand **predictable agent state management**, **stable voice/dictation workflows**, and **cross-platform consistency**—especially on Windows and mobile.

---

### **5. Bugs & Stability**  
Ranked by severity and impact:

| Severity | Issue | Summary | Fix Status |
|--------|-------|--------|----------|
| **P1** | [#11649](https://github.com/getpaseo/paseo/issues/11649) | Steer cancels running command → empty error | ❌ No fix yet. Critical for real-time agent coordination. |
| **P1** | [#13827](https://github.com/getpaseo/paseo/issues/13827) | OpenCode 5s timeout kills active turns on Windows | ⚠️ Background probe blocking event loop. Fix needed in daemon scheduling. |
| **P1** | [#3513](https://github.com/getpaseo/paseo/issues/3513) | macOS app corrupts CJK input in terminals | ❌ Locale not passed to spawned processes. Affects Korean/Japanese users. |
| **P1** | [#14232](https://github.com/getpaseo/paseo/issues/14232) | NFS-backed Git repo freezes entire Paseo instance | ⚠️ Unhandled `git for-each-ref` hang. Should be isolated per workspace. |
| **P2** | [#11569](https://github.com/getpaseo/paseo/issues/11569) | New workspace stays loading until first agent created | ⚠️ Sync delay due to slow provider spawn. Poor UX for new users. |

> 💡 **Stability Risk:** Multiple P1 bugs involve **event loop blocking**, **state loss**, and **platform-specific hangs**—suggesting deeper architectural challenges in daemon task handling and concurrency.

---

### **6. Feature Requests & Roadmap Signals**  
High-value user-driven feature signals:

- **[#14257](https://github.com/getpaseo/paseo/issues/14257)**: Voice mode with **configurable barge-in + speaker lock**  
  → Enables **hands-free use in shared environments** (e.g., driving). Strong signal for future AI assistant deployment in vehicles or collaborative spaces.

- **[#10302](https://github.com/getpaseo/paseo/issues/10302)**: Run `workspace.create` plugin hooks via `create_workspace` tool  
  → User wants **consistent plugin execution** across all workspace creation paths. Indicates growing reliance on automation.

- **[#14230](https://github.com/getpaseo/paseo/issues/14230)**: Update git version in Docker image (needed for jj)  
  → Suggests increasing adoption of **Paseo in CI/CD and containerized dev environments**.

> 🎯 **Prediction:** Next stable release (v0.23.0) will likely include:
> - Enhanced voice interaction controls
> - Improved plugin hook consistency
> - Better daemon isolation for slow providers

---

### **7. User Feedback Summary**  
Real-world pain points revealed:

- **Windows users** report frequent startup failures (`EACCES` on port 6767), indicating **port conflict issues with WSL/NAT**.
- **Mobile users (iOS/Android)** struggle with **dictation loss**, **image attachment errors**, and **cramped UI at high font sizes**.
- **Plugin developers** complain about inconsistent behavior across platforms (e.g., Hermes on Android misbinding `let`/`const` loops).
- **CJK users** face **terminal input corruption** on macOS due to missing locale propagation.
- **DevOps users** need better Docker support and Git integration reliability.

> ✅ **Satisfaction Signal:** Plugin extensibility and rich agent tooling are well-received. Users appreciate deep customization but demand more stability.

---

### **8. Backlog Watch**  
Critical unattended issues requiring maintainer attention:

| Issue | Age | Priority | Notes |
|------|-----|----------|------|
| [#7235](https://github.com/getpaseo/paseo/issues/7235) | 2026-10-17 | P1 | Duplicate popover bug—still open despite 15 comments. Needs immediate triage. |
| [#11649](https://github.com/getpaseo/paseo/issues/11649) | 2026-12-01 | P1 | Agent state corruption after steer—high-risk for core workflows. |
| [#13827](https://github.com/getpaseo/paseo/issues/13827) | 2026-12-18 | P1 | Windows daemon stall—impacts productivity. |
| [#13536](https://github.com/getpaseo/paseo/issues/13536) | 2026-12-16 | P2 | Hermes JS engine bug affecting Android plugin callbacks. |
| [#14239](https://github.com/getpaseo/paseo/issues/14239) | 2026-12-20 | P1 | Cross-host project grouping broken by duplicate keys—data integrity risk. |

> ⏳ **Action Required:** Maintainers must prioritize these P1 issues before next stable release. Several are blockers for enterprise or team-based usage.

---

**✅ Project Health Assessment:**  
**Active, High Velocity, High Bug Load**  
Paseo is rapidly evolving with strong community involvement, but **stability and cross-platform consistency remain fragile**. Performance optimization is a clear strength, but **urgent P1 bugs and platform-specific regressions** threaten user trust. Immediate attention to top-tier issues is essential for maintaining momentum.

</details>

<details>
<summary><strong>Orchestrator</strong> — <a href="https://github.com/OrchestratorInc/agent-orchestrator">OrchestratorInc/agent-orchestrator</a></summary>

# **Orchestrator 项目简报 – 2026-12-21**

---

### **1. 今日概览**  
Orchestrator 项目持续保持高度活跃，过去 24 小时内更新了 50 个问题和 50 个拉取请求（PR），反映出开发者动力强劲以及社区反馈循环高效。近期活动聚焦于性能优化、用户界面/体验打磨，以及代理生命周期管理、会话持久性与认证可靠性等关键稳定性修复。今日发布了三个新的夜间版本（v0.16.3-nightly.202612201751、.1101、.0140），展现了快速迭代能力。项目显然正处于高速增长阶段，核心工作流在桌面与云环境中的优化成为重点。

---

### **2. 版本发布**  
今日发布三个新的夜间构建：

- **`v0.16.3-nightly.202612201751`**  
  - 新增：首次使用引导提示，帮助用户学习如何切换代理 ([#11934](https://github.com/Untrivial-ai/agent-orchestrator/pull/11934))  
  - 采用 Orchestrator 设计语言重新设计文档站点 ([#11919](https://github.com/Untrivial-ai/agent-orchestrator/pull/11919))

- **`v0.16.3-nightly.202612201101`**  
  - 通过 Muse ACP 发现模型，而非硬编码列表 ([#11956](https://github.com/Untrivial-ai/agent-orchestrator/pull/11956))  
  - 实现无头模式下 Auggie 的登录/登出流程 ([#11807](https://github.com/Untrivial-ai/agent-orchestrator/pull/11807))

- **`v0.16.3-nightly.202612200140`**  
  - 在侧边聊天中启用剪贴板图片附件并保留草稿 ([#11906](https://github.com/Untrivial-ai/agent-orchestrator/pull/11906))  
  - 加速启动后首次会话列表加载速度 ([#11957](https://github.com/Untrivial-ai/agent-orchestrator/pull/11957))

> ✅ *未报告破坏性变更。所有更新均为增量改进或新增功能。*

---

### **3. 项目进展**  
**今日合并/关闭的 PR：**  
- [#12025](https://github.com/Untrivial-ai/agent-orchestrator/pull/12025)：移动应用现在以只读方式打开已归档的工作者，并提供“恢复”选项 —— 提升移动端用户体验。  
- [#11885](https://github.com/Untrivial-ai/agent-orchestrator/pull/11885)：设计画布现已可像工件一样通过云端共享 —— 增强协作工作流。  
- [#11532](https://github.com/Untrivial-ai/agent-orchestrator/pull/11532)：文档中统一代理数量为 **44** —— 解决公开文档中的歧义问题。  
- [#12144](https://github.com/Untrivial-ai/agent-orchestrator/pull/12144)：代理在聊天中现在会显示一条 **“创建了一个自动化”** 卡片 —— 提升 AI 驱动工作流创建的透明度。

这些 PR 反映出项目正朝着 **用户体验一致性**、**协作能力增强** 和 **文档清晰化** 战略方向演进。

---

### **4. 社区热点话题**  
评论最多、互动最热烈的三项议题：

1. **[#9164](https://github.com/Untrivial-ai/agent-orchestrator/issues/9164)** – *Claude Code 原生评审器三次失败，错误为 `turn_ended_without_submit`*  
   - 7 条评论 | 同一 PR 多次失败，此前曾成功  
   - **深层需求：** 长时间任务中可靠的代理状态管理；表明评审生命周期管理存在不稳定性。

2. **[#10586](https://github.com/Untrivial-ai/agent-orchestrator/issues/10586)** – *区分会话终止、归档与删除工作副本*  
   - 3 条评论 | 请求更细粒度的会话生命周期控制  
   - **深层需求：** 用户对数据安全的信心；希望在清理会话时有明确且可恢复的操作。

3. **[#12152](https://github.com/Untrivial-ai/agent-orchestrator/issues/12152)** – *进程退出后取消评审失败，残留运行状态仍存在*  
   - 2 条评论 | 僵尸状态阻止取消操作，需手动干预  
   - **深层需求：** 崩溃或重启后的会话状态自动恢复机制 —— 对生产环境至关重要。

> 🔥 这些高优先级问题揭示了在 **会话韧性**、**用户控制力** 和 **错误恢复** 方面的成长阵痛 —— 正是专业级代理编排的核心支柱。

---

### **5. 错误与稳定性**  
| 问题 | 严重程度 | 状态 | 修复 PR？ | 备注 |
|------|----------|--------|---------|-------|
| [#11909](https://github.com/Untrivial-ai/agent-orchestrator/issues/11909) – Windows 上 Codex SQLite 数据库损坏 | P1 | 已关闭 | ✅ 是 ([#11909](https://github.com/Untrivial-ai/agent-orchestrator/issues/11909)) | 因符号链接问题导致 `.wal`/`.shm` 文件损坏；修复方案为隔离数据库路径。 |
| [#11861](https://github.com/Untrivial-ai/agent-orchestrator/issues/11861) – 图像暂存后建议提示消失 | P2 | 已关闭 | ✅ 是 ([#11861](https://github.com/Untrivial-ai/agent-orchestrator/issues/11861)) | 主聊天界面的用户体验回归问题；通过保留提示状态修复。 |
| [#9164](https://github.com/Untrivial-ai/agent-orchestrator/issues/9164) – Claude Code 评审重复失败，错误为 `turn_ended_without_submit` | P1 | 打开 | ❌ 否 | 关键故障影响 CI/CD 流水线；需深入调查代理状态同步机制。 |
| [#11424](https://github.com/Untrivial-ai/agent-orchestrator/issues/11424) – 会话迁移可能丢失工作或在两台设备上同时运行 | P1 | 打开 | ❌ 否 | 高风险缺陷，影响多设备用户；已报告四起可复现案例。 |

> ⚠️ **重大风险**：多个开放的 P1 级别错误涉及会话完整性和代理生命周期，表明在 v0.17 发布前亟需加强质量保障。

---

### **6. 功能请求与路线图信号**  
用户驱动的功能趋势浮现：

- **远程自动化管理**：[#9029](https://github.com/Untrivial-ai/agent-orchestrator/issues/9029) – 当远程主机运行时，从桌面端创建/编辑自动化  
  → 信号：对 **远程优先工作流** 和 **无头部署支持** 的强烈需求。

- **使用量达到上限时自动切换代理账户**：[#12149](https://github.com/Untrivial-ai/agent-orchestrator/issues/12149) – 使用上限触发时自动切换账户  
  → 信号：用户希望实现 **无缝订阅容灾切换** —— 很可能是 v0.17 的候选功能。

- **会话工作树路径自定义控制**：[#11717](https://github.com/Untrivial-ai/agent-orchestrator/issues/11717) – 允许自定义工作树存储路径  
  → 信号：对 **灵活的工作空间组织** 的需求日益增长，尤其适用于大型项目。

- **Windows ARM64 支持**：[#11758](https://github.com/Untrivial-ai/agent-orchestrator/issues/11758) – 已提出但尚未实现  
  → 表明硬件采纳范围扩大；可在 v0.16 之后优先考虑。

> 📌 **预测下一版本新增功能**：远程自动化控制、自动账户切换、可自定义工作树路径、以及 ARM64 支持。

---

### **7. 用户反馈摘要**  
通过问题与 PR 揭露的真实痛点：

- **会话安全信任感缺失**：用户担心在会话迁移或归档过程中丢失未提交的工作 ([#11424](https://github.com/Untrivial-ai/agent-orchestrator/issues/11424), [#10586](https://github.com/Untrivial-ai/agent-orchestrator/issues/10586))。
- **代理可靠性不足**：Claude Code 评审频繁失败，削弱了对自动化代码评审流水线的信任。
- **移动端体验差距**：移动应用在会话处理与草稿管理方面与桌面端缺乏对齐 ([#12118](https://github.com/Untrivial-ai/agent-orchestrator/issues/12118))。
- **文档清晰度不足**：关于支持代理数量的困惑促使专门发起一个 PR ([#11532](https://github.com/Untrivial-ai/agent-orchestrator/pull/11532)) —— 显示需要更好的入门引导。
- **性能敏感度高**：长文本粘贴、大日志文件及非 ASCII 内容会导致卡顿 —— 用户期望即使在重负载下也能保持响应流畅。

> ✅ **满意信号**：新引导提示、图像处理改善、启动速度提升、分享能力增强等均获得积极用户反馈。

---

### **8. 待办事项关注清单**  
长期存在、影响重大的问题亟需维护者关注：

- **[#11717](https://github.com/Untrivial-ai/agent-orchestrator/issues/11717)** – 配置工作树存储位置  
  - 创建时间：2026-12-17 | 2 条评论 | 尚未提交 PR  
  - **重要性**：核心工作流灵活性；影响所有使用大型仓库的开发者。

- **[#12155](https://github.com/Untrivial-ai/agent-orchestrator/issues/12155)** – 将工作者启动绑定到精确的提交 SHA  
  - 创建时间：2026-12-21 | 0 条评论 | 尚未讨论  
  - **重要性**：实现可重现、安全的开发流程 —— 符合 DevOps 最佳实践。

- **[#12157](https://github.com/Untrivial-ai/agent-orchestrator/issues/12157)** – 结构化终止与工作区释放收据  
  - 创建时间：2026-12-21 | 0 条评论 | 与 #4850、#10586 相关  
  - **重要性**：对企业级环境中的审计追踪与调试至关重要。

> 🕰️ **建议**：在 v0.17 规划中优先处理。它们代表了可靠性、安全性与用户信任的基础性改进。

---  
**简报生成时间**：2026-12-21  
**来源**：[Orchestrator GitHub 仓库](https://github.com/Untrivial-ai/agent-orchestrator)

</details>

<details>
<summary><strong>Paradev</strong> — <a href="https://github.com/ParadevAI/Paradev">ParadevAI/Paradev</a></summary>

# **Paradev 项目简报 – 2026-12-21**

---

### **1. 今日概览**  
Paradev 项目持续保持高度活跃，工程推进速度强劲：过去 24 小时内更新了 22 个拉取请求（16 个新开，6 个已合并），并新增 5 个问题，显示出开发者参与度高且用户反馈积极。*desktop-canary* 版本（提交 `52cbc940`）的发布表明桌面客户端仍在持续优化，尤其聚焦于 Linux 打包和启动器集成。大部分工作集中在 CLI 改进、桌面用户体验打磨以及云工作区功能对齐，反映出对可用性、跨平台稳定性及代理可扩展性的关注。社区正积极推动自动化、聊天可靠性与集成支持等核心功能的发展。

---

### **2. 发布情况**  
- **`desktop-canary`: Paradev 桌面预览版**  
  - **构建日期**: 2026-12-21T00:11:54Z  
  - **提交**: [52cbc94049](https://github.com/ParadevAI/Paradev/commit/52cbc940490aed3998b350c835e882914312c2d1)  
  - **状态**: 内部测试版本（⚠️ 不稳定）  
  - **摘要**: 此次从 `main` 分支自动生成的预览版本包含近期的 UI、CLI 及桌面集成修复。不建议用于公开使用。  

> 🔗 [GitHub 发布页](https://github.com/ParadevAI/Paradev/releases/tag/desktop-canary)

---

### **3. 项目进展**  
**已合并/关闭的 PR（2026-12-21）:**  
- ✅ **PR #11409**: 修复在静默或管道输入下 CLI 认证登录卡死的问题 —— 对自动化脚本至关重要。  
- ✅ **PR #11411**: 工作区设置面板成功后自动关闭 —— 提升流程清晰度。  
- ✅ **PR #11410**: 通知动作在长消息下现在能正确换行 —— 视觉一致性修复。  
- ✅ **PR #11401**: 主机服务在桌面桥接不可达时能更清晰地报告网络错误 —— 诊断能力提升。  
- ✅ **PR #11396**: 移动端付费墙现支持切换账户或用其他账号登录 —— 提升用户留存率。  
- ✅ **PR #11385**: 通过复用编辑器主题和共享标签状态更新实现性能提升 —— 减少内存抖动。  

这些合并体现了对 **CLI 稳定性**、**桌面用户体验优化** 和 **诊断透明度** 的重点关注，尤其面向无头环境与移动端用户。

---

### **4. 社区热议话题**  
最活跃的讨论集中在 **聊天可靠性**、**集成功能对齐** 与 **云工作区访问** 上：

- **Issue #11306** – *"聊天：Claude 自动回复完成后，对话轮次仍显示为 'Working'"*  
  - **链接**: [ParadevAI/Paradev #11306](https://github.com/ParadevAI/Paradev/issues/11306)  
  - **分析**: 用户报告在自主 Claude 回复完成后，“Working” 状态仍持续存在——很可能是 `chat-runtime` 中事件顺序处理的缺陷所致。影响实时协作与自动化信任度。**严重等级：高**。

- **Issue #11399** – *"在聊天模式中支持 GitHub Copilot CLI"*  
  - **链接**: [ParadevAI/Paradev #11399](https://github.com/ParadevAI/Paradev/issues/11399)  
  - **分析**: 用户要求在聊天模式中支持 Copilot（与其他代理一致），表明期望各接口间拥有统一的 API 接口暴露。这是明显的 **功能对齐缺口**，影响开发者生产力。

- **PR #11404** – *"通过签名仓库分发原生 Linux 包"*  
  - **链接**: [ParadevAI/Paradev #11404](https://github.com/ParadevAI/Paradev/pull/11404)  
  - **分析**: Linux 用户强烈希望采用系统管理的包安装方式（deb/RPM）。反映出项目在企业环境中采纳率上升，对包完整性要求更高。

> 上述热点揭示出明确需求：**可预测的代理行为**、**跨集成一致性** 与 **企业级分发机制**。

---

### **5. 错误与稳定性**  
| 问题 | 严重程度 | 描述 | 是否有修复 PR？ |
|------|----------|-------------|--------|
| **#11306** – Claude 回复后“Working”状态持续不消失 | 🔴 关键 | 轮次卡在进行中状态，尽管已完成；破坏自动化流程 | ❌ 尚无修复 |
| **#11352**（关联于 #11403）– Codex 项目延迟开始于轮次结束之后 | 🟡 高 | 导致虚假的“进行中”状态；可能触发重复任务 | ✅ [PR #11403](https://github.com/ParadevAI/Paradev/pull/11403) |
| **#11407** – 排序 Linear 任务时报错 | 🟡 中等 | 打断依赖任务追踪的代理工作流 | ✅ [PR #11407](https://github.com/ParadevAI/Paradev/pull/11407) |

> ⚠️ **关键警报**: “Working” 卡顿问题（#11306）影响实时聊天体验，可能削弱用户对自主代理的信任。

---

### **6. 功能请求与路线图信号**  
关键功能趋势表明下一阶段开发将优先聚焦：

- **集成对齐**: 在聊天模式中支持 GitHub Copilot（#11399）表明向 **统一代理体验** 推进的趋势。  
- **云工作区赋能**: 云工作区中开放 OpenCode Go 访问（#11397 + #11398）暗示向 **托管环境中的模型级自主性** 转变。  
- **自动化上下文**: 允许聊天集成回复原始运行结果（#11402）指向 **工作流可追溯性** 作为核心需求。  
- **UI 优化**: 侧边栏折叠时显示项目图标（#11400）与文件提及图标（#8986）表明对 **多项目工作流中视觉提示** 的强烈需求。

> 💡 **预测**: 下一主要版本很可能包含增强的云代理身份管理、改进的聊天运行时容错能力，以及用于自动化编排的扩展 CLI 工具链。

---

### **7. 用户反馈摘要**  
由问题与 PR 反映的真实痛点包括：
- **对不可靠聊天状态的不满**（如回复后“Working”状态仍持续）。
- **跨项目快速切换上下文的需求**（侧边栏图标可见性不足）。
- **希望与 Copilot、Linear、OneCLI 等开发工具实现深度集成**。
- **自动化决策过程中的不便**（因终端漂移导致后续回复丢失）。
- **大规模云工作区管理困难**（185+ 工作区导致 CLI 命令膨胀）。

用户重视 **一致性**、**速度** 与 **可追溯性**，尤其是在团队协作与自动化场景中。对 CLI 性能提升满意度较高，但对聊天用户体验的可靠性评价较低。

---

### **8. 待办事项观察**  
若干长期存在或影响重大的事项需维护者重点关注：

- **Issue #11306** – Claude 回复后“Working”状态持续不消失  
  - **存在时间**: 4 天（12 月 17 日创建）  
  - **影响**: 高 —— 破坏核心聊天体验  
  - **待办**: 优先修复；根本原因可能在于事件顺序逻辑。

- **PR #8931** – 在聊天中以分隔符展示上下文压缩状态  
  - **存在时间**: 2 个月（10 月 27 日开启）  
  - **状态**: 已过期，但对长对话体验至关重要  
  - **链接**: [PR #8931](https://github.com/ParadevAI/Paradev/pull/8931)  
  - **备注**: 依赖上游上下文窗口环形结构；应重新激活。

- **PR #8986** – @提及中文件图标与快速打开功能对齐  
  - **存在时间**: 2 个月  
  - **链接**: [PR #8986](https://github.com/ParadevAI/Paradev/pull/8986)  
  - **影响**: 提升代码引用的可发现性与视觉一致性。

> 🔎 **建议**: 维护者应梳理这些虽已过期但影响重大的 PR，防止关键用户体验停滞。

--- 

**项目健康评分**: ✅ **强劲** – 开发活跃，贡献者参与度高，路线图信号清晰，但亟需解决关键聊天稳定性问题。

</details>

<details>
<summary><strong>cmux</strong> — <a href="https://github.com/manaflow-ai/cmux">manaflow-ai/cmux</a></summary>

# **cmux 项目简报 – 2026-12-21**

---

### **1. 今日概览**  
cmux 项目持续保持高度活跃，开发节奏强劲，过去 24 小时内新增 50 个问题和 50 个拉取请求（PR）。发布流水线尤为活跃，共发布了 **8 个新的 FFI（外部函数接口）构建版本**，主要面向 iOS 和 macOS 平台，表明团队在移动端集成与跨平台兼容性方面投入了重点资源。尽管整体进展迅速，但 **关键的 CI/CD 稳定性问题依然存在**，包括夜间构建反复失败、频道更新停滞以及性能退化。社区参与度很高，尤其集中在构建可靠性与用户可见的缺陷上，反映出当前维护者最关注的核心问题是基础设施健康状况。

---

### **2. 发布情况**  
今日共发布 8 个新二进制版本，主要聚焦于 **iOS 与 macOS 的移动级及应用层 FFI 组件**：

- **`cmux-mobile-ffi-*`**（8 个版本）：静态 `xcframework` 二进制文件，包含 Swift 绑定（`CmuxMobileFFI.swift`），支持 iOS arm64、模拟器（arm64/x86_64）以及 macOS（arm64/x86_64）。这些组件对于 iPhone 应用与核心 CMUX 引擎的原生集成至关重要。
- **`cmux-app-ffi-*`**（4 个版本）：动态 `xcframework` 库（`libcmux_app_ffi.dylib`），适用于 macOS（arm64/x86_64），支撑 Mac 应用中的远程桌面核心逻辑与侧边栏布局。

> 🔗 [最新发布](https://github.com/manaflow-ai/cmux/releases)  
> 📌 **注意**：本次发布说明中未包含任何破坏性变更或迁移指南，所有版本均为对移动与桌面集成所用 FFI 层的增量更新。

---

### **3. 项目进展**  
今日共合并/关闭 **14 个 PR**，反映在用户体验优化、性能调优及基础功能建设方面的进展：

- ✅ **PR #87453** & **#87443**：修复了引导模态框中的对齐与间距问题，提升了视觉一致性。
- ✅ **PR #87227**：使辅助面板在 Nightly 和发布版中可见——解决了长期存在的可见性问题。
- ✅ **PR #87401**：确保在静默回合后首席活动指示器能正确清除，减少界面混淆。
- ✅ **PR #86252**：为折叠标题栏的存在性添加回归测试——提升了测试覆盖率。
- ✅ **PR #86803**：恢复了外观设置中 Mac Dock 图标自定义功能，增强了用户个性化体验。
- ✅ **PR #86864**：修复了启动过程中代理聊天工作区的保留问题，并改进了失败提示信息。

这些更新表明，`cmux-next` 迭代已进入收尾阶段，重心正转向 **细节打磨与体验优化**，尤其关注边缘场景与用户体验。

---

### **4. 社区热议话题**  
最活跃的讨论集中在 **CI/CD 稳定性与发布频道延迟** 上：

- **Issue #22648** – *Nightly canary 失败两次*（612 条评论）：严重故障阻塞了 `nightly-next` 频道；由 GitHub Actions 机器人报告。这是目前讨论最多的议题，反映出夜间部署流水线存在系统性不稳定性。
- **Issue #24569** – *cmux-next 中的性能退化*（95 条评论）：因近期提交导致超过 170 行指标出现退化——可能影响用户响应速度。
- **Issue #82557** – *云虚拟机镜像回滚失败*（60 条评论）：生产镜像部署因门禁检查失败，影响基于云的部署。

> 🔗 [问题 #22648（612 条评论）](https://github.com/manaflow-ai/cmux/issues/22648)  
> 🔗 [问题 #24569（95 条评论）](https://github.com/manaflow-ai/cmux/issues/24569)  
> 🔗 [问题 #82557（60 条评论）](https://github.com/manaflow-ai/cmux/issues/82557)

**分析**：社区对 **发布可靠性与交付速度** 深感关切。频繁的 CI 失败与频道停滞表明自动化与基础设施可能已处于超负荷状态，可能导致功能上线延迟，并削弱对夜间构建的信任。

---

### **5. 问题与稳定性**  
今日报告多个高严重性问题，主要影响 **启动、连接性与构建流水线**：

| 严重性 | 问题 | 概述 | 修复 PR？ |
|--------|------|------|----------|
| 🔴 S1: 严重 | [#22648](https://github.com/manaflow-ai/cmux/issues/22648) | Nightly canary 两次失败；构建卡在频道中 | ❌ 尚无修复 |
| 🔴 S2: 重大 | [#24569](https://github.com/manaflow-ai/cmux/issues/24569) | `webui.agent_activity.groups.local.1000@cmux` 中出现 170+ 性能退化 | ❌ 尚无修复 |
| 🔴 S2: 重大 | [#87449](https://github.com/manaflow-ai/cmux/issues/87449) | Nightly 内部试用崩溃：构建 5068371212501 在启动时崩溃 | ❌ 尚无修复 |
| 🔴 S2: 重大 | [#87411](https://github.com/manaflow-ai/cmux/issues/87411) | 构建 5066395162301 启动崩溃 | ❌ 尚无修复 |
| 🟡 S3: 轻微 | [#84533](https://github.com/manaflow-ai/cmux/issues/84533) | iPhone 应用即使配置正确也无法连接到 Mac | ❌ 尚无修复 |

> ⚠️ **模式**：近期多个 Nightly 版本中出现启动崩溃与性能退化，表明 **近期代码变更正在破坏核心用户体验**。

---

### **6. 功能请求与路线图信号**  
用户驱动的功能需求正从缺陷报告与开放的 PR 中浮现：

- **iPhone 代理控制** ([PR #80427](https://github.com/manaflow-ai/cmux/pull/80427))：代理现在可操控真实与模拟的 iPhone——显示出对 **跨设备自动化** 的强烈需求。
- **自定义面板代理树访问** ([PR #87007](https://github.com/manaflow-ai/cmux/pull/87007))：通过 `agent_tree:list` 调用实现只读访问代理树——表明 **高级脚本与监控用例** 正日益重要。
- **慢启动后代理会话恢复** ([PR #87463](https://github.com/manaflow-ai/cmux/pull/87463))：即使终端启动缓慢，也能恢复经典会话——体现用户对 **长周期工作流可靠性** 的期待。

> 🎯 **预测**：下一个版本（很可能是 v2.0.0-rc3 或稳定版）很可能包含 **对 iOS 设备的增强代理控制**、**持久会话恢复机制** 以及 **更清晰的代理状态可视化**。

---

### **7. 用户反馈摘要**  
真实用户的痛点在问题报告中逐渐清晰：

- **连接失败**：用户报告即使已登录且在同一网络下，iPhone 应用仍卡在“等待你的 Mac”状态（[#84533](https://github.com/manaflow-ai/cmux/issues/84533)）。
- **启动时应用崩溃**：多位用户在首次启动 nightly 版本时遭遇崩溃——损害了对新功能的信任。
- **引导/设置过程缓慢**：引导模态框中的视觉错位问题（已在 PR 中修复）表明首次使用体验存在摩擦。
- **失败缺乏反馈**：当代理无法启动或恢复时，用户未收到有意义的错误提示——导致困惑。

> 💬 **情绪**：尽管对如 iPhone 控制、代理持久化等高级功能充满热情，但用户对 **可靠性与反馈清晰度** 表现出高度不满。

---

### **8. 待办事项监控**  
多个高影响力问题仍未解决，亟需维护者关注：

- **[Issue #22648](https://github.com/manaflow-ai/cmux/issues/22648)** – *Nightly canary 失败*：612 条评论，关键阻塞项。需立即排查以防止频道进一步停滞。
- **[Issue #24569](https://github.com/manaflow-ai/cmux/issues/24569)** – *性能退化*：超过 170 个指标受影响。需进行性能剖析并评估回滚方案。
- **[Issue #82557](https://github.com/manaflow-ai/cmux/issues/82557)** – *云虚拟机镜像部署失败*：阻塞生产镜像更新；影响可扩展性。
- **[Issue #84533](https://github.com/manaflow-ai/cmux/issues/84533)** – *iPhone 应用断连*：真实可用性问题；需紧急调查。

> 🕒 **建议**：在推进新功能前，优先修复 CI/CD 门禁与夜间频道停滞问题。基础设施健康必须优先于用户端创新。

---

✅ **项目健康状况总结**：  
**活跃度**：⭐⭐⭐⭐⭐（高）  
**稳定性**：⭐⭐☆☆☆（不稳定——CI/CD 问题主导）  
**用户体验**：⭐⭐⭐☆☆（优化正在提升，但核心崩溃影响感知）  
**路线图进展**：⭐⭐⭐⭐☆（功能深度增加，但交付延迟）

> 📊 **最终提醒**：尽管 cmux 仍在快速创新——尤其是在代理自主性与跨平台集成方面——但若不尽快解决基础设施与可靠性问题，项目面临倦怠风险。维护者应考虑暂停非关键功能开发，直至 CI/CD 稳定性得到改善。

</details>

<details>
<summary><strong>Emdash</strong> — <a href="https://github.com/generalaction/emdash">generalaction/emdash</a></summary>

# **Emdash 项目简报 – 2026-12-21**

---

### **1. 今日概览**  
Emdash 项目正处于高速开发阶段，过去 24 小时内共更新了 **50 个拉取请求**（19 个开启，31 个合并），表明团队正在积极迭代并推进系统稳定性。今日共关闭 4 个问题，主要聚焦于消息队列、自动化工作树冲突以及 Windows 安装程序行为等关键稳定性和用户体验问题。同时发布了三个新版本——两个可卡尼（canary）构建和一个稳定版更新，凸显了对桌面端与远程工作区在性能、可靠性及安全方面的持续优化。整个生态响应迅速，核心基础设施修复与面向用户的功能增强正保持强劲势头。

---

### **2. 版本发布**  
#### 📦 **v1.2.21-canary.114**  
- **发布说明**：未提供具体细节；预计为 v1.2.20 的后续增量修复版本。  
- **链接**：[PR #3819](https://github.com/generalaction/emdash/pull/3819)  

#### 📦 **v1.2.20** *(稳定版)*  
- **重点方向**：性能优化、可靠性提升、安装包体积缩减（约减少 23–39 MB）、安全性改进。  
- **关键修复**：  
  - 通过 `node-pty 1.2.0-beta.14` 修复 macOS PTY 描述符泄漏问题 (#3717)。  
  - 防止代理崩溃期间丢失已排队的消息 (#3759)。  
  - 停止发布 `.msi` 安装包，并为旧版安装添加警告提示 (#3816)。  
- **远程工作区要求**：为防止因服务端更新导致自定义对话标题丢失，远程机器上必须安装 **workspace-server v0.1.24 及以上版本**。  
- **迁移提示**：使用旧版 workspace server 的用户可能会遇到标题同步问题，请通过 **设置 > 机器** 进行更新。  
- **链接**：[发布 v1.2.20](https://github.com/generalaction/emdash/releases/tag/v1.2.20)

#### 📦 **v1.2.20-canary.113**  
- **用途**：稳定版发布前的可卡尼测试构建，包含性能优化与依赖项升级。  
- **链接**：[PR #3815](https://github.com/generalaction/emdash/pull/3815)

---

### **3. 项目进展**  
**已合并/关闭的 PR（2026 年 12 月 20 日）**：  
- ✅ **#3817** (`fix(automations)`): 重用已有工作树用于 `use-branch` 自动化流程，解决持续存在的 `path-conflict` 失败问题 (#3587)。  
- ✅ **#3816** (`fix(windows)`): 停止发布 `.msi` 构建产物；新增注册表检测机制并为旧版安装添加警告横幅 (#3701)。  
- ✅ **#3759** (`fix(acp)`): 确保排队中的提示在代理重启或进程退出后仍能保留，防止消息丢失 (#3614)。  
- ✅ **#3813** (`perf(source-control)`): 虚拟化分支选择器，支持超过 100 个条目；过滤过程中保持键盘焦点。  
- ✅ **#3806** (`perf(git)`): 从全量 Git 引用快照切换为基于 Wire 的增量差异更新，降低带宽与延迟消耗。  
- ✅ **#3812** (`perf(desktop)`): 将仅渲染用的 UI 包移至 `devDependencies`，减小打包体积。  
- ✅ **#3717** (`fix(pty)`): 修复 macOS 上 `/dev/ptmx` 与 `kqueue` PTY 泄漏问题，避免多次会话后资源耗尽。

> 🔍 *这些合并反映出一次集中于系统稳定性、性能优化与跨平台一致性的冲刺。*

---

### **4. 社区热点话题**  
| 问题 / PR | 活动状态 | 总结与洞察 |
|-----------|--------|------------------|
| [#3614](https://github.com/generalaction/emdash/issues/3614) | 已关闭 | **严重消息丢失漏洞** 在 v1.2.14+ 中被确认，当代理在处理过程中崩溃时发生。由 #3759 修复。凸显异步代理工作流中持久化状态机制的重要性。 |
| [#3587](https://github.com/generalaction/emdash/issues/3587) | 已关闭 | 重复执行 `use-branch` 自动化时因旧工作树注册残留导致失败。通过 #3817 修复 —— 表明用户对更智能自动化生命周期管理的需求。 |
| [#3701](https://github.com/generalaction/emdash/issues/3701) | 已关闭 | 旧版 `.msi` 卸载会删除 Emdash 应用。通过 #3816 修复，反映用户对 Windows 安装程序规范性与升级路径日益关注。 |
| [#3377](https://github.com/generalaction/emdash/pull/3377) | 开放（20 条评论） | 用户请求跨项目活动概览功能，用于管理多个项目。高参与度表明亟需统一视图以监控自动化健康状态。 |

> 💬 *核心主题：用户期望自动化执行具备可预测性与可靠性，并在多项目与会话间获得更好可观测性。*

---

### **5. 问题与稳定性**  
| 问题 | 严重程度 | 状态 | 修复 PR | 说明 |
|-----|---------|--------|--------|------|
| **#3614**：代理退出时队列消息丢失或卡住 | ⚠️ 严重 | 已关闭 | #3759 | 影响实时交互一致性；通过持久化队列恢复机制修复。 |
| **#3587**：首次运行后 `use-branch` 自动化失败 | ⚠️ 高 | 已关闭 | #3817 | 影响可重复的 CI/CD 类工作流；通过重用工作树逻辑解决。 |
| **#3701**：旧版 .msi 卸载移除 Emdash | ⚠️ 中等 | 已关闭 | #3816 | 存在用户数据丢失风险；通过安装策略变更解决。 |
| **#3502**：Claude 会话结束后通知解析器不可达 | ⚠️ 低 | 已关闭 | 无 | 视觉问题；影响任务通知回放，不影响功能。 |

> ✅ 所有报告的问题均已通过合并的 PR 解决，表明项目维护了高水平的稳定性。

---

### **6. 功能请求与路线图信号**  
| 功能请求 | 状态 | 预计纳入版本 |
|----------------|--------|---------------------|
| **跨项目活动仪表盘** ([#3377](https://github.com/generalaction/emdash/pull/3377)) | 开放（20+ 条评论）| 很可能在 **v1.2.22** 或 **v1.3.0** |
| **可折叠的项目分组** ([#3420](https://github.com/generalaction/emdash/pull/3420)) | 开放 | 可能在 **v1.2.22** |
| **主题级 ANSI 颜色调色板** ([#3566](https://github.com/generalaction/emdash/pull/3566)) | 开放 | 很可能在 **v1.2.21** |
| **系统优先的等宽字体栈** ([#3686](https://github.com/generalaction/emdash/pull/3686)) | 开放 | **v1.2.21** 中可能性极高 |
| **代理环境变量透传** ([#3683](https://github.com/generalaction/emdash/pull/3683)) | 开放 | 可能包含在 **v1.2.22** |

> 🎯 *信号：用户正优先关注 **界面打磨**、**工作流清晰度** 与 **集成灵活性** —— 尤其是使用多个工具（如 Rovo、OpenCode、Linear）的高级开发者。*

---

### **7. 用户反馈摘要**  
- **痛点**：  
  - 代理崩溃时消息丢失（见 #3614 报告）。  
  - 重复运行自动化流程（如 Git 分支检出）失败。  
  - 对 Windows 安装程序类型（.msi 与 .exe）混淆导致意外删除。  
  - 缺乏对多项目与多次自动化运行的全局可见性。  
- **满意度指标**：  
  - 对性能提升（安装包体积缩小、Git 引用更新更快）反响积极。  
  - 对主动修复措施（如停止发布 .msi）表示认可。  
  - 积极参与功能讨论，体现对长期可用性的深度投入。

> 👥 *用户高度参与，尤其是管理复杂多仓库与多代理工作流的进阶用户。*

---

### **8. 待办事项观察**  
| 问题 | 年龄 | 状态 | 为何重要 |
|------|-----|--------|----------------|
| [#3348](https://github.com/generalaction/emdash/issues/3348) – 跨项目活动概览 | 2 个月 | 开放 | 核心需求，关联规模化生产力；参见 #3377。 |
| [#3457](https://github.com/generalaction/emdash/issues/3457) – 主题级 ANSI 颜色调色板 | 2 个月 | 开放 | 高设计影响；契合视觉定制趋势。 |
| [#3419](https://github.com/generalaction/emdash/issues/3419) – 回环 OpenAI URL 处理 | 1 个月 | 开放 | 对本地/SSH 隧道部署至关重要；在 #3422 中被引用。 |
| [#3305](https://github.com/generalaction/emdash/issues/3305) – OpenCode SQLite 锁定问题 | 2 个月 | 开放 | 存在并发会话失败风险；#3305 提出修复方案。 |

> ⏳ *这些长期存在的问题代表了多会话支持、主题定制与开发者工具链集成方面的战略缺口——未来路线图规划的关键领域。*

---

✅ **项目健康评估**：**良好**  
- 快速且高质量的发布节奏。  
- 关键问题关闭率高。  
- 活跃的社区输入驱动路线图演进。  
- 核心性能优化稳步推进。  

👉 *Emdash 正逐步成长为一个成熟、企业级的 AI 代理平台，在可靠性、用户体验与可扩展性方面持续进步。*

</details>

<details>
<summary><strong>Maestro</strong> — <a href="https://github.com/RunMaestro/Maestro">RunMaestro/Maestro</a></summary>

⚠️ 摘要生成失败。

</details>

<details>
<summary><strong>Nimbalyst</strong> — <a href="https://github.com/nimbalyst/nimbalyst">nimbalyst/nimbalyst</a></summary>

# **Nimbalyst Project Digest – 2026-12-21**

---

### **1. Today's Overview**  
Nimbalyst shows strong development momentum with 35 pull requests and 19 issues updated in the last 24 hours, indicating active engineering and user-driven bug reporting. The release of **v0.87.1** introduces a major new feature—**Dashboards (alpha)**—signaling strategic expansion into data visualization and collaborative workflow tools. High-quality fixes address critical stability issues around project migration, plugin management, voice session handling, and Git operations, particularly on Windows. Despite this progress, several high-severity bugs persist in core workflows (e.g., project moves, file picking, commit state), suggesting ongoing refinement of atomic state consistency.

---

### **2. Releases**  
**🆕 v0.87.1** – *Released December 20, 2026*  
[GitHub Release](https://github.com/nimbalyst/nimbalyst/releases/tag/v0.87.1)  

#### ✅ New Features (Alpha)
- **Dashboards (alpha):**  
  - Desktop users can now open `*.dashboard.html` files in an isolated preview mode.  
  - **Connect dashboard**: Enables review of prepared data sources and selective sharing of fields—either once or on a schedule.  
  - **Refresh all**: Forces immediate re-reading of all scheduled reports.  
  - *Note: This is marked as alpha—expect instability and incomplete documentation.*

> 🔗 [Release Notes & Changelog](https://github.com/nimbalyst/nimbalyst/releases/tag/v0.87.1)

---

### **3. Project Progress**  
**✅ Merged/Closed PRs (12 today):**  
These fixes represent significant improvements in reliability and cross-platform behavior:

| PR | Summary | Impact |
|----|--------|--------|
| [#2283](https://github.com/nimbalyst/nimbalyst/pull/2283) | Fixes partial project move failures by restoring records to old path | Prevents orphaned projects after failed renames |
| [#2254](https://github.com/nimbalyst/nimbalyst/pull/2254) | Ensures scheduled wakeups and queued tracker changes move with project | Resolves lost automation after reorganization |
| [#2250](https://github.com/nimbalyst/nimbalyst/pull/2250) | Prioritizes latest file-mention search results over older ones | Fixes misleading file picker UI |
| [#2252](https://github.com/nimbalyst/nimbalyst/pull/2252) | Prevents dictation from overwriting typed text | Improves chat input integrity |
| [#2270](https://github.com/nimbalyst/nimbalyst/pull/2270) | Ends voice session on disconnect after session switch | Stops false "active" state during voice drops |
| [#2248](https://github.com/nimbalyst/nimbalyst/pull/2248) | Re-sends `initialize` handshake after Copilot CLI restart | Fixes broken ACP handshakes post-restart |
| [#2256](https://github.com/nimbalyst/nimbalyst/pull/2256) | Corrects MCP server disable state write location on Windows | Fixes CLI misbehavior on Windows |
| [#2260](https://github.com/nimbalyst/nimbalyst/pull/2260) | Preserves corrupted `installed_plugins.json` instead of replacing it | Prevents plugin loss due to parse errors |
| [#2279](https://github.com/nimbalyst/nimbalyst/pull/2279) | Handles large file selections via stdin for Git commands on Windows | Solves `spawn ENAMETOOLONG` crash |
| [#2290](https://github.com/nimbalyst/nimbalyst/pull/2290) | Fixes stray backticks hiding wiki page links | Critical fix for internal linking in wikis |
| [#2287](https://github.com/nimbalyst/nimbalyst/pull/2287) | Keeps git panel state per-project after switching | Resolves stuck “Committing...” UI |
| [#2292](https://github.com/nimbalyst/nimbalyst/pull/2292) | Queues plugin registry updates to avoid race conditions | Prevents missing plugins during concurrent installs |

> 💡 These PRs collectively indicate a focus on **state consistency**, **cross-platform robustness**, and **user trust in core workflows**.

---

### **4. Community Hot Topics**  
Top engagement drivers reflect deep user interaction with foundational features:

- **[#2294](https://github.com/nimbalyst/nimbalyst/pull/2294)** – *Fix: Point Start Fresh at correct database root*  
  - High priority: Fixes a critical UX flaw where "Start Fresh" deletes the wrong DB path when `NIMBALYST_USER_DATA_PATH` is set.  
  - Currently open; has clear impact on debugging and testing workflows.

- **[#2292](https://github.com/nimbalyst/nimbalyst/pull/2292)** – *Fix: Run plugin registry changes one at a time*  
  - Addresses race condition causing missing plugins during concurrent install/uninstall.  
  - Already merged — indicates community demand for reliable plugin ecosystem.

- **[#2288](https://github.com/nimbalyst/nimbalyst/pull/2288)** – *Fix: Binary files no longer open as text*  
  - Resolves silent corruption and memory crashes when opening binaries (e.g., `.deb`, `.bin`).  
  - High visibility due to real-world impact on developers working with compiled assets.

> 🔍 **Underlying Need:** Users are pushing the boundaries of file system integration, especially in multi-repo, binary-heavy, and CI/CD-integrated environments. Stability in low-level I/O and state management is paramount.

---

### **5. Bugs & Stability**  
**⚠️ Ranked by Severity & Impact:**

| Issue | Description | Status | Fix PR? |
|------|-------------|--------|--------|
| [#2293](https://github.com/nimbalyst/nimbalyst/issues/2293) | "Start Fresh" deletes wrong DB path when `NIMBALYST_USER_DATA_PATH` is set | Open | ✅ PR #2294 in progress |
| [#2286](https://github.com/nimbalyst/nimbalyst/issues/2286) | Switching projects mid-commit leaves git panel stuck on "Committing..." | Open | ✅ PR #2287 merged |
| [#2277](https://github.com/nimbalyst/nimbalyst/issues/2277) | Team edits rejected by server retain added labels/comments | Open | ❌ No fix yet |
| [#2275](https://github.com/nimbalyst/nimbalyst/issues/2275) | Teammate/task-board/todo updates write stale session metadata | Open | ❌ No fix yet |
| [#2289](https://github.com/nimbalyst/nimbalyst/issues/2289) | Stray backtick hides wiki page links beyond its line | Open | ✅ PR #2290 merged |
| [#2259](https://github.com/nimbalyst/nimbalyst/issues/2259) | Plugin install over unreadable `installed_plugins.json` erases all other plugins | Closed | ✅ PR #2260 merged |
| [#2253](https://github.com/nimbalyst/nimbalyst/issues/2253) | Moving project strands scheduled wakeups and queued tracker changes | Closed | ✅ PR #2254 merged |
| [#2284](https://github.com/nimbalyst/nimbalyst/issues/2284) | "Open PR in worktree" fetches from `origin` even if PRs come from `upstream` | Open | ❌ No fix yet |

> ⚠️ **Critical Risk:** Two open issues (#2277, #2275) involve **data inconsistency in team collaboration workflows**, which could lead to confusion, sync conflicts, or incorrect task assignments. These require urgent attention.

---

### **6. Feature Requests & Roadmap Signals**  
High-priority user-driven feature signals include:

- **[#2201](https://github.com/nimbalyst/nimbalyst/issues/2201)** – *Let themes set terminal font*  
  - Already implemented via PR #2203 (merged). Indicates growing demand for **visual customization** and **theme consistency** across UI components.

- **[#1717](https://github.com/nimbalyst/nimbalyst/pull/1717)** – *Choose which repo GitHub panel points to*  
  - Stacked on prior PRs enabling nested repo detection.  
  - Signals need for **multi-repo workspace flexibility** in monorepos or umbrella repositories.

- **[#1701](https://github.com/nimbalyst/nimbalyst/pull/1701)** – *Treat gitignored clones as separate repos*  
  - Addresses complex real-world setups (e.g., `work/service-a/` inside `work/` repo).  
  - Strong signal that **nested, ignored repositories** are common in dev teams.

> 📈 **Predicted Next Steps:** Expect roadmap enhancements in:
> - Multi-repo context awareness
> - Customizable UI theme engine (font, color, layout)
> - Advanced Git worktree and repository management

---

### **7. User Feedback Summary**  
Real user pain points reflect advanced usage patterns:

- **Windows-specific issues dominate:** Multiple bugs reported related to `spawn ENAMETOOLONG`, MCP server config misreads, and path resolution—indicating heavy use in enterprise or Windows-based teams.
- **Plugin reliability concerns:** Users report losing plugins after install failures, highlighting distrust in the plugin lifecycle.
- **Voice + session switching friction:** Voice mode remains active after disconnection, leading to confusion and blocked input—common in remote pair programming.
- **Git UX frustrations:** Commit state persistence and file selection limits hinder productivity during large-scale changes.
- **Wiki link breaking:** A single stray character breaks navigation across multiple pages—highlights reliance on structured knowledge bases.

> ✅ **Positive Note:** Users appreciate granular control (e.g., dashboard sharing, voice presence) and are investing deeply in customizing workflows.

---

### **8. Backlog Watch**  
**Long-standing, high-impact Issues Needing Attention:**

| Issue | Link | Priority | Notes |
|------|------|---------|-------|
| [#1769](https://github.com/nimbalyst/nimbalyst/issues/1769) | Native selected-file commit fails on large file sets | ⚠️ High | Still unresolved despite 70+ days. Affects large-scale commits. |
| [#2273](https://github.com/nimbalyst/nimbalyst/issues/2273) | Teammates finishing simultaneously stay in config | ⚠️ Medium-High | Subtle but persistent data hygiene issue. |
| [#2280](https://github.com/nimbalyst/nimbalyst/issues/2280) | Settings/read receipts dropped during index socket connect | ⚠️ Medium | Impacts sync reliability at startup/reconnect. |
| [#1704](https://github.com/nimbalyst/nimbalyst/pull/1704) | Refuse to delete worktree holding another repo’s checkout | ⚠️ High | Prevents accidental data loss; already partially addressed. |

> 🔔 **Call to Maintainers:** These issues have been open for weeks/months with minimal movement. Prioritization is needed to prevent erosion of user confidence in long-running workflows.

---

### ✅ **Final Assessment: Project Health Score = 8.4/10**  
Nimbalyst is in a strong phase of growth—driven by feature innovation (dashboards), solid bug fixing, and responsive community engagement. However, **critical stability gaps in team collaboration, plugin management, and Git state handling** remain risks. With continued focus on **atomic state consistency** and **cross-platform parity**, Nimbalyst is well-positioned to become a leading AI-powered personal assistant for professional developers in 2027.

</details>

<details>
<summary><strong>Zeron</strong> — <a href="https://github.com/zeronsh/zeron">zeronsh/zeron</a></summary>

### **1. 今日概览**  
截至2026-12-21，Zeron（v0.3.34）保持稳定的发展势头，过去24小时内更新了12个PR，其中9个新开，3个已合并，涵盖macOS Keychain清理的关键修复及语音输入功能的增强。此次发布实现了在所有文本输入区域使用Cohere Transcribe 2模型的完整语音输入支持，标志着对“语音优先”用户体验的强力聚焦。今日新增两个问题：一个导致Antigravity Gemini模型无响应，另一个影响Linux文件选择器，反映出平台相关的回归问题。整体项目健康状况良好，贡献者活跃参与，稳定性与跨平台一致性得到清晰优先保障。

---

### **2. 发布信息**  
**Zeron v0.3.34** ([PR #1892](https://github.com/zeronsh/zeron/pull/1892))  
- ✅ **所有文本区域支持语音输入**：麦克风界面现已出现在所有`TextArea`组件中（如代码注释回复、代理提示框）。可通过麦克风图标或`Cmd/Ctrl+D`触发。  
- 🎤 **集成Cohere Transcribe 2**：实现在任意文本输入中直接进行高保真语音转文字处理。  
- 🔐 **macOS Keychain清理修复**：修复GitHub CLI退出后遗留的`/usr/bin/security`进程问题（#1884），提升系统整洁度并减少后台冗余。  
- ⚠️ **未报告破坏性变更**；现有用户迁移无缝顺畅。

> 💡 *注意*：依赖Antigravity登录状态或配额查询的用户，若曾绕过旧版凭证处理机制，可能需要重新认证。

---

### **3. 项目进展**  
**已合并 / 已关闭的PR（12月20–21日）：**  
- [#1892](https://github.com/zeronsh/zeron/pull/1892)：完成v0.3.34版本发布，包含语音输入与Keychain修复。  
- [#1884](https://github.com/zeronsh/zeron/pull/1884)：解决GitHub CLI操作期间macOS Keychain辅助程序泄漏问题。  
- [#1799](https://github.com/zeronsh/zeron/pull/1799)：通过Cohere Transcribe 2实现系统级语音输入——现已在所有文本输入中上线。

这些合并动作代表了显著的用户体验提升：增强了可访问性（语音输入）、改善了macOS可靠性（Keychain）、深化了AI语音集成。

---

### **4. 社区热点话题**  
**最活跃的问题：**  
- [#1887](https://github.com/zeronsh/zeron/issues/1887) [已关闭]：**Antigravity模型无响应**  
  - 由buwryme报告：尽管认证成功，Gemini模型仍不响应；在Antigravity应用内正常工作。  
  - *影响*：表明Zeron与Antigravity后端之间可能存在API路由、会话状态或代理配置错误。  
  - 修复可能依赖于[#1860](https://github.com/zeronsh/zeron/pull/1860)，该PR重构了登录与使用流程。

**最活跃的PR：**  
- [#1860](https://github.com/zeronsh/zeron/pull/1860)：**由Antigravity官方运行时管理登录与配额**  
  - 目标是将OAuth认证与使用追踪交由Antigravity原生ACP API处理。  
  - 解决长期存在的凭证暴露与配额统计不准问题。  
  - *意义*：标志着向官方Antigravity基础设施更紧密集成的转变——可能为未来SSO与统一计费铺路。

> 🔥 *趋势*：社区日益要求安全、透明且与厂商深度集成的认证流程——尤其是在敏感AI服务访问方面。

---

### **5. 问题与稳定性**  
| 严重程度 | 问题 | 描述 | 修复状态 |
|---------|-------|-------------|------------|
| 🔴 高 | [#1887](https://github.com/zeronsh/zeron/issues/1887) | Antigravity Gemini模型认证后卡死 | ❌ 已关闭但未解决 —— 用户反馈问题依然存在 |
| 🟡 中 | [#1886](https://github.com/zeronsh/zeron/issues/1886) | Linux文件选择器无响应 | ❌ 开放 —— 影响核心用户体验（附件上传、壁纸选择） |
| 🟡 中 | [#1888](https://github.com/zeronsh/zeron/pull/1888) | seed_chat2在HTTP 409冲突时失败 | ✅ 已在PR中修复 —— 通过`atFloor=1`处理边缘情况恢复 |
| 🟢 低 | [#1890](https://github.com/zeronsh/zeron/pull/1890) | Windows控制台窗口启动时闪烁 | ✅ 已修复 —— 增加`CREATE_NO_WINDOW`标志 |

> ⚠️ **关键提醒**：尽管`seed_chat2`问题已修复，但Antigravity模型冻结现象仍未解释，可能与上游API行为或速率限制逻辑有关。

---

### **6. 功能请求与路线图信号**  
**新兴功能（预计在v0.3.35+中引入）：**  
- 🗣️ **外部语音服务提供商** ([#1891](https://github.com/zeronsh/zeron/pull/1891))：支持基于云的转录（OpenAI、Google Gemini、Groq等），可配置API密钥。  
  - *信号*：对超越本地推理的灵活性需求（如更高准确率、多语言支持）。  
- 🎛️ **语音计时器优化** ([#1893](https://github.com/zeronsh/zeron/pull/1893))：在最终阶段冻结语音计时器。  
  - *信号*：关注精确的时间度量以支持反馈循环与数据分析。  
- 🧩 **ACP配置扁平化** ([#1889](https://github.com/zeronsh/zeron/pull/1889))：支持ACP代理中的分组`configOptions`。  
  - *信号*：企业或高级工作流中对更丰富、层级化代理配置的需求。

> 📈 *预测*：下一版本将重点聚焦于**语音生态扩展**、**跨平台一致性**与**代理可配置性**。

---

### **7. 用户反馈摘要**  
- **痛点：**  
  - Linux用户对无法使用的文件选择器感到沮丧——影响工作效率。  
  - Antigravity用户报告即便凭证有效，Gemini模型仍响应不一致。  
  - 配额可见性混乱（旧系统显示0%使用率，即使无可用额度）。  
- **满意信号：**  
  - 对**全场景语音输入**（见#1799）高度认可，尤其赞赏可在任意位置使用`Cmd/Ctrl+D`。  
  - 感谢macOS稳定性改进（Keychain清理）。  
- **使用场景洞察：**  
  - 高级用户正利用Zeron进行持续的语音驱动编码会话，需可靠、低延迟的语音转写与稳定的代理连接。

---

### **8. 待办清单监控**  
**高优先级未解决项需重点关注：**  
- [#1886](https://github.com/zeronsh/zeron/issues/1886)：**Linux文件选择器无响应** —— 影响Linux进阶用户的可用性。尚未分配维护者。  
- [#1860](https://github.com/zeronsh/zeron/pull/1860)：**Antigravity官方运行时集成** —— 已合并但尚未在生产环境充分测试。需验证。  
- [#1813](https://github.com/zeronsh/zeron/pull/1813)：**链接解析与主机文件门禁** —— 跨设备同步（桌面 + 手机）的基础功能；因依赖链阻塞而停滞。  
- [#680](https://github.com/zeronsh/zeron/pull/680)：**SDK版本锁定更新** —— 自动化机器人生成的PR；需审查以防止Cursor兼容性漂移。

> 🕵️‍♂️ *建议*：优先修复Linux文件选择器问题，并在下一次重大发布前于预发环境验证Antigravity集成。

---

✅ **项目健康评分：8.4/10**  
*开发活跃，社区参与度高，发布节奏稳健，路线图信号明确——但仍有两项关键平台问题未解决。*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*