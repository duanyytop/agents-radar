# AI 基础设施日报 2026-12-11

> 生成时间: 2026-12-11 11:45 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目 AI 基础设施生态报告 – 2026-12-11**

---

### **1. 生态概览**  
AI 推理与服务生态正迅速成熟为一个多层次、硬件感知的栈，专为智能体工作负载和生产级可靠性优化。**vLLM**、**SGLang** 和 **Unsloth** 等核心项目正在推动性能与可复现性的边界——尤其在 MoE、推测解码和跨后端支持方面；而 **LiteLLM** 与 **Ollama** 则作为关键集成层，实现模型无缝路由与开发者体验优化。批量无关推理、FP8 KV 缓存以及 Rust 原生前端的兴起，标志着向确定性、高吞吐智能体流水线的转变，同时对真实并发场景下的稳定性也日益重视。

---

### **2. 活跃度对比**

| 项目       | 开放问题 | 开放 PR | 发布状态        | 备注 |
|------------|----------|---------|------------------|------|
| **vLLM**   | 78       | 45      | 稳定版（无新版本） | 高度关注可复现性与 MoE 正确性 |
| **SGLang** | 93       | 62      | 稳定版（可选功能） | 持续存在 CI 不稳定；CUDA 核心转储积压 |
| **llama.cpp** | 104    | 58      | 开发构建补丁中     | Vulkan/Adreno 问题主导；Apple Silicon 优势显现 |
| **Ollama** | 65       | 39      | 补丁版本待发布     | VRAM 估算修复即将上线；macOS 应用问题 |
| **LiteLLM** | 52      | 41      | LTS v1.108.30 已发布 | 安全补丁至关重要；流式处理修复已上线 |
| **Unsloth** | 87      | 33      | Beta v0.1.932 已发布 | 性能提升明显，但存在稳定性退化 |

> 🔍 *洞察*：**SGLang** 在活跃度上领先，反映出其激进的优化策略；尽管存在显著稳定性问题，**Unsloth** 仍凭借近期的 Beta 版本展现出强劲势头。

---

### **3. 模型支持竞赛**

| 新模型 / 架构               | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4 系列**             | ✅（思维控制） | ✅（OpenAI 兼容） | ✅（FP8 KV 缓存） | ✅（`draft_ngram`） | ❌ | ✅（GGUF 加载） |
| **Inkling 2**              | ✅（XPU，视觉，文本） | ✅（LoRA，DSpark） | ✅（DSpark） | ✅（小版本） | ❌ | ✅（图像/视频生成） |
| **Qwen3.8-Flash-Next（MoE）** | ✅（ROCm/GFX950） | ✅（稀疏注意力） | ❌ | ❌ | ❌ | ✅（推测解码） |
| **Kanana-2-v-decide-3b**    | ✅（结构化决策） | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Gemma 4 e2b（音频）**     | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **Zoom 语音代理（实时）**   | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| **Ukiyo GPU 租赁目录**      | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |

> 🏆 **胜出者**：**SGLang** 与 **vLLM** 在前沿模型支持上领先，尤其在 Qwen 系列与多模态推理方面表现突出。**Unsloth** 在特定的 GGUF/量化部署领域表现出色，而 **Ollama** 在用户友好性方面胜出（如 `draft_ngram`、桌面 UI）。

---

### **4. 性能前沿**

| 优化重点                 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **KV 缓存效率**          | ✅ FP8 e4m3，张量级缩放 | ❌ | ✅ FP8，填充优化 | ✅ `f16` + `fit free-VRAM` | ❌ | ❌ |
| **批量无关推理**         | ✅（FlashInfer + `VLLM_BATCH_INVARIANT=1`） | ❌ | ❌ | ❌ | ❌ | ❌ |
| **推测解码**             | ✅ MoE 分阶段，NGRAM | ✅ KDA ReplaySSM，NGram | ✅ MTP 草稿 | ✅ `draft_ngram` | ✅ Web 搜索保留 | ✅ 自动调优草稿 |
| **MoE 优化**             | ✅ ROCm 预填充分阶段，内核融合 | ✅ Gluon 稀疏注意力 | ✅ 融合专家内核 | ✅ 草稿 n-gram | ❌ | ✅ Qwen4 速度提升 |
| **分布式服务**           | ✅ NixlConnector（解耦） | ❌ | ❌ | ❌ | ✅ 多组路由 | ❌ |
| **内核级调优**           | ✅ FlashInfer，MXMOE gemm1 | ✅ FlashInfer，CuTe MLIR | ✅ Vulkan/Metal 融合 | ✅ 融合 Metal 内核 | ✅ 流式成本精度 | ✅ AMD 图像管线 |

> 🔥 **前沿领导者**：  
> - **vLLM** 在 **批量无关可复现性** 与 **MoE 内核正确性** 方面占据主导地位——这对强化学习与智能体训练至关重要。  
> - **SGLang** 在 **Blackwell/ROCm 内核创新**（如 KDA ReplaySSM、DP-attention 广播）方面领先。  
> - **Unsloth** 通过推测解码调优，在各平台实现了 **行业顶尖的推理加速（约 2 倍）**。

---

### **5. 层级定位**

