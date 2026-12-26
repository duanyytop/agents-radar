# AI 基础设施日报 2026-12-26

> 生成时间: 2026-12-26 02:36 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-26**

---

### **1. 生态概览**

截至2026年末，AI基础设施领域呈现出高性能推理引擎、原生代理运行时系统与统一服务网关之间快速融合的态势。各项目已不再按功能孤立发展——vLLM和SGLang正推进会话感知优化，深入代理工作流；Ollama和LiteLLM则作为模型部署与路由的集成层；Unsloth则加速了真实世界代理开发中的微调进程。硬件多样性已成为核心设计约束，对AMD MI350X、Intel XPU、Ascend NPU、T-Head PPU以及Apple Silicon的原生支持正在全栈范围内积极实现。关注点已从原始吞吐量转向可靠性、状态持久性与跨平台可移植性——这对生产级代理系统至关重要。

---

### **2. 活动对比**

| 项目 | 开放问题（24小时） | 合并的PR（24小时） | 发布状态 |
|-------|-------------------|------------------|----------------|
| **vLLM** | 7 | 14 | ✅ v0.36.0 已发布 |
| **SGLang** | 6 | 8 | ❌ 无发布 |
| **llama.cpp** | 4 | 6 | ❌ 无标签发布 |
| **Ollama** | 6 | 4 | ❌ 无发布 |
| **LiteLLM** | 5 | 5 | ❌ 无发布 |
| **Unsloth** | 6 | 5 | ❌ 无发布 |

> 🔍 *洞察：* vLLM在活动量与发布节奏上均领先，反映出其作为基础推理引擎正处于快速迭代阶段。其他项目则聚焦于稳定性修复与功能完善，为重大版本发布做准备。

---

### **3. 模型支持竞赛**

| 新模型 / 架构 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4 MoE**             | ✅ 完整支持（NVIDIA/ROCm/XPU） | ⚠️ 实验性 | ⚠️ 实验性 | ❌ 已请求 | ❌ 未列出 | ⚠️ 实验性 |
| **DeepSeek-V4.1**         | ✅ 完整支持（CUDA/ROCm） | ✅ 图像输入（Ascend） | ✅ Flash 变体 | ❌ 已请求 | ❌ 未列出 | ✅ 完整训练 |
| **GLM-5.3/5.4-Flash**     | ✅ FP8 W8A8（Hygon） | ✅ MXFP4（MI350X） | ✅ 实验性 | ❌ 已请求 | ❌ 未列出 | ✅ 训练 |
| **HunyuanVideo VAE**      | ❌ | ✅ 融合Triton内核 | ❌ | ❌ | ❌ | ❌ |
| **Ling 3.3 flash (560B)**  | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ 实验性 |
| **Hy4.1-flash (220B)**    | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ 实验性 |
| **T-Head PPU (Zhenwu)**   | ❌ | ✅ 路线图 | ❌ | ❌ | ❌ | ❌ |
| **Apple Silicon MLX**     | ❌ | ❌ | ❌ | ✅ BPE 调优 | ❌ | ✅ 优化 |

> 🏆 **胜出者：** **vLLM** 在模型支持的广度与成熟度上领先，尤其在多硬件平台上的MoE与多模态模型支持方面表现突出。  
> 🚀 **新锐领头者：** **Unsloth** 正迅速在下一代大模型（如Ling 3.3、Hy4.1）的实验性支持上取得进展，有望成为未来模型采纳的关键角色。

---

### **4. 性能前沿**

| 优化重点 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------|------|--------|-----------|--------|---------|---------|
| **KV缓存与卸载** | ✅ 实时重配置、零开销、会话感知提示 | ✅ 异步主机-设备传输、`ep_scatter`原子松弛 | ✅ `kv_rows` 支持SYCL、动态交换 | ❌ | ❌ | ❌ |
| **批处理与调度** | ✅ 预填充优化、不均衡批处理 | ✅ dLLM分块解耦、异步主机-设备传输 | ✅ 调度器复用（DFlash2） | ✅ 自动上下文尺寸调整 | ❌ | ✅ 多GPU训练可靠性 |
| **量化与内核** | ✅ MXFP4/NVFP4、移除FP8阶段 | ✅ 融合Triton VAE、`k2_horizon`解析器修复 | ✅ SYCL XMX密集反量化、Adreno窄批矩阵乘法 | ❌ | ❌ | ✅ 4比特DoRA、INT8 FLUX.3 klein |
| **分布式服务** | ✅ 多节点、MoE卸载 | ✅ MoE运行后端（MLU） | ❌ | ❌ | ✅ 帕累托路由、预算管理 | ❌ |
| **代理中心性能** | ✅ 会话感知缓存、实时重配置 | ✅ 工具调用解析正确性 | ❌ | ✅ 代理客户端协议 (`--acp`) | ✅ 流式 + 安全护栏钩子 | ✅ 持久化推理状态 |

> 🔥 **关键趋势：** 前沿已从孤立的内核加速，转向**代理感知的系统设计**——内存、状态与工具保真度实现端到端优化。

---

### **5. 层级定位**

