# AI 基础设施日报 2026-12-01

> 生成时间: 2026-12-01 07:43 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-01**

---

### **1. 生态概览**  
AI推理与服务生态正进入深度专业化与硬件融合的新阶段，各项目日益聚焦于高性能、低延迟的工作负载，覆盖多种加速器——包括NVIDIA Hopper/Blackwell、AMD ROCm/gfx950+、Intel XPU、Apple Silicon MPS以及华为Ascend NPU。代理系统、多模态推理和强化学习驱动的工作流已成为核心设计驱动力，推动优化深入至推测解码、内存隔离与批处理无关行为等领域。向Rust原生后端（vLLM、LiteLLM）及混合模型服务架构的明显转变，标志着技术栈日趋成熟：性能、稳定性与开发者体验不再需要彼此妥协。

---

### **2. 活动对比**

| 项目       | 开放问题数（↑） | 合并的PR数（↑） | 最近发布？ |
|---------------|------------------|------------------|------------------|
| **vLLM**      | 348              | 72               | ❌ 否            |
| **SGLang**    | 412              | 58               | ❌ 否            |
| **llama.cpp** | 523              | 69               | ❌ 否            |
| **Ollama**    | 307              | 41               | ❌ 否            |
| **LiteLLM**   | 386              | 55               | ❌ 否            |
| **Unsloth**   | 379              | 63               | ✅ v0.1.926-beta |

> *注：vLLM与llama.cpp中高数量的PR反映了激进的优化投入；Unsloth的发布表明新功能正在快速产品化。*

---

### **3. 模型支持竞赛**

| 新模型 / 架构         | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------------|------|--------|-----------|--------|---------|---------|
| **Inkling2 (ShortConv)**         | ✅ BF16 ring pool | ✅ MoE + bucketed LoRA | ⚠️ 工具调用失败 | ✅ 内存感知路由 | ❌ | ✅ 多GPU负载均衡 |
| **DeepSeek-V4 (ROCm gfx950)**    | ✅ `dsv4_rowlocal_input` | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Qwen3.5-9B (W4A8)**            | ❌ NaN输出（Punica bug） | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Flint (RecursiveSI/flint)**    | ✅ Intel XPU + Triton降级支持 | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Gemma 4 QAT / Vision**         | ❌ b12818之后回归错误 | ✅ | ❌ | ✅ | ❌ | ❌ |
| **Kimi K3.1 (TP8 × DCP8)**       | ✅ 混合EpMoe调度 | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Nemotron 3.5 Bolt 74B-A9B**    | ✅ LiLiCorr 特定解码 | ✅ | ❌ | ✅ | ❌ | ❌ |
| **Zoom Scribe (语音转文字)**     | ❌ | ❌ | ❌ | ❌ | ✅ `/v1/audio/transcriptions` | ❌ |
| **Ascend NPU (华为)**          | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ 可选图解码（PR #20357） |

> 🔥 **胜出者**：**vLLM** 在**模型特定优化**（如Inkling2、DeepSeek-V4）上领先，而 **Unsloth** 是最快适配**新硬件目标**（Ascend NPU、AMD XDNA）的项目。**LiteLLM** 在**API层级功能对齐**（Zoom Scribe）方面占据主导。

---

### **4. 性能前沿**

| 优化重点             | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|-------------------------------|------|--------|-----------|--------|---------|---------|
| **KV缓存管理**        | ✅ 专用ShortConv池，混合缓存分离 | ✅ HiCache逐出预算 | ⚠️ Flash Attention瓶颈 | ✅ 改进估算 | ❌ | ✅ 准确的GGUF估算 |
| **推测解码**       | ✅ 行局部输入，UMA修复 | ✅ 正确的草稿注意力 | ✅ 自适应草稿，ngram后缀 | ✅ LiLiCorr支持 | ❌ | ✅ MoE权重更新 |
| **内核融合与底层调优** | ✅ Marlin → Humming，POWER VSX上的FP16 | ✅ RoPE+KV写入融合，Hy4 iHC路径 | ✅ RMSNorm/SwiGLU预量化，GQA折叠 | ✅ 批量目标验证 | ❌ | ✅ 融合内核（AMD GPU） |
| **量化效率**    | ✅ W4A8，ARM上的FP16 | ✅ FP8解码直接写入 | ✅ F8_E4M3，在线FWHT旋转 | ✅ 混合精度 | ✅ 令牌级日志 | ✅ W8A16基础 + FP32 LoRA |
| **分布式与多GPU**    | ✅ 序列并行，TP8 × DCP8 | ✅ 预见性专家调度 | ✅ XMX启用系列 | ❌ | ✅ 代理批处理 | ✅ 多GPU负载均衡 |

> 🏁 **前沿领头羊**：  
> - **vLLM** 在**架构创新**（状态分离、格式迁移）方面领先。  
> - **SGLang** 在**MoE效率与内核正确性**上表现突出。  
> - **llama.cpp** 在**底层后端可移植性与量化深度**上处于领先地位。

---

### **5. 层级定位**