| 项目       | 主要层级               | 角色摘要 |
|------------|------------------------|----------|
| **vLLM**   | **服务引擎**           | 高性能、底层推理引擎，深度集成后端（GPU/CPU/XPU/ROCm），适用于可扩展、可复现的部署场景。 |
| **SGLang** | **服务引擎 / 运行时**  | 面向内核级优化（FlashInfer、稀疏注意力）的下一代推理运行时，聚焦 H100/B100+ 及 ROCm 后端。 |
| **llama.cpp** | **本地运行时 / 嵌入式** | 与 CPU/GPU 无关的本地推理引擎，具备强大的移动/嵌入式支持（Vulkan, Metal, SYCL），适合边缘与离线使用。 |
| **Ollama** | **网关 / 开发者体验**  | 用户友好的网关，提供 CLI/UI、模型目录与智能体定制功能——连接模型与应用。优先考虑易用性而非原始性能。 |
| **LiteLLM** | **LLM 网关 / 路由**    | 通用 API 网关，支持多提供商路由、成本追踪与工具执行——是大规模智能体编排的关键。 |
| **Unsloth** | **智能体工作室 / 运行时** | 支持实时遥测、角色系统与远程连接的端到端智能体开发平台——正演变为分布式 AI 工作空间。 |

> 🧩 **战略洞察**：尽管 vLLM 与 SGLang 在原始推理效率上激烈竞争，**Ollama 与 LiteLLM** 在 **应用层** 占据主导地位，为开发者抽象复杂性。**Unsloth** 正模糊运行时与工作室的界限，定位为端到端智能体平台。

---

### **6. 趋势信号与开发者指南**

#### **今日活跃度揭示的新兴趋势**
1. **可复现性不可妥协**：批量无关推理（`VLLM_BATCH_INVARIANT=1`）、确定性采样（`reproducible=True`）以及 MoE 正确性已成为强化学习与智能体工作流的核心。
2. **MoE 已非实验性**：针对 MoE 分阶段、融合内核与内存压缩的优化已广泛普及——表明其已具备生产就绪能力。
3. **FP8 与混合精度成标准**：FP8 KV 缓存（vLLM, llama.cpp）与张量级缩放被采纳，以在不牺牲吞吐的前提下降低内存占用。
4. **推测解码日趋成熟**：从草稿模型到 `draft_ngram` 与自动调优，推测机制已无需专用草稿模型即可轻松使用。
5. **稳定性 > 速度**：尽管性能飞跃，但**关键回归缺陷**（CUDA 核心转储、静默数据丢失、内存泄漏）凸显出**生产就绪性仍在验证中**。

#### **应用开发者应关注事项**
- ✅ **使用 `VLLM_BATCH_INVARIANT=1` + `SamplingParams(reproducible=True)`** 以确保强化学习/智能体的一致性。
- ✅ **避免在 SGLang 与 unsloth 中使用 `main` 分支**，直至关键漏洞（如 #26340, #22180）修复。
- ✅ **若使用 LiteLLM 代理，立即修补 `orjson`**（存在 CVE 风险）。
- ✅ **部署前测试特定 GPU 行为**（Adreno, Vega, Strix Halo）。
- ✅ **利用 Ollama 的 `draft_ngram` 与自定义指令** 实现低成本、智能体就绪的推理。
- ✅ **关注 VRAM 估算修复**（Ollama #20061, vLLM），避免不必要的 CPU 下载。

> 🚀 **最终结论**：基础设施栈不再仅关乎速度——更关乎**可预测性、正确性与开发者效率**。根据**工作负载类型**选择工具：  
> - **强化学习/智能体**：vLLM（可复现性）或 SGLang（内核创新）  
> - **边缘/移动端**：llama.cpp（Vulkan/Metal）  
> - **智能体应用**：Ollama + LiteLLM（用户体验 + 路由）  
> - **工作室环境**：Unsloth（实时遥测、角色系统）  

*报告生成时间：2026-12-11 | 供技术决策者与基础设施工程师参考*

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-11**

---

### **1. 今日亮点**  
vLLM 项目持续加速多后端与多模型支持，重点推进 **Qwen3.8-Flash-Next 在 ROCm/AMD 平台上的性能优化** 以及 **Rust 前端功能对齐**。核心关注点为 **批处理无关推理（batch-invariant inference）** 与 **可复现性（reproducibility）**，由强化学习（RL）和智能体（agentic）工作负载需求驱动。关键稳定性修复已落地：Intel XPU、NixlConnector 的 GPU 内存泄漏问题，以及 MoE 内核正确性。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告新版本发布或破坏性变更。*

---

### **3. 新模型与硬件支持**  
- **Qwen3.8-Flash-Next (gfx950 / MI355X)**：AMD 特定性能优化路线图（#59575）已启动；目标支持 MXFP4 MoE 与 GatedDeltaNet 变体。
- **Inkling 2**：通过 PR #71263 完全支持 Intel XPU（`--xpu`），涵盖 DSpark、视觉与文本模型。
- **Kanana-2-v-decide-3b**：通过 PR #68878 添加为结构化决策模型。
- **Cosmos3-Edge**：多模态推理中新增编码器 CUDA Graph 支持（PR #72672）。
- **NixlConnector**：在解耦部署场景下，针对 MNNVL（GB200 NVL72）增强 GPU 内存管理（PR #73115）。

---