| 项目 | 主要层级 | 在栈中的角色 | 核心差异点 |
|--------|---------------|---------------|--------------------|
| **vLLM** | **推理引擎** | 低层高吞吐服务 | 可扩展、低延迟推理的标准；在MoE与KV缓存创新上领先 |
| **SGLang** | **代理运行时** | 代理工作流执行层 | 强调工具调用正确性、多模态支持与调度效率 |
| **llama.cpp** | **本地运行时 / 边缘推理** | 跨平台、轻量级CPU/GPU执行 | 硬件多样性无与伦比；适用于边缘、嵌入式及隐私敏感场景 |
| **Ollama** | **模型网关 / 开发者体验** | 简化本地部署与命令行体验 | 弥合开发工具与生产之间的鸿沟；注重可用性与上下文自动调节 |
| **LiteLLM** | **LLM网关 / 路由层** | 多提供商推理的统一API | 企业级路由、预算控制、安全强制；对成本可控、多云推理至关重要 |
| **Unsloth** | **微调框架** | 快速高效的模型适配 | 推动训练性能边界（DoRA、INT8）；支持快速代理迭代 |

> 🧩 **架构洞察：** 当代代理系统通常采用如下组合：  
> `Unsloth`（微调） → `vLLM` 或 `SGLang`（服务） → `LiteLLM`（路由） → `Ollama`（本地开发/测试）。

---

### **6. 趋势信号**

#### ✅ **从今日活动提炼出的五大行业趋势：**
1. **代理状态持久化已成为核心特性**  
   → vLLM（会话感知KV提示）、Unsloth（`preserve_thinking`）、Ollama（`--acp`）均优先保障跨会话的长时代理状态维持。

2. **硬件多样性不再是可选项**  
   → 对**AMD MI350X**、**Intel XPU**、**Ascend NPU**、**T-Head PPU**及**Apple Silicon**的原生支持，现已成为竞争门槛——尤其在主权AI与边缘应用场景中。

3. **工具调用可靠性至关重要**  
   → 多个项目报告`gpt-oss`、`k2_horizon`与`reasoning_parser`存在严重缺陷，凸显工具保真度是代理系统的顶级质量标准。

4. **实时配置重载即将进入生产环境**  
   → vLLM在**实时引擎重配置**（RFC #73184）方面的进展，预示着LLM网关将迈向零停机扩容与A/B测试时代。

5. **性能提升日益依赖系统级优化**  
   → 除了更快的内核，收益来自**异步主机镜像**、**调度器复用**、**动态上下文尺寸调整**与**持久化状态管理**——表明生态已超越单纯算力比拼，走向系统成熟。

#### 📌 **面向应用开发者的可操作建议：**
- 优先保障**工具调用鲁棒性**：在修复落地前避免使用`gpt-oss`/`k2_horizon`，推荐`mimo`或`json`解析器。
- 设计**有状态代理**：使用`preserve_thinking`（Unsloth）与会话感知缓存（vLLM），避免重复预填充。
- 规划**多硬件部署**：尽早利用vLLM/SGLang/llama.cpp对ROCm、XPU与NPU的支持。
- 监控LiteLLM中的**预算准确性**：因过度预留导致的误报`budget_exceeded`可能破坏成本控制。
- 采用**4比特DoRA**（Unsloth）以加快代理训练周期——特别适合迭代开发。

> 🔮 **最终观点：** AI基础设施生态正迅速成熟——不仅体现在性能上，更体现在**可靠性、可移植性与代理就绪能力**上。顶尖堆栈将结合快速推理（vLLM）、正确工具链（SGLang）、灵活路由（LiteLLM）与快速调优（Unsloth），并通过开发者友好的网关（Ollama）整合为一体。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# vLLM Digest — 2026-12-26

---

### **1. 今日亮点**

vLLM 项目发布了 **v0.36.0**，标志着一个重大里程碑，累计提交超过 1,050 次，来自 427 名贡献者（其中 107 人为新贡献者）。此版本通过在 NVIDIA、AMD ROCm 及 Intel XPU 平台全面支持 **Qwen4 MoE**，显著加速了多模态与智能体推理能力，涵盖 RedHat NVFP4 与 DGX Spark 配方。关键架构进展包括向 **实时引擎重配置**、**零开销卸载** 和 **会话感知的 KV 缓存提示** 推进——这些特性对可扩展智能体工作负载至关重要。

---

### **2. 发布与破坏性变更**

