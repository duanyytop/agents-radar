# AI CLI Tools Community Digest 2026-12-09

> Generated: 2026-12-09 07:04 UTC | Tools covered: 7

- [Claude Code](https://github.com/anthropics/claude-code)
- [OpenAI Codex](https://github.com/openai/codex)
- [Gemini CLI](https://github.com/google-gemini/gemini-cli)
- [GitHub Copilot CLI](https://github.com/github/copilot-cli)
- [OpenCode](https://github.com/anomalyco/opencode)
- [Pi](https://github.com/earendil-works/pi)
- [Qwen Code](https://github.com/QwenLM/qwen-code)
- [Claude Code Skills](https://github.com/anthropics/skills)

---

## Cross-Tool Comparison

# **Cross-Tool AI CLI Ecosystem Comparison Report**  
*Generated: 2026-12-09 | Data Source: GitHub Community Digests*

---

### **1. Ecosystem Overview**

The AI CLI developer tools ecosystem in Q4 2026 reflects a maturing, high-stakes landscape where reliability, security, and scalability are paramount. Tools have evolved beyond basic code generation into complex, multi-agent orchestration platforms with deep integration into IDEs, CI/CD pipelines, and enterprise workflows. While innovation continues in agent autonomy, sandboxing, and cross-tool interoperability, recurring pain points—especially around session stability, model behavior consistency, and UX friction—are signaling that the industry is shifting from novelty to production-grade deployment. The convergence of feature requests across tools suggests a growing demand for standardized protocols (e.g., ACP), secure execution environments, and predictable developer experiences.

---

### **2. Activity Comparison**

| Tool | Issues (Top 10) | PRs (Top 10) | Discussions | Release Status |
|------|------------------|---------------|-------------|----------------|
| **Claude Code** | 10 | 10 | N/A | ✅ v2.1.340 (Enterprise focus) |
| **OpenAI Codex** | 10 | 10 | 5 | ✅ `rust-v0.175.0`, + α releases |
| **Gemini CLI** | 10 | 10 | N/A | ✅ v0.73.0-nightly, v0.74.0-preview |
| **GitHub Copilot CLI** | 10 | 2 | N/A | ✅ v1.0.124 (patch release) |
| **OpenCode** | 10 | 10 | N/A | ✅ v2.5.0, `opencode-native` preview |
| **Pi** | 10 | 10 | 2 | ❌ No new releases |
| **Qwen Code** | 10 | 10 | N/A | ✅ v0.29.7, SDK update |

> 🔍 **Notes**:  
> - *GitHub Copilot CLI* has minimal PR activity despite active issues—suggests a mature codebase with incremental updates.  
> - *Pi* lacks recent releases but maintains strong PR momentum; likely preparing for v2.  
> - *Gemini CLI*, *OpenCode*, and *Qwen Code* show robust activity in both issues and PRs, indicating rapid iteration.  
> - *Discussions* are only present in **OpenAI Codex** and **Pi**, suggesting these communities prioritize structured dialogue over issue tracking.

---

### **3. Shared Feature Directions**

Multiple tools report overlapping community demands, highlighting emerging industry-wide priorities:

| Shared Direction | Tools Involved | Specific Needs |
|------------------|----------------|----------------|
| **Agent Safety & Control** | All (except Pi) | Prevent destructive edits (`git reset --force`, plan-mode changes), infinite loops, and unbounded token usage. Need for configurable limits (e.g., max steps, timeouts). |
| **Session Stability & State Management** | Claude Code, OpenAI Codex, Gemini CLI, OpenCode, Qwen Code | Persistent UI state, recovery after crashes, correct handling of `Ctrl+F`, `Enter` key, and input retention post-recovery. |
| **Secure & Granular Authentication** | Claude Code, OpenAI Codex, GitHub Copilot CLI, OpenCode, Qwen Code | Google SSO, OAuth refresh tokens, secret vaults (e.g., Gimble), and credential persistence controls. |
| **Plugin & Tool Interoperability** | OpenAI Codex, OpenCode, Qwen Code, Pi | Demand for vendor-neutral standards like **Agent Plugins (agent-plugins.org)** and **ACP (Agent Client Protocol)**. |
| **Performance & Resource Efficiency** | OpenAI Codex, OpenCode, Qwen Code, Gemini CLI | Fix memory leaks (MCP servers), reduce redundant connections (connection pooling), optimize sandbox overhead. |
| **Transparent Model Behavior** | Claude Code, OpenAI Codex, Qwen Code | Consistent effort-level mapping, visible reasoning blocks, accurate exit codes (especially JSON mode), and predictable adaptive thinking. |

> 📌 **Key Insight**: These shared needs indicate a move toward **enterprise-ready, auditable, and resilient AI tooling**—not just productivity boosters.

---

### **4. Differentiation Analysis**

| Dimension | Key Differentiators |
|---------|------------------------|
| **Target Users** |  
- **Claude Code**: Enterprise-focused (Google SSO, locked effort levels, Vertex AI integration).  
- **OpenAI Codex**: Power users and researchers (TUI, Vim mode, cloud resumability, advanced automation).  
- **Gemini CLI**: Research and safety-conscious teams (zero-dependency sandboxing, AST-aware tools).  
- **GitHub Copilot CLI**: Developer workflow integrators (VS Code trust system, voice dictation, desktop AC control).  
- **OpenCode**: High-scale, multi-project users (connection pooling, native TUI client).  
- **Pi**: Headless, durable agent clusters (RPC, `pi-durable`, long-running workflows).  
- **Qwen Code**: CI/CD-heavy teams (streaming fixes, test pipeline optimization, Oracle Cloud support). |

| **Technical Approach** |  
- **Claude Code**: Centralized admin control via managed settings (`lockedEffortLevel`).  
- **OpenAI Codex**: Deep TUI integration with live thread views and Vim compatibility.  
- **Gemini CLI**: Focus on isolation (sandbox removal of global npm), safety-first agent design.  
- **GitHub Copilot CLI**: OS-specific filesystem rules and platform-aware sandboxing.  
- **OpenCode**: Connection pooling + Rust-native TUI for performance at scale.  
- **Pi**: Agent identity stamping, RPC extensibility, and model agnosticism via unified naming.  
- **Qwen Code**: Optimized streaming, large-input chunking, and CI/CD resilience.  

> 💡 **Strategic Contrast**: While most tools aim for broader IDE integration, **Pi** and **OpenCode** are building **headless, scalable infrastructure** for distributed AI agents—positioning them as foundational layers rather than front-end assistants.

---

### **5. Community Momentum & Maturity**

| Indicator | Most Active Tools | Observations |
|----------|--------------------|--------------|
| **Issue Volume** | OpenAI Codex, OpenCode, Qwen Code | High volume of critical bugs (memory leaks, hangs, false success states) signals rapid adoption and real-world stress testing. |
| **PR Velocity** | OpenCode, Qwen Code, Gemini CLI, Pi | Frequent, high-impact PRs focused on core stability, security, and performance—indicating a **high-momentum, engineering-driven phase**. |
| **Release Cadence** | OpenAI Codex, Qwen Code, OpenCode | Multiple alpha/beta releases and nightly builds suggest **continuous delivery culture**. |
| **Community Engagement** | OpenAI Codex (Discussions), Pi (Show & Tell), OpenCode (Feature Requests) | Strong narrative-building around agent clusters, ACP standardization, and proof-of-concept use cases—**signaling maturity beyond MVP**. |

> ✅ **Most Mature**: *OpenAI Codex* and *Qwen Code* show signs of production readiness with extensive CI/CD integration and bug triage.  
> ⚠️ **Fastest Iterating**: *OpenCode* and *Qwen Code* lead in technical innovation (Rust TUI, connection pooling, streaming fixes).

---

### **6. Trend Signals**

Based on community feedback and development patterns, the following industry trends are emerging:

1. **Shift from "AI Assistant" to "AI Agent Infrastructure"**  
   Tools like **Pi**, **OpenCode**, and **Gemini CLI** are evolving beyond chat-based interaction toward persistent, multi-step, self-directed agents—evidenced by demands for durability, handover mechanisms, and sub-agent autonomy.

2. **Security & Compliance as Non-Negotiable**  
   Every major tool now prioritizes **secure authentication**, **credential hygiene**, and **execution isolation**—a clear response to increasing risk exposure in DevOps and enterprise environments.

3. **Standardization Pressure Builds**  
   The repeated calls for **Agent Plugins (agent-plugins.org)** and **ACP adoption** (Pi, OpenCode, OpenAI Codex) reflect a growing desire to avoid vendor lock-in and enable interoperable, composable agent ecosystems.

4. **Developer Experience (DX) Is Now a Core Product Metric**  
   Silent failures (e.g., exit code 0 on error), broken keyboard shortcuts, and invisible reasoning steps are no longer tolerated. **Transparency and predictability** are now baseline expectations.

5. **Performance at Scale Is the Next Frontier**  
   Memory leaks, connection storms, and compaction deadlocks are top-tier issues—not edge cases. This signals that AI CLI tools are being used in **production workloads with hundreds of concurrent sessions**.

> 🎯 **Reference Value for Developers**:  
> - Choose **Claude Code** for regulated enterprises with strict access policies.  
> - Opt for **OpenAI Codex** if you need powerful TUI automation and research workflows.  
> - Select **OpenCode** or **Qwen Code** for high-throughput, multi-project environments.  
> - Use **Pi** for headless, durable agent clusters and long-running orchestration.  
> - Consider **Gemini CLI** for safety-critical, low-overhead execution with AST-aware tools.

---

### **Conclusion**

The AI CLI ecosystem in 2026 is no longer about “can it write code?”—it’s about **can it run safely, reliably, and at scale?** The most forward-looking tools are investing heavily in **security, observability, and composability**, while developers are demanding **transparency, predictability, and control**. As the market matures, **interoperability and standardization** will be the next battleground—where early adopters of ACP and open plugin specs will gain significant competitive advantage.

---

## Per-Tool Reports

<details>
<summary><strong>Claude Code</strong> — <a href="https://github.com/anthropics/claude-code">anthropics/claude-code</a></summary>

## Claude Code Skills Highlights

> Source: [anthropics/skills](https://github.com/anthropics/skills)

**Claude Code Skills Community Highlights Report**  
*Data as of 2026-12-09 | Source: github.com/anthropics/skills*

---

### **1. Top Skills Ranking** *(by community attention & discussion)*

1. **`proofcore-contract-auditor`**  
   *PR #1771* – Adds automated static analysis for Solidity/Rust smart contracts with cryptographic proof anchoring on the TON Blockchain.  
   🔍 *Discussion highlights:* Strong interest in Web3 integration; users anticipate audit reliability and blockchain immutability.  
   📌 *Status:* Open (merged in draft state pending final review)

2. **`md2video-audio`**  
   *PR #1703* – Converts Markdown documents into professional MP4 videos with human-like voiceovers using Marp and audio synthesis.  
   🔍 *Discussion highlights:* High demand for AI-generated content creation tools; praised for zero-cost execution and production quality.  
   📌 *Status:* Open (no merge activity since September 2026)

3. **`notion-spec-to-implementation`**  
   *PR #1245* – Transforms Notion product/tech specs into actionable, trackable implementation tasks with acceptance criteria.  
   🔍 *Discussion highlights:* Recognized as a productivity game-changer for engineering teams; aligns with Claude’s task decomposition strengths.  
   📌 *Status:* Open (last updated October 2026)

4. **`compact-memory`** *(Proposal Issue #1329)*  
   *Not yet a PR* – Introduces symbolic notation to compress long-running agent memory, reducing context bloat.  
   🔍 *Discussion highlights:* Highlighted as critical for scalable agent systems; potential to improve token efficiency and session longevity.  
   📌 *Status:* Proposal open (10 comments, no PR submitted)

5. **`scnet-hpc`**  
   *PR #1615* – Enables SSH and Slurm-based workflow management for SCNet high-performance computing clusters.  
   🔍 *Discussion highlights:* Niche but vital for research and HPC users; praised for robust cluster integration.  
   📌 *Status:* Open (last updated August 2026)

6. **`document-typography`**  
   *PR #514* – Enforces typographic quality in AI-generated documents by detecting orphans, widows, and numbering errors.  
   🔍 *Discussion highlights:* Widely seen as essential for professional-grade output; many users cite it as a "missing piece" in document workflows.  
   📌 *Status:* Open (no updates since March 2026)

7. **`webapp-testing` improvements** *(multiple PRs: #1980, #1976, #1975)*  
   - `avoid shell=True`: Security fix to prevent command injection  
   - `report textarea/select correctly`: Improved element detection accuracy  
   - `reject --cols < 1`: Input validation for thumbnails  
   🔍 *Discussion highlights:* Critical for testing reliability and security; multiple contributors from same author show focused effort.  
   📌 *Status:* All open (last updated October–December 2026)

---

### **2. Community Demand Trends**

The community is increasingly focused on **workflow automation**, **security hardening**, and **professional output quality**. Key emerging directions:

- **AI Agent Governance & Safety**: Demand for skills like `agent-governance` (Issue #412) and reasoning quality gates (Issue #1385) reflects growing concern over responsible AI deployment.
- **Documentation & Output Polish**: High engagement around `document-typography`, `md2video-audio`, and `academy-guide` fixes signals strong demand for publication-ready AI outputs.
- **Security & Trust Integrity**: The top issue (#492) on trust boundary abuse underscores deep concern about impersonation risks in the `anthropic/` namespace—community wants clearer provenance and verification.
- **Cross-Platform Reliability**: Multiple Windows-specific issues (e.g., #1120, #1298) reveal demand for robust, OS-agnostic tooling.

---

### **3. High-Potential Pending Skills**

These active PRs are likely candidates for near-term merging due to traction and clear utility:

- **`proofcore-contract-auditor`** *(PR #1771)* – Web3-focused, high-value skill with solid technical design.  
  🔗 [PR #1771](https://github.com/anthropics/skills/pull/1771)
- **`md2video-audio`** *(PR #1703)* – Broad appeal across creators, educators, and marketers; ready for beta use.  
  🔗 [PR #1703](https://github.com/anthropics/skills/pull/1703)
- **`notion-spec-to-implementation`** *(PR #1245)* – Directly addresses a common pain point in product development workflows.  
  🔗 [PR #1245](https://github.com/anthropics/skills/pull/1245)
- **`webapp-testing` suite** *(PRs #1980, #1976, #1975)* – Security + usability fixes; low-risk, high-impact patches.  
  🔗 [PR #1980](https://github.com/anthropics/skills/pull/1980), [PR #1976](https://github.com/anthropics/skills/pull/1976), [PR #1975](https://github.com/anthropics/skills/pull/1975)

---

### **4. Skills Ecosystem Insight**

The community’s most concentrated demand is for **trustworthy, production-grade tools that elevate AI output quality while minimizing risk and friction across platforms**—especially in documentation, security, and agent governance.

---

**Claude Code Community Digest – 2026-12-09**

---

### **1. Today's Highlights**  
The latest release, **v2.1.340**, introduces organizational control via `lockedEffortLevel` and enables Google sign-in for Vertex AI-managed enterprise users—enhancing security and access management. Meanwhile, critical issues around iOS message delivery, desktop session stability, and model reasoning behavior are gaining traction, signaling ongoing refinement in core UX and reliability.

---

### **2. Releases**  
**v2.1.340**  
- ✅ Added `lockedEffortLevel` to managed settings: admins can now lock effort levels across their organization to enforce consistency and cost control.  
- ✅ Enabled Google sign-in (`/login`) for organizations using Vertex AI and managed via Anthropic’s Enterprise Admin Console—replacing reliance on individual `gcloud` credentials.  

👉 [Release Notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.340)

---

### **3. Hot Issues**  
*(Top 10 by comment count and impact)*

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#108975](https://github.com/anthropics/claude-code/issues/108975) | iOS app messages sent mid-turn don’t reach Claude until turn ends—breaks real-time collaboration. | 19 comments, 12 👍 — high visibility; affects mobile-first workflows. |
| [#65858](https://github.com/anthropics/claude-code/issues/65858) | Request for native VSCode `Ctrl+F` search within current conversation. | 16 comments, 18 👍 — a long-standing usability gap in IDE integration. |
| [#111743](https://github.com/anthropics/claude-code/issues/111743) | Max plan limits reset without redemption; users report loss of usage with no support path. | 15 comments, 2 👍 — raises concerns about billing transparency and account integrity. |
| [#98256](https://github.com/anthropics/claude-code/issues/98256) | MCP tool requests auto-declined despite capability declaration (“print mode” bug). | 13 comments, 31 👍 — severe workflow disruption for developers relying on MCP tools. |
| [#115625](https://github.com/anthropics/claude-code/issues/115625) | Cloud commits signed as “Claude” instead of user’s SSH key—security risk in production repos. | 3 comments, 0 👍 — follow-up to stale issue; urgent for DevOps integrity. |
| [#115622](https://github.com/anthropics/claude-code/issues/115622) | Claude in Chrome refuses test payments even with owner permission—blocks Shopify dev testing. | 3 comments, 0 👍 — impacts e-commerce automation use cases. |
| [#114161](https://github.com/anthropics/claude-code/issues/114161) | Adaptive thinking never triggers at `xhigh` effort on Opus 5.5—zero thinking blocks in 108 requests. | 4 comments, 0 👍 — raises red flags about model behavior consistency. |
| [#115676](https://github.com/anthropics/claude-code/issues/115676) | 5-hour usage limit mislabeled as "monthly" in UI—confusing for users. | 2 comments, 0 👍 — minor but misleading UI issue affecting trust. |
| [#112734](https://github.com/anthropics/claude-code/issues/112734) | Effort shows “High” but model receives only `reasoning_effort=15`—inconsistency between UI and backend. | 2 comments, 2 👍 — undermines confidence in effort-level control. |
| [#111704](https://github.com/anthropics/claude-code/issues/111704) | Closing last tab in right pane leaves pane open instead of showing activity panel (macOS). | 2 comments, 1 👍 — persistent UX regression in desktop app. |

---

### **4. Key PR Progress**  
*(Top 10 PRs by relevance and scope)*

| PR | Summary | Status |
|----|--------|--------|
| [#115627](https://github.com/anthropics/claude-code/pull/115627) | Adds workflow to hide malware-laden comments (e.g., PowerShell scripts posing as fixes). | Open — proactive anti-abuse measure post-December 2026 spam surge. |
| [#95698](https://github.com/anthropics/claude-code/pull/95698) | Fixes plugin hooks (`ralph-wiggum`, `output-style`) to run through `bash` with quoted paths — prevents shell injection. | Open — addresses security and compatibility in plugin execution. |
| [#115624](https://github.com/anthropics/claude-code/pull/115624) | Improves error handling in `/permissions` dialog when permissions are denied. | In review — resolves hanging sessions due to unresponsive dialogs. |
| [#115618](https://github.com/anthropics/claude-code/pull/115618) | Fixes `config-cache` process exiting before saving refreshed OAuth tokens. | In review — critical for MCP auth stability on macOS. |
| [#115600](https://github.com/anthropics/claude-code/pull/115600) | Adds proper RTL text direction handling for Persian/Arabic/Hebrew in VS Code. | In review — improves accessibility for non-Latin script users. |
| [#115589](https://github.com/anthropics/claude-code/pull/115589) | Implements fallback logic for `auto-mode-setup` when cross-project inputs are skipped. | In review — fixes silent failure in CLI setup flow. |
| [#115576](https://github.com/anthropics/claude-code/pull/115576) | Updates WebMCP discovery mechanism for Chrome extension with production data. | In review — enhances tool discovery in browser context. |
| [#115563](https://github.com/anthropics/claude-code/pull/115563) | Introduces `skillOverrides` support to disable individual plugin skills per session. | In review — gives granular control over plugin activation. |
| [#115551](https://github.com/anthropics/claude-code/pull/115551) | Adds retry logic for failed `403 insufficient_scope` re-authentication attempts. | In review — prevents stuck sessions after OAuth failures. |
| [#115540](https://github.com/anthropics/claude-code/pull/115540) | Refactors desktop session cleanup to prevent history loss after `/compact`. | In review — directly addresses #108942. |

---

### **5. Hot Discussions**  
*No discussion data provided in source. This section omitted.*

---

### **6. Feature Request Trends**  
Based on top issues and PRs, the community is converging on several key directions:

- **IDE Integration Enhancements**: Demand for `Ctrl+F` search in conversations (#65858), better RTL support (#103923), and inline code navigation.
- **Enterprise Control & Security**: Increasing focus on admin controls (`lockedEffortLevel`), secure authentication (Google SSO), and auditability (SSH signing).
- **Session Stability & UX Polish**: Persistent bugs around session hangs, UI inconsistencies, and state loss highlight need for robust session lifecycle management.
- **Tooling & Automation**: Requests for `skillOverrides`, parent-child project sharing, and cloud editor access reflect desire for scalable, multi-project workflows.
- **Developer Experience (DX)**: Users want more predictable model behavior (effort mapping), reliable remote control, and clear feedback during tool execution.

---

### **7. Developer Pain Points**  
Recurring frustrations include:

- **Unpredictable Model Behavior**: Users report Opus 5.5 reasoning regressions and adaptive thinking failing entirely despite high effort settings (#114161, #111706).
- **Remote Session Hangs**: Critical blocking issues where permission dialogs appear only on the host machine, rendering remote sessions unusable (#90606).
- **UI Misleadingness**: Confusion between 5-hour and monthly usage limits (#115676), or effort level discrepancies (#112734).
- **Data Loss Risks**: Auto-closing PowerPoint files without saving remains unresolved despite multiple reports (#114396).
- **Broken Workflows**: Tools declared as available are auto-denied, breaking automation chains (#98256).
- **Lack of Transparency**: Users unable to redeem unused plan quotas and no clear support path for such issues (#111743).

---

*Digest compiled from GitHub data: [anthropics/claude-code](https://github.com/anthropics/claude-code) – 2026-12-09*

</details>

<details>
<summary><strong>OpenAI Codex</strong> — <a href="https://github.com/openai/codex">openai/codex</a></summary>

**OpenAI Codex Community Digest — 2026-12-09**

---

### **1. Today's Highlights**
The Codex ecosystem saw significant progress in Cloud and TUI stability, with new support for `codex exec --cloud` enabling direct execution of cloud tasks from scripts. Critical performance issues related to MCP server memory leaks and persistent "model at capacity" errors remain top concerns, affecting both desktop and CLI users across macOS, Windows, and Linux. Meanwhile, a wave of PRs focused on improving session continuity, plugin integration, and UI reliability.

---

### **2. Releases**
- **`rust-v0.175.0`**:  
  - Introduced `codex exec --cloud` to run and resume Cloud tasks directly from scripts, with JSON-streamed output.  
  - `/diff` now shows staged, unstaged, and untracked changes across the entire worktree—even from subdirectories.  
  - Added `tui.max_conversation` configuration (partial feature).  
  [GitHub Release](https://github.com/openai/codex/releases/tag/rust-v0.175.0)

- **`rust-v0.177.0-alpha.1`**, **`0.176.0-alpha.45`–`0.176.0-alpha.40`**, **`0.175.0-alpha.28.1`**  
  Alpha releases continue to iterate on core infrastructure, sandboxing, and remote execution stability.

---

### **3. Hot Issues**

| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#30408](https://github.com/openai/codex/issues/30408) – MCP server processes leak (9+ GB RSS) | Persistent process leaks cause severe memory bloat; affects long-running sessions and CI environments. High impact on performance and system stability. | 78 comments, 23 upvotes – critical severity; reported since June 2026. |
| [#65794](https://github.com/openai/codex/issues/65794) – "Selected model is at capacity" despite 99% quota | Users report 300–360s retry loops even with ample quota, rendering the app unusable. Suggests backend rate-limiting or cache misalignment. | 11 comments, 4 upvotes – widespread issue across platforms. |
| [#65302](https://github.com/openai/codex/issues/65302) – Inconsistent cloud workspace state | Scheduled resumptions fail due to stale state despite newer checkpoints being written—undermines trust in automated workflows. | 15 comments, 0 upvotes – indicates systemic reliability issues in Cloud state management. |
| [#45061](https://github.com/openai/codex/issues/45061) – Unrelated gambling/adult text in agent output | AI hallucination of Chinese spam/gambling terms in research tasks raises serious safety and privacy concerns. | 13 comments, 0 upvotes – highlights model behavior risks in sensitive contexts. |
| [#30043](https://github.com/openai/codex/issues/30043) – macOS GUI apps crash at `_RegisterApplication` | Sandboxed app launches fail on macOS, breaking integrations with Chrome, LibreOffice, etc. Affects developer workflow. | 31 comments, 16 upvotes – recurring bug with broad impact. |
| [#66554](https://github.com/openai/codex/issues/66554) – `0.175.0` regression: invalid config parsing with dot in path | Breaks user-configured project settings; regression from `0.174.0`. Impacts scripting and automation pipelines. | 3 comments, 0 upvotes – urgent fix needed for CLI users. |
| [#66101](https://github.com/openai/codex/issues/66101) – OpenAI Support fails to deliver findings on Codex misuse | Users report blocked follow-up on privacy violations; erodes trust in accountability mechanisms. | 3 comments, 0 upvotes – high concern around transparency. |
| [#66572](https://github.com/openai/codex/issues/66572) – Extreme slowness on one account only | Performance degradation isolated to a single account suggests profile-specific data corruption or cache issues. | 2 comments, 0 upvotes – hard to reproduce but alarming. |
| [#66570](https://github.com/openai/codex/issues/66570) – Remote Control hosts need ExternalSandbox opt-in | Needed for secure, consistent sandboxing in enterprise setups. Feature request from sysadmin community. | 2 comments, 0 upvotes – growing demand for enterprise control. |
| [#55746](https://github.com/openai/codex/issues/55746) – All models show “at capacity” while web chat works | Indicates a client-side or desktop-specific connectivity flaw. Separates desktop from web experience. | 6 comments, 0 upvotes – inconsistent behavior undermines reliability. |

---

### **4. Key PR Progress**

| PR | Summary | Impact |
|----|--------|--------|
| [#66567](https://github.com/openai/codex/pull/66567) – Enable mentions for installed plugins in Codex Cloud | Allows plugin discovery via autocomplete in Cloud context. | Improves plugin usability and discoverability. |
| [#66565](https://github.com/openai/codex/pull/66565) – Keep live TUI thread views for side chats | Prevents state loss when switching between panes. | Enhances productivity in multi-pane workflows. |
| [#66562](https://github.com/openai/codex/pull/66562) – Support numeric counts in TUI Vim mode | Enables `3w`, `2dd`, `2d3w` syntax for faster navigation. | Boosts efficiency for power users. |
| [#66559](https://github.com/openai/codex/pull/66559) – Preserve plugin mentions across submission/recall | Ensures plugin identity persists during editing. | Maintains context integrity in Cloud conversations. |
| [#66558](https://github.com/openai/codex/pull/66558) – Add account plugin catalog for Cloud picker | Fetches installed plugins independent of local setup. | Enables seamless Cloud collaboration. |
| [#66555](https://github.com/openai/codex/pull/66555) – Keep live TUI views when switching conversations | Preserves cursor position and transcript during focus change. | Reduces cognitive load in complex sessions. |
| [#66550](https://github.com/openai/codex/pull/66550) – Skip MCP lookup for skills without dependencies | Reduces unnecessary server calls. | Improves startup speed and reduces latency. |
| [#66548](https://github.com/openai/codex/pull/66548) – Set MCP server working directory in tool tests | Fixes test reproducibility. | Strengthens testing reliability. |
| [#66547](https://github.com/openai/codex/pull/66547) – Include local env in MCP interaction tests | Ensures real-world test conditions. | Increases confidence in tool behavior. |
| [#66536](https://github.com/openai/codex/pull/66536) – Show automation review cards in Dot conversations | Makes task reviews visible and actionable. | Improves transparency in automated workflows. |

---

### **5. Hot Discussions**

#### **Ideas**
- [#64264](https://github.com/openai/codex/discussions/64264) – *Keeping long-running conversations on track*  
  Users seek structured ways to maintain direction while exploring tangents—critical for complex development cycles.
- [#64787](https://github.com/openai/codex/discussions/64787) – *`/handover` command proposal*  
  Request for a formal handover mechanism to split context-heavy sessions without losing coherence.

#### **Q&A**
- [#66214](https://github.com/openai/codex/discussions/66214) – *Combining Codex and ChatGPT chats in one project*  
  User shares screenshot showing mixed conversation history—raises questions about how sessions are linked or merged.
- [#66463](https://github.com/openai/codex/discussions/66463) – *Separate build and launch approvals with `approval_policy=never`*  
  Developer seeks granular control over approval workflows—key for secure CI/CD pipelines.

#### **Show and Tell**
- [#66515](https://github.com/openai/codex/discussions/66515) – *Resumable Ramsey search with independent checks*  
  Real-world example of Codex used in computational math research with proof verification.
- [#66401](https://github.com/openai/codex/discussions/66401) – *Kith: file claims shared between Codex, Claude Code, Cursor*  
  Tool enables cross-agent file ownership tracking—important for multi-tool agent ecosystems.
- [#66400](https://github.com/openai/codex/discussions/66400) – *codex-rust v2.1.0: Pure Rust GPU client (54 MiB RAM vs 1,428 MiB)*  
  Lightweight native client built on `app-server` protocol—ideal for low-resource machines.
- [#66350](https://github.com/openai/codex/discussions/66350) – *C‑Thru: background tab inspection without screen takeover*  
  Enables passive browsing checks—great for research, validation, or monitoring.

---

### **6. Feature Request Trends**
- **Cloud & Automation**: Demand for reliable, resumable workflows (`#65302`, `#66515`), improved state consistency, and better plugin discovery.
- **Security & Control**: Need for granular approval policies (`#66463`), local secret stores (`#22029`), and external sandboxing (`#66570`).
- **Performance & Stability**: Ongoing requests for fixing memory leaks (`#30408`), reducing latency, and resolving "model at capacity" false positives.
- **UX & Workflow**: Vim-mode enhancements (`#66562`), live TUI view persistence, and better session management (`#64264`, `#64787`).
- **Cross-Tool Interop**: Tools like Kith (`#66401`) signal growing interest in agent coordination across IDEs.

---

### **7. Developer Pain Points**
- **Persistent "Model at Capacity" Errors**: Despite full quotas, users face 300–370s retry loops—suggesting backend misconfiguration or throttling logic flaws.
- **MCP Server Memory Leaks**: Unbounded process accumulation leads to system crashes; reported since June 2026.
- **Inconsistent Cloud State**: Resumes pull outdated Git states despite recent commits being available.
- **macOS Sandbox Crashes**: GUI apps launched from Codex fail at `_RegisterApplication`—blocks key workflows.
- **CLI Regression**: `0.175.0` breaks config parsing when paths contain dots—impacts automation scripts.
- **Poor Debugging Visibility**: Limited tools to inspect MCP server health (`#3402`); users rely on trial-and-error.
- **Account-Specific Slowness**: One account experiences extreme lag while others are fine—suggests data corruption or profile issues.

> 🔗 *For full context: Visit the [Codex GitHub repo](https://github.com/openai/codex).*

</details>

<details>
<summary><strong>Gemini CLI</strong> — <a href="https://github.com/google-gemini/gemini-cli">google-gemini/gemini-cli</a></summary>

# Gemini CLI Community Digest – 2026-12-09

---

### **1. Today's Highlights**  
The Gemini CLI team released **v0.73.0-nightly.20261209.g47337ee16**, removing global `npm`/`npx` from the default sandbox image to improve security and isolation. A new **preview release v0.74.0-preview.0** introduced critical fixes for web search timeouts and improved Docker packaging with a clean, multi-stage Node 22 runtime. These updates signal stronger focus on reliability, performance, and secure execution environments.

---

### **2. Releases**

- **v0.73.0-nightly.20261209.g47337ee16**  
  *Chore*: Removed global `npm`/`npx` from default sandbox image; users must now opt-in explicitly via configuration.  
  [PR #30672](https://github.com/google-gemini/gemini-cli/pull/30672)

- **v0.74.0-preview.0**  
  *Fix*: Added time limit to web search and stopped retries on abort signals.  
  [PR #30415](https://github.com/google-gemini/gemini-cli/pull/30415)  
  *Refactor*: Bundled CLI into a clean, multi-stage Node 22 Docker image for better runtime efficiency.  
  [PR #30418](https://github.com/google-gemini/gemini-cli/pull/30418)

- **v0.73.0**  
  Changelog update and version bump (automated).  
  [PR #30426](https://github.com/google-gemini/gemini-cli/pull/30426), [PR #30428](https://github.com/google-gemini/gemini-cli/pull/30428)  
  *Fix*: Proper quoting in IDE CLI communication.  
  [PR #30426](https://github.com/google-gemini/gemini-cli/pull/30426)

---

### **3. Hot Issues**

| Issue | Summary | Why It Matters | Community Reaction |
|------|--------|----------------|--------------------|
| [#22323](https://github.com/google-gemini/gemini-cli/issues/22323) | Subagent reports success after hitting `MAX_TURNS`, hiding interruption | Breaks trust in agent progress tracking; misleads users about task completion | 14 comments, 2 👍 |
| [#21409](https://github.com/google-gemini/gemini-cli/issues/21409) | Generalist agent hangs indefinitely | Critical UX blocker; prevents any work progression | 8 comments, 8 👍 |
| [#19873](https://github.com/google-gemini/gemini-cli/issues/19873) | Leverage model’s bash affinity via Zero-Dependency OS Sandboxing | High-potential optimization: aligns agent behavior with model training strengths | 9 comments, 1 👍 |
| [#22745](https://github.com/google-gemini/gemini-cli/issues/22745) | Assess AST-aware file reads/search/mapping | Could drastically reduce token overhead and improve code understanding | 7 comments, 1 👍 |
| [#21968](https://github.com/google-gemini/gemini-cli/issues/21968) | Agent rarely uses custom skills/sub-agents autonomously | Limits extensibility; undermines agent architecture design | 7 comments, 0 👍 |
| [#22267](https://github.com/google-gemini/gemini-cli/issues/22267) | Browser Agent ignores `settings.json` overrides | Prevents fine-grained control over agent behavior | 5 comments, 0 👍 |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | Model creates random tmp scripts across dirs | Clutters workspace and complicates cleanup; high friction for commits | 4 comments, 0 👍 |
| [#22672](https://github.com/google-gemini/gemini-cli/issues/22672) | Agent performs destructive Git ops (e.g., `reset --force`) | Risk of irreversible data loss; urgent safety fix needed | 4 comments, 1 👍 |
| [#21983](https://github.com/google-gemini/gemini-cli/issues/21983) | Browser sub-agent fails under Wayland | Blocks adoption on Linux desktops using modern display servers | 4 comments, 1 👍 |
| [#22186](https://github.com/google-gemini/gemini-cli/issues/22186) | `get-shit-done` output hook crashes CLI | Frequent instability during finalization; breaks workflow | 3 comments, 0 👍 |

---

### **4. Key PR Progress**

| PR | Summary | Impact |
|----|--------|--------|
| [#30700](https://github.com/google-gemini/gemini-cli/pull/30700) | Fixes `read_background_output` ignoring `AbortSignal` | Prevents hanging background tasks; improves responsiveness |
| [#30699](https://github.com/google-gemini/gemini-cli/pull/30699) | Propagates non-`ENOENT` session deletion errors | Avoids silent failure during cleanup; improves debugging |
| [#30597](https://github.com/google-gemini/gemini-cli/pull/30597) | Makes `collapseOlderFunctionResponses` idempotent + batch-gated | Reduces memory pressure without breaking long-session context |
| [#30590](https://github.com/google-gemini/gemini-cli/pull/30590) | Adds configurable per-tool-call timeout (`tools.callTimeout`) | Enables safe execution limits; prevents runaway tool calls |
| [#30585](https://github.com/google-gemini/gemini-cli/pull/30585) | Clears saved API key on `/auth signout` | Enhances security by preventing credential leakage |
| [#30587](https://github.com/google-gemini/gemini-cli/pull/30587) | Preserves oversized single-line log tails | Prevents truncation of critical error messages from background processes |
| [#30557](https://github.com/google-gemini/gemini-cli/pull/30557) | Includes initial output and tool hint when backgrounding shell | Improves transparency during async operations |
| [#30566](https://github.com/google-gemini/gemini-cli/pull/30566) | Classifies edits to empty files as `modify`, not `add` | Corrects ACP diff logic; avoids false positives in change tracking |
| [#30564](https://github.com/google-gemini/gemini-cli/pull/30564) | Caches GPU model detection across Windows launches | Speeds up startup by skipping redundant hardware queries |
| [#30572](https://github.com/google-gemini/gemini-cli/pull/30572) | Bounds MCP pagination and propagates `AbortSignal` | Prevents infinite loops and unresponsive resource discovery |

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset.*

---

### **6. Feature Request Trends**

The community is increasingly focused on three major directions:

1. **Agent Intelligence & Autonomy**  
   - Demand for agents to **use sub-agents and custom skills more naturally** (Issue #21968).
   - Desire for **self-awareness**: agents should know their own capabilities, flags, and hotkeys (Issue #21432).

2. **Execution Safety & Control**  
   - Strong push for **preventive safeguards against destructive actions** like `git reset --force` (Issue #22672).
   - Need for **configurable timeouts and abort handling** at tool and session levels (PR #30590, Issue #22267).

3. **Efficiency & Precision**  
   - Interest in **AST-aware tools** for file reading, searching, and mapping to reduce token bloat and improve accuracy (Issues #22745, #22746, #22747).
   - Preference for **native POSIX/bash workflows** over synthetic wrappers (Issue #19873).

---

### **7. Developer Pain Points**

- **Unreliable Agent Behavior**: Generalist agent hangs (Issue #21409), subagents report false success despite failure (Issue #22323).
- **Poor Config Handling**: Browser agent ignores `settings.json` (Issue #22267), symlinked agents not recognized (Issue #20079).
- **Workspace Pollution**: Model generates temporary scripts in arbitrary directories (Issue #23571), hard to clean.
- **Security & Privacy Gaps**: API keys persist after logout (PR #30585), unsafe token impersonation risks (PR #30456).
- **Debugging Challenges**: Lack of visibility into subagent context in bug reports (Issue #21763), no clear way to view trajectories (Issue #22598).

---  
*Digest compiled from GitHub data — [View on GitHub](https://github.com/google-gemini/gemini-cli)*

</details>

<details>
<summary><strong>GitHub Copilot CLI</strong> — <a href="https://github.com/github/copilot-cli">github/copilot-cli</a></summary>

**GitHub Copilot CLI Community Digest – 2026-12-09**

---

### **1. Today's Highlights**
The latest release, **v1.0.124**, introduces critical improvements to sandboxing and voice input, enabling platform-specific filesystem rules and language-aware voice dictation. Notably, the CLI now preserves chat input during recovery of approved extensions and supports larger image uploads (up to 20 MiB), enhancing usability for developers across environments.

---

### **2. Releases**
- **v1.0.124-3**:  
  - ✅ Added `/sandbox` support to manage filesystem rules per OS (Windows, Linux, macOS) without cross-platform side effects.  
  - 🛠️ Fixed: Chat input is retained after recovery of approved project extensions, avoiding redundant approval prompts.  

- **v1.0.124-2**:  
  - ✅ Added **voice dictation** for free-text responses — ideal for hands-free interaction.  
  - ✅ Improved: Assistant notes are now visible inline in the concise timeline without expanding tool calls.  
  - ✅ Added `COPILOT_BLIND_MODEL_LABEL` to customize model display labels (e.g., hide “Model hidden”).  

- **v1.0.124-1**:  
  - ✅ Added `voice.language` config to explicitly set expected language for voice input (bypasses auto-detection).  

- **v1.0.124-0**:  
  - ✅ Introduced `sandbox.userPolicy.filesystem.platforms` for granular OS-level filesystem control.  
  - ✅ Enabled `oauthScopes` setting for remote MCP servers without requiring an `oauthClientId`.  
  - ✅ Added **Computer Use** feature on Linux (activates desktop AC power management).  

- **v1.0.123**:  
  - ⚠️ Added warning when skill information is truncated due to prompt budget limits; points users to `SKILL_CHAR_BUDGET` for adjustment.  
  - ✅ Opt-in toggle for programmatic tool calling via `/settings` (disabled by default; requires restart).

> 🔗 [GitHub Copilot CLI Releases](https://github.com/github/copilot-cli/releases)

---

### **3. Hot Issues**
| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#1733](https://github.com/github/copilot-cli/issues/1733) | Paste fails in PowerShell/CMD terminal post-reboot; inserts garbage. Affects Windows workflow efficiency. | 10 comments, 10 👍 – High visibility, reproducible bug. |
| [#2165](https://github.com/github/copilot-cli/issues/2165) | Ubuntu keychain access broken; docs outdated. Blocks auth flow for enterprise users. | 9 comments, 24 👍 – Critical for Linux adoption. |
| [#5452](https://github.com/github/copilot-cli/issues/5452) | Azure DevOps OAuth opens native broker window that blocks paste. Breaks password entry. | 3 comments, 0 👍 – Security vs. usability tension. |
| [#5699](https://github.com/github/copilot-cli/issues/5699) | Classic transcript removed in v1.0.120; users demand opt-in return. Needed for full reasoning visibility. | 2 comments, 3 👍 – Strong sentiment for transparency. |
| [#5712](https://github.com/github/copilot-cli/issues/5712) | Trusted VS Code workspace skips `.mcp.json` loading due to incorrect trust logic. Impacts internal MCP server use. | 1 comment, 0 👍 – Shows deeper trust system flaws. |
| [#5707](https://github.com/github/copilot-cli/issues/5707) | `--sandbox` fails with `0xC0000142` in scheduled tasks (no logged-in user). Blocks headless automation. | 1 comment, 0 👍 – Major pain point for CI/CD integrations. |
| [#5711](https://github.com/github/copilot-cli/issues/5711) | `Ctrl+V` doesn’t work in `ask_user` free-text prompts. Forces manual typing. | 0 comments, 0 👍 – Silent but high-friction UX issue. |
| [#5714](https://github.com/github/copilot-cli/issues/5714) | Claude Opus 5.5 interactive thinking blocks show empty content (`signature only`). No reasoning shown. | 0 comments, 0 👍 – Likely a model or rendering bug affecting deep analysis. |
| [#5713](https://github.com/github/copilot-cli/issues/5713) | Enter key ignored on tall permission prompts. Terminal must be resized to proceed. | 0 comments, 0 👍 – Critical UX blocker in narrow terminals. |
| [#5591](https://github.com/github/copilot-cli/issues/5591) | Floods Windows Credential Manager with `copilot-mcp-oauth` entries, causing CredWrite errors. | 2 comments, 0 👍 – System-level resource exhaustion risk. |

---

### **4. Key PR Progress**
| PR | Summary | Status |
|----|--------|--------|
| [#5710](https://github.com/github/copilot-cli/pull/5710) | Adds initial `devcontainer.json` configuration. Enables consistent local dev environment setup. | Open |
| [#4355](https://github.com/github/copilot-cli/pull/4355) | Placeholder PR; no summary provided. Likely part of ongoing refactoring. | Open |

> 🔗 [PR #5710 – Add devcontainer config](https://github.com/github/copilot-cli/pull/5710)

---

### **5. Hot Discussions**
*No discussion threads were provided in the data source.*

---

### **6. Feature Request Trends**
Top-requested directions from Issues and PRs:
- **Enhanced Control & Transparency**: Users demand opt-in classic transcripts, expanded reasoning views, and customizable timeline behavior (e.g., expand by default).
- **Platform-Aware Configurations**: Persistent settings for `--max-autopilot-continues`, OS-specific sandbox policies, and better session persistence.
- **Voice & Input Flexibility**: Language-specific voice dictation, working `Ctrl+V` in all input fields, and improved keyboard handling.
- **Enterprise Integration**: Support for authenticated MCP registry reads, search in private/internal registries (Azure DevOps, Atlassian), and secure credential handling.
- **Agent Capabilities**: Custom notifications from agents, access to calendar event details (links/descriptions), and ability to modify existing events.

> 🔗 Trending: [#5715](https://github.com/github/copilot-cli/issues/5715), [#5708](https://github.com/github/copilot-cli/issues/5708), [#5709](https://github.com/github/copilot-cli/issues/5709)

---

### **7. Developer Pain Points**
Recurring frustrations reported:
- **Input/UX Friction**: Paste not working (`Ctrl+V`) in prompts, Enter ignored in tall permission dialogs, garbled pasted text in terminals.
- **Authentication & Trust Issues**: Broken keychain support (Ubuntu), credential manager bloat (Windows), inconsistent folder trust logic.
- **Headless & Automation Failures**: `--sandbox` crashes in scheduled tasks without user login (`0xC0000142` error).
- **Limited Visibility**: Thinking steps missing in Claude Opus 5.5, truncated skill info due to prompt budget, lack of full reasoning traceability.
- **Enterprise Gaps**: Inability to securely access internal MCP servers, public-only search results, and no authentication for private registry lookups.

> 🔗 Top pain points: [#1733](https://github.com/github/copilot-cli/issues/1733), [#5707](https://github.com/github/copilot-cli/issues/5707), [#5714](https://github.com/github/copilot-cli/issues/5714), [#5591](https://github.com/github/copilot-cli/issues/5591)

---  
*Digest compiled from GitHub Copilot CLI repository activity as of 2026-12-09.*

</details>

<details>
<summary><strong>OpenCode</strong> — <a href="https://github.com/anomalyco/opencode">anomalyco/opencode</a></summary>

# **OpenCode Community Digest – 2026-12-09**

---

### **1. Today's Highlights**  
The OpenCode ecosystem saw a major leap with the release of **v2.5.0**, introducing connection pooling for remote MCP servers to drastically reduce resource overhead—especially critical for users managing many directories. Concurrently, the **`opencode-native` Rust-based TUI client entered preview**, offering a performant, native alternative with identical functionality to the existing terminal interface. These updates mark a pivotal step toward scalability and cross-platform performance.

---

### **2. Releases**  
- **v2.5.0**:  
  - ✅ **One connection per remote MCP server**: Eliminates hundreds of redundant connections when multiple directories are open. Opt out via `pool: false`.  
  - 🔗 [GitHub Release v2.5.0](https://github.com/anomalyco/opencode/releases/tag/v2.5.0)  
- **cli-rs-v0.1.0-preview.3**:  
  - 🚀 **`opencode-native` (Rust TUI)**: A new, lightweight, high-performance terminal client built in Rust. Ships with an embedded server. Currently supports Linux x64; macOS, Windows, and arm64 builds in progress.  
  - 🔗 [Preview Download & Docs](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.3)  
  - ⚠️ **This is a preview** – report issues at [GitHub Issues](https://github.com/anomalyco/opencode/issues).

---

### **3. Hot Issues**  

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#45278](https://github.com/anomalyco/opencode/issues/45278) | Payment declined after 3 months despite no card issues; bank confirms validity. High-risk for subscription churn. | 💬 52 comments, 36 👍 – Urgent financial trust issue affecting user retention. |
| [#40993](https://github.com/anomalyco/opencode/issues/40993) | Request to support **Agent Plugins standard (agent-plugins.org)** – vendor-neutral plugin spec. Critical for interoperability. | 💬 23 comments, 26 👍 – Strong community push for open standards adoption. |
| [#45442](https://github.com/anomalyco/opencode/issues/45442) | Subagent enters infinite loop (`grep` calls), burning tokens for ~50 mins with no protection. High risk of cost abuse. | 💬 13 comments, 2 👍 – Serious stability/security concern; needs loop detection. |
| [#53955](https://github.com/anomalyco/opencode/issues/53955) | Agent performs destructive edits in *plan mode* — violates core safety contract. Reproducible across models. | 💬 13 comments, 4 👍 – Major trust issue; breaks user workflow expectations. |
| [#68605](https://github.com/anomalyco/opencode/issues/68605) | Desktop renderer freezes for 7+ hours on Windows with no logs. Fatal transport error post-config reload. | 💬 10 comments, 0 👍 – High-severity crash impacting Windows desktop users. |
| [#69315](https://github.com/anomalyco/opencode/issues/69315) | `opencode pair --remote` fails with "storage unavailable" on December 9th (Europe). Blocks remote access setup. | 💬 4 comments, 0 👍 – Immediate service disruption reported globally. |
| [#68563](https://github.com/anomalyco/opencode/issues/68563) | Auto-compaction livelock: agent compacts 23 times but makes zero edits. Stalls progress indefinitely. | 💬 4 comments, 0 👍 – Critical for long-running sessions with large context. |
| [#68565](https://github.com/anomalyco/opencode/issues/68565) | Permission prompt steals focus during typing, increasing false "Allow Always" clicks. Security risk. | 💬 4 comments, 2 👍 – UX flaw with real security implications. |
| [#69311](https://github.com/anomalyco/opencode/issues/69311) | `time.idle` serves stale data for 1.5+ hours, causing misreads in session activity tracking. | 💬 3 comments, 0 👍 – Impacts monitoring, billing, and automation logic. |
| [#59820](https://github.com/anomalyco/opencode/issues/59820) | Google OAuth lacks offline access → no refresh token → hourly 401s. Breaks Gmail integration. | 💬 3 comments, 0 👍 – Persistent auth failure requiring manual re-login. |

---

### **4. Key PR Progress**  

| PR | Summary & Impact | GitHub Link |
|----|------------------|------------|
| [#69341](https://github.com/anomalyco/opencode/pull/69341) | Adds **Gimble secretless proxy + MCP plugin** – Touch ID–gated secrets vault with host-pinning. Enhances local secrets security. | [PR #69341](https://github.com/anomalyco/opencode/pull/69341) |
| [#69340](https://github.com/anomalyco/opencode/pull/69340) | Fixes broken relative links in service/skill docs. Improves documentation reliability. | [PR #69340](https://github.com/anomalyco/opencode/pull/69340) |
| [#69335](https://github.com/anomalyco/opencode/pull/69335) | Fixes plugin loading from paths containing `#` (e.g., `plugins##c`). Resolves EISDIR errors. | [PR #69335](https://github.com/anomalyco/opencode/pull/69335) |
| [#69330](https://github.com/anomalyco/opencode/pull/69330) | Prevents permission prompts from stealing keyboard focus during typing. Fixes #68565. | [PR #69330](https://github.com/anomalyco/opencode/pull/69330) |
| [#69329](https://github.com/anomalyco/opencode/pull/69329) | Ensures ACP catalog providers are settled before first session launch. Prevents race conditions. | [PR #69329](https://github.com/anomalyco/opencode/pull/69329) |
| [#69327](https://github.com/anomalyco/opencode/pull/69327) | Reports leading whitespace offset in `edit missHint` — improves edit accuracy. | [PR #69327](https://github.com/anomalyco/opencode/pull/69327) |
| [#69326](https://github.com/anomalyco/opencode/pull/69326) | Introduces **mux-v1 binary channel multiplexing** for machines — enables efficient multi-channel communication. | [PR #69326](https://github.com/anomalyco/opencode/pull/69326) |
| [#69321](https://github.com/anomalyco/opencode/pull/69321) | Sets default **100-step limit per agent** — prevents runaway sessions. Overrides only if explicitly set. | [PR #69321](https://github.com/anomalyco/opencode/pull/69321) |
| [#69318](https://github.com/anomalyco/opencode/pull/69318) | Enhances Code Mode `search()` to return matches + short call forms — reduces model guesswork. | [PR #69318](https://github.com/anomalyco/opencode/pull/69318) |
| [#69313](https://github.com/anomalyco/opencode/pull/69313) | Adds **Muse Ember 1.1 Free** to Go docs — expands free-tier model availability. | [PR #69313](https://github.com/anomalyco/opencode/pull/69313) |

---

### **5. Hot Discussions**  
*No discussion threads were provided in the dataset. This section is omitted.*

---

### **6. Feature Request Trends**  
The community is increasingly focused on three key directions:  
1. **Interoperability & Standards**: Strong demand for **Agent Plugins (agent-plugins.org)** support (#40993), signaling a desire for portable, vendor-neutral skills and MCP servers.  
2. **Security & Safety**: Repeated concerns around **uncontrolled agent behavior** (edits in plan mode, infinite loops) indicate a need for stricter runtime safeguards and audit trails.  
3. **Performance & Reliability**: Users prioritize **stable, low-latency tool execution**, **connection pooling**, and **auto-compaction resilience**—especially under heavy workloads or long sessions.

---

### **7. Developer Pain Points**  
Recurring frustrations include:  
- 🔥 **Uncontrollable token burn** due to infinite loops or unbounded tool calls (#45442, #53433).  
- ⚠️ **Permission system flaws**: Prompts stealing focus (#68565), silent approvals (#66861), and missing messages in hooks (#67437).  
- 📉 **Session state inconsistency**: Stale `time.idle`, frozen renders, and lost tabs during transitions (#69311, #68605, #68871).  
- 🛠️ **Plugin & path handling bugs**: EISDIR errors on `#`-containing paths (#68584), cold-start failures (#68584).  
- 🌐 **Service reliability**: Remote pairing failures (#69315), OAuth refresh token gaps (#59820), and slow model catalog fetches (#67104).

> Developers are calling for deeper **runtime protections**, **consistent state management**, and **robust plugin lifecycle handling** to enable safe, scalable AI workflows.

</details>

<details>
<summary><strong>Pi</strong> — <a href="https://github.com/earendil-works/pi">earendil-works/pi</a></summary>

# Pi Community Digest — 2026-12-09

---

### **1. Today's Highlights**

The Pi ecosystem continues to evolve with strong momentum in multi-agent durability, RPC extensibility, and model integration. Key developments include a major refactor to unify naming around `pi` (replacing `p4`), improvements to agent identity propagation in MCP calls, and critical fixes for JSON mode exit codes and compaction deadlocks under large-context transitions. The community is actively shaping the future of headless AI workflows through ACP standardization and durable agent clusters.

---

### **2. Releases**

No new releases in the past 24 hours.

---

### **3. Hot Issues**

| Issue | Summary & Significance | Community Reaction |
|------|------------------------|--------------------|
| [#11127](https://github.com/earendil-works/pi/issues/11127) | Proposes configurable idle cache-warming horizon (e.g., 60–120 min) to avoid premature refreshes with long TTLs. Critical for performance tuning in high-latency environments. | 👍 1 |
| [#10702](https://github.com/earendil-works/pi/issues/10702) | Llama.cpp provider still drops thinking state on unload due to missing `reasoning_effort` handling. Blocks full reasoning support for local models. | 👍 3 |
| [#12208](https://github.com/earendil-works/pi/issues/12208) | JSON mode exits successfully even when assistant returns `stopReason: "error"` — breaks CI/CD pipelines expecting error codes. | 👍 0 |
| [#12939](https://github.com/earendil-works/pi/issues/12939) | `pi-durable` sleep task never wakes if `onWake` is missing, leading to indefinite hangs. High-risk deadlock in durable workflows. | 👍 0 |
| [#12931](https://github.com/earendil-works/pi/issues/12931) | Notion OAuth refresh token rotation lost when short-lived RPC process killed mid-refresh — leads to revoked grants. Impacts enterprise integrations. | 👍 0 |
| [#12930](https://github.com/earendil-works/pi/issues/12930) | `/resume` picker defaults to "Threaded" sort but doesn’t persist user preference. UX friction for frequent users. | 👍 0 |
| [#12922](https://github.com/earendil-works/pi/issues/12922) | No `reload` command in RPC mode; forces manual restart after config changes. Hinders automation. | 👍 0 |
| [#12916](https://github.com/earendil-works/pi/issues/12916) | Proposal to hand off turns to another model after retryable errors with fresh attempts — essential for resilient agent chains. | 👍 0 |
| [#12914](https://github.com/earendil-works/pi/issues/12914) | Compaction deadlocks when switching from large-to-small context models. Blocks long-running sessions. | 👍 0 |
| [#12935](https://github.com/earendil-works/pi/issues/12935) | Length stop below `maxTokens` settles as `done` instead of retrying — contradicts recovery logic. Risks truncation. | 👍 0 |

> 🔥 **Critical**: Issues #12939 (durable sleep hang), #12914 (compaction deadlock), and #12935 (incorrect length recovery) represent core stability risks in durable and large-context workflows.

---

### **4. Key PR Progress**

| PR | Summary & Impact | GitHub Link |
|----|------------------|-------------|
| [#12936](https://github.com/earendil-works/pi/pull/12936) | Shares credential lifecycle across external account plugins — reduces duplication and improves consistency in auth flows. | [PR #12936](https://github.com/earendil-works/pi/pull/12936) |
| [#12932](https://github.com/earendil-works/pi/pull/12932) | Extracts shared sign-in flows for reuse across plugins — enables consistent UI/UX for Google/Microsoft/MCP sign-ins. | [PR #12932](https://github.com/earendil-works/pi/pull/12932) |
| [#12929](https://github.com/earendil-works/pi/pull/12929) | Stamps calling agent identity on every MCP call — improves auditability and security in multi-agent systems. | [PR #12929](https://github.com/earendil-works/pi/pull/12929) |
| [#12926](https://github.com/earendil-works/pi/pull/12926) | Ranks and labels models: presets now appear above cache copies/drafts. Improves discoverability. | [PR #12926](https://github.com/earendil-works/pi/pull/12926) |
| [#12925](https://github.com/earendil-works/pi/pull/12925) | Renames all `p4.*` identifiers to `pi.*` — final step in branding unification ahead of v2. | [PR #12925](https://github.com/earendil-works/pi/pull/12925) |
| [#12913](https://github.com/earendil-works/pi/pull/12913) | Fixes JSON mode to exit non-zero on failed final turn — aligns behavior with text mode. Critical for CI. | [PR #12913](https://github.com/earendil-works/pi/pull/12913) |
| [#12902](https://github.com/earendil-works/pi/pull/12902) | Filters out draft models and duplicates in `/model` list — cleans up interface noise. | [PR #12902](https://github.com/earendil-works/pi/pull/12902) |
| [#12808](https://github.com/earendil-works/pi/pull/12808) | Adds `models-metadata` example extension — demonstrates schema validation patterns for tool metadata. | [PR #12808](https://github.com/earendil-works/pi/pull/12808) |
| [#11371](https://github.com/earendil-works/pi/pull/11371) | Adds support for Claude models via Google Vertex AI — expands hosted inference options. | [PR #11371](https://github.com/earendil-works/pi/pull/11371) |
| [#12900](https://github.com/earendil-works/pi/pull/12900) | Imports provider logins from env and Pi 1.0 — simplifies migration and setup. | [PR #12900](https://github.com/earendil-works/pi/pull/12900) |

> ✅ **Notable**: The `pi` branding shift (#12925) and unified auth flows (#12936, #12932) signal a strategic pivot toward product maturity and interoperability.

---

### **5. Hot Discussions**

#### **Ideas**
- [#4444](https://github.com/earendil-works/pi/discussions/4444) *Supporting the Agent Client Protocol (ACP)*  
  Advocates for adopting ACP as a standard for embedding agents in editors/tools, reducing vendor lock-in. Strong community backing (58 likes).  
  > 🌟 **High impact**: Would enable seamless integration with VS Code, Emacs, T3 Code, etc., without custom clients.

#### **Show and Tell**
- [#12906](https://github.com/earendil-works/pi/discussions/12906) *I built a durable multi-agent cluster on pi-durable*  
  Demonstrates real-world use of `pi-durable` for long-running audits across hundreds of documents. Highlights scalability and persistence.  
  > 💡 **Proof of concept**: Validates durability as a foundation for complex, long-duration agent workflows.

---

### **6. Feature Request Trends**

Based on recent issues and discussions, the top feature directions are:

1. **Enhanced Resilience & Recovery**  
   - Retry-handoff after errors (#12916)  
   - Proper handling of `length` stops and context pressure (#12935)  
   - Robustness in RPC and durable workflows  

2. **Better Developer Tooling & CLI UX**  
   - Configurable cache warming (#11127)  
   - Persistent preferences (`/resume` sort, `/tree` filters)  
   - `reload` command in RPC mode (#12922)  

3. **Standardized Integration & Interoperability**  
   - Support for ACP (#4444)  
   - Environment variable support in `models.json` (#12924)  
   - Unified credential and login flows across plugins  

4. **Improved Error Feedback & Debugging**  
   - Structured errors with schema context (#12919, #12918/#12917)  
   - Exit code consistency across modes (#12208, #12913)  

5. **Model & Provider Flexibility**  
   - Adding new models (e.g., Muse Ember 1.1, Google AI Ultra)  
   - Better routing and filtering of model sources  

---

### **7. Developer Pain Points**

Recurring frustrations include:

- **Inconsistent Exit Codes**: JSON mode failing silently despite errors (#12208, #12913) — breaks automation and CI.
- **Unrecoverable Deadlocks**: Compaction failures when switching context sizes (#12914, #12928) and sleeping tasks not waking (#12939).
- **Poor Error Context**: Malformed JSON tool args only report parse errors, not expected schema types (#12918/#12917).
- **Lack of Persistence**: User preferences (like `/resume` sort order) aren’t remembered (#12930).
- **Fragmented Auth Flows**: Separate sign-in processes per plugin lead to duplicated effort and inconsistent UX.
- **RPC Limitations**: Missing `reload` command and timeout issues during auto-compaction (#12927).

> ⚠️ These pain points indicate growing complexity in production-grade agent usage — the system is maturing beyond prototyping into real-time, mission-critical workflows.

---  
*Digest generated: 2026-12-09 | Source: github.com/earendil-works/pi*

</details>

<details>
<summary><strong>Qwen Code</strong> — <a href="https://github.com/QwenLM/qwen-code">QwenLM/qwen-code</a></summary>

# Qwen Code Community Digest – 2026-12-09

---

## **Today's Highlights**

The Qwen Code team shipped **v0.29.7**, introducing critical improvements to hosted hook input handling—chunking payloads over 60 KiB and capping combined input/message snapshots at 8 MiB to prevent overflow. A key fix addresses persistent failures in managed agent workflows by properly managing large inputs, while the ephemeral runner manager now gains remote Docker daemon control for enhanced orchestration.

---

## **Releases**

### **v0.29.7**  
Released with a focus on stability and resource management:
- **Hosted Hook inputs >60 KiB are now chunked or externally referenced**, ensuring they stay within the 8 MiB total budget for input + message snapshots ([#19393](https://github.com/QwenLM/qwen-code/pull/19393)).
- Enhanced resilience in cold catalog sidecar retries and ETag cache reuse.
- The ephemeral runner manager now supports remote Docker daemon control.

> 📦 [Release v0.29.7 on GitHub](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.7)

### **v0.29.7-preview.0**  
Preview release with updated configuration and internal tooling refinements.  
> 📦 [Release v0.29.7-preview.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.29.7-preview.0)

### **SDK TypeScript v0.1.48**  
Bundles CLI version `0.29.7`.  
> 📦 [SDK Release v0.1.48](https://github.com/QwenLM/qwen-code/releases/tag/sdk-typescript-v0.1.48)

---

## **Hot Issues**

| Issue | Why It Matters | Community Reaction |
|------|----------------|--------------------|
| [#18258](https://github.com/QwenLM/qwen-code/issues/18258) | Persistent CI failure in `Managed Agent gate` (MySQL 8.4 / Java 21), blocking main branch merges. High comment count (256) signals widespread impact. | ⚠️ Critical; likely blocks PRs and releases until resolved. |
| [#18342](https://github.com/QwenLM/qwen-code/issues/18342) | `E2E Tests` failing with no test identified — indicates potential pipeline misconfiguration or flaky test detection. | 🔥 High visibility; may reflect deeper CI instability. |
| [#18264](https://github.com/QwenLM/qwen-code/issues/18264) | `Qwen Code CI` fails without clear test context — raises concerns about test discovery and reporting reliability. | 👀 Flagged as “provisional” but still high priority due to frequency. |
| [#18252](https://github.com/QwenLM/qwen-code/issues/18252) | E2E test failure: `should have cron tools registered by default` — breaks expected behavior in automation workflows. | 💬 Suggests regression in core CLI functionality. |
| [#19232](https://github.com/QwenLM/qwen-code/issues/19232) | Proposal to reduce resident dispatch backlog and stop losing settled Hosted Turns — crucial for performance under load. | ✅ In-progress; widely acknowledged as essential for scalability. |
| [#19532](https://github.com/QwenLM/qwen-code/issues/19532) | New `Qwen Code CI` failure in `AskUserQuestionDialog.test.tsx` — indicates UI component drift. | ⏳ Likely a quick fix; shows active testing coverage. |
| [#19580](https://github.com/QwenLM/qwen-code/issues/19580) | Turns fail when many idle-hosted sessions reopen simultaneously — a real-world cloud-scale race condition. | ⚠️ High severity; impacts multi-user environments. |
| [#19162](https://github.com/QwenLM/qwen-code/issues/19162) | ACP session only advertises current model despite available provider catalog — breaks multi-model switching UX. | ❌ Major UX flaw; affects model flexibility. |
| [#19435](https://github.com/QwenLM/qwen-code/issues/19435) | OpenAI-compatible streaming drops initial text due to misreading incremental deltas — silent data loss risk. | ⚠️ High-risk bug; could affect AI-generated content accuracy. |
| [#19272](https://github.com/QwenLM/qwen-code/issues/19272) | Sandbox startup errors exit with code 0 — misleading CI/automation scripts. | 🔥 Critical for tooling integrations; must be fixed immediately. |

---

## **Key PR Progress**

| PR | Summary | Impact |
|----|--------|--------|
| [#19644](https://github.com/QwenLM/qwen-code/pull/19644) | Eliminates duplicate workspace build in release `quality_build`, reducing time and cost. | 🚀 Speeds up CI/CD pipelines. |
| [#19650](https://github.com/QwenLM/qwen-code/pull/19650) | Adds voice dictation and Live Voice controls to collapsed mobile composer in Web Shell. | 🎤 Improves accessibility and mobile UX. |
| [#19647](https://github.com/QwenLM/qwen-code/pull/19647) | Versioned external publication protocol between Runtime Broker and worker — prevents mismatched pairs. | 🔒 Enhances system reliability during distributed execution. |
| [#19661](https://github.com/QwenLM/qwen-code/pull/19661) | Increases Linux unit-test step timeout to 55 min (from 45) to avoid premature failures. | 🛠️ Prevents false positives in long-running test suites. |
| [#19642](https://github.com/QwenLM/qwen-code/pull/19642) | Hooks now run only if `if` rule matches (e.g., `"Bash(rm *)"`). | 🎯 Granular control over automation triggers. |
| [#19568](https://github.com/QwenLM/qwen-code/pull/19568) | Stops shipping export renderer in npm tarball — reduces package size. | 📦 Smaller, leaner NPM distribution. |
| [#19571](https://github.com/QwenLM/qwen-code/pull/19571) | Deduplicates depth-1 key walk logic across native session scanner functions. | 🧹 Cleaner, more maintainable codebase. |
| [#19620](https://github.com/QwenLM/qwen-code/pull/19620) | Adds circuit breaker for native session scanner after repeated SIGKILL exits. | 🛡️ Prevents infinite loops in unstable environments. |
| [#19657](https://github.com/QwenLM/qwen-code/pull/19657) | Refines spacing, typography, and hover styling in web transcript UI. | 🎨 Consistent visual rhythm improves readability. |
| [#19609](https://github.com/QwenLM/qwen-code/pull/19609) | Adds caching and async reads for high-frequency polling endpoints (Git ignore, project ID, etc.). | ⚡ Reduces latency and I/O pressure. |

---

## **Hot Discussions**

*No discussion threads were provided in the dataset.*

---

## **Feature Request Trends**

The community is pushing for three major directions:

1. **Enhanced Provider Integration**  
   - Demand for **Oracle Cloud Infrastructure (OCI) Generative AI provider preset** (#16332) reflects growing interest in enterprise-grade, Tier 1 provider support beyond OpenAI/DashScope.

2. **Improved Developer Tooling & UX**  
   - Requests for **workspace-level extension installation** (`<workspace>/.qwen/extensions`) and **Google/Gemini subscription login via CLI** (#18890) signal a need for tighter integration with developer workflows and identity systems.

3. **Performance & Scalability Optimization**  
   - Recurring themes: faster CI pipelines (#18998), reduced session restore latency (#19309), efficient memory usage, and better handling of large-scale concurrent sessions (#19580).

---

## **Developer Pain Points**

Developers are consistently frustrated by:

- **Flaky or opaque CI failures**: Multiple issues (#18258, #18342, #18264) show that CI/CD stability is a top concern, especially around test discovery and error reporting.
- **Silent failures in CLI tools**: Bugs like `sandbox startup errors exit 0` (#19272) and `empty command written silently` (#19273) break automation and CI pipelines.
- **Streaming text loss**: The `OpenAI-compatible streaming delta misread` issue (#19435) risks corrupting AI output — a serious quality-of-life and trust issue.
- **Inconsistent model switching**: Despite multiple models being configured, only the current one is visible in ACP (#19162), limiting flexibility.
- **High overhead in tests and builds**: Developers request optimization of test setup (#19645), build duplication (#19644), and slow unit test suites (#19651).

These pain points collectively highlight the need for **more resilient infrastructure**, **transparent error reporting**, and **developer-first design** in Qwen Code’s next-phase evolution.

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*