### **4. 性能与优化**  
- **批处理无关推理**：FlashInfer 现在在 `VLLM_BATCH_INVARIANT=1` 下支持 `bf16` MoE 内核（PR #73632），对强化学习训练对齐至关重要。
- **MoE 优化**：基于 ROCm 的预填充阶段 MoE 阶段化（PR #73638）通过将第一阶段卸载至 AITER 的 MXMOE gemm1 并在第二阶段排序行，显著提升效率。
- **内存效率**：Inkling 2 当前仅缓存可读的卷积历史至 KV Cache —— 在 16,384 个 token 时，保留块数从 4,098 降至 9（PR #69444）。
- **MLP 优化**：提前释放 `gate_up` 张量以降低峰值内存占用（PR #72312）。
- **KV Cache**：Inkling 在 SM100 上引入 FP8 e4m3 支持（PR #54705），并支持每张量比例缩放。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复 PR |
|------|----------|--------|--------|
| Qwen3.8-Flash-Next 在 `indexer_budget` 附近出现非确定性贪婪解码（#54521） | 高 | 开放 | 无 |
| GLM-5.3-Flash 在累积推理后长期解码性能退化（#56868） | 高 | 开放 | 无 |
| Rust 前端缺失功能对齐（如工具调用、采样）（#44280） | 中 | 开放 | 无 |
| NixlConnector 前填充阶段 GPU 内存泄漏（CUDA IPC）导致引擎重启失败（#73115） | 严重 | 开放 | PR #73115（待评审） |
| Intel XPU：Qwen3.6-35B-A3B 在推测解码时崩溃（#52262） | 高 | 开放 | PR #71263（部分修复） |
| XPU 上无符号 KV 校验和层地址溢出（#73558） | 高 | 开放 | PR #73558（已提交修复） |

> *注：多个回归影响可复现性与状态化推理——对智能体与强化学习工作负载构成关键关切。*

---

### **6. 对应用开发者的启示**  
- **对于智能体系统**：优先使用 `SamplingParams(reproducible=True)`（#70917）及会话感知的 KV 提示（#52113），确保跨运行结果确定性。
- **对于强化学习流水线**：结合 FlashInfer 支持的 MoE 模型使用 `VLLM_BATCH_INVARIANT=1`（PR #73632），实现与训练器输出逐比特匹配。
- **对于多 GPU 部署**：监控 `NixlConnector` 内存泄漏问题（#73115），避免在前填充任务失败后重用 GPU。
- **对于跨平台应用**：利用日益完善的 Intel XPU 与 AMD ROCm 支持（Inkling 2、Qwen3.8-Flash-Next），但需注意实验状态——通过 CI 验证准确性（#66699）。
- **对于高吞吐推理**：启用 `--pure-prefill-steps`（PR #71369）以减少混合预填充/解码步骤中的实际耗时。

