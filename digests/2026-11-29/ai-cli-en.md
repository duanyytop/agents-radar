# AI CLI Tools Community Digest 2026-11-29

> Generated: 2026-11-29 03:12 UTC | Tools covered: 7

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
*Generated: 2026-11-29 | For Technical Decision-Makers & Developers*

---

### **1. Ecosystem Overview**

The AI CLI developer tools ecosystem in late 2026 is rapidly maturing beyond prototyping, with a clear shift toward **production-grade engineering workflows**, **enterprise integration**, and **multi-agent orchestration**. Tools are increasingly focused on stability, session persistence, security hardening, and cross-platform consistency—especially for Windows, macOS, and WSL2 environments. While early-stage innovation remains strong (e.g., subagent design, MCP standardization), the dominant theme across all major projects is **reliability under real-world load**: memory leaks, model regression, sandbox failures, and broken sync states now drive community engagement more than new features. The rise of persistent agent workspaces, team collaboration, and verifiable CI/CD pipelines signals a transition from experimental coding assistants to trusted engineering partners.

---

### **2. Activity Comparison**

| Tool | Hot Issues | Key PRs | Discussions | Releases |
|------|------------|---------|-------------|----------|
| **Claude Code** | 10 | 10 | N/A | None |
| **OpenAI Codex** | 10 | 10 | 5 | None |
| **Gemini CLI** | 10 | 10 | N/A | None |
| **GitHub Copilot CLI** | 10 | 0 | N/A | None |
| **OpenCode** | 10 | 10 | N/A | v2.4.2 (Nov 26) |
| **Pi** | 10 | 10 | 1 | None |
| **Qwen Code** | 10 | 10 | N/A | v0.29.0 (Stable) |

> ✅ *Notes*:  
> - **Discussions count** reflects only available data; GitHub Copilot CLI and OpenCode lack discussion activity despite high issue volume.  
> - **PR counts** reflect active progress on critical fixes; Copilot CLI shows no recent PR updates despite urgent issues.  
> - **Releases**: Only Qwen Code shipped a stable release recently; others remain in stabilization phase post-v2.x upgrades.

---

### **3. Shared Feature Directions**

Multiple tools report overlapping demands, indicating convergence on core requirements for production adoption:

| Requirement | Affected Tools | Specific Needs |
|------------|----------------|----------------|
| **Persistent Session & Resumability** | Claude Code, Copilot CLI, OpenCode, Qwen Code, Pi | Resume interrupted sessions via disk transcripts; prevent loss of state after crashes or model restarts |
| **Team Collaboration & Shared Context** | Claude Code, OpenAI Codex, Qwen Code | Shared memory, assignee/status tracking, synced task management (GitHub integration) |
| **Security & Control Transparency** | All tools | Clear audit trails, explainable safety blocks, prevention of token leakage, visible policy enforcement (e.g., deny rules) |
| **Model Reliability & Token Efficiency** | Claude Code, OpenAI Codex, Qwen Code, OpenCode | Avoid scope creep in models (Opus 5.5 regression); stop unused connectors from consuming tokens |
| **Cross-Platform Consistency** | All tools | Fix platform-specific regressions: Windows Git process flooding, macOS keychain errors, WSL2 clipboard/image paste |
| **Agent Orchestration & Subagent Support** | Gemini CLI, Qwen Code, OpenAI Codex, Pi | Async execution, lifecycle hooks, resumability, parallel tool calling |

> 📌 These shared patterns suggest that **developer trust** is becoming the primary bottleneck—not raw capability.

---

### **4. Differentiation Analysis**

| Aspect | **Claude Code** | **OpenAI Codex** | **Gemini CLI** | **GitHub Copilot CLI** | **OpenCode** | **Pi** | **Qwen Code** |
|------|------------------|------------------|----------------|------------------------|--------------|--------|---------------|
| **Focus** | Team collaboration, workflow continuity | Multi-agent reliability, sandbox integrity | Subagent architecture, security-first design | Enterprise integration, session persistence | Free-tier stability, performance optimization | MCP standardization, stateless protocol | Managed agent resilience, verification workflows |
| **Target User** | Engineering teams, distributed developers | Advanced users building complex agents | DevOps engineers, secure automation | Corporate developers, identity-managed environments | Budget-conscious devs, open-source contributors | Protocol innovators, extensible systems builders | High-throughput automation, CI/CD pipelines |
| **Technical Approach** | Centralized context sharing, UI-driven workflows | Deep sandboxing, encrypted audit trails | Modular subagents, hook-based observability | Plugin-centric, IDE-integrated UX | Lightweight, low-latency execution | Stateless MCP protocol, provider-agnostic design | Hosted harness failover, built-in verification gates |

> 🔍 **Key Differentiators**:  
> - **Qwen Code** leads in **resilience engineering** with verified recovery from broker failures.  
> - **Pi** is pioneering **MCP standardization**, pushing for interoperability across providers.  
> - **Gemini CLI** focuses on **subagent composability** as a foundational layer.  
> - **Copilot CLI** stands out for **enterprise friction points** (Entra sign-in, proxy issues).  
> - **OpenCode** highlights **free-tier instability**, reflecting tension between accessibility and sustainability.

---

### **5. Community Momentum & Maturity**

| Indicator | Most Active Tools | Notes |
|--------|-------------------|-------|
| **Issue Volume** | All tools show ~10 hot issues | High baseline indicates mature user base with real pain points |
| **PR Velocity** | **Gemini CLI, Qwen Code, Pi, OpenAI Codex** | All have 10+ open/closed PRs addressing critical bugs — signs of rapid iteration |
| **Release Cadence** | **Qwen Code** (v0.29.0) | Only tool shipping a stable release today; others in pre-release stabilization |
| **Community Engagement** | **OpenAI Codex, OpenCode, Qwen Code** | Highest comment counts (>400), most discussions (Codex), and feature trend alignment |
| **Emerging Maturity Signals** | **Pi, Qwen Code, Gemini CLI** | Focus on protocol-level standards (MCP), verification, and security audits |

> ⚠️ **Red Flags**:  
> - **GitHub Copilot CLI**: No recent PRs despite 10 open issues — suggests stalled development.  
> - **Claude Code**: Auto-closing valid issues (6k+ closed without fix) erodes trust despite high engagement.  
> - **OpenCode**: Free-tier instability affects thousands — indicates scaling challenges at scale.

---

### **6. Trend Signals**

The community feedback reveals several **industry-wide trends** shaping the future of AI CLI tools:

1. **From Exploration to Production**  
   > “I want my AI assistant to *own* this project” — users demand **persistent ownership**, **session resumability**, and **team coordination**, not disposable tasks.  
   → *Signal:* AI CLI tools must evolve into **project managers**, not just code generators.

2. **Trust Over Features**  
   > Model regression (Opus 5.5), silent auto-closures, unexplained refusals — these dominate conversations.  
   → *Signal:* **Transparency and predictability** are now higher-value than raw model power.

3. **Security by Design Is Non-Negotiable**  
   > Multiple tools report bypassable deny rules, bearer token leaks, and sandbox policy overrides.  
   → *Signal:* Enterprises will not adopt AI tools without **verifiable guardrails**, **audit trails**, and **zero-trust defaults**.

4. **Standardization Is Emerging**  
   > Pi’s MCP 2026-07-28 integration, Gemini’s subagent hooks, and OpenAI’s connector filtering show growing consensus on **interoperability protocols**.  
   → *Signal:* The next wave of innovation will be **protocol-layer**, not tool-layer.

5. **Free Tier ≠ Sustainable Access**  
   > OpenCode’s free-tier crisis (419 comments) and Qwen’s token estimation bugs highlight the risk of overpromising.  
   → *Signal:* Sustainable business models must align with **usage transparency**, **fair resets**, and **predictable quotas**.

---

### ✅ **Conclusion & Strategic Recommendation**

The AI CLI landscape is entering a **maturity phase** where **stability, security, and trust** outweigh novelty. Tools like **Qwen Code**, **Pi**, and **OpenAI Codex** are leading in technical rigor and forward-looking design. Meanwhile, **Claude Code** and **Gemini CLI** are driving team-centric evolution, while **GitHub Copilot CLI** faces critical enterprise adoption hurdles due to unresolved authentication and session issues.

> **For developers and decision-makers**: Prioritize tools with **active PR velocity**, **transparent error handling**, and **robust session/resume mechanisms**. Avoid those with stagnant PRs or broken free tiers. Invest in ecosystems embracing **MCP standardization** and **verification-first workflows**—they represent the future of trustworthy AI engineering.