- **v0.36.0**（今日发布）  
  [GitHub 发布页](https://github.com/vllm-project/vllm/releases/tag/v0.36.0)  
  - 发布说明中未报告任何破坏性 API 变更。
  - 包含工具调用解析器、推测解码及卸载连接器的稳定性修复。
  - 迁移提示：使用 `--enable-eplb` 与 MoE 模型的用户应验证其与打包格式的 MXFP4/NVFP4 后端兼容性（详见 PR #77417）。

---

### **3. 新模型与硬件支持**

- **Qwen4 MoE**：在 **NVIDIA（CUDA）**、**AMD MI（ROCm）** 以及 **Intel XPU（RedHat NVFP4 / DGX Spark）** 上实现完整支持，配备优化内核与量化工作流。  
  [PR #71659](https://github.com/vllm-project/vllm/pull/71659), [PR #71866](https://github.com/vllm-project/vllm/pull/71866)

- **Amazon-FMR Ergo**：新增对 **NVIDIA** 与 **AMD MI** 硬件的支持。  
  [PR #60650](https://github.com/vllm-project/vllm/pull/60650), [PR #74366](https://github.com/vllm-project/vllm/pull/74366)

- **GLM-5.3-Flash**：新增适用于中国 AI 基础设施的 Hygon BW1100 8x 通道 FP8 W8A8 配方。  
  [PR #77814](https://github.com/vllm-project/vllm/pull/77814)

- **多模态模型**：为 **Molmo2 编码器** 添加 CUDA graph 支持，实现完整图像处理流水线加速。  
  [PR #72510](https://github.com/vllm-project/vllm/pull/72510)

---

### **4. 性能与优化**

- **HiSparse + KV 卸载**：通过在预填充阶段调用 `finish_kv_update()` 优化 `DeepseekV32Attention` 中异步主机镜像，实现数据传输（D2H）与计算的重叠。  
  [PR #77831](https://github.com/vllm-project/vllm/pull/77831)

- **ROCm 性能**：DeepSeek-V4/V4.1 的稀疏 MLA 注意力现在在 `(workers, requests)` 网格上启动 K 缓存收集内核，而非 `(requests, workers)` → 在不均衡批处理下，**MI350X** 上预填充延迟降低高达 30%。  
  [PR #77962](https://github.com/vllm-project/vllm/pull/77962)

- **FP8 基准测试**：消除 `benchmark_reshape_and_cache_flash.py` 中的 FP16 中间阶段开销，在 32 GiB 系统上内存占用减少约 64 GiB。  
  [PR #77963](https://github.com/vllm-project/vllm/pull/77963)

- **实时引擎重配置（RFC #73184）**：正推进热重载与暖重启功能，避免配置更改后需长时间重启整个引擎（数分钟），对生产环境大语言模型网关至关重要。

---

### **5. 稳定性与回归问题**

| 严重程度 | 问题 | 描述 | 修复状态 |
|--------|------|-------------|------------|
| 高 | [#77749](https://github.com/vllm-project/vllm/issues/77749) | Qwen4-35B-A3B BF16 在纯色图像上产生错误的视觉理解；Transformers 正常工作。 | 进行中（等待合并 PR） |
| 高 | [#77892](https://github.com/vllm-project/vllm/issues/77892) | DeepSeek-V4 丢失自闭合 `<｜DSML｜invoke name="submit"/>` 工具调用，因解析器行为异常。 | 补丁待审 ([PR #77961](https://github.com/vllm-project/vllm/pull/77961)) |
| 中 | [#77096](https://github.com/vllm-project/vllm/issues/77096) | GDN 草稿模型状态在部分接受后（`method="draft_model"`）未回滚。 | 尚无修复 |
| 中 | [#76426](https://github.com/vllm-project/vllm/issues/76426) | `Lazy SimpleCPUOffload` 自 #74537 起在空闲引擎上无限复制块。 | 补丁已提出 ([PR #77624](https://github.com/vllm-project/vllm/pull/77624)) |
| 低 | [#71119](https://github.com/vllm-project/vllm/issues/71119) | 使用 `--enable-eplb` + MTP 推测解码 + 流水线并行时启动卡死。 | 已关闭，补丁已合并 |

---

### **6. 对应用开发者的意义**

- **智能体应用**：向 **会话感知的 KV 缓存提示**（RFC #52113）与 **统一存储准入机制**（RFC #76227）的演进，使长周期智能体与多轮交互中的缓存复用更智能、更高效。预计吞吐量提升，内存压力下降。

- **生产级服务**：随着 **实时引擎重配置**（RFC #73184）接近实现，您将能够无需停机即可更新模型配置或缩放参数——非常适合用于大语言模型网关的 A/B 测试与动态路由。

- **工具调用可靠性**：多个工具调用解析器修复（如 [#77961](https://github.com/vllm-project/vllm/pull/77961), [#77892](https://github.com/vllm-project/vllm/issues/77892)）提升了代码生成、数据检索等关键流程的准确性。

- **硬件多样性**：对 **Intel XPU**、**AMD MI350X** 与 **Hygon BW1100** 的扩展支持，意味着您可在非 NVIDIA 硬件上部署高性价比推理，性能损失极小——特别适合主权人工智能与边缘部署场景。

> ✅ **行动项**：审计您的工具调用逻辑，确保 `reasoning_parser` 设置与最新 vLLM 行为一致（尤其针对 Qwen3.5/GLM/Qwen4）。若使用 EPLB 与打包格式的 MoE 模型，请关注 [PR #77417](https://github.com/vllm-project/vllm/pull/77417)。

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 简报 – 2026-12-26**

---

### **1. 今日亮点**  
SGLang 持续推进多架构支持，针对 AMD/ROCm 平台的工具调用解析和推测解码问题完成关键修复，并启动对 RTX PRO 6000 Blackwell (SM120) 的性能优化工作。值得注意的是，多个 PR 修复了 `k2_horizon` 和 `gpt-oss` 工具解析器中的正确性问题——这对智能体工作流至关重要；同时，通过融合 Triton 内核，HunyuanVideo VAE 实现了重大性能提升。

---

### **2. 发布与破坏性变更**  
*无*。过去 24 小时内未发布新版本或破坏性 API/配置变更。

---

### **3. 新模型与硬件支持**  
- **AMD MI350X**：通过 #61236（MI350X 的配方）新增 GLM-5.4 的 MXFP4 支持。  
- **Ascend NPU**：DeepSeek-V4.1 现在支持图像输入 (#59860)；GLM-5.3-Flash 增加 KDA 投影量化支持 (#58809)。  
- **Intel XPU**：启动关于分页专家与前瞻专家调度（LES）及 SSD 层卸载的 RFC (#46520)。  
- **T-Head PPU**：启动对首级 SAIL 支持的路线图（Zhenwu 810/810E/M890P）(#37519)。  
- **Apple Silicon**：官方确认将于 2026 年第二季度提供支持 (#19137)，贡献者招募已开放。

---

### **4. 性能与优化**  
- **HunyuanVideo VAE**：引入质量门控的 NDHWC 融合解码器 + SM90+ 宽头 BMM 注意力 (#61590)，实现更快、更高保真的视频生成。  
- **AMD ROCm**：修复 MI350X 上 n-gram 推测解码中不尊重 `temperature`、`top_p`、`top_k` 的问题 (#61709)。  
- **调度器开销**：通过避免冗余的固定内存查找，降低异步 D2H 复制的 CPU 开销 (#60604)。  
- **MoE 效率**：放松用于 `ep_scatter` slot 计数器的原子操作，以提升可扩展性 (#60231)。  
- **预填充优化**：dLLM 现在将预填充块大小与解码块大小解耦，降低长提示场景下的调度延迟 (#31586)。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 修复 PR |
|---------|------|--------|--------|
| 严重 | `k2_horizon` 在使用 `tool_call_format: "json"` 时丢失工具调用 | 开放 | #61689 |
| 高 | `gpt-oss` 解析器在工具名称含点号时（如 `weather.get`）会丢弃名称 | 开放 | #61614 |
| 高 | `k2_horizon` 在低/中推理强度下返回空 `content` | 开放 | #61680 |
| 中等 | 混合缓存于第二轮对话中重新预填充完整提示（Qwen3.5/3.8） | 开放 | #52720 |
| 中等 | 调度器在 echo+logprobs 批处理期间因 `AssertionError` 崩溃 | 开放 | #57059 |
| 低 | `zero_experts_compute_triton` 在 `hidden_dim % 256 != 0` 时静默丢弃尾部列 | 开放 | #56394 |

> 🔗 *查看完整问题列表：[GitHub Issues](https://github.com/sgl-project/sglang/issues)*

---

### **6. 对应用开发者的影响**  
- **智能体开发者**：使用 `--tool-call-parser gpt-oss` 和 `k2_horizon` 时需谨慎——两者均存在已知解析缺陷，可能导致工具调用丢失或错位路由。建议暂时改用 `--tool-call-parser mimo` 作为更安全的替代方案，直至修复上线。  
- **多模态应用**：随着 Ascend 对 DeepSeek-V4.1 图像输入的支持以及 Pixtral 占位符修复，现在可在 NPU 上部署具备视觉能力的模型并获得更高保真度。  
- **高性能敏感负载**：可利用新的 HunyuanVideo VAE 优化及 `--moe-runner-backend mlu` 参数，实现基于 MLU 的 MoE 推理加速。  
- **硬件可移植性**：日益丰富的后端支持生态（NPU、XPU、T-Head、Apple Silicon）意味着你的应用可在多样化基础设施上运行——请通过特性标志和降级路径进行合理规划。

> 📌 *追踪进展：[SGLang 路线图问题](https://github.com/sgl-project/sglang/issues?q=is%3Aissue+label%3ARoadmap)*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

### **llama.cpp Digest — 2026-12-26**

#### **1. 今日亮点**  
最新一轮的 PR 与发布聚焦于 SYCL、Vulkan 和 OpenCL 后端的深度优化，特别是在闪注意力（flash attention）、池化（pooling）和 MoE 调度方面。关键改进包括：SYCL 的 `FLASH_ATTN_EXT` 完全支持 `kv_rows`，SYCL 池化操作新增 F16/FP16 支持，以及通过更紧密的内核融合与调度器复用，显著提升 Qwen4 与 DFlash 规划解码性能。

#### **2. 发布与破坏性变更**  
今日未发布新的标签版本。但以下变更值得关注：  
- **SYCL**：在 `GGML_OP_FLASH_ATTN_EXT` 中新增 `kv_rows` 支持（PR [#33487](https://github.com/ggml-org/llama.cpp/pull/33487)）——实现对动态序列长度模型的高效 KV 缓存处理。  
- **Vulkan**：修复 `flash_attn_cm1.comp` 中的 bfloat16 类型转换问题（PR [#35710](https://github.com/ggml-org/llama.cpp/pull/35710)），解决 Intel iGPU 上潜在的精度问题。  
- **OpenCL**：为 `POOL_1D` 新增 F32 支持（PR [#35878](https://github.com/ggml-org/llama.cpp/pull/35878)），避免推理过程中回退至 CPU。

#### **3. 新模型与硬件支持**  
- **模型**：实验性支持 **Qwen4-35B-A3B**、**DeepSeek-V4.1-Flash** 与 **GLM-5.3-Flash**（通过开放问题 #27922）。  
- **硬件后端**：  
  - **SYCL**：在 Intel Arc B 系列 GPU 上实现完整的 XMX 密集反量化功能（4/4）（PR [#32750](https://github.com/ggml-org/llama.cpp/pull/32750)）。  
  - **Vulkan**：通过提前启用 `cm1_int_xe2` 路径优化 Intel Xe2（ANV/Mesa）支持（PR [#35916](https://github.com/ggml-org/llama.cpp/pull/35916)）。  
  - **OpenCL**：针对 Adreno 6xx 优化窄批次矩阵乘法（PR [#35464](https://github.com/ggml-org/llama.cpp/pull/35464)）。  
- **量化格式**：持续推进三元权重（ternary weights）工作（Issue #32160），重点聚焦 1024 宽度的哈达玛旋转模式。

#### **4. 性能与优化**  
- **闪注意力**：  
  - SYCL 现已支持 `kv_rows` → 避免完整 KV 扫描，在长上下文场景中显著提升效率（PR [#33487](https://github.com/ggml-org/llama.cpp/pull/33487)）。  
  - DFlash2 规划解码现已在不同输出模式间复用调度器（PR [#35740](https://github.com/ggml-org/llama.cpp/pull/35740)），降低图重计算开销。  
- **CPU 与 GPU 内核**：  
  - SYCL：将短行打包至一个工作组处理 `CONCAT`（PR [#35253](https://github.com/ggml-org/llama.cpp/pull/35253)），线程组数量减少约 98%（从 8192 → 128）。  
  - CPU：为 `GGML_OP_GATED_DELTA_NET` 在 4 行 × 8 个 token 上实现融合 SIMD 路径（PR [#35262](https://github.com/ggml-org/llama.cpp/pull/35262)），提升 MoE 模型的解码吞吐量。  
  - OpenCL：基于子组的最大池化优化（PR [#35794](https://github.com/ggml-org/llama.cpp/pull/35794)），改善 Adreno GPU 利用率。  
- **内存效率**：  
  - 动态交换 mmproj/draft 权重（PR [#28346](https://github.com/ggml-org/llama.cpp/pull/28346)），减轻多模态推理期间的显存压力。

#### **5. 稳定性与回归问题**  
今日报告了若干严重回归：  
1. **Raptor Lake iGPU 上 Vulkan 回归**（Issue [#35715](https://github.com/ggml-org/llama.cpp/issues/35715)）：自构建 `b13151` 起，Qwen4-35B-A3B 解码速度下降 **2.5 倍**。临时解决方案：`GGML_VK_DISABLE_FUSION=1`。  
2. **CUDA 上的非法内存访问**，当 draft-MTP 深度 ≥2 时作用于 Qwen4-35B-A3B（Issue [#33673](https://github.com/ggml-org/llama.cpp/issues/33673)）——影响规划解码流水线。  
3. **Adreno 6xx 上结果错误**，因缺失 `storageBuffer8BitAccess` 检查（Issue [#35219](https://github.com/ggml-org/llama.cpp/issues/35219)）——着色器读取 `uint8_t` 未进行特性验证。  
4. **混合/递归模型上下文检查点失效**（Issue [#24055](https://github.com/ggml-org/llama.cpp/issues/24055)）——导致流式生成过程中状态丢失。  

*修复正在进行中*：针对 SYCL `SOFT_MAX` 本地内存大小问题（PR [#35708](https://github.com/ggml-org/llama.cpp/pull/35708)）与 CPU 线程池中的虚假共享问题（PR [#35870](https://github.com/ggml-org/llama.cpp/pull/35870)）的补丁已提交。

#### **6. 对应用开发者意味着什么**  
- **生产部署**：若在 Intel Raptor Lake 平台使用 Vulkan，应避免使用 `b13151+` 构建版本；禁用融合（`GGML_VK_DISABLE_FUSION=1`）直至修复上线。  
- **规划解码**：在 MTP 深度 ≥2 的问题修复前，将 `--draft-mtp-depth` 设置为 ≤1。  
- **硬件适配**：  
  - 针对 Intel Arc GPU（B60/B800）充分利用 **SYCL XMX** —— 全量密集反量化已启用。  
  - 使用 **Vulkan + Intel Xe2** 且 `n_tokens <= 32` 可获得最佳 `MUL_MAT_ID` 性能（PR #35916）。  
- **模型开发**：构建自定义闪注意力内核时，建议启用 `kv_rows` 支持（当前已在 SYCL 中支持）。  
- **会话管理**：启用 `--session-keyed-auto-save`（PR #29738），避免多用户环境下重复提示处理。

> 🔗 **项目主页**：[https://github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)  
> 🌐 **官网**：[https://llama.app](https://llama.app)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-26**

---

### **1. 今日亮点**  
Ollama 团队在内存计账和模型服务稳定性方面取得显著进展，修复了 `ollama ps` 在报告 VRAM 使用量时的低估问题（#20886）。一项关键更新优化了 Windows 更新程序，通过直接将安装包写入磁盘，避免了高达 4.5GB 的内存峰值（#20917）。与此同时，新提交的 PR 引入了代理模式增强功能，并改进了跨平台的上下文处理能力。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告新的发布或破坏性变更。*  
但多项修复正积极合并中：
- **内存计账修复**：`ollama ps` 现已正确报告 llama.cpp 模型的 GPU/CPU 内存分配情况（[PR #20886](https://github.com/ollama/ollama/pull/20886)）。
- **更新程序优化**：Windows 任务栏应用不再将整个安装包缓冲在内存中（[PR #20917](https://github.com/ollama/ollama/pull/20917)）。

> ⚠️ *注意：这些更改可能影响依赖 `ollama ps` 输出的监控工具。*

---

### **3. 新模型与硬件支持**  
*今日未宣布新的模型或硬件后端支持。*  
但持续推进的工作包括：
- **Qwen4 (26 GB)** 的 Q4XS GGUF 构建请求，以实现低内存部署（[Issue #20910](https://github.com/ollama/ollama/issues/20910)）。
- **DeepSeek v4.1 Flash** 的 Q4 GGUF 构建请求，旨在拓展除 MLX 外的跨平台支持（[Issue #20911](https://github.com/ollama/ollama/issues/20911)）。
- **MLX 运行器改进** 持续进行，涵盖 Apple Silicon 平台的 BPE 分词器性能调优（[Issue #20769](https://github.com/ollama/ollama/issues/20769)）。

---

### **4. 性能与优化**  
- **上下文自动适配**：llama.cpp 模型现在默认使用可容纳于 GPU 内存的最大上下文长度，并根据可用 VRAM 动态调整（[PR #20883](https://github.com/ollama/ollama/pull/20883)）。此举减少了手动调优需求，提升了长上下文任务的吞吐量。
- **分词器优化**：MLX 的 BPE 编码器在字符串哈希上消耗过多时间；相关工作正在进行以降低开销（[Issue #20769](https://github.com/ollama/ollama/issues/20769)）。
- **测试加速**：macOS 上的 CI Go 测试耗时从约 14 分钟缩短至约 5 分钟，提升了开发者的反馈周期（[PR #20730](https://github.com/ollama/ollama/pull/20730)）。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 摘要 | 修复状态 |
|---------|------|--------|-----------|
| 高 | [Bug #17251](https://github.com/ollama/ollama/issues/17251) | 使用 "mtp-accelerator" 时，`ollama ps` 报告的 VRAM 使用量与 `rocm-smi` 不符 | 待处理 |
| 高 | [Bug #19996](https://github.com/ollama/ollama/issues/19996) | `ollama ps` 低估模型大小，且即使模型溢出至系统内存也错误显示“100% GPU” | 已关闭（通过 #20886 修复） |
| 高 | [Bug #20912](https://github.com/ollama/ollama/issues/20912) | 主数据块完成后，Hugging Face 模型拉取失败，提示 `http: no Location header in response`（尤其在 mmproj 模型上） | 待处理 |
| 中 | [Bug #20914](https://github.com/ollama/ollama/issues/20914) | 更新期间出现过度数据使用（已在 Win 11 上报告） | 待处理 |
| 中 | [Bug #20908](https://github.com/ollama/ollama/issues/20908) | Inkling-2-Mini-GGUF 因 stop-list 标记导致返回空响应 | 通过 [PR #20922](https://github.com/ollama/ollama/pull/20922) 修复 |
| 低 | [Bug #20916](https://github.com/ollama/ollama/issues/20916) | 任务栏应用因缓冲完整安装包而占用 4.5GB 内存 | 通过 [PR #20917](https://github.com/ollama/ollama/pull/20917) 修复 |

> ✅ **已修复**：`ollama ps` VRAM 报告、更新程序内存泄漏、Inkling-2 停止列表问题。

---

### **6. 对应用开发者的意义**  
- **谨慎监控 `ollama ps` 输出**：内存报告历史存在误差——请确保你的可观测性系统已考虑近期修复（[#20886](https://github.com/ollama/ollama/pull/20886)）。
- **利用动态上下文适配功能**：借助新推出的自动上下文功能（[#20883](https://github.com/ollama/ollama/pull/20883)），你无需手动调优，即可让 Ollama 自动最大化上下文长度。
- **避免使用 mmproj 的 Hugging Face 模型拉取**：若使用带多模态组件的自定义模型，需预期因 HTTP 重定向问题导致的瞬时失败（[#20912](https://github.com/ollama/ollama/issues/20912)）。
- **使用 `--acp` 标志集成编辑器**：通过 `ollama run -x --acp` 新增的 Agent Client Protocol 支持，可在 Zed 等编辑器中无缝使用工具（[PR #20815](https://github.com/ollama/ollama/pull/20815)）。
- **规划未来 Q4XS/Q4 构建支持**：所请求的量化版本将提升低 VRAM 系统的可用性——建议将其纳入部署策略考量。

---  
*本摘要源自 GitHub 活动：ollama/ollama (2026-12-26)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 简报 – 2026-12-26**

---

### **1. 今日重点**  
LiteLLM 生态系统持续强化企业级能力，关键修复涵盖预算管理、路由容错性及安全策略执行。主要进展包括修复 `/v1/decisions` 路由上错误的预算预留问题（#61208），该问题在高负载下导致误报 `budget_exceeded` 错误；同时引入新的 `treat_finish_reason_as_failure` 路由策略开关（#38535），以更妥善处理来自 z.ai 的 Anthropic 兼容端点等服务的终止停止原因（如配额耗尽）。此外，PR #61739 实现了认证阶段即阻断，即使未启用企业回调，也能防止已明确被屏蔽客户发起请求。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无报告。*  
未发布新版本或破坏性 API/配置变更。项目当前状态稳定，重点仍聚焦于缺陷修复与功能增强，而非版本化发布。

---

### **3. 新模型与硬件支持**  
- ✅ 通过 PR #37583，新增 **NEAR AI Cloud** 作为 OpenAI 兼容提供方。  
- ✅ 通过 `providers.json` 中的 JSON 配置提供方（`bitdeer-ai`）实现对 **Bitdeer AI** 的支持（PR #36734）。  
- ✅ 在 `router_plugins.json` 中添加 **OpenRouter Pareto 路由**条目（PR #35450），支持在 OpenRouter 模型池中实现优化的提供方选择。  

> 🔗 [PR #37583: 添加 NEAR AI Cloud](https://github.com/BerriAI/litellm/pull/37583) | [PR #36734: 添加 Bitdeer AI](https://github.com/BerriAI/litellm/pull/36734)

---

### **4. 性能与优化**  
- **路由效率**：Issue #61602 提出可配置每部署实例的配额快照，可在触发 429 错误前主动规避低容量订阅，是迈向预测式负载均衡的重要一步。  
- **流式处理**：针对流钩子（PR #61423）和推理段保留（Issue #61565）的修复，确保代理工作流中行为更加可靠且可预测。  
- **成本准确性**：PR #36009 修复了音频转录响应中 `logprobs` 的静默丢失问题，提升了基于令牌计价模型的成本追踪精度。

> 🔗 [Issue #61602: 绕过低订阅容量进行路由](https://github.com/BerriAI/litellm/issues/61602) | [PR #61423: 修复流与防护钩子兼容性](https://github.com/BerriAI/litellm/pull/61423)

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 描述 | 修复状态 |
|--------|------|------|----------|
| ⚠️ 高 | [#61208](https://github.com/BerriAI/litellm/issues/61208) | `/v1/systemone` 与 `/v1/decisions` 的预调用预算预留远高于实际成本 → 导致误报 `budget_exceeded` | 进行中 |
| ⚠️ 高 | [#59906](https://github.com/BerriAI/litellm/issues/59906) | 若存在未知字段，按密钥自动附加 MCP 服务器会静默失败 | 进行中 |
| ⚠️ 中 | [#61693](https://github.com/BerriAI/litellm/issues/61693) | 管理员界面团队管理员编辑无法保存 max_budget，因缺少字段 | 已关闭（修复合并） |
| ⚠️ 中 | [#45796](https://github.com/BerriAI/litellm/issues/45796) | OpenTelemetry 回调丢失工具调用元数据（如工具名称、ID） | 已关闭（修复合并） |
| ⚠️ 中 | [#55036](https://github.com/BerriAI/litellm/issues/55036) | 请求读取后连接丢失会触发两次重试才进入降级流程 | 进行中 |

> ✅ **已修复**：PRs #61423, #61419, #61426, #61434, #61441, #61437, #61417, #61599, #61693  
> 🔄 **进行中**：#61208, #59906, #55036, #61602

---

### **6. 对应用开发者的启示**  
- **预算可靠性**：若您使用小密钥预算或分层计费，需警惕因决策路由上的过度预留导致的误报 `budget_exceeded` 错误（#61208）。请关注修复进度，或在补丁发布前实施临时规避方案。  
- **代理健壮性**：依赖流式工具调用或推理循环的代理流程可能出现数据丢失或对齐异常（如 #61565, #45796）。请确保应用程序能优雅处理部分输出或重构后的响应。  
- **安全与访问控制**：随着 PR #61739，被屏蔽用户将在认证阶段即被拒绝——这提升了审计能力并降低风险暴露。建议结合企业回调使用以实现完全控制。  
- **提供方灵活性**：现在可直接将 NEAR AI Cloud、Bitdeer AI 及 OpenRouter Pareto 路由集成至路由器配置中，无需自定义代码——非常适合多提供方、成本优化的推理流水线。

> 💡 *建议*：当使用通过 `stop_reason` 而非 HTTP 状态码传递失败信号的提供方（如 z.ai、GLM Coding Plan）时，更新您的代理配置以启用新的 `treat_finish_reason_as_failure` 策略。

---  
*简报生成时间：2026-12-26 | 来源：GitHub – BerriAI/litellm*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-26**

---

### **1. 今日亮点**  
Unsloth 团队推出了一系列高影响力性能与稳定性改进，包括 **4位 DoRA 微调可将训练时间减少高达 41%**，以及修复了模型加载、内存追踪和代理状态持久化中的关键问题。关键 PR 支持在资源受限硬件上运行大型模型，提升多 GPU 训练的可靠性，并增强 Studio 对长时间运行的代理工作流的处理能力。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
然而，多个 **关键错误修复与功能增强已合并至主分支**，可能需要下游重新测试：  
- `PR #26778` (4-bit DoRA)：引入显著加速，但若使用旧版配置，可能改变训练行为；请验证微调脚本。  
- `PR #26753`, `#26775`, `#26693`：实现跨对话的持久化推理状态 —— 会改变 Qwen3.6 和 Kimi-K2.6 等模型的默认行为。  
- `PR #26754`：修复 LoRA 精度加载错误（例如，用 FP8 训练的 LoRA 现在能以正确格式加载）。

> 🔗 [PR #26778](https://github.com/unslothai/unsloth/pull/26778) | [PR #26693](https://github.com/unslothai/unsloth/pull/26693)

---

### **3. 新模型与硬件支持**  
- **新增模型支持**：  
  - 通过 `Issue #26514` 添加对 **Ling 3.3 flash (560B-A25B 混合线性 MoE)** 的实验性支持。  
  - 通过 `Issue #25808` 添加对 **Hy4.1-flash (220B-A12B)** 的支持。  
- **硬件与后端更新**：  
  - **ROCm 7.14.1** 现已在 Linux 上默认用于 **RX 9000 系列 GPU**（`PR #26712`）—— 提升矩阵乘法正确性与稳定性。  
  - **ARM64 Ubuntu 上的 CUDA** 现已包含为 DGX Spark 编译的 `audio.cpp` 支持（`Issue #25992`）。  
  - **Apple MLX** 持续优化，提升显存使用效率与兼容性（`Issue #26536`, `#26488`）。

> 🔗 [Issue #26514](https://github.com/unslothai/unsloth/issues/26514) | [Issue #25808](https://github.com/unslothai/unsloth/issues/25808) | [PR #26712](https://github.com/unslothai/unsloth/pull/26712)

---

### **4. 性能与优化**  
- **4位 DoRA 微调** 将每步训练时间减少 **约 41%**（Qwen3 0.6B，RTX 5060 Ti：0.308s → 0.181s）。  
- **DeepSeek-V4.1 训练** 现在避免重复计算已存在于 GPU 内存中的层，提升全量微调时的吞吐量。  
- **FLUX.3 klein INT8** 推理在 RTX 40 系列显卡（8GB VRAM）上 **快 5.2%**，得益于融合核函数优化（`PR #26695`）。  
- **张量/专家并行下的模型打包** 现在再次尊重 `packing=True` 设置（`PR #26776`）。  
- **内存高效的视觉训练**：纯文本 LoRA 训练不再加载未使用的视觉/音频权重（`PR #26720`）。

> 🔗 [PR #26778](https://github.com/unslothai/unsloth/pull/26778) | [PR #26695](https://github.com/unslothai/unsloth/pull/26695) | [PR #26720](https://github.com/unslothai/unsloth/pull/26720)

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复 PR |
|------|----------|--------|--------|
| `llama-server` 在 Qwen3.8 MTP + `--split-mode` 下于 `llama_draft_head_is_metal()` 中崩溃 | 严重 | 开放 | 尚无修复 |
| Studio 在缓存模型标签为空时崩溃 | 高 | 开放 | `PR #26095` |
| 目标模式无法跨对话保持 | 高 | 开放 | `Issue #18819` |
| MCP 服务器在每次新对话中重置为关闭状态 | 中等 | 开放 | `Issue #26234` |
| 活跃请求期间重新加载后“等待服务槽”出现挂起 | 中等 | 开放 | `Issue #26652` |
| 桌面 UI 即使空闲也存在不一致的显存占用 | 中等 | 开放 | `Issue #21946` |

> 🔗 [Issue #26547](https://github.com/unslothai/unsloth/issues/26547) | [Issue #26095](https://github.com/unslothai/unsloth/issues/26095) | [Issue #26652](https://github.com/unslothai/unsloth/issues/26652)

---

### **6. 对应用开发者的意义**  
- **更快地进行微调**：使用 **4位 DoRA**（`PR #26778`）可实现约 40% 的训练周期提速 —— 极适合迭代式代理开发。  
- **构建健壮的代理**：利用 `preserve_thinking`（`PR #26693`）在长对话中维持状态 —— 对目标驱动型代理至关重要。  
- **避免静默失败**：监控生产流程中的回归问题，如 **MCP 服务器重置**（`Issue #26234`）和 **工具调用解析挂起**（`Issue #26651`）。  
- **优化边缘设备部署**：使用 **INT8 压缩**（`PR #26771`）和 **ARM64 CUDA 音频支持**（`Issue #25992`）以应对低内存环境。  
- **规划未来模型支持**：关注 `Issue #26514`（Ling 3.3 flash）和 `#25808`（Hy4.1-flash），以支持即将推出的多模态代理能力。

> 🛠️ 推荐：将本地开发环境更新至 `unsloth 2026.12.16+`，并启用 `preserve_thinking` 测试所有代理逻辑。

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*