👉 *敬请期待 Rust 前端默认上线（PR #68784）及即将发布的 vLLM 0.35+ 中完整批处理无关支持。*  
🔗 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [Pull Requests](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-11**

---

### **1. 今日亮点**  
SGLang 项目持续推进 Blackwell（SM103/SM90）和 AMD ROCm 后端的性能优化，多个 PR 已集成 FlashInfer 内核，支持推测解码、稀疏注意力及密集 GEMM。CUDA 核心转储问题（#26340）和不稳定的 CI 基础设施（#42752）仍处于活跃状态，表明核心运行时在高负载场景下正经历持续的压力测试。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何内容。*  
无新版本发布，亦无破坏性 API/配置变更。`main` 分支对生产环境仍保持稳定，但若干实验性功能已通过可选标志启用（如 `--enable-prefill-cp`、`--speculative-algorithm NGRAM`）。

---

### **3. 新模型与硬件支持**  
- **Qwen4 系列**：现已完整支持 OpenAI 兼容性，包括思维控制参数、工具调用错误处理，以及通过 #55683 实现的多模态请求路由。  
- **AMD ROCm (gfx950/gfx1250)**：QSA 稀疏注意力现通过 gfx950 上的 Gluon 内核提供（#56557），VDN-H3 扩散内核已在 ROCm 上启用（#56380）。  
- **Intel XPU (Arc Pro B60)**：LoRA 支持已修复启动选项与依赖解析问题（#57278）。  
- **Apple Silicon**：通过 #55916 持续进行性能分析与构建优化，但全量推理支持仍有限。

> 🔗 [PR #55683](https://github.com/sgl-project/sglang/pull/55683) | [PR #56557](https://github.com/sgl-project/sglang/pull/56557) | [PR #57278](https://github.com/sgl-project/sglang/pull/57278)

---

### **4. 性能与优化**  
- **Blackwell (SM103)**：  
  - 为推测解码新增 KDA ReplaySSM 状态折叠与 NextN draft-extend 行选择连接 — **仅限启用**，暂无基准数据。  
  - EAGLE 链 top-p 采样现使用 FlashInfer 集群采样（**#57275**），降低每行验证开销。  
- **Hopper (SM90)**：  
  - BF16 TileLang 预填充优化为使用四组线程块（warps）而非两组，在更大预填充规模下提升 CTA 居留率（**#57164**）。  
  - Hopper 注意力受活跃 KPool 通道数限制，减少无效计算（**#56644**）。  
- **AMD ROCm (gfx950)**：  
  - 滑动窗口预填充层现运行于 FlyDSL extend 内核 — **较 Gluon 基线快 1.4–1.6 倍**。  
  - QSA 稀疏注意力已卸载至 Gluon 内核 — **较 Triton 回退方案快 1.4 至 2.75 倍**。  
- **通用优化**：DP-注意力集体通信（all-gather/reduce-scatter）现使用 FlashInfer NVSwitch 多播路径 — 在多 GPU 系统中显著降低关键路径延迟（**#57274**）。

> 🔗 [PR #57275](https://github.com/sgl-project/sglang/pull/57275) | [PR #57164](https://github.com/sgl-project/sglang/pull/57164) | [PR #56644](https://github.com/sgl-project/sglang/pull/56644) | [PR #56557](https://github.com/sgl-project/sglang/pull/56557)

---

### **5. 稳定性与回归问题**  
- **高严重性**：  
  - **CUDA 核心转储追踪器 (#26340)**：432 条评论；来自 CI 运行的自动收集。影响多种 GPU 型号；根本原因未知。尚未提交修复 PR。  
  - **Qwen4 在 H200 上使用融合 hc_mix 时贪婪输出偏差 (#56486)**：相同请求产生不同输出 — **关键正确性缺陷**。已在空闲 H200 上复现；修复待处理。  
- **中等严重性**：  
  - **Qwen4VLProcessor 静默丢弃音频输入 (#55761)**：即使发送音频也忽略 — 返回 HTTP 200，无错误提示。  
  - **调度器在启用 echo+logprobs 批次处理日志概率时崩溃 (#57059)**：在繁忙的分块预填充上下文中触发断言失败。  
  - **A100 (SM80) 上使用 Qwen4-35B-A3B 时 FlashAttention CuTe MLIR crd2idx 错误 (#56968)**：因 MLIR 索引错位导致稀疏注意力阶段失败。  

> 🔗 [Issue #26340](https://github.com/sgl-project/sglang/issues/26340) | [Issue #56486](https://github.com/sgl-project/sglang/issues/56486) | [Issue #57059](https://github.com/sgl-project/sglang/issues/57059)

---

### **6. 对应用开发者的启示**  
- **谨慎使用 Qwen4 模型** — 若需确定性输出，请避免在 H200 上使用 `greedy` 模式。可临时采用 `temperature=0.0` + `top_p=1.0` 作为替代方案，直至 #56486 修复。  
- **有选择地启用 FlashInfer 优化项**（如 `--enable-flashinfer`），以在 SM103/SM90 及 gfx950 上获得最佳性能，但需监控潜在回归。  
- **避免向不支持音频输入的多模态模型发送音频** — 会静默丢失数据（#55761）；请尽早验证请求结构。  
- **CI 不稳定性 (#42752)** 提示夜间构建可能不可靠 — 生产部署建议使用固定版本镜像（如 `lmsysorg/sglang:qwen4`）。  
- 需动态更新模型的代理类应用，可关注 #55337（实时代码交换）—— 虽仍为实验性，但对快速迭代极具潜力。

> 📌 **推荐**：关注上述链接中的 PR 以获取补丁信息。在关键任务中避免使用 `main`，直到主要问题修复完毕。

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 消息简报 – 2026-12-11**

---

### **1. 今日亮点**  
最新更新聚焦于 Vulkan 后端的稳定性与性能，尤其针对 Adreno 与 RDNA3 GPU，修复了整数点积错误及长提示下的内存损坏问题。MoE 优化取得显著进展，包括融合专家内核以及在 Apple Silicon 上减少 CPU 到 GPU 的数据传输；新增对 Qwen4-35B-A3B 的 FP8 KV 缓存支持，使推理更加高效。

---

### **2. 发布与破坏性变更**  
- **vulkan**：在不支持 `fp16` 的设备上添加 `LIGHTNING_INDEXER` 支持，包含精确共享内存计算 ([#33937](https://github.com/ggml-org/llama.cpp/pull/33937))。  
- **rpc**：通过避免评估客户端函数指针，修复服务端 `supports_op` 调用错误的问题 ([#34302](https://github.com/ggml-org/llama.cpp/pull/34302))。  
- **macOS**：从发布流程中移除 Intel x64 CPU 构建 ([#34402](https://github.com/ggml-org/llama.cpp/pull/34402)) — 未来构建将仅针对 Apple Silicon (arm64)。

---

### **3. 新模型与硬件支持**  
- **模型**：  
  - 通过 `--kv-cache-fp8` 添加对 **Qwen4-35B-A3B (qwen4exp)** 的支持，启用 FP8 KV 缓存 ([#33912](https://github.com/ggml-org/llama.cpp/pull/33912))。  
  - 为 DeepSeek41 提示处理新增 **DSpark 模型**支持 ([#33578](https://github.com/ggml-org/llama.cpp/pull/33578))。  
  - 新增 **Bilge-9B-base** 预分词器（土耳其语/英语 BPE 模型）([#34397](https://github.com/ggml-org/llama.cpp/pull/34397))。  
- **硬件/后端**：  
  - **XDNA** 后端功能请求已开启 ([#21725](https://github.com/ggml-org/llama.cpp/issues/21725)) — 社区关注度高（43 条评论）。  
  - **SYCL**：改进对 Intel Arc Pro B60/B70 的支持，提升 MoE 处理能力 ([#31510](https://github.com/ggml-org/llama.cpp/issues/31510), [#33634](https://github.com/ggml-org/llama.cpp/issues/33634))。  
  - **Metal**：修复批量处理 >24 个 token 时 `granite-4.0-1b` 出现垃圾输出（`@@@@`）的问题 ([#33854](https://github.com/ggml-org/llama.cpp/issues/33854))。

---

### **4. 性能与优化**  
- **Apple Silicon (M1/M2/M3)**：  
  - 通过消除统一内存上的冗余 blit 复制，将 MoE 卸载延迟降低高达 **2 倍** ([#34165](https://github.com/ggml-org/llama.cpp/pull/34165))。  
  - 通过填充词汇表优化，每解码步骤节省 **~1.5GB 缓冲空间**，适用于 Inkling 2 ([#34150](https://github.com/ggml-org/llama.cpp/pull/34150))。  
- **Vulkan/RDNa3**：  
  - 提议融合 **超连接混合 + delta-net prologue**，预计实现约 **16%** 的解码速度提升 ([#34187](https://github.com/ggml-org/llama.cpp/issues/34187))。  
- **CUDA/SYCL**：  
  - 优化 MTP 草稿上下文：现在与目标上下文共享计算缓冲区，降低分配开销 ([#34202](https://github.com/ggml-org/llama.cpp/pull/34202))。  
  - SYCL 已移植 Inkling 2 的融合逻辑（短卷积、深度混合、循环控制器），确保跨后端性能一致 ([#34401](https://github.com/ggml-org/llama.cpp/pull/34401))。  
- **通用优化**：  
  - CUDA 现在对小规模 F32 矩阵（<4 列）使用 MMVF，提升 Ampere+ GPU 的吞吐量 ([#34348](https://github.com/ggml-org/llama.cpp/pull/34348))。

---

### **5. 稳定性与回归问题**  
- **严重级**：  
  - **Vulkan**：Adreno 6xx（Turnip 驱动）上整数点积导致无声数据损坏 —— 已通过禁用此类设备上的该功能修复 ([#33922](https://github.com/ggml-org/llama.cpp/pull/33922))。  
  - **Vulkan**：GFX906（Vega 20）对 IQ4_XS MUL_MAT_ID 返回半值输出，因整数点积缺陷所致 —— 已报告但尚未修复 ([#34142](https://github.com/ggml-org/llama.cpp/issues/34142))。  
- **高严重级**：  
  - **CUDA**：使用 Qwen4-35B-A3B 并启用 `-fa` 时，预填充阶段出现非法内存访问 ([#33871](https://github.com/ggml-org/llama.cpp/issues/33871))，也影响 draft-mtp 深度 ≥2 的情况 ([#33673](https://github.com/ggml-org/llama.cpp/issues/33673))。  
  - **SYCL**：oneAPI 图像上 `LIGHTNING_INDEXER` 对 q4_0/q4_1/q5_1 K 返回 NaN/inf ([#33634](https://github.com/ggml-org/llama.cpp/issues/33634))。  
- **中等严重级**：  
  - **RPC**：解码图中跳过 `SUPPORTS_OP`，导致每次提示长度变化引发约 30 次阻塞往返通信 ([#34266](https://github.com/ggml-org/llama.cpp/issues/34266))。  
  - **HIP**：除非 `gqa_ratio >= 2`，否则 MMA_F16 flash attention 会失败，阻止使用矩阵核心进行 MHA ([#33761](https://github.com/ggml-org/llama.cpp/issues/33761))。

---

### **6. 对应用开发者的启示**  
- **在移动或嵌入式设备（Adreno）部署时**：避免在 Turnip 驱动上使用 `integer_dot_product` —— 应依赖 float 路径；注意 Vulkan 后端中的设备特有异常。  
- **使用 MoE 模型时**：在 Apple Silicon 上利用 `--moe-cache-mib` 实现更快的卸载；对于更大模型，可考虑通过 `llama_moe_cache` PR ([#33248](https://github.com/ggml-org/llama.cpp/pull/33248)) 使用磁盘回退的主机缓存。  
- **高吞吐推理场景**：在 CPU/CUDA 上使用 Mamba-2 时启用 `--use-replaysm` 以减少递归状态写入；对 Qwen4-35B-A3B 启用 `--kv-cache-fp8` 可节省内存并提升吞吐。  
- **规避回归问题**：若需 `parallel_tool_calls`，请勿在 Kimi-K3 上使用 `--reasoning-format none` —— 修复待发布 ([#34400](https://github.com/ggml-org/llama.cpp/pull/34400))。  
- **面向未来**：关注 XDNA 后端开发 ([#21725](https://github.com/ggml-org/llama.cpp/issues/21725))，为低功耗边缘 AI 部署做好准备。

> ✅ **推荐操作**：升级至最新 dev 构建版本（b13171+），以获取 Vulkan 稳定性补丁和 MoE 优化。在负载下测试特定 GPU 行为（尤其是 Adreno、Vega 与 AMD RX 580）。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-11**

---

### **1. 今日亮点**  
Ollama 生态系统持续成熟，针对 macOS 应用启动及模型目录挂载的关键稳定性修复已解决长期存在的问题（#20378, #20379）。在 MLX 后端（Apple Silicon）方面，性能优化逐步显现，包括更优的 KV 缓存处理和推测解码支持；桌面应用新增自定义指令功能，进一步增强代理的可定制性。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告新发布或破坏性变更。*  
但多项 PR 涉及配置行为调整，可能影响用户工作流：  
- `OLLAMA_KV_CACHE_TYPE` 现已在 MLX 运行器上正确生效（#19857）——此变更预计包含于即将发布的 v0.40.22+ 版本中。  
- `/api/status` 即将通过 PR #20374 暴露有效运行时设置（如 `OLLAMA_NUM_PARALLEL`），提升可观测性。

---

### **3. 新模型与硬件支持**  
- ✅ **Inkling 2 Small** 通过 PR #20371 加入 — 支持 Inkling2ForConditionalGeneration 较小变体（48 层，无循环）。  
- ✅ **Qwen4:35b-a3b** 现可通过 `draft_ngram=true` 参数启用草稿 n-gram 推测解码（PR #20375）。  
- ✅ **Gemma 4 e2b 音频能力** 已完成文档说明并附完整 API 示例（PR #20369）。  
- 🚧 **Windows + ROCm (gfx1151)**：在高上下文长度（>128k）下启用推测解码时出现 GPU 停顿/TDR/BSOD 报错；正在积极调查中（#20292）。

---

### **4. 性能与优化**  
- ⚡ **MLX 后端**：  
  - PR #20343、#20339、#20342 引入 Qwen4/3.8 Flash Next 的融合 Metal 内核，降低启动开销并提升解码效率。  
  - PLE 行预加载将主机 I/O 从 MLX 线程卸载，支持在超大上下文上实现可扩展注意力计算。  
- 📉 **显存估算修复**：  
  PR #20061 修正了混合模型（Qwen3.5/3.8）的显存过度预测问题，使误触发 CPU 降载的情况减少高达 4–8 倍。  
- 🔍 **推测解码**：  
  `draft_ngram` 选项可在无需草稿模型或 MTP 张量的情况下启用 n-gram 推测，显著提升灵活性（PR #20375）。  
- 💾 **存储效率**：  
  PR #20364 实现本地 blob 导入的写时复制重链接（copy-on-write reflinks），在共享存储环境下使 `ollama create` 操作的 SSD 使用量减少约 50%。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 备注 |
|------|----------|--------|-------|
| #20347 [bug] qwen3.8 超时，JSON 响应体被截断 | 高 | 已关闭 | 可能由内部流缓冲区管理不当导致。 |
| #20357 [bug] Codex 压缩失败，重试后返回 HTTP 500 | 中 | 开放 | 模型完成但重试后发生内部状态损坏。 |
| #19463 [bug] 显存预测错误地将 KV 缓存计数高估 4–8 倍 | 高 | 开放 | 即使模型实际可放入显存，仍会引发不必要的 CPU 降载。修复补丁：#20061 |
| #20353 [bug] qwen2.5vl:7b 失败：未知架构 'qwen25vl' | 严重 | 开放 | 打破视觉语言推理；需修复模型名称。 |
| #20129 [bug] embeddinggemma 无法加载（314 vs 316 个张量） | 中 | 已关闭 | v0.40.19 版本引入的回归；建议回滚至 v0.40.13。 |

> 🔗 [问题 #20353](https://github.com/ollama/ollama/issues/20353) — 模型注册表与代码库之间存在命名不一致。

---

### **6. 对应用开发者的启示**  
- **使用 `draft_ngram true`** 可在 Qwen4/3.8 上实现无需草稿模型的快速推测解码——特别适合对成本敏感的推理场景。  
- **在 v0.40.22+ 之前避免使用 `OLLAMA_KV_CACHE_TYPE`** on MLX — 当前该参数被忽略，不会缓解 Apple Silicon 上的内存压力。  
- **UI 中的自定义指令（PR #20373）** 允许你直接在代理行为中嵌入系统提示，无需每次请求都修改。  
- **若使用 SMB 登录项，请注意 macOS 应用冻结风险** — 请谨慎使用 `OLLAMA_MODELS` 路径，避免延迟挂载卷。  
- **确保模型名称完全匹配** — `qwen2.5vl` → `qwen25vl` 是已知的静默失败来源；请通过 `ollama list` 验证标签。  

> 🛠️ *实用技巧*：对于大上下文应用，仅在确认 `PredictServerVRAM` 估算准确后（#20061 修复待定），方可组合使用 `draft_ngram`、`--fit free-VRAM=1024` 与 `OLLAMA_KV_CACHE_TYPE=f16`。

---  
*摘要生成时间：2026-12-11 | 来源：[github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 消息简报 – 2026-12-11**

---

### **1. 今日亮点**  
LiteLLM 生态系统持续成熟，关键修复涵盖流式传输可靠性、计费准确性以及模型路由鲁棒性。主要更新包括：修复影响代理的 `orjson` 安全漏洞（`#57805`），解决 Bedrock 响应 API 中网页搜索丢失问题（`#58002`, `#57358`），并增强对多组模型路由的支持（`#57731`）。这些改进显著提升了依赖精确工具执行与成本追踪的智能体系统的生产就绪能力。

---

### **2. 发布与破坏性变更**  
- **v1.108.30 (LTS)**：作为最新稳定 LTS 版本发布。建议用户使用 `ghcr.io/berriai/litellm:lts` 以确保始终运行在最安全、经过充分测试的补丁版本上。  
  🔗 [GitHub 发布页](https://github.com/BerriAI/litellm/releases/tag/v1.108.30)  
- **v1.115.0-dev.1**, **v1.114.0-rc.2**, **v1.113.2**：预发布版本，通过 GitHub OIDC 使用 Cosign 进行签名验证。开发者部署前需验证签名。  
  🔗 [验证指南](https://github.com/BerriAI/project-releaser/.github/workflows/release.yml)

> ✅ *建议*：生产环境请坚持使用 `lts` 标签，除非正在测试新功能。

---

### **3. 新模型与硬件支持**  
- **Zoom 语音智能体** 现可通过 `/v1/realtime` 接口支持（`#57994`），实现通过兼容 OpenAI 客户端的实时语音交互。  
  🔗 [PR #57994](https://github.com/BerriAI/litellm/pull/57994)  
- **Ukiyo GPU 租赁目录** 已作为 MCP 预设添加（`#58065`），使网关管理员可快速配置基于 GPU 的智能体工作负载。  
  🔗 [PR #58065](https://github.com/BerriAI/litellm/pull/58065)  
- **Soniox 实时语音识别（stt-rt-v5）** 作为功能请求加入（`#43677`）——待实现。  
  🔗 [问题 #43677](https://github.com/BerriAI/litellm/issues/43677)

---

### **4. 性能与优化**  
- **流式计费准确性**：修复确保即使在被护栏机制中途阻断的情况下，部分或中断的流也能正确计费上游服务使用量（`#56128`, `#57938`）。  
  🔗 [PR #56128](https://github.com/BerriAI/litellm/pull/56128)  
- **网页搜索保留**：Bedrock 响应中不再静默丢弃网页搜索工具（`#58002`, `#57358`），保障输出的可信性。  
  🔗 [PR #58002](https://github.com/BerriAI/litellm/pull/58002)  
- **内存与套接字安全性**：UVLoop 修复解决了 TLS 重置后套接字复用问题（`#57938`），降低重试过程中的连接冻结风险。  
  🔗 [PR #57938](https://github.com/BerriAI/litellm/pull/57938)

> 📊 *影响*：在高并发、长生命周期流和重试密集型负载下，稳定性显著提升。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 修复 PR | 链接 |
|--------|------|--------|--------|------|
| ⚠️ 高 | `orjson` 安全漏洞（3.10.6–3.13.0）影响代理额外组件 | 开放 | `#57805` | [问题 #57805](https://github.com/BerriAI/litellm/issues/57805) |
| ⚠️ 高 | Bedrock `/v1/messages` 在客户端断开后仍持续流式输出（`ANTHROPIC_MESSAGES_MAX_DETACHED_STREAM_DRAINS=0` 无效） | 开放 | N/A | [问题 #57987](https://github.com/BerriAI/litellm/issues/57987) |
| ⚠️ 高 | `hosted_vllm` 会丢弃提供方特定参数如 `top_k`、`chat_template_kwargs` | 已关闭 | `#48368` | [PR #48368](https://github.com/BerriAI/litellm/pull/48368) |
| ⚠️ 中 | `/v1/models` 未暴露推理元数据（如 `supports_reasoning` 等） | 开放 | N/A | [问题 #57933](https://github.com/BerriAI/litellm/issues/57933) |
| ⚠️ 中 | 工具调用参数在字符串中间截断导致解析错误 | 已修复 | `#58041` | [PR #58041](https://github.com/BerriAI/litellm/pull/58041) |

> 🔥 *重要提醒*：`orjson` 漏洞（`#57805`）影响所有安装了 `proxy` 额外组件的用户——立即升级或锁定至 `orjson<3.10.6`。

---

### **6. 对应用开发者的启示**  
- **智能体与工具**：利用 `#58002` 和 `#57358` 的修复，确保在 Bedrock 与 OpenAI 提供商之间，网页搜索与结构化输出得以保留——这对结果可解释性与安全性至关重要。  
- **成本追踪**：借助 `#56128` 与 `#57938`，即便客户端中途断连，您的计费系统也将准确反映上游实际消耗。  
- **路由灵活性**：`#57731` 允许模型归属多个路由组（如按成本+区域），简化部署管理且避免重复配置。  
- **安全性**：立即修补 `orjson`（`#57805`）——此为直接威胁代理完整性的风险。  
- **未来准备**：关注 `#57933` 与 `#57755`，它们将带来推理元数据暴露及 `require_approval` 处理支持——对高级智能体工作流至关重要。

> 💡 *行动项*：审计您的代理配置中是否包含 `orjson`，验证客户端断连情况下的流式行为，并考虑升级至 `v1.108.30-lts` 以获得生产级稳定性。

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-11**

---

### **1. 今日亮点**  
v0.1.932-beta 版本为 **Qwen4 模型** 带来显著性能提升，在 NVIDIA、AMD 以及 Apple Silicon 平台上均实现更快的推理速度——尤其在推测解码和长上下文 MoE 处理方面表现突出。新功能包括 **角色系统**、**远程 Unsloth 连接**、后台工具执行，以及在 AMD GPU 上的图像/视频生成能力改进。

---

### **2. 发布与破坏性变更**  
- **v0.1.932-beta**：今日发布，包含增强的 Qwen4 优化和新功能（详见 [发布说明](https://github.com/unslothai/unsloth/releases/tag/v0.1.932-beta)）。  
- **回归问题提醒**：`2026.12.5` 版本中存在一个缺陷，当加载使用 *自动上下文长度* 的模型时会导致内存估算错误，从而在“始终保留多个模型加载”设置下引发 UI 卸载问题 ([#22358](https://github.com/unslothai/unsloth/issues/22358))。此为已知回归问题，需回滚或打补丁修复。

---

### **3. 新模型与硬件支持**  
- **Qwen4-35B-A3B-GGUF:UD-Q4_K_XL** 现已在 Windows AMD 系统上成功加载，但间歇性的 CP932 编码错误仍未解决 ([#22399](https://github.com/unslothai/unsloth/issues/22399))。  
- **Snapdragon NPU 支持** 正由用户通过针对高通 HTP/AdrenoCL SDK 构建自定义 llama.cpp 实现探索 ([#21488](https://github.com/unslothai/unsloth/issues/21488))，目前尚无官方集成。  
- **ExLlamaV3 (tabbyapi) 引擎** 现已支持 EXL3 量化模型——尽管初始加载因兼容性问题失败 ([#22716](https://github.com/unslothai/unsloth/issues/22716))。

---

### **4. 性能与优化**  
- **Qwen4 推理加速**：在 NVIDIA、AMD 及 Mac 平台上，通过优化的推测解码与 MoE 内核改进，推理速度最高提升 **约 2 倍**；长提示处理在 MoE 模型上的速度显著加快。  
- **AMD 图像/视频生成**：自 v0.1.932-beta 以来，管道性能观察到明显提升。  
- **推测解码**：草稿参数的自动调优持续改善吞吐量；基准测试扫面功能正在开发中 ([#11808](https://github.com/unslothai/unsloth/pull/11808))。  
- **多 GPU 解码瓶颈**：在 Windows 上，多 GPU GGUF 解码仅能达到 **7–9 tok/s**，远低于预期的 90–110 tok/s，原因可能是 GPU P8 状态锁所致 ([#22281](https://github.com/unslothai/unsloth/issues/22281)) —— 很可能为驱动或电源管理问题。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 链接 |
|---------|------|--------|------|
| 严重 | Strix Halo (gfx1151) 在生成过程中因注入 `--spec-draft-type-k q8_0` 出现 `0xC0000005` 错误而崩溃 ([#22180](https://github.com/unslothai/unsloth/issues/22180)) | 已打开 | [问题 #22180](https://github.com/unslothai/unsloth/issues/22180) |
| 高 | Apple M1 上桌面启动时出现崩溃循环，发生在 MPS BF16 检测阶段 ([#22537](https://github.com/unslothai/unsloth/issues/22537)) | 已打开 | [问题 #22537](https://github.com/unslothai/unsloth/issues/22537) |
| 高 | Web 搜索虽已启用工具却静默失败；DuckDuckGo 请求缺少 `Accept` 头部 ([#16664](https://github.com/unslothai/unsloth/issues/16664)) | 已打开 | [问题 #16664](https://github.com/unslothai/unsloth/issues/16664) |
| 中 | `重新生成标题` 行为会复制部分消息内容 ([#22391](https://github.com/unslothai/unsloth/issues/22391)) | 已打开 | [问题 #22391](https://github.com/unslothai/unsloth/issues/22391) |
| 低 | 个性化 → 内存设置中云模型内存访问间歇性失败 ([#22670](https://github.com/unslothai/unsloth/issues/22670)) | 已打开 | [问题 #22670](https://github.com/unslothai/unsloth/issues/22670) |

> ✅ **修复进行中**：修复主机晋升竞争条件的 PR ([#22816](https://github.com/unslothai/unsloth/pull/22816), [#22813](https://github.com/unslothai/unsloth/pull/22813)) 和磁盘空间监控的 PR ([#22705](https://github.com/unslothai/unsloth/pull/22705)) 正在积极开发中。

---

### **6. 对应用开发者的影响**  
- **利用角色模式与语音功能**：借助新角色系统和语音支持 ([#22767](https://github.com/unslothai/unsloth/pull/22767), [#22784](https://github.com/unslothai/unsloth/pull/22784))，开发者可直接在工作室内构建更具人格化的智能体。  
- **监控实时活动**：新 `/monitor` 页面 ([#22788](https://github.com/unslothai/unsloth/pull/22788)) 支持实时硬件利用率与令牌吞吐量监控——对智能体编排及低延迟应用至关重要。  
- **注意上下文长度回归问题**：谨慎使用 `Auto` 上下文长度——在高负载下模型可能意外卸载；建议在修复上线前手动配置 `contextLength`。  
- **预期 GPU 特定问题**：Windows 上多 GPU 解码仍存在问题；生产环境建议在 Linux 上测试或采用单 GPU 工作流以确保稳定性。  
- **规划未来可扩展性**：向 **多用户中心**、**网格计算节点** 和 **项目沙盒化** ([#19842](https://github.com/unslothai/unsloth/issues/19842), [#20489](https://github.com/unslothai/unsloth/issues/20489)) 的路线图表明，Unsloth 正演变为分布式 AI 平台——非常适合企业级智能体部署。

---  
*摘要生成时间：2026-12-11 | 来源：[unslothai/unsloth GitHub](https://github.com/unslothai/unsloth)*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*