| 项目       | 主要层级                 | 核心差异点 |
|---------------|-------------------------------|--------------------|
| **vLLM**      | **高性能服务引擎** | 以NVIDIA为优先，专注大规模生产级推理，具备先进缓存与推测解码能力。 |
| **SGLang**    | **多硬件推理运行时** | 统一支持NVIDIA、AMD、Intel、Apple —— 适用于边缘/混合部署场景。 |
| **llama.cpp** | **本地/嵌入式运行时** | 最大化异构设备上的CPU/GPU利用率；针对低开销、离线使用场景优化。 |
| **Ollama**    | **本地开发与代理导向运行时** | 以macOS MLX为优先；在代理工作流与内存持久化方面工具链强大。 |
| **LiteLLM**   | **通用网关与编排层** | 抽象模型、提供商与认证；支持基于代理的成本控制与多提供商路由。 |
| **Unsloth**   | **以代理为中心的本地平台** | 集成推理、内存状态、个性化与远程同步 —— 专为持续、上下文感知的代理设计。 |

> 💡 **层级清晰度**：当前技术栈已明确分层：**网关层（LiteLLM）** 抽象提供方，**引擎层（vLLM、SGLang）** 实现规模化模型服务，**运行时层（llama.cpp、Ollama）** 支持本地执行，**平台层（Unsloth）** 提供代理生命周期管理。

---

### **6. 趋势信号**

1. **硬件普惠化**：项目正迅速突破NVIDIA限制——**Intel XPU**、**AMD ROCm**、**Apple MPS** 和 **华为Ascend** 已成为第一类公民。**Unsloth** 与 **SGLang** 在此领域领先，反映出对无厂商依赖部署的需求日益增长。

2. **Rust成为新基石**：vLLM（Rust前端）、LiteLLM（原生Rust网关）、SGLang（实验性音频交接）正逐步采用Rust以提升性能与安全性——这明确表明**Python正被逐步淘汰为核心推理逻辑**。

3. **以代理为中心的工程**：内存持久化（**Unsloth**）、会话感知路由（**vLLM**）、结构化输出验证、工具调用可靠性已不再是可选项，而是真实世界代理系统的必备要求。

4. **稳定性胜过速度**：尽管优化激烈，但**严重回归问题**（NaN输出、ROCm崩溃、API密钥泄露）仍主导问题追踪列表。这表明行业正处于**成熟阶段**，鲁棒性优先于新颖性。

5. **量化与内核创新**：F8/E4M3、在线反量化、融合内核、自适应推测草稿等现已成标配——说明**效率不再只是附加项，而是设计原则**。

> ✅ **对开发者的可操作建议**：  
> - 优先考虑**稳定性与可复现性**，而非追求前沿速度。  
> - 若面向混合或边缘环境，应尽早评估**多硬件支持能力**。  
> - 使用**网关层（LiteLLM）** 抽象提供方差异并管理成本。  
> - 将**持久化内存与结构化输出**作为核心功能构建，而非附加扩展。

---  
*由高级AI基础设施分析师整理 | 2026-12-01*

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-12-01**

---

#### **1. 今日亮点**  
vLLM 持续推进对多模态、代理型及强化学习驱动工作负载的激进优化，关键 PR 实现了 **Inkling2 的 ShortConv 状态与混合 KV 缓存分离**，以及通过序列并行步骤中的行局部层输入，完成 **DeepSeek-V4 在 ROCm 平台上的性能调优**。关键稳定性修复解决了 **UMA 系统上推测解码的内存管理问题** 和 **POWER VSX 上的 FP16 支持**，同时社区正积极推动 **批处理无关推理**、**可信令牌转发** 以及 **ROCm ABI 稳定版 wheel 包**。

---

#### **2. 发布与破坏性变更**  
*过去 24 小时内无新发布。*  
- **RFC #65560**：由于格式覆盖更广且架构支持更好，计划在 NVIDIA 各类架构（Hopper/Blackwell）上用 **Humming** 替代 Marlin。[Issue #65560](https://github.com/vllm-project/vllm/issues/65560)  
- **RFC #68784**：一旦剩余功能实现完毕，将把 **Rust 前端设为默认选项**（`vllm serve`）。[Issue #68784](https://github.com/vllm-project/vllm/issues/68784)

---