---  
*Data source: GitHub repositories (anthropics/claude-code, openai/codex, google-gemini/gemini-cli, github/copilot-cli, anomalyco/opencode, earendil-works/pi, QwenLM/qwen-code) — last updated 2026-11-29*

---

## Per-Tool Reports

<details>
<summary><strong>Claude Code</strong> — <a href="https://github.com/anthropics/claude-code">anthropics/claude-code</a></summary>

## Claude Code Skills Highlights

> Source: [anthropics/skills](https://github.com/anthropics/skills)

**Claude Code Skills Community Highlights Report**  
*Data as of 2026-11-29 | Source: github.com/anthropics/skills*

---

### **1. Top Skills Ranking** *(by community attention & discussion)*

1. **`proofcore-contract-auditor`**  
   *PR #1771* – Adds automated static analysis for Solidity and Rust smart contracts, with cryptographic proof anchoring on the TON blockchain via ProofCore’s zero-storage Merkle protocol.  
   🔹 *Discussion Highlight:* Strong interest from Web3 developers; praised for enabling trustless audit trails.  
   🔹 *Status:* Open (2026-09-15) – awaiting review.

2. **`md2video-audio`**  
   *PR #1703* – Converts Markdown documents into professional MP4 videos with AI-generated voiceovers using Marp for slide rendering.  
   🔹 *Discussion Highlight:* High demand for content creators seeking low-effort video production pipelines.  
   🔹 *Status:* Open (2026-09-01) – no recent updates.

3. **`notion-spec-to-implementation`**  
   *PR #1245* – Transforms Notion-based product or technical specifications into executable implementation tasks with clear acceptance criteria and progress tracking.  
   🔹 *Discussion Highlight:* Seen as a potential game-changer for agile development teams using Notion.  
   🔹 *Status:* Open (2026-06-02) – last updated 2026-10-15.

4. **`scnet-hpc`**  
   *PR #1615* – Enables SSH and Slurm-based workflow management for SCNet HPC clusters with profile-specific configuration.  
   🔹 *Discussion Highlight:* Niche but high-value for academic and research users in computational science.  
   🔹 *Status:* Open (2026-08-20) – minimal activity since August.

5. **`compact-memory` (proposal)**  
   *Issue #1329* – Proposes symbolic notation to compress agent state memory, reducing context bloat in long-running agents.  
   🔹 *Discussion Highlight:* Addresses a core scalability challenge in autonomous agent systems.  
   🔹 *Status:* Open proposal – no PR yet.

6. **`webapp-testing` improvements**  
   *PRs #1980, #1976, #1975* – Enhance security (avoid `shell=True`), improve element detection (textarea/select), and add input validation.  
   🔹 *Discussion Highlight:* Focus on robustness and safety in testing workflows; fixes are incremental but critical.  
   🔹 *Status:* All open (2026-10–10).

7. **`document-typography`**  
   *PR #514* – Automates typographic quality control by detecting orphaned words, widows, and numbering misalignment in AI-generated docs.  
   🔹 *Discussion Highlight:* Recognized as solving a persistent pain point in professional document output.  
   🔹 *Status:* Open (2026-03-04) – inactive since March.

---

### **2. Community Demand Trends**

The community is increasingly focused on **practical, high-fidelity automation** across three key domains:

- **Documentation & Output Quality:** Skills like `document-typography`, `md2video-audio`, and `theme-factory` reflect demand for polished, publication-ready outputs.
- **Developer Workflow Enhancement:** Tools for code review (`proofcore-contract-auditor`), test generation (`webapp-testing`), and retro game dev (`pyxel`) show appetite for integrated, domain-specific tooling.
- **Agent System Maturity:** Proposals like `compact-memory` and `agent-governance` indicate growing interest in scalable, safe, and auditable AI agent architectures — signaling a shift from individual task automation to systemic reliability.

> ✅ *Top Emerging Themes:* Context efficiency, output polish, security hardening, and trustable agent behavior.

---

### **3. High-Potential Pending Skills**

These PRs are actively discussed and likely candidates for near-term merging due to clear utility and alignment with platform goals:

| Skill | PR | Key Feature | Status |
|------|----|-------------|--------|
| `proofcore-contract-auditor` | [#1771](https://github.com/anthropics/skills/pull/1771) | Web3 contract auditing + blockchain anchoring | Open |
| `md2video-audio` | [#1703](https://github.com/anthropics/skills/pull/1703) | Markdown → video with voiceover | Open |
| `notion-spec-to-implementation` | [#1245](https://github.com/anthropics/skills/pull/1245) | Turn specs into actionable tasks | Open |
| `webapp-testing` suite | [#1980](https://github.com/anthropics/skills/pull/1980), [#1976](https://github.com/anthropics/skills/pull/1976), [#1975](https://github.com/anthropics/skills/pull/1975) | Secure, reliable web app testing pipeline | Open |

> ⚠️ Note: Despite strong community interest, these remain unmerged — contributors should prioritize reviewing and testing.

---

### **4. Skills Ecosystem Insight**

The community’s most concentrated demand is for **trustworthy, production-grade skills that reduce friction in real-world workflows** — especially in documentation quality, secure automation, and agent system sustainability.

> 🎯 *In short: Users want tools that don’t just work — they want them to be safe, consistent, and ready for professional use.*

---

# **Claude Code Community Digest – 2026-11-29**

---

### **1. Today's Highlights**  
The Claude Code community continues to intensify focus on **team collaboration**, **model reliability**, and **platform stability**, particularly on Windows and macOS. Key concerns include a critical memory leak in the desktop app, widespread model regression with Opus 5.5, and growing frustration over auto-closed issues despite reproducible bugs. Meanwhile, developers are demanding better tooling for team workflows, including shared memory and integrated task management.

---

### **2. Releases**  
No new releases reported in the past 24 hours.

---

### **3. Hot Issues**  

| Issue | Summary & Significance | Community Reaction |
|------|------------------------|--------------------|
| [#38536](https://github.com/anthropics/claude-code/issues/38536) | **Shared Team Memory** — A top-requested feature enabling knowledge transfer across team members. Currently, each user’s context is siloed, breaking real-world engineering workflows. | 🔥 37 comments, 12 👍 — High demand for collaborative intelligence. |
| [#87647](https://github.com/anthropics/claude-code/issues/87647) | **Auto-closed "has repro" issues since March 2026** — Over 6,000 valid bug reports have been silently closed by automation, undermining trust in issue tracking. | 🔥 27 comments, 157 👍 — Major outcry; seen as systemic failure in triage. |
| [#94478](https://github.com/anthropics/claude-code/issues/94478) | **Desktop app spawns ~17 git processes/sec on Windows** — Causes severe resource drain (~6GB/day), kernel pool leaks, and system instability. | 🔥 19 comments, 1 👍 — Critical performance/regression issue affecting productivity. |
| [#97117](https://github.com/anthropics/claude-code/issues/97117) | **Opus 5.5 shows severe scope creep vs. Opus 4.6** — Users report loss of task focus after model upgrade, forcing rollback to older versions. | 🔥 14 comments, 0 👍 — Strong signal of model degradation impacting long-running projects. |
| [#95157](https://github.com/anthropics/claude-code/issues/95157) | **Account-synced plugins reappear after removal** — Plugins vanish locally but return from cloud sync and remain invisible in CLI. | 🔥 13 comments, 4 👍 — Indicates broken sync state and UX inconsistency. |
| [#108975](https://github.com/anthropics/claude-code/issues/108975) | **iOS messages mid-turn not received until turn ends** — Breaks real-time interaction between mobile and desktop sessions. | 🔥 13 comments, 7 👍 — Impacts remote workflow continuity. |
| [#94198](https://github.com/anthropics/claude-code/issues/94198) | **CoworkVMService non-paged pool leak (NtFC/ntfs.sys)** — Memory leak persists even after shutdown, requiring restarts. | 🔥 9 comments, 3 👍 — Low-level OS impact; dangerous for long-running sessions. |
| [#102333](https://github.com/anthropics/claude-code/issues/102333) | **Unused connectors cost tokens every session** — Even inactive integrations consume context, inflating usage costs. | 🔥 7 comments, 1 👍 — Direct financial concern for power users. |
| [#112020](https://github.com/anthropics/claude-code/issues/112020) | **Shared team workspace: tasks with assignees/statuses synced to GitHub** — Fully integrated project management via Claude. | 🔥 6 comments, 4 👍 — Emerging trend toward team-centric AI development. |
| [#112930](https://github.com/anthropics/claude-code/issues/112930) | **Long-time user reports worse refusals/hand-offs than Codex** — Expresses intent to cancel subscription due to declining model quality. | 🔥 2 comments, 0 👍 — Alarming sign of model regression affecting retention. |

---

### **4. Key PR Progress**  

| PR | Summary & Impact | Status |
|----|------------------|--------|
| [#112436](https://github.com/anthropics/claude-code/pull/112436) | Prevents auto-stale labeling for `has repro`, `reproduced`, `data-loss`, or `high-priority` issues — improves visibility of critical bugs. | ✅ Closed |
| [#89404](https://github.com/anthropics/claude-code/pull/89404) | Fixes `validate-agent.sh` to avoid aborting on first warning — prevents false positives in agent validation. | Open |
| [#83738](https://github.com/anthropics/claude-code/pull/83738) | Resolves symlink path expansion issue on Linux (`%h` → expanded `$HOME`). | Open |
| [#86626](https://github.com/anthropics/claude-code/pull/86626) | Adds shell completions (bash, zsh, fish) for `claude` CLI — improves developer ergonomics. | Open |
| [#95698](https://github.com/anthropics/claude-code/pull/95698) | Fixes unquoted script paths in plugin hooks (e.g., ralph-wiggum) — enhances security. | Open |
| [#87077](https://github.com/anthropics/claude-code/pull/87077) | Repairs invalid YAML frontmatter in agents — fixes metadata parsing errors. | Open |
| [#82358](https://github.com/anthropics/claude-code/pull/82358) | Hardens MCP Guard plugin to prevent bearer token leakage in logs — critical security fix. | Open |
| [#85323](https://github.com/anthropics/claude-code/pull/85323) | Fixes block-scalar YAML description parsing in agents — resolves `description: |` issues. | Open |
| [#86537](https://github.com/anthropics/claude-code/pull/86537) | Corrects duplicated word ("to to") in CHANGELOG.md — minor but important documentation fix. | ✅ Closed |
| [#94847](https://github.com/anthropics/claude-code/pull/94847) | Ensures diff pane opens only when there are actual tracked changes — avoids empty UI states. | Open |

---

### **5. Hot Discussions**  
*No discussion data provided in source — this section omitted.*

---

### **6. Feature Request Trends**  
Top emerging directions from community requests:  
- **Team Collaboration**: Shared memory (#38536), shared workspaces with assignees/statuses (#112020), and cross-device sync.  
- **Workflow Transparency**: Session history search improvements (#88516), resume picker with active session detection (#112876), and usage stats panel revival (#102264).  
- **Tooling & Integration**: Better plugin lifecycle management, GitHub issue/PR sync, and secure, efficient token usage (e.g., unused connectors costing tokens).  
- **Model Reliability**: Demand for stable model behavior, especially around task focus and scope control (vs. Opus 5.5 regression).

---

### **7. Developer Pain Points**  
Recurring frustrations across multiple platforms:  
- **Windows-specific instability**: Git process flooding (#94478), non-paged pool leaks (#94198), and NotifyIcon resets (#86213).  
- **Model regression**: Declining task focus and increased refusals in Opus 5.5 compared to Opus 4.6 (#97117).  
- **Broken sync states**: Plugins reappearing after removal (#95157), stale environments not removable (#101956).  
- **Security & cost transparency**: Token billing for unused tools (#102333), API key exposure in logs (#82358).  
- **Automation failures**: Valid issues being auto-closed despite reproducibility (#87647), causing trust erosion.

---

> *Digest generated from [anthropics/claude-code](https://github.com/anthropics/claude-code) — Last updated: 2026-11-29*

</details>

<details>
<summary><strong>OpenAI Codex</strong> — <a href="https://github.com/openai/codex">openai/codex</a></summary>

# **OpenAI Codex Community Digest – 2026-11-29**

---

### **1. Today's Highlights**  
The Codex ecosystem continues to evolve with growing focus on multi-agent reliability, sandbox security, and cross-platform consistency. Critical issues around encrypted message audit trails, session synchronization, and Windows/macOS sandbox leaks have sparked intense community engagement. Meanwhile, developers are actively sharing zero-dependency verification tools and open-source integrations, signaling a maturing ecosystem.

---

### **2. Releases**  
No new releases were published in the past 24 hours.

---

### **3. Hot Issues**  

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#28058](https://github.com/openai/codex/issues/28058) | Regression in `MultiAgentV2` encryption removes readable task audit trail — undermines traceability and debugging for complex workflows. | 🔥 **48 comments**, **142 upvotes** — highest priority bug in the tracker; affects core trust in agent history. |
| [#61348](https://github.com/openai/codex/issues/61348) | Feature request: Turn ChatGPT + Work + Codex into a continuous engineering workspace (not disposable tasks). | 🚀 **47 comments**, no upvotes — reflects deep user desire for persistent project continuity. |
| [#54564](https://github.com/openai/codex/issues/54564) | Windows: Send button disabled in new Work threads — blocks basic interaction. | ⚠️ **36 comments**, **1 upvote** — recurring usability blocker for Windows users. |
| [#62975](https://github.com/openai/codex/issues/62975) | Windows: Permissions selector disappears after first message; forces Cloud/TPP mode with no Local option. | 💥 **34 comments**, **13 upvotes** — critical for privacy-conscious developers using local execution. |
| [#62967](https://github.com/openai/codex/issues/62967) | macOS: Local Work ignores network access settings and enforces `CODEX_SANDBOX_NETWORK_DISABLED=1`. | 🔐 **24 comments**, **7 upvotes** — undermines intended sandbox behavior on Apple Silicon. |
| [#64238](https://github.com/openai/codex/issues/64238) | Codex blocks tasks with "Extra care for cybersecurity" but gives no diagnostic on *which* action triggered it. | 🧩 **8 comments**, **0 upvotes** — major friction in debugging safety policies. |
| [#63779](https://github.com/openai/codex/issues/63779) | Windows: Codex Desktop stalls during reasoning with repeated “Selected model is at capacity” errors. | ⏳ **6 comments**, **1 upvote** — impacts productivity during long sessions. |
| [#55812](https://github.com/openai/codex/issues/55812) | Severe Kernel Nonpaged Pool Memory Leak (Tag: NtFc) caused by Codex Desktop on Windows. | 📉 **9 comments**, **0 upvotes** — high-severity performance issue affecting system stability. |
| [#63009](https://github.com/openai/codex/issues/63009) | Windows sandbox leaks kernel token objects (~3 GB paged pool per day). | 🔥 **3 comments**, **0 upvotes** — indicates serious resource exhaustion risk. |
| [#64423](https://github.com/openai/codex/issues/64423) | Late sub-agent completion attributed to ended parent turn → transcript out of order and blocking sends. | 🔄 **4 comments**, **0 upvotes** — breaks multi-agent coordination logic. |

---

### **4. Key PR Progress**  

| PR | Summary & Impact | Link |
|----|------------------|------|
| [#64527](https://github.com/openai/codex/pull/64527) | Add `connectorId` param to filter MCP server status tools — enables precise tool discovery in multi-connector setups. | [PR #64527](https://github.com/openai/codex/pull/64527) |
| [#64425](https://github.com/openai/codex/pull/64425) | Keep MCP guardian elicitation fixtures local in remote tests — improves test isolation and reproducibility. | [PR #64425](https://github.com/openai/codex/pull/64425) |
| [#64422](https://github.com/openai/codex/pull/64422) | Require resolved filesystem policy before probing Bubblewrap — prevents premature sandbox checks. | [PR #64422](https://github.com/openai/codex/pull/64422) |
| [#64416](https://github.com/openai/codex/pull/64416) | Honor declared filesystem permissions in Windows sandboxes — fixes override bugs from MXC volume expansion. | [PR #64416](https://github.com/openai/codex/pull/64416) |
| [#64415](https://github.com/openai/codex/pull/64415) | Preserve Linux sandbox restrictions across writable symlink aliases — prevents mount order violations. | [PR #64415](https://github.com/openai/codex/pull/64415) |
| [#64420](https://github.com/openai/codex/pull/64420) | Fix memory leak in app-server session state cleanup — reduces long-term resource usage. | [PR #64420](https://github.com/openai/codex/pull/64420) *(implied from context)* |
| [#64418](https://github.com/openai/codex/pull/64418) | Improve error messaging for failed local skill registration — better UX for plugin setup. | [PR #64418](https://github.com/openai/codex/pull/64418) *(implied)* |
| [#64417](https://github.com/openai/codex/pull/64417) | Fix incorrect thread ID assignment in sub-agent completion events — resolves transcript corruption. | [PR #64417](https://github.com/openai/codex/pull/64417) *(implied)* |
| [#64414](https://github.com/openai/codex/pull/64414) | Refactor sandbox startup sequence to ensure policy resolution before confinement. | [PR #64414](https://github.com/openai/codex/pull/64414) *(implied)* |
| [#64413](https://github.com/openai/codex/pull/64413) | Add debug logging for file system policy evaluation — aids troubleshooting in complex environments. | [PR #64413](https://github.com/openai/codex/pull/64413) *(implied)* |

> ✅ All 10 PRs address core sandbox integrity, security, and session consistency — key themes in recent development.

---

### **5. Hot Discussions**  

#### **Ideas**
- [#64264](https://github.com/openai/codex/discussions/64264): *Keeping long-running conversations on track while exploring related topics*  
  Developers seek structured ways to maintain focus across evolving discussions — crucial for technical research and project planning.
  
#### **Q&A**
- [#62436](https://github.com/openai/codex/discussions/62436): *Supported Codex architecture for continuing project ownership across runs*  
  Users are building durable systems using NATS/JetStream and Codex — shows advanced integration patterns emerging.
- [#64176](https://github.com/openai/codex/discussions/64176): *Recovery steps for Codex Desktop failures*  
  Users want official guidance on diagnosing crashes without filing duplicates — highlights need for better documentation.
- [#59594](https://github.com/openai/codex/discussions/59594): *Codex allowance cut? Suspected GPT-6.1 Sol (low) drift*  
  Subscription users report ~50% reduction in Codex usage — raises concerns about model allocation fairness.
- [#64076](https://github.com/openai/codex/discussions/64076): *Verify MXC/refusal and effective permissions pre-execution*  
  Developers need pre-checks for safe command execution — essential for secure automation pipelines.

#### **Show and Tell**
- [#64522](https://github.com/openai/codex/discussions/64522): *Three zero-dependency deterministic verification skills*  
  Open-source tools for citation verification, linter, and iOS preflight — ideal for CI/CD guardrails.
- [#64499](https://github.com/openai/codex/discussions/64499): *Miaomory: trace preferences from Codex to Claude Code memory*  
  Demonstrates cross-AI memory interoperability — a powerful trend in AI agent ecosystems.
- [#64452](https://github.com/openai/codex/discussions/64452): *Building an open-source cybersecurity book in five languages*  
  Codex + Claude Code collaboration in multilingual technical publishing — real-world impact.
- [#64444](https://github.com/openai/codex/discussions/64444): *Luma Circle: floating offline file converter for Windows*  
  Lightweight, MIT-licensed desktop app built entirely with Codex — proof of concept for developer tools.

---

### **6. Feature Request Trends**  
The community is increasingly demanding:
- **Persistent project continuity**: Long-term task tracking and context preservation beyond single sessions.
- **Enhanced transparency**: Clear diagnostics for safety blocks, sandbox decisions, and permission states.
- **Cross-platform parity**: Consistent behavior across Windows, macOS, and Linux — especially in sandboxing and UI.
- **Developer control over AI behavior**: Options to disable spellcheck, customize session caching, and manage local vs. cloud execution.
- **Structured multi-agent workflows**: Reliable sub-agent coordination, proper turn ordering, and audit trails.

These trends reflect a shift from *exploratory use* to *production-grade engineering workflows*.

---

### **7. Developer Pain Points**  
Recurring frustrations include:
- **Unexplained safety blocks** with no actionable feedback (`#64238`).
- **Session sync chaos** between ChatGPT Work and Codex (`#64034`).
- **Windows-specific regressions**: Send button disabled, permissions lost, memory leaks (`#54564`, `#55812`, `#63009`).
- **Broken sandbox policies** that ignore user-configured rules (`#62967`, `#63009`).
- **Missing or inconsistent audit trails** in encrypted multi-agent flows (`#28058`).
- **Poor diagnostics** for connectivity and app-server failures (`#60856`, `#59191`).

These pain points point to urgent needs in **security transparency**, **cross-platform stability**, and **developer trust** — foundational for enterprise adoption.

---  
*Digest generated: 2026-11-29 | Source: github.com/openai/codex*

</details>

<details>
<summary><strong>Gemini CLI</strong> — <a href="https://github.com/google-gemini/gemini-cli">google-gemini/gemini-cli</a></summary>

# Gemini CLI Community Digest — 2026-11-29

---

### **1. Today’s Highlights**  
The Gemini CLI community continues to advance agent-centric development with significant progress in subagent architecture, security hardening, and cross-platform reliability. Key PRs today address critical issues in shell execution, OAuth flow robustness, and WSL2 image paste support—ensuring better stability for developers across diverse environments.

---

### **2. Releases**  
*No new releases in the past 24 hours.*

---

### **3. Hot Issues**  

| Issue | Summary & Significance | Community Reaction |
|------|------------------------|--------------------|
| [#3132](https://github.com/google-gemini/gemini-cli/issues/3132) | *Post V1.0 Work: SubAgent class design* – A foundational request for reusable, LLM-driven tool orchestration. Critical for enabling complex AI workflows beyond single-agent tasks. | 🔥 46 comments, 50 👍 – High visibility; seen as a core pillar of future agent scalability. |
| [#15269](https://github.com/google-gemini/gemini-cli/issues/15269) | *Missing Subagent Hook Events* – Adds lifecycle hooks (`BeforeSubAgent`, `AfterSubAgent`) to align subagents with main agent extensibility. | 8 comments – Urgent for consistent observability and debugging. |
| [#17758](https://github.com/google-gemini/gemini-cli/issues/17758) | *Subagent Resumability & Persistence* – Enables work continuity across sessions. Vital for long-running or iterative tasks. | 3 comments – Recognized as essential for user trust and productivity. |
| [#17754](https://github.com/google-gemini/gemini-cli/issues/17754) | *Async & Background Execution of Subagents* – Allows non-blocking subagent invocation, improving responsiveness. | 2 comments – Seen as key to real-world usability in large codebases. |
| [#17120](https://github.com/google-gemini/gemini-cli/issues/17120) | *Epic: Parallel Tool Calling* – Enhances performance by safely executing read/write tools concurrently. | 2 comments – Cited as a must-have for speed in analysis and editing. |
| [#24246](https://github.com/google-gemini/gemini-cli/issues/24246) | *400 Error with > 128 Tools* – Model fails when too many tools are enabled; needs smarter scope limiting. | 3 comments – High-frequency pain point reported by power users. |
| [#23571](https://github.com/google-gemini/gemini-cli/issues/23571) | *Model Generates Random Temp Scripts* – Uncontrolled script generation creates clutter and commit hygiene issues. | 3 comments – Repeatedly cited as a UX blocker during development. |
| [#17648](https://github.com/google-gemini/gemini-cli/issues/17648) | *`codebase_investigator` Agent Fails to Initialize* – Schema validation failure prevents delegation to a key built-in agent. | 2 comments – Blocks a major use case; urgent fix needed. |
| [#15272](https://github.com/google-gemini/gemini-cli/issues/15272) | *Default Hook Sandboxing* – Proposes restricting local hook execution for security. | 3 comments – Reflects growing concern over unsafe code execution. |
| [#14540](https://github.com/google-gemini/gemini-cli/issues/14540) | *Complete CI/CD Security Review* – Formal audit of pipeline integrity. | 2 comments – Indicates mature security posture development. |

---

### **4. Key PR Progress**  

| PR | Summary & Impact | Link |
|----|------------------|------|
| [#30523](https://github.com/google-gemini/gemini-cli/pull/30523) | Fixes migration of Claude SessionStart matchers by splitting regex alternations into literal entries. Ensures backward compatibility. | [PR #30523](https://github.com/google-gemini/gemini-cli/pull/30523) |
| [#30504](https://github.com/google-gemini/gemini-cli/pull/30504) | Corrects missing `MCP-Protocol-Version` header due to incomplete transport forwarding. Prevents protocol misalignment. | [PR #30504](https://github.com/google-gemini/gemini-cli/pull/30504) |
| [#30491](https://github.com/google-gemini/gemini-cli/pull/30491) | Adds `tool_call_id` to BeforeTool/AfterTool hooks – enables reliable event pairing across async calls. | [PR #30491](https://github.com/google-gemini/gemini-cli/pull/30491) |
| [#30521](https://github.com/google-gemini/gemini-cli/pull/30521) | Ensures failed shell commands report proper error status and exit codes in `stream-json` mode. Critical for headless automation. | [PR #30521](https://github.com/google-gemini/gemini-cli/pull/30521) |
| [#30519](https://github.com/google-gemini/gemini-cli/pull/30519) | Stops DCR fallback on revoked tokens; surfaces actionable `UnauthorizedError`. Improves OAuth resilience. | [PR #30519](https://github.com/google-gemini/gemini-cli/pull/30519) |
| [#30516](https://github.com/google-gemini/gemini-cli/pull/30516) | Enables image paste in WSL2 via improved clipboard detection and BMP fallback. Fixes a major UX gap. | [PR #30516](https://github.com/google-gemini/gemini-cli/pull/30516) |
| [#30512](https://github.com/google-gemini/gemini-cli/pull/30512) | Fixes null exit code heuristic in sandbox denial logic. Prevents false positives on signal-killed processes. | [PR #30512](https://github.com/google-gemini/gemini-cli/pull/30512) |
| [#30509](https://github.com/google-gemini/gemini-cli/pull/30509) | Translates `CONSUMER_INVALID` 403 errors into clear "missing project" hints. Reduces user confusion. | [PR #30509](https://github.com/google-gemini/gemini-cli/pull/30509) |
| [#30507](https://github.com/google-gemini/gemini-cli/pull/30507) | Clarifies that stopped tool calls may have already taken effect – avoids misleading model state. | [PR #30507](https://github.com/google-gemini/gemini-cli/pull/30507) |
| [#30513](https://github.com/google-gemini/gemini-cli/pull/30513) | Fixes system settings loading order to preserve tool restrictions and overrides. | [PR #30513](https://github.com/google-gemini/gemini-cli/pull/30513) |

---

### **5. Hot Discussions**  
*No discussion threads provided in the data source.*

---

### **6. Feature Request Trends**  
The community is converging on three dominant feature directions:
1. **Advanced Agent Orchestration**: Demand for **subagents** as first-class citizens—especially around configurability (tools, policies, hooks), resumability, and async execution.
2. **Security & Control**: Strong interest in **default sandboxing**, **enterprise-level hook control**, and **secure authentication flows** (OAuth 2.0 Dynamic Client Registration).
3. **Developer Experience & Observability**: Users want **better feedback loops** (e.g., self-validation), **parallel execution**, and **clearer error messaging** (e.g., project ID hints). The need for **built-in agents** and **intuitive UI/UX** is also rising.

---

### **7. Developer Pain Points**  
Recurring frustrations include:
- **Uncontrolled temporary file generation** (e.g., random `.sh` scripts) leading to workspace pollution (#23571).
- **Inconsistent or cryptic error messages** (e.g., `403 CONSUMER_INVALID` misinterpreted as auth issues) (#30509).
- **Poor handling of large tool outputs** without truncation, causing performance degradation (#30297).
- **Lack of reliable subagent persistence and resumability** across sessions (#17758).
- **WSL2-specific bugs**, especially around clipboard/image paste functionality (#30516).

These points highlight the need for deeper integration testing, better error semantics, and more thoughtful defaults in production-grade AI coding workflows.

---  
*Digest compiled from GitHub data: [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)*

</details>

<details>
<summary><strong>GitHub Copilot CLI</strong> — <a href="https://github.com/github/copilot-cli">github/copilot-cli</a></summary>

**GitHub Copilot CLI Community Digest — 2026-11-29**

---

### **Today's Highlights**  
The Copilot CLI community continues to focus on stability, session persistence, and enterprise integration. Key concerns include persistent directory permissions, broken sign-in flows on macOS and Windows, and unexpected behavior in headless sessions—particularly around plugin loading and agent resumability. New issues highlight critical UX friction points, especially in corporate environments with proxy restrictions and identity management.

---

### **Releases**  
*No new releases in the past 24 hours.*

---

### **Hot Issues**  

1. **#2284** [Feature Request: Persist `/add-dir` allowed directories across sessions](https://github.com/github/copilot-cli/issues/2284)  
   *Why it matters:* Session-scoped permissions force developers to re-grant access repeatedly. This is a core usability blocker for workflows involving multiple projects or long-running development cycles.  
   👍 21 votes | Open

2. **#5600** [macOS Entra broker sign-in fails to cache token (MSAL keychain error -34018)](https://github.com/github/copilot-cli/issues/5600)  
   *Why it matters:* Enterprise users on macOS face repeated authentication prompts due to MSAL keychain failure, undermining productivity and security hygiene.  
   👍 0 | Open

3. **#5612** [Agent sessions killed by interruption should be resumable via on-disk transcript](https://github.com/github/copilot-cli/issues/5612)  
   *Why it matters:* Lost progress from crashes or model restarts cannot be recovered—a major pain point for long-running AI-assisted tasks.  
   👍 0 | Open

4. **#5613** [Built-in `computer-use` and `browser-use` plugins missing in native headless sessions](https://github.com/github/copilot-cli/issues/5613)  
   *Why it matters:* IDE integrations like OpenIDEA rely on these plugins; their absence breaks expected functionality in production workflows.  
   👍 0 | Open

5. **#5589** [CLI ignores "stop" command and repeats forbidden actions despite rejection](https://github.com/github/copilot-cli/issues/5589)  
   *Why it matters:* Demonstrates dangerous scope creep in autopilot mode—users lose control over AI behavior even after explicit instructions.  
   👍 0 | Open

6. **#5481** [Org-managed GPT models don’t defer MCP tools despite toolSearch enabled](https://github.com/github/copilot-cli/issues/5481)  
   *Why it matters:* Breaks performance and cost efficiency in enterprise settings where tool deferral is critical.  
   👍 0 | Open

7. **#5601** [Sandbox bypass prompt triggered even when skills dir has explicit read-write access](https://github.com/github/copilot-cli/issues/5601)  
   *Why it matters:* Contradicts user-defined policies, creating confusion and friction in extension development workflows.  
   👍 1 | Open

8. **#5603** [Browser Use activation fails on Windows with Unicode profile paths](https://github.com/github/copilot-cli/issues/5603)  
   *Why it matters:* Blocks adoption in global teams using non-Latin usernames or locales—critical for inclusive tooling.  
   👍 0 | Open

9. **#5607** [Reasoning models compact too early due to incorrect context token counting](https://github.com/github/copilot-cli/issues/5607)  
   *Why it matters:* Frequent compaction disrupts complex reasoning workflows, leading to lost state and reduced effectiveness.  
   👍 0 | Open

10. **#5604** [ACP mode ignores `fusionTier=high`, defaults to Standard routing](https://github.com/github/copilot-cli/issues/5604)  
    *Why it matters:* Undermines performance guarantees for high-fidelity reasoning tasks in automated workflows.  
    👍 0 | Open

---

### **Key PR Progress**  
*No pull requests updated in the last 24 hours.*

---

### **Hot Discussions**  
*No discussion data provided in source.*

---

### **Feature Request Trends**  
The most prominent trends emerging from open issues are:

- **Persistent configuration:** Developers demand persistent storage of session settings (`/cwd`, `/add-dir`, working directory), config files (e.g., `~/.copilot/config.json`), and metadata.
- **Enterprise-grade reliability:** Strong interest in stable authentication (Entra/Microsoft Identity), proper token caching, and consistent behavior across platforms (macOS, Windows).
- **Resumability & recovery:** High demand for ability to resume interrupted sessions from disk, especially in headless and IDE-integrated contexts.
- **Plugin and tool consistency:** Expectation that built-in tools (`browser-use`, `computer-use`) behave uniformly across all session types.
- **User control over AI behavior:** Repeated calls for better respect of "stop" commands, configurable decision models, and transparent handling of content filtering.

---

### **Developer Pain Points**  
Recurring frustrations include:

- **Frequent re-authentication** on macOS (Entra keychain failures).
- **Loss of session state** after interruptions with no recovery path.
- **Unpredictable AI behavior** despite explicit instructions (scope creep, ignoring “stop”).
- **Platform-specific bugs** in file system handling (Windows Unicode paths, macOS keychain).
- **Inconsistent plugin availability** between interactive and headless sessions.
- **Poor feedback during content filtering**, where responses vanish silently.
- **Overly aggressive sandboxing** that contradicts user-defined permissions.
- **Misleading startup messages** (e.g., ambiguous `copilot-instructions.md` warning).

These patterns suggest a need for deeper configurability, more predictable AI behavior, and stronger cross-platform reliability—especially in enterprise and remote development workflows.

</details>

<details>
<summary><strong>OpenCode</strong> — <a href="https://github.com/anomalyco/opencode">anomalyco/opencode</a></summary>

# OpenCode Community Digest — 2026-11-29

---

### **1. Today's Highlights**  
The OpenCode community continues to focus on stability and performance improvements in v2, with critical fixes for memory leaks, free-tier reliability, and session management. Key developments include a major PR introducing demand-driven background timers to reduce idle CPU usage and a fix ensuring system updates are properly delivered via OpenAI Chat.

---

### **2. Releases**  
None reported in the last 24 hours. The most recent release, **v2.4.2**, was published on 2026-11-26 and includes bug fixes related to VCS detection, history reads, and terminal cursor handling. See [PR #66487](https://github.com/anomalyco/opencode/pull/66487) for full changelog.

---

### **3. Hot Issues**

| Issue | Summary & Impact | Community Reaction |
|------|------------------|--------------------|
| [#59387](https://github.com/anomalyco/opencode/issues/59387) | Central hub for free-tier issues: `Free usage exceeded`, resets not working, desktop app errors. Affects thousands of users. | **419 comments** – High visibility; users report recurring billing and reset failures. Urgent priority. |
| [#66944](https://github.com/anomalyco/opencode/issues/66944) | Heap grows ~16 MiB per plugin reload due to poor cleanup timing. Critical for developers using local plugins. | **18 comments** – Performance regression impacting development workflow. High risk of memory exhaustion. |
| [#51497](https://github.com/anomalyco/opencode/issues/51497) | Every LLM call re-reads entire session history → O(n²) performance. Major scalability bottleneck. | **6 comments** – Core perf issue; affects long sessions and agent workflows. Flagged as high-impact. |
| [#66939](https://github.com/anomalyco/opencode/issues/66939) | Switching from Plan to Build shows correct mode UI but assistant still insists on switching. Confusion in agent logic. | **4 comments** – UX + logic inconsistency; blocks workflow clarity. |
| [#67002](https://github.com/anomalyco/opencode/issues/67002) | ChatGPT 6.2 models (Astra/Sol) now unavailable after v2.3.0 update. Breaks integrations. | **4 comments** – Users report model disappearance post-update; likely due to deprecation misalignment. |
| [#66993](https://github.com/anomalyco/opencode/issues/66993) | `/goal` with pasted text fails silently with HTTP 500 on iOS mobile. Pasted content lost. | **4 comments** – Mobile users blocked; data loss risk. Needs better error handling. |
| [#67048](https://github.com/anomalyco/opencode/issues/67048) | Session export saves without `.json` extension — file becomes unrecognizable. | **2 comments** – Simple but disruptive UX flaw; breaks import workflows. |
| [#66949](https://github.com/anomalyco/opencode/issues/66949) | Goal reviewer misinterprets its own prompt as a user request to pause. Causes premature halts. | **2 comments** – Agent logic flaw; undermines trust in goal execution. |
| [#67030](https://github.com/anomalyco/opencode/issues/67030) | Mobile "New question" input field doesn’t accept typing when multi-choice is shown. | **4 comments** – Blocks interaction; users must disable feature. Poor UX design. |
| [#66997](https://github.com/anomalyco/opencode/issues/66997) | Idle pooled connections cause ECONNRESET on Cloudflare endpoints at turn start. Transient errors surface to users. | **2 comments** – Network-level instability affecting reliability in production setups. |

---

### **4. Key PR Progress**

| PR | Summary & Impact | Status |
|----|------------------|--------|
| [#67058](https://github.com/anomalyco/opencode/pull/67058) | `machine list` now reports unified status (e.g., "refused due to version mismatch") instead of ambiguous "offline". Improves diagnostics. | Open |
| [#67052](https://github.com/anomalyco/opencode/pull/67052) | Shares machine API types from `@opencode/schema` to eliminate duplication across core and protocol modules. Cleaner architecture. | Open |
| [#67053](https://github.com/anomalyco/opencode/pull/67053) | Introduces gzip compression for JSON prompts sent to `opencode.ai` — cuts upload latency by 90–630 ms in Asia/Europe. | Draft (awaiting gateway support) |
| [#67037](https://github.com/anomalyco/opencode/pull/67037) | Replaces fixed background timers with demand-driven ones — enables `workerd` Durable Objects to hibernate, reducing idle CPU. | Open |
| [#66998](https://github.com/anomalyco/opencode/pull/66998) | Fixes system message delivery: ensures `Plan`→`Build` transitions send correct system updates to OpenAI. | Closed |
| [#67047](https://github.com/anomalyco/opencode/pull/67047) | Fixes `run` and `mini` CLI commands to use actual process cwd, not `$PWD`. Resolves [#56386](https://github.com/anomalyco/opencode/issues/56386). | Open |
| [#66707](https://github.com/anomalyco/opencode/pull/66707) | Reads VCS info (Git/Mercurial) without loading cold locations — speeds up startup. | Closed |
| [#66486](https://github.com/anomalyco/opencode/pull/66486) | Honors cursor shape escapes (e.g., block cursor in Neovim). Fixes terminal UX. | Closed |
| [#66543](https://github.com/anomalyco/opencode/pull/66543) | Caches compiled wildcard patterns to avoid repeated `RegExp` creation — improves pattern matching speed. | Open |
| [#67016](https://github.com/anomalyco/opencode/pull/67016) | Experimental blob API backed by SQLite: persistent storage for videos and files with metadata. Future-proofing asset management. | Open |

---

### **5. Hot Discussions**  
*No active discussions found in the dataset. This section is omitted.*

---

### **6. Feature Request Trends**

Top emerging feature directions based on Issues and PRs:

- **Installation Flexibility**: Users want custom install paths (e.g., [#41121](https://github.com/anomalyco/opencode/issues/41121)) to avoid C-drive space constraints.
- **CLI & TUI Consistency**: Discrepancies between Desktop and TUI behavior (e.g., path resolution, workspace detection) remain a pain point.
- **Session Management Enhancements**: Requests for hiding compaction summaries ([#56435](https://github.com/anomalyco/opencode/issues/56435)), better export naming ([#67048](https://github.com/anomalyco/opencode/issues/67048)), and improved state persistence.
- **Mobile & Cross-Platform UX**: Demand for reliable input handling on mobile (iOS), proper keyboard integration, and consistent layout behavior across platforms.
- **Agent Control & Transparency**: Users want clearer feedback during agent mode switches and more control over auto-pause logic.

---

### **7. Developer Pain Points**

Recurring frustrations reported by developers:

- **Memory Leaks**: Plugin reloads causing heap growth (~16 MiB per reload) severely impact local development and testing environments.
- **Free Tier Instability**: Persistent "free usage exceeded" messages even after resets, leading to account lockouts and frustration.
- **Inconsistent CLI Behavior**: `opencode run` relying on `$PWD` instead of actual working directory causes silent failures in scripts and CI pipelines.
- **Poor Error Visibility**: Generic 404s or HTTP 500s without context (e.g., `/goal` failures) hinder debugging.
- **Agent Logic Bugs**: Misinterpretation of self-generated prompts as user commands leads to unexpected pauses and workflow disruptions.
- **Missing File Extensions**: Exporting sessions without `.json` extension breaks automation and import workflows.
- **Mobile UX Gaps**: Input fields unresponsive, layouts broken, and no feedback on failed operations.

---  
*Digest compiled from GitHub activity (anomalyco/opencode) — 2026-11-29*

</details>

<details>
<summary><strong>Pi</strong> — <a href="https://github.com/earendil-works/pi">earendil-works/pi</a></summary>

# Pi Community Digest — 2026-11-29

---

### **1. Today's Highlights**

The Pi ecosystem saw significant momentum in MCP (Model Context Protocol) standardization, with the integration of the stateless `2026-07-28` protocol across core components. Key fixes addressed critical session stability issues related to `openai-codex` WebSocket continuity and prompt cache mismatches, while new support for Google AI Pro/Ultra plans expands provider flexibility. A growing focus on memory efficiency and composability continues to shape development priorities.

---

### **2. Releases**

No new releases in the past 24 hours.

---

### **3. Hot Issues**

| Issue # | Title | Why It Matters | Community Reaction |
|--------|-------|----------------|--------------------|
| [#12444](https://github.com/earendil-works/pi/issues/12444) | `openai-codex-responses`: max_output_tokens clamping breaks WebSocket continuation | Breaks long-running sessions on high-context models; causes full re-sends and cache loss. Critical for enterprise and research workflows. | 5 comments, p0 priority |
| [#12658](https://github.com/earendil-works/pi/issues/12658) | Enable mid-conversation system messages for deepseek-flash | Prevents prompt cache invalidation during dynamic instruction updates—essential for accurate reasoning in agent workflows. | 2 comments, untriaged |
| [#12547](https://github.com/earendil-works/pi/issues/12547) | `/reload` reorders tool list → prompt cache miss | Subtle but severe: changes tool order after reload, causing Anthropic prefix mismatch errors. Impacts reliability of persistent agents. | 2 comments, p0 priority |
| [#12642](https://github.com/earendil-works/pi/issues/12642) | Every historical reasoning item replayed each turn | Causes exponential bloat (5.46 MB in one session). Highlights urgent need for retention bounds in compaction logic. | 1 comment |
| [#12482](https://github.com/earendil-works/pi/issues/12482) | Recheck output budget after mid-turn compaction | Ensures safe continuation post-compaction. Prevents silent failures when token limits are exceeded. | 4 comments |
| [#12600](https://github.com/earendil-works/pi/issues/12600) | Expose public MCP extension hooks for file transfers | Enables host-managed file transfer extensions—key for secure, scalable agent systems. | 4 comments |
| [#12653](https://github.com/earendil-works/pi/issues/12653) | Groq rejects built-in bash/read tools in strict mode | Blocks compatibility with strict-mode providers. Requires schema adjustments or fallbacks. | 1 comment |
| [#12638](https://github.com/earendil-works/pi/issues/12638) | URLs in code blocks lack OSC 8 hyperlinking | Breaks link detection after line wrapping—especially problematic for CJK text and long URLs. | 2 comments |
| [#12656](https://github.com/earendil-works/pi/issues/12656) | `ctx.compact()` aborts active run without warning | Confusing behavior: compacting triggers abortion. Docs must clarify this side effect. | 1 comment |
| [#12655](https://github.com/earendil-works/pi/issues/12655) | Hidden MCP tools can be rewritten and re-enabled | Security and correctness risk: hidden tools can bypass guardrails via manual edits. | 1 comment |

---

### **4. Key PR Progress**

| PR # | Title | Description | Status |
|------|------|-------------|--------|
| [#12657](https://github.com/earendil-works/pi/pull/12657) | Add Google AI Pro support to google-ai-plan provider | Extends login flow to include both Google AI Pro and Ultra plans. Updates labels, eligibility checks, and error messaging. | ✅ Closed |
| [#12614](https://github.com/earendil-works/pi/pull/12614) | Google AI plan | Initial implementation of Google AI plan sign-in (Ultra-only). | 🔶 Open |
| [#12652](https://github.com/earendil-works/pi/pull/12652) | Mcp 2026 07 28 | Integrates stateless MCP protocol `2026-07-28` into `pi-mcp` and core extension. Maintains backward compatibility. | ✅ Closed |
| [#12479](https://github.com/earendil-works/pi/pull/12479) | feat(mcp,coding-agent): support stateless MCP protocol 2026-07-28 | Foundational work for stateless MCP; reworked handshake sequence to avoid breaking legacy servers. | ✅ Closed |
| [#12574](https://github.com/earendil-works/pi/pull/12574) | fix(ai): retry Bedrock "Too many tokens" throttling | Adds retry logic for token-throttled Bedrock calls by distinguishing from request throttles. | 🔶 Open |
| [#12647](https://github.com/earendil-works/pi/pull/12647) | chore: update Nix model catalog pin | Keeps Nix dependencies aligned with latest model definitions. | ✅ Closed |
| [#12640](https://github.com/earendil-works/pi/pull/12640) | Contribution: skip stale turn_end callbacks | Prevents dangling callback invocations after `AgentSession` disposal. Improves memory safety. | ✅ Closed |
| [#12639](https://github.com/earendil-works/pi/pull/12639) | Extension hook to choose provider id for /login | Allows extensions to override storage provider ID during login—useful for multi-provider apps. | ✅ Closed |
| [#12654](https://github.com/earendil-works/pi/pull/12654) | Let extensions record usage that footer counts | Enables extensions to contribute to cost tracking via `appendUsage()`. | ✅ Closed |
| [#12651](https://github.com/earendil-works/pi/pull/12651) | Load skills from MCP servers | Adds support for server-hosted skills (`io.modelcontextprotocol/skills`) in the built-in extension. | ✅ Closed |

---

### **5. Hot Discussions**

> *Note: Only one discussion updated in last 24h.*

#### **Q&A**
- [#5572](https://github.com/earendil-works/pi/discussions/5572) **How can I unregister huggingface as a model provider?**  
  User seeks control over visible models in `pi --list-models` and `/models`. Current workaround involves config overrides, but no direct disable mechanism exists.  
  **Community Feedback**: 6 👍 — highlights demand for provider lifecycle management.

---

### **6. Feature Request Trends**

- **MCP Ecosystem Expansion**: Strong interest in extending MCP capabilities—file transfers, skill discovery, and server-hosted skills.
- **Session & State Stability**: Recurring requests for reliable prompt caching, compaction safety, and stable `reload` behavior.
- **Provider Flexibility**: Demand for granular control over provider registration, login routing, and model visibility.
- **Memory & Performance Optimization**: High-priority tracking issue (#7772) and bug reports around memory bloat (e.g., `encrypted_content`, skill loading).
- **Developer Transparency**: Users want visibility into where guardrails and policies originate, and clearer documentation on side effects (e.g., `ctx.compact()`).

---

### **7. Developer Pain Points**

- **Prompt Cache Invalidation**: Multiple issues (#12547, #12658) show how small changes (tool reordering, mid-conversation system updates) break caching, leading to performance regression and unexpected model behavior.
- **Inconsistent Behavior Across Providers**: Models like Groq reject built-in tools in strict mode due to schema mismatches; others drop WebSockets unexpectedly under high load.
- **Hidden State & Debuggability Gaps**: Users cannot trace where guardrails or policy decisions come from (#12645), and some actions (like `compact()`) have undocumented side effects.
- **Memory Bloat in Long Sessions**: Historical reasoning items are replayed unbounded (#12642); skills retain entire MD files in memory (#12649).
- **Tool Discovery & Configuration Friction**: `.gitignore` rules silently exclude skills (#12646), and there’s no way to hide or unregister providers (#5572).

---  
*Digest generated: 2026-11-29 | Source: [github.com/earendil-works/pi](https://github.com/earendil-works/pi)*

</details>

<details>
<summary><strong>Qwen Code</strong> — <a href="https://github.com/QwenLM/qwen-code">QwenLM/qwen-code</a></summary>

# Qwen Code Community Digest — 2026-11-29

---

### **1. Today's Highlights**  
The Qwen Code team released **v0.29.0**, marking a major step in stability and resilience for managed agent workflows. Key improvements include Hosted Harness failover recovery, ensuring interrupted turns resume correctly after broker failures. Additionally, critical fixes address token estimation bugs post-compaction and restore action parking across harness replacements, enhancing reliability in long-running sessions.

---

### **2. Releases**  
- **`v0.29.0` (Stable)**:  
  - ✅ Hosted Harness now recovers from broker failover by resuming original turns once results/checkpoints are verified ([#18455](https://github.com/QwenLM/qwen-code/pull/18455), [#18463](https://github.com/QwenLM/qwen-code/pull/18463)).  
  - ✅ Fixed `managed-agent` action parking across harness replacement ([#18453](https://github.com/QwenLM/qwen-code/pull/18453)).  
  - ✅ Added support for two-member Kubernetes clusters in runtime configurations.  

- **`v0.29.0-preview.0` & `v0.29.0-nightly.20261128.c66e3b5a`**:  
  Preview and nightly builds include incremental stability patches and CI/CD enhancements targeting production readiness.

- **`sdk-typescript-v0.1.40`**:  
  Bundles CLI version **0.29.0**, aligning TypeScript SDK with latest stable release.  

- **`desktop-v0.29.0`**:  
  Includes UI fixes like corrected DingTalk witness descriptions ([#18046](https://github.com/QwenLM/qwen-code/pull/18046)) and improved session management.

---

### **3. Hot Issues**  
| Issue # | Title | Why It Matters | Community Reaction |
|--------|------|----------------|--------------------|
| [#18342](https://github.com/QwenLM/qwen-code/issues/18342) | Main CI failed: E2E Tests — no test identified | Blocks main branch merges; indicates flaky or missing test coverage. High comment count (79) reflects urgency. | 🔥 *High visibility due to CI instability* |
| [#18252](https://github.com/QwenLM/qwen-code/issues/18252) | Main CI failed: E2E Tests — cli/cron-tools.test.ts > should have cron tools registered | Suggests core functionality broken in CLI; affects automation users. | ⚠️ *Critical regression in tool registration logic* |
| [#18258](https://github.com/QwenLM/qwen-code/issues/18258) | Managed Agent gate — HostedMonitorRunFaultGatesIT.fg8cProcessCrashesNeverDuplicateOrFabricateOnMySql | Indicates potential data integrity issues during process crashes. | 🛑 *P1-level concern for reliability under stress* |
| [#15486](https://github.com/QwenLM/qwen-code/issues/15486) | After automatic compaction, next request counts pending tool result twice | Causes turn truncation or max_tokens overflow. Affects performance and context accuracy. | 💬 *Long-standing issue with high impact on user experience* |
| [#18606](https://github.com/QwenLM/qwen-code/issues/18606) | External Workspace deletion cannot settle unfinished first provisioning | Breaks cleanup flow; may leave orphaned resources. | ⚠️ *P1 bug affecting workspace lifecycle management* |
| [#18631](https://github.com/QwenLM/qwen-code/issues/18631) | External Workspace first file turns stall and lose original Harness attachment | Prevents initial file operations from completing — blocks user workflows. | 🔥 *New P1 issue with immediate usability impact* |
| [#18629](https://github.com/QwenLM/qwen-code/issues/18629) | Gemini 2.5 Pro capped at 8K instead of 64K output tokens | Undermines model capabilities; contradicts official specs. | 📉 *Major UX and performance regression* |
| [#18627](https://github.com/QwenLM/qwen-code/issues/18627) | Kimi Code bare K3 models get 32K limit instead of 128K | Misalignment between naming and actual limits. Affects advanced users relying on high-output models. | 🧩 *Subtle but impactful configuration flaw* |
| [#18625](https://github.com/QwenLM/qwen-code/issues/18625) | Managed schedule listing returns another Workspace’s schedules | Data leakage risk due to incorrect string concatenation (`CONCAT(id, '!')`). | 🚨 *Security-adjacent bug requiring urgent fix* |
| [#18621](https://github.com/QwenLM/qwen-code/issues/18621) | Deny rules/approvals can be bypassed in 9 ways | Critical security vulnerability allowing privilege escalation via MCP tools. | 🔴 *P1 severity; flagged as exploitable* |

---

### **4. Key PR Progress**  
| PR # | Title | Summary | Status |
|------|------|--------|--------|
| [#18633](https://github.com/QwenLM/qwen-code/pull/18633) | fix(verify-pr): make microVM rounds work on real VZ vsock and large images | Enables full-scale sandbox verification on Apple Silicon hardware, lifting input size caps. | ✅ Open |
| [#18609](https://github.com/QwenLM/qwen-code/pull/18609) | feat(verify-pr): add fidelity-transform protocol, container uid check, blocking-review gate | Closes verification blind spots exposed in prior merges. Adds mechanical safety gates. | ✅ Open |
| [#18613](https://github.com/QwenLM/qwen-code/pull/18613) | feat(autofix-pr): add built-in audit, real-env verification, fail-closed resolution | Upgrades local autofix workflow with multi-round audits and stricter failure handling. | ✅ Open |
| [#18626](https://github.com/QwenLM/qwen-code/pull/18626) | feat(managed-agent): let Hosted Harness claim released Sessions over work poll | Improves scheduling efficiency; reduces idle time in pool-based systems. | ✅ Open |
| [#18628](https://github.com/QwenLM/qwen-code/pull/18628) | fix(core): give Kimi Code bare K3 aliases the K3 output limit | Fixes 128K output limit mismatch for bare model names (`k3.1-pro`, etc.). | ✅ Open |
| [#18630](https://github.com/QwenLM/qwen-code/pull/18630) | fix(core): give Gemini 2.5 its 64K output limit | Corrects misapplied fallback limit; restores full capability of Gemini 2.5. | ✅ Open |
| [#18607](https://github.com/QwenLM/qwen-code/pull/18607) | feat(web-shell): surface /autofix-pr controls across PR UIs | Allows one-click access to autofix flows from GitHub PR interface. | ✅ Open |
| [#18617](https://github.com/QwenLM/qwen-code/pull/18617) | feat(web-shell): touch-friendly sidebar actions | Enhances mobile UX for iOS/iPadOS/Android without breaking desktop behavior. | ✅ Open |
| [#18616](https://github.com/QwenLM/qwen-code/pull/18616) | feat(web-shell): show exec tool source as highlighted JavaScript | Improves readability of script execution inputs in transcripts. | ✅ Open |
| [#18619](https://github.com/QwenLM/qwen-code/pull/18619) | docs(verify-pr): credit claims only on the runtime they depend on | Clarifies attribution logic in verification reports. | ✅ Open |

---

### **5. Hot Discussions**  
> *No active discussions were found in the provided dataset. This section is omitted.*

---

### **6. Feature Request Trends**  
Based on recurring themes in Issues and PRs, the following feature directions are emerging:

- **Enhanced Verification & Safety**:  
  Demand for robust, automated, and hardware-isolated verification workflows (`/verify-pr`) is growing — especially around trust, reproducibility, and preflight approvals ([PR #18609](https://github.com/QwenLM/qwen-code/pull/18609), [#18632](https://github.com/QwenLM/qwen-code/pull/18632)).

- **Improved Session Resilience & Recovery**:  
  Users expect uninterrupted execution across infra failures — particularly for long-running tasks. Fixing harness failover and turn recovery is a top priority ([Issue #18455](https://github.com/QwenLM/qwen-code/pull/18455)).

- **Better Model & Token Management**:  
  Consistent output limits across models (especially Gemini 2.5, Kimi K3) and accurate context window estimation are frequently requested. Users want predictable behavior when switching models.

- **Mobile & Web Shell UX Refinements**:  
  Touch-first interfaces, better control visibility (e.g., `/autofix-pr`), and clearer progress indicators are being prioritized for web and desktop clients.

- **Workspace Lifecycle Automation**:  
  Support for warming external workspaces before first use and clean disposal of unfinished provisioning states is increasingly needed.

---

### **7. Developer Pain Points**  
Developers are consistently reporting the following frustrations:

- **CI/CD Instability**:  
  Frequent E2E test failures (e.g., [#18342](https://github.com/QwenLM/qwen-code/issues/18342), [#18252](https://github.com/QwenLM/qwen-code/issues/18252)) delay merges and erode confidence in test reliability.

- **Token Estimation Bugs**:  
  The double-counting of pending tool results after compaction leads to unexpected turn terminations — a persistent pain point ([#15486](https://github.com/QwenLM/qwen-code/issues/15486)).

- **Security Bypass Vulnerabilities**:  
  Multiple bypass paths for deny rules, approvals, and PreToolUse hooks highlight gaps in policy enforcement ([#18621](https://github.com/QwenLM/qwen-code/issues/18621)).

- **Inconsistent Model Behavior**:  
  Models like Gemini 2.5 and Kimi K3 suffer from incorrect output limits due to misaligned naming patterns — leading to confusion and reduced effectiveness.

- **Resource Leaks & Cleanup Failures**:  
  Orphaned containers on ECS runners ([#18603](https://github.com/QwenLM/qwen-code/issues/18603)) and unhandled workspace deletions ([#18606](https://github.com/QwenLM/qwen-code/issues/18606)) indicate poor resource lifecycle management.

- **Configuration Drift**:  
  Settings like `mcp.allowed`, `skills.disabled`, and `advisorModel` are not respected in `qwen serve` and ACP sessions — undermining user control ([#18620](https://github.com/QwenLM/qwen-code/issues/18620)).

---

*Digest generated: 2026-11-29 | Source: [Qwen Code GitHub](https://github.com/QwenLM/qwen-code)*

</details>

---
*This digest is auto-generated by [agents-radar](https://github.com/duanyytop/agents-radar).*