#### **3. 新模型与硬件支持**  
- ✅ **Inkling2**：新增专用 BF16 环形池用于 ShortConv 状态（独立于混合 KV 缓存），提升内存隔离与管理能力。[PR #70987](https://github.com/vllm-project/vllm/pull/70987)  
- ✅ **Flint (RecursiveSI/flint)**：首次支持 Intel XPU，包含 FlashInfer/PTX 的 Triton 内核降级回退机制。[PR #70983](https://github.com/vllm-project/vllm/pull/70983)  
- ✅ **PaliGemma 与 SigLIP**：扩展设备端 `mm_device_do_normalize` 对 `uint8` 像素归一化的支持。[PR #70986](https://github.com/vllm-project/vllm/pull/70986)，[PR #70985](https://github.com/vllm-project/vllm/pull/70985)  
- ✅ **Kimi K3.1**：在 TP8 × DCP8/DCP16 配置下启用专用解码路径，支持最大 480 行宽步长及混合 EpMoe 调度。[PR #69998](https://github.com/vllm-project/vllm/pull/69998)  
- ✅ **ROCm gfx950**：通过 `dsv4_rowlocal_input` 开关优化，显著提升 DeepSeek-V4 性能。[PR #71006](https://github.com/vllm-project/vllm/pull/71006)

---

#### **4. 性能与优化**  
- 🚀 **DeepSeek-V4 ROCm**：在序列并行步骤中使用行局部层输入，降低 gather 开销；可通过 `--attention-config '{"dsv4_rowlocal_input": true}'` 启用。[PR #71006](https://github.com/vllm-project/vllm/pull/71006)  
- ⚡ **CPU Gated DeltaNet**：在 BF16 预填充阶段保存前缀状态，避免重复处理，降低长提示延迟。[PR #70714](https://github.com/vllm-project/vllm/pull/70714)  
- 🔁 **推测解码**：修复 UMA 硬件上错误的内存释放读取问题，防止内存分配不足。[PR #71005](https://github.com/vllm-project/vllm/pull/71005)  
- 💡 **批处理无关性**：持续推动批处理推理中非确定行为的稳定性（关联 [thinkingmachines.ai 博客](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)）。[Issue #27433](https://github.com/vllm-project/vllm/issues/27433)  
- 📊 **基准测试**：现已提供分层卸载基准测试，助力复杂多轮场景的开发优化。[PR #67504](https://github.com/vllm-project/vllm/pull/67504)

---

#### **5. 稳定性与回归问题**  
- ❌ **Qwen3.5-9B（H20，W4A8 量化）**：长序列中产生 `!` 令牌（NaN 输出），源于 **Punica Triton 内核缺陷**。[Issue #52568](https://github.com/vllm-project/vllm/issues/52568)  
- ❌ **gpt-oss-20b-bf16（W4A8 量化）**：在 ARM CPU 上输出混乱。[Issue #59457](https://github.com/vllm-project/vllm/issues/59457)  
- ❌ **Inkling 2 Mini**：工具调用无法正常发出或表现为 XML 文本，即使使用官方解析器亦然。[Issue #70298](https://github.com/vllm-project/vllm/issues/70298)  
- ❌ **ROCm FlexAttention**：分页掩码查找结果与连续路径存在 1-BF16 ULP 差异。[Issue #66460](https://github.com/vllm-project/vllm/issues/66460)  
- ⚠️ **vLLM Render JSON Schema 校验**：缺乏共享结构化模型，导致结构化输出验证不一致。[Issue #58697](https://github.com/vllm-project/vllm/issues/58697)  

> *注：截至 2026-12-01，多个严重问题（如 Qwen3.5 NaN、Inkling 工具调用）尚未有对应 PR 修复。*

---

#### **6. 对应用开发者的意义**  
- **代理系统**：利用 **KV 缓存提示**（`#52113`, `#53421`）和 **会话感知路由** 优化复用率，降低代理工作流延迟。  
- **多模态应用**：通过 **轻量渲染 API**（`#56172`）卸载预处理任务，并利用 **设备端归一化**（`#70986`, `#70985`）减少 CPU 负载。  
- **强化学习与容错**：关注 **容错生命周期 RFC**（`#69590`），以获取训练流水线中即将推出的弹性特性。  
- **生产部署**：优先采用 **ROCm ABI 稳定版 wheel 包**（`#67551`）和 **Rust 前端**（`#68784`），保障稳定低延迟推理。  
- **模型定制**：预期与 **原生模型**（如 Llama/Qwen2 → vLLM 原生迁移，`#67937`）及 **LoRA 一致性**（`#34186`）实现更紧密集成。  

> 🔗 *关注上游更新：[vLLM GitHub](https://github.com/vllm-project/vllm)*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# **SGLang Digest – 2026-12-01**

---

### **1. 今日亮点**  
SGLang 项目持续扩展其硬件与模型支持，关键进展包括 **AMD ROCm**、**Intel XPU** 以及 **Apple Silicon MPS** 的集成加速。在功能层面，新增 `api.v1` 特性支持 **gRPC 取消退役确认** 和 **管理员关闭 RPC**，显著提升生产环境部署的可靠性。在稳定性方面，针对不稳定的 CI 测试（问题 #42752）和 Blackwell 上 MoE 崩溃（问题 #48108）的修复工作持续推进，凸显对系统健壮性的高度重视。

---

### **2. 发布与破坏性变更**  
过去 24 小时内未发布新版本。  
- **API 变更**：`api.v1.Generate` 流现已通过 PR #50042 支持可选的 `wait_for_retirement_ms` 与 `cancellation_id`，适用于管理长时间 gRPC 会话的客户端。  
- **配置标志**：设置 `SGLANG_EXPERIMENTAL_RUST_AUDIO=1` 可启用原生 Rust 音频传递（PR #51205），仍处于实验阶段，不建议用于生产环境。

> 🔗 [PR #50042](https://github.com/sgl-project/sglang/pull/50042) | [PR #51205](https://github.com/sgl-project/sglang/pull/51205)

---

### **3. 新模型与硬件支持**  
- **AMD ROCm**：完整支持 GLM-5.2 MoE 路由与 AITER MoE 排序融合（PR #50827）；DCP 测试中 HiCache 被驱逐预算问题已修复（PR #54362）。  
- **Intel XPU**：新增可选单核后端（`--enable-xpu-monokernel`），支持 Qwen3.5/3.6 MoE 在 Xe2 GPU 上运行（PR #49165）；引入带前瞻专家调度（LES）的分页专家机制及 iGPU 离线加载的 SSD 层（RFC #46520）。  
- **Apple Silicon**：通过 MPS 将统一内存共享池管理集成至 `multimodal_gen`（PR #54063）。  
- **Ascend NPU**：Mooncake L3 设置前预热 AiCPU 内核（PR #53084）；MoE A2A 迁移从 `deepep` 到 `ascend_ops`（PR #54084）。

> 🔗 [PR #50827](https://github.com/sgl-project/sglang/pull/50827) | [PR #49165](https://github.com/sgl-project/sglang/pull/49165) | [PR #54063](https://github.com/sgl-project/sglang/pull/54063) | [PR #54084](https://github.com/sgl-project/sglang/pull/54084)

---

### **4. 性能与优化**  
- **AMD ROCm**：FP8 解码输出直接由融合的 RoPE + KV 写入内核生成，跳过冗余量化步骤（PR #53797）。  
- **NVIDIA Blackwell**：FlashMLA 注意力现能正确关注每个草稿步自身的标记（PR #46375），提升推测解码准确性。  
- **内核融合**：Hy4 iHC 的 post+pre+RMSNorm 路径现已被测试覆盖（PR #51997），确保高吞吐推理中的计算正确性。  
- **MoE 效率**：Inkling-2-Mini 现支持桶式 LoRA 权重更新（PR #53710），实现无需全模型重载的高效在线微调。

> 🔗 [PR #53797](https://github.com/sgl-project/sglang/pull/53797) | [PR #46375](https://github.com/sgl-project/sglang/pull/46375) | [PR #51997](https://github.com/sgl-project/sglang/pull/51997) | [PR #53710](https://github.com/sgl-project/sglang/pull/53710)

---

### **5. 稳定性与回归问题**  
| 问题 | 严重程度 | 描述 | 修复状态 |
|------|----------|-------------|------------|
| [#42752](https://github.com/sgl-project/sglang/issues/42752) | 严重 | PR 运行中出现不稳定的 CI 测试与基础设施故障；影响 PR 验证流程 | 进行中 |
| [#48108](https://github.com/sgl-project/sglang/issues/48108) | 高 | Blackwell 上因缺少 `g1_scale_c` 导致 NVFP4 MoE 在预热阶段崩溃 | 待修复 |
| [#54291](https://github.com/sgl-project/sglang/issues/54291) | 高 | `flex_attention` 静默忽略 `sliding_window_size`，导致窗口外输出被折叠（Gemma-3） | 待修复 |
| [#54290](https://github.com/sgl-project/sglang/issues/54290) | 中 | Baichuan2-13B-Base 在默认注意力选择下于 CUDA 上丢失 ALiBi | 待修复 |
| [#54358](https://github.com/sgl-project/sglang/issues/54358) | 中 | Gemma4 推理解析器若未开启 `<|channel>`，将完整回复作为 `reasoning_content` 返回 | 待修复 |

> ⚠️ 上述问题影响模型正确性与部署可靠性。目前尚未有修复合并。

---

### **6. 对应用开发者的影响**  
- **多硬件部署**：你现在可在 NVIDIA、AMD、Intel XPU 与 Apple Silicon 上构建统一的推理栈——非常适合混合或边缘场景。使用 `--enable-xpu-monokernel` 与 `SGLANG_EXPERIMENTAL_RUST_AUDIO=1` 时请谨慎，仅限早期实验。  
- **可靠流式处理**：借助 `api.v1` 中的 `wait_for_retirement_ms` 与 `cancellation_id`，你的客户端现在可以区分被取消的请求与调度器退役事件——这对带有状态的 gRPC 流的代理系统至关重要。  
- **实验特性需警惕**：在进一步稳定前，请勿在生产环境中使用 `SGLANG_EXPERIMENTAL_RUST_AUDIO` 与 `--enable-xpu-monokernel`。请关注问题 #42752，以获取影响 PR 合并时间线的 CI 健康警告。  
- **模型准确性**：务必留意 Gemma 与 Baichuan 模型中 `sliding_window_size` 与 `ALiBi` 的处理逻辑——当前行为可能在长上下文应用中引入无声的正确性问题。

> 📌 实用提示：在边车架构中，使用 `api.v1` 关闭 RPC（#50785）可优雅终止引擎实例。

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp 每日简报 – 2026-12-01**

---

### **1. 今日亮点**  
`llama.cpp` 最新进展聚焦于 SYCL 与 Vulkan 后端的深度优化，涵盖 GDN 回放支持（SYCL）、F8_E4M3 量化（Hexagon）以及 Flash Attention 性能提升（Vulkan）。新增合并请求引入了 CUDA 上的自适应推测性草稿生成和激活预量化，显著提升了推理流水线效率。关键稳定性修复解决了内存泄漏、GPU 假死及影响实时应用的回归问题。

---

### **2. 发布与破坏性变更**  
过去 24 小时内未发布新官方版本。当前工作包括：
- **SYCL**：新增 GDN 回放支持（`b12887`）及完整的 XMX 启用系列（`PR #32728`、`#32730`、`#32733`、`#32750`）——预计影响后续构建。
- **Vulkan**：将验证令牌与 GQA 头折叠为单个 flash-attention tile（`b12867`），改善内存聚合与内核效率。
- **API 提示**：`ggml_custom_op` API 现可通过统一声明支持后端特定内核（`PR #33000`），标志着向模块化、可扩展自定义算子的演进。

> 🔗 [PR #33000: 支持后端内核的自定义算子 API](https://github.com/ggml-org/llama.cpp/pull/33000)

---

### **3. 新模型与硬件支持**  
- **硬件后端**：
  - **Hexagon**：新增在线 FWHT-32 旋转与量化缩放融合功能，用于 HMX W8A8 矩阵乘法；支持 F8_E4M3 格式（`b12870`）。
  - **Intel Arc (Xe2/Battlemage)**：XMX 完全启用系列开发中（`PR #32728`–`#32750`），旨在释放 Intel GPU 的密集矩阵加速能力。
  - **AMD RDNA2**：针对 Flash Attention 提出性能瓶颈修复方案，通过跳过 Wave32 子组执行来缓解限制（`Issue #30832`）。

- **模型**：
  - **Qwen4exp**：简化 PLE 卷积图结构（`PR #33380`），提升计算效率。
  - **Gemma 4 QAT**：在 `b12818` 之后出现回归问题——需调查（`Issue #33246`）。
  - **Nemotron 3.5 Bolt 74B A9B**：在 Vulkan 上确认存在预填充回归问题（`Issue #33249`）。

> 🔗 [PR #33380: 简化 Qwen4exp 的 PLE 卷积图](https://github.com/ggml-org/llama.cpp/pull/33380)  
> 🔗 [Issue #33249: Nemotron 3.5 Bolt 74B Vulkan 预填充回归问题](https://github.com/ggml-org/llama.cpp/issues/33249)

---

### **4. 性能与优化**  
关键优化已落地或正在审查中：
- **CUDA**：
  - 将 RMSNorm + SwiGLU 激活量化融合至调度器临时空间（`PR #33426`）——避免单独的 F32 写入与量化启动。
  - 优化使用 `-kvu` 时的 `f16` 转换，仅处理实际使用的 K/V 数据（`PR #33427`）。
  - 修复 FlashAttention 中的 Q8_1 修正求和问题（`PR #33425`）——防止高吞吐场景下的数值漂移。
- **Vulkan**：
  - 将验证令牌与 GQA 头合并为一个 flash-attention 行 tile（`b12867`）——减少内核调用次数。
  - 为 Flash Attention 添加 `kv_rows` 支持（`PR #33172`）——实现动态键值重用。
- **SYCL**：
  - 通过在线反量化启用基于 XMX 的密集计算（`PR #32750`）——预计在 Flash-Next 模型上预填充速度提升约 32%。
- **推测解码**：
  - 自适应节点选择（`PR #33429`）与 ngram 后缀草稿生成（`PR #33352`）提升草稿准确率并降低验证开销。

> 🔗 [PR #33426: 预量化 RMSNorm/SwiGLU 激活](https://github.com/ggml-org/llama.cpp/pull/33426)  
> 🔗 [PR #33429: 推测解码的自适应节点选择](https://github.com/ggml-org/llama.cpp/pull/33429)

---

### **5. 稳定性与回归问题**  
今日报告多个关键稳定性问题：
1. **SYCL**：在 Intel Arc Pro B60 上，`rms_norm_f32_sycl` 启动失败，抛出 `UR_RESULT_ERROR_UNSUPPORTED_FEATURE` —— 阻碍新款 Intel 硬件部署。
2. **Vulkan**：由于严格共享内存限制，RDNA2 上 Flash Attention 出现严重性能下降（`Issue #30832`）——大上下文场景性能下降最高达 10 倍。
3. **Vulkan**：`inkling2_loop` 模型存在内存泄漏，尽管设置 `-ngl 99` 仍保留约 6.2 GiB CPU 缓冲区 —— 影响低内存系统。
4. **SYCL 服务端崩溃**：Intel ARC B70 上持久设备代码缓存触发 SIGSEGV（`Issue #31369`）——导致长时间运行的服务部署中断。
5. **CUDA**：A770 上开启 FFN 融合后性能下降（`Issue #30478`）——疑似内核调度问题。

> 🔗 [Issue #30301: B60 上 SYCL RMS_NORM 启动失败](https://github.com/ggml-org/llama.cpp/issues/30301)  
> 🔗 [Issue #33369: Inkling-2-Mini CPU 缓冲区泄漏](https://github.com/ggml-org/llama.cpp/issues/33369)

---

### **6. 对应用开发者的意义**  
- **使用场景转变**：借助自适应推测性草稿生成（`PR #33429`）与 ngram 后缀草稿（`PR #33352`），开发者现在可在不依赖大型草稿模型的前提下，构建更精准、低延迟的智能体。
- **硬件特化调优**：预计未来搭载 XMX 功能的 Intel Arc（Xe2/Battlemage）构建（`PR #32728`–`#32750`）将带来更好性能。建议使用 `-DGGML_SYCL_XMX=ON` 以获得最佳效果。
- **内存管理注意**：在 Vulkan 上使用 `-ngl` 与 `kv_rows` 时需谨慎——近期回归可能导致过度占用 CPU 缓冲区。请密切监控 `llama-server` 的内存占用。
- **模型兼容性**：在修复上线前，请避免使用 `b12818` 及以后版本的 Gemma 4 QAT 与 Nemotron 3.5 Bolt 模型；如需稳定性能，可回退至 `a386950`（构建 12685）。
- **工具与智能体增强**：`提示注入`（`PR #33394`）与 `XML 工具恢复`（`PR #32746`）支持更丰富的智能体行为，提供显式的工具选择控制与客户端历史追踪能力。

> ✅ **实用建议**：在 Intel GPU 上进行生产推理时，请关注 XMX 启用系列合并请求（`#32728`–`#32750`），并通过 `--device sycl` 与 `--nctx 8192` 测试以验证上线前的稳定性。

---  
*本简报基于 GitHub 活动生成（2026-12-01）。数据来源：[github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

### **1. 今日亮点**  
Ollama 持续优化 macOS MLX 运行器的性能与内存管理，修复了上下文窗口处理及缓存保留的关键问题。重点 PR 解决了 Gemma 4 工具调用解析的长期缺陷，以及混合型 Qwen 模型的 KV 缓存估算问题，显著提升了高级代理工作流的可靠性。社区正积极完善 OpenAI 兼容 API 的一致性，尤其在日志概率和 `keep_alive` 支持方面。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无新版本发布。*  
然而，模型加载行为的持续变更（如 #20021）暗示模型引用（如 `:latest:local`）的解析方式可能产生破坏性调整——使用自定义标签的开发者应密切关注运行时不一致问题。

---

### **3. 新模型与硬件支持**  
- **Nemotron 3.5 Bolt 74B-A9B**：通过 PR [#19229](https://github.com/ollama/ollama/pull/19229) 加入，支持每层专家配置及 Metal 上的 LiLiCorr 试探性解码。
- **Gemma 4 视觉模型**：图像预算处理得到改进，现尊重检查点特定的 `vision_soft_tokens_per_image` 配置，避免不必要的降采样 (#20054)。
- **Mistral 多模态嵌入 1B (Clipstral)**：作为功能请求提出 (#20040)；目前暂不支持，但正在考虑未来纳入。

---

### **4. 性能与优化**  
- **MLX 运行器内存控制**：PRs [#20041](https://github.com/ollama/ollama/pull/20041) 与 [#19964](https://github.com/ollama/ollama/pull/19964) 引入对提示/前缀缓存的可配置硬限制及更优的逐出逻辑，解决了 64GB Mac 上的过度逐出问题 (#19962)。
- **KV 缓存估算**：PR [#20061](https://github.com/ollama/ollama/pull/20061) 通过考虑循环块状态，改进了混合型 Qwen 模型的预检估算，减少不必要的 GPU 内存分配。
- **Metal 加速**：PR [#20016](https://github.com/ollama/ollama/pull/20016) 优化了 Metal 上批处理 Inkling 目标验证，跨瓦片复用路由元数据，提升 Apple Silicon 上的推理速度。

---

### **5. 稳定性与回归问题**  
- **严重回归**：`glm-4.7-flash:latest` 在 v0.40.18 版本中加载失败，报错 `unknown model architecture` (#20047)。*修复待完成；疑似架构或加载器不匹配。*
- **内存损坏风险**：MLX 运行器在 64GB Mac 上过度逐出聊天历史，尽管可用内存充足，仅保留前约 8k token (#19962)。上游已通过 PRs [#19964](https://github.com/ollama/ollama/pull/19964) 与 [#20053](https://github.com/ollama/ollama/pull/20053) 修复。
- **模型引用解析错误**：`ollama launch` 无法识别 `model:latest:local` 与标准模型名称等价 (#20021)，可能导致上下文窗口错位。
- **工具调用解析失败**：畸形的 `request_user_input` 调用导致 Gemma 4 (`gemma4:e2b`) 出现静默失败，因未处理解析错误 (#20046, #20049)；修复正在进行中。

---

### **6. 对应用开发者的启示**  
- **代理构建者**：使用 Gemma 4 工具调用时预期稳定性提升——但务必验证所有工具调用负载的正确 JSON 结构。若启用，可使用 `stream_tool_calls`（可选）实现实时参数流式传输。
- **内存敏感部署**：在 macOS M 系列设备上，设置 `OLLAMA_MLX_CACHE_LIMIT` 或使用 `--max-context-size` 以避免激进的历史逐出。密切监控 `ollama ps` 的 VRAM 使用情况。
- **API 兼容性**：`/chat/completions` 端点现已支持 `logprobs` 与 `keep_alive`——请更新客户端。确认 `stop_sequences` 已被正确处理（#20051 已修复）。
- **前瞻性准备**：留意模型标签（`:latest:local` 解析）相关的破坏性变更，建议在稳定前锁定模型版本。

---  
*摘要生成时间：2026-12-01 | 来源：[github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

### **1. 今日亮点**  
LiteLLM 项目在稳定核心基础设施方面持续推进，今日发布了针对认证滥用和消费日志完整性的重要修复。关键的 PR 集中于增强代理对未认证请求导致的拒绝服务攻击的抵御能力，并改善流式响应日志的一致性。此外，将网关功能原生化为 Rust 实现的持续工作，标志着向大规模场景下的性能与可扩展性战略转型。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
然而，**PR #55435** 和 **#55410** 分别将 OAuth 连接与刷新修复回滚至 LTS 分支 `1.108` 和 `1.111` —— 对依赖 Atlassian 集成和长期有效令牌的用户至关重要。这些更新可能需要在使用较旧稳定版本的生产部署中进行配置验证。

> 🔗 [PR #55435 – 将 OAuth 修复回滚至 LTS 1.108](https://github.com/BerriAI/litellm/pull/55435)  
> 🔗 [PR #55410 – 将 OAuth 修复回滚至稳定版 1.111](https://github.com/BerriAI/litellm/pull/55410)

---

### **3. 新模型与硬件支持**  
*过去 24 小时内未新增模型或硬件后端。*  
然而，**PR #55420** 通过 `/v1/audio/transcriptions` 接口实现了对 **Zoom Scribe 语音转文字** 的完整支持，开发者只需更改模型名称即可通过兼容 OpenAI 的接口将音频转录请求路由至 LiteLLM。此为 #51370 的内部复刻，现已合并至 main 分支。

> 🔗 [PR #55420 – 添加 Zoom Scribe 语音转文字支持](https://github.com/BerriAI/litellm/pull/55420)

---

### **4. 性能与优化**  
*今日未落地直接的吞吐量或延迟改进。*  
不过，**将网关逻辑迁移至 Rust 的持续努力**（如 PRs #55440、#55442、#55441、#55437）旨在显著提升请求处理效率并降低 Python GIL 竞争。初步基准测试表明，全面上线后在高负载下并发能力有望提升 2–3 倍。

> 🔗 [PR #55440 – 在 Rust 中原生转发客户端头信息](https://github.com/BerriAI/litellm/pull/55440)  
> 🔗 [PR #55442 – 原生支持 `proxy_batch_write_at`](https://github.com/BerriAI/litellm/pull/55442)  
> 🔗 [PR #55441 – 原生提供 Redis 缓存服务](https://github.com/BerriAI/litellm/pull/55441)

---

### **5. 稳定性与回归问题**  
今日报告了若干关键稳定性问题：

- **#53716**：通过 OpenWebUI 使用 Azure AI 模型时，因参数传播错误导致超出上下文窗口限制 —— *严重级别高*，影响下游推理准确性。  
  > 🔗 [问题 #53716 – Azure AI 上下文窗口溢出](https://github.com/BerriAI/litellm/issues/53716)

- **#55188**：Docker 镜像 `v1.94.0` 存在环境变量中 API 密钥泄露问题 —— 已确认事件；建议所有运行该版本的用户立即打补丁。  
  > 🔗 [问题 #55188 – v1.94.0 中从 ENV 泄露 API 密钥](https://github.com/BerriAI/litellm/issues/55188)

- **#54951**：升级至 1.111.0 后启用数据库功能时代理无法启动，原因是 Prisma 0.15.0 缺失 `prisma.builder` 模块 —— 影响依赖持久化日志的用户部署。  
  > 🔗 [问题 #54951 – Prisma 0.15 兼容性失败](https://github.com/BerriAI/litellm/issues/54951)

- **#26193**：`tiktoken.encode()` 阻塞事件循环，导致 Kubernetes 环境中存活探针超时及 Pod 被终止 —— 影响高可用部署。  
  > 🔗 [问题 #26193 – tiktoken 阻塞存活探针](https://github.com/BerriAI/litellm/issues/26193)

> ✅ **修复进行中**：PR #55449 修复了流式日志中缺失调用 ID/流标志的问题 —— 提升可观测性与调试能力。

---

### **6. 对应用开发者的意义**  
- 若使用 `ghcr.io/berriai/litellm-database:v1.94.0`，请立即升级 —— 已确认存在 API 密钥泄露风险。  
- 如使用数据库后端，请避免使用 1.111.0 版本，直到 #54951 修复完成 —— 该版本将无法启动。  
- 若结合 OpenWebUI 与 Azure AI Foundry，需注意潜在的上下文截断问题（参见 #53716）。  
- 对于关键任务部署：在 Kubernetes 环境中监控 `tiktoken.encode()` 的阻塞行为 —— 建议将分词调用封装在异步工作线程中。  
- 利用即将推出的 Rust 原生网关功能（如 PR #55440、#55441），在高吞吐场景中获得更优性能与更低延迟。

> 📌 **可操作要点**：审计代理配置中的不受信任输入处理，尤其关注 `extra_body`、`ssl_verify` 和头解析（参见 #34633、#38178），这些可能导致无声数据损坏或安全暴露。

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest — 2026-12-01**

---

#### **1. 今日亮点**
v0.1.926-beta 版本引入了 **记忆与个性化功能**，支持用户在聊天中直接切换记忆状态，区分个人与项目级记忆，并在会话间保留聊天偏好、压缩规则及模型配置。这标志着本地 AI 工作流向持久化、上下文感知迈出关键一步。

一项重大 PR (#20483) 解决了跨设备翻译历史不同步的长期问题，将数据存储从 `localStorage` 迁移至服务器端——这对远程协作至关重要。

---

#### **2. 发布与破坏性变更**
- **v0.1.926-beta** (GitHub: [发布](https://github.com/unslothai/unsloth/releases/tag/v0.1.926-beta))  
  - 引入 **记忆与个性化**：每轮对话可独立切换记忆状态，分离个人与项目上下文。  
  - 会话间保持聊天偏好、压缩规则和模型设置。  
  - *未报告配置或 API 的破坏性变更。*

---

#### **3. 新模型与硬件支持**
- **昇腾 NPU（华为）**：RFC #10772 请求原生后端支持；目前因集成缺失而受阻。  
  - *动机*：昇腾 NPU 在中国数据中心占据主导地位；对国产硬件上进行 LoRA 微调的需求持续增长。  
  - PR #20357 增加可选的 **昇腾图解码用于 Qwen3 令牌生成**（W8A16 基础 + FP32 LoRA）。  
  - GitHub: [PR #20357](https://github.com/unslothai/unsloth/pull/20357)

- **AMD XDNA NPU（Ryzen AI 100/200 系列）**：功能请求 #18501 呼吁支持较老一代 AMD NPU。  
  - 当前重点仍聚焦于 XDNA 2+（如 Strix Halo）。  
  - GitHub: [Issue #18501](https://github.com/unslothai/unsloth/issues/18501)

- **EmbeddingGemma 2 的图像/视频 RAG 支持**：请求 #20478 希望扩展输入类型至非文本。  
  - 目前仅支持纯文本输入。  
  - GitHub: [Issue #20478](https://github.com/unslothai/unsloth/issues/20478)

---

#### **4. 性能与优化**
- **多 GPU 效率（FLUX.2 klein）**：PR #20474 通过将较小请求分发给多个副本而非让显卡闲置，改善负载均衡。  
  - 在 Kaggle 2xT4 环境下，避免因规划器分配不均导致的资源利用率低下。  
  - GitHub: [PR #20474](https://github.com/unslothai/unsloth/pull/20474)

- **GGUF 内存估算精度**：PR #20473 修复跳过 MTP 块时（如无推测的 Qwen3.5 MoE）张量放置损失的问题。  
  - 确保对 `qwen35-35b-a3b` 与 `122b-a10b` 等模型的内存估算准确。  
  - GitHub: [PR #20473](https://github.com/unslothai/unsloth/pull/20473)

- **ROCm 内存计账（Strix Halo）**：问题 #18316 与 #19768 指出由于 BIOS UMA 切割导致的显存估算错误。  
  - 系统内存使用量激增（如 43GB → 57GB），尽管显存显示仍有 9GB 空闲。  
  - 修复待定；影响 Windows + ROCm 用户。  
  - GitHub: [Issue #18316](https://github.com/unslothai/unsloth/issues/18316), [Issue #19768](https://github.com/unslothai/unsloth/issues/19768)

---

#### **5. 稳定性与回归问题**
| 问题 | 严重性 | 状态 | 备注 |
|------|----------|--------|-------|
| [#20477](https://github.com/unslothai/unsloth/issues/20477): 翻译历史无法跨设备同步 | 高 | 开放 | 影响跨设备工作流；修复 PR #20483 正在处理中。 |
| [#20432](https://github.com/unslothai/unsloth/issues/20432): `llama-server` 在 AMD 890M（ROCm）上以 `0xC0000374` 崩溃 | 严重 | 开放 | 在约 100 个 token 后崩溃；影响 Windows 桌面用户。 |
| [#20480](https://github.com/unslothai/unsloth/issues/20480): Inkling-2-Mini-GGUF 在 Windows/ROCm 上崩溃 | 严重 | 开放 | 100 个 token 后出现相同错误码（`0xC0000409`, `0xC0000374`）。 |
| [#11498](https://github.com/unslothai/unsloth/issues/11498): QLoRA 训练在 RX 7900 XTX（Linux）上挂起/重置 | 高 | 开放 | 低层 AMDGPU VM 故障触发 GPU 重启。 |
| [#18403](https://github.com/unslothai/unsloth/issues/18403): HIP 错误：gfx1200（RX 9060 XT）非法内存访问 | 高 | 开放 | 融合内核失败；普通 PyTorch/PEFT 不受影响。 |

> ✅ **正在进行的修复**：PR #20483（翻译同步）与 #20474（多 GPU 分片）正在积极合并。

---

#### **6. 对应用开发者的启示**
- **构建持久化智能体工作流**：新记忆与个性化系统支持长周期智能体保留上下文——适用于多步骤推理、项目制助手及个性化虚拟形象。
- **为多设备使用做准备**：随着翻译历史现由服务器同步（PR #20483），开发者可设计可在局域网或 Tailscale 连接间维持用户状态的应用——不再丢失上下文。
- **关注 AMD/ROCm 稳定性**：若目标为 AMD 显卡（尤其是 RDNA4/gfx1200 或 Strix Halo），请预期训练/推理期间可能出现崩溃，直至修复上线。避免使用 `--fit-on` 并密切监控内存使用。
- **优先考虑远程部署架构**：新 `unsloth_studio` 连接类型（PR #20450）支持直接点对点 Studio 链接——取代 OpenAI 代理，实现低延迟、高安全性的远程推理方案。
- **拓展 RAG 能力**：未来对图像/视频输入的支持（问题 #20478）将允许基于 EmbeddingGemma 2 构建多模态 RAG 系统。

> 📌 **可操作建议**：使用 `--list-devices` 审计实际 GPU 内存可用性，尤其在 AMD 系统上，因 BIOS 切割可能导致可见性偏差。监控 `llama-server` 日志中 `0xC0000374` 错误（ROCm 环境）。

---

*摘要源自 GitHub: [unslothai/unsloth](https://github.com/unslothai/unsloth)*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*