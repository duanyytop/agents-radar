# AI 基础设施日报 2026-12-04

> 生成时间: 2026-12-03 21:45 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-04**

---

### **1. 生态概览**

截至2026年末，AI基础设施领域呈现出明显的两极分化：一端是高性能、低层级的推理引擎，另一端则是以开发者为中心、具备智能体特性的接入网关。vLLM与SGLang在内核级优化和推测性解码创新方面处于领先地位，专注于支持新兴架构（如AMD的gfx950/gfx942和NVIDIA SM121）的数据中心级部署。而llama.cpp与Ollama则主导边缘与本地推理，优先考虑跨平台可移植性和易用性，尤其在Apple Silicon、Intel Arc及嵌入式设备上表现突出。LiteLLM与Unsloth作为应用层的关键使能者，前者统一多提供商路由与智能体编排，后者聚焦于简化微调工作流。强化学习原生流水线、多模态模型与量化推理的融合，已将稳定性、内存效率与硬件抽象提升为核心竞争力。

---

### **2. 活跃度对比**

| 项目        | 开放问题 (↑) | 合并的PR (↑) | 最近24小时发布 | 稳定性关注 |
|----------------|------------------|------------------|------------------------|-----------------|
| **vLLM**       | 137              | 48               | 无                   | 高            |
| **SGLang**     | 152              | 32               | 无                   | 关键          |
| **llama.cpp**  | 121              | 29               | **b12969**, b12957     | 高            |
| **Ollama**     | 164              | 18               | 无                   | 关键          |
| **LiteLLM**    | 115              | 15               | **v1.108.24 (LTS)**    | 中等          |
| **Unsloth**    | 109              | 14               | 无                   | 高            |

> ✅ *洞察：* vLLM在开发活跃度上领先；尽管活动量适中，但Ollama与SGLang表现出最高的不稳定性风险。LiteLLM在持续进行安全修复与路由优化的同时，推出了稳定的LTS版本，尤为突出。

---

### **3. 模型支持竞赛**

| 新模型 / 架构 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4**                | ✅   | ❌     | ✅        | ❌     | ❌      | ❌      |
| **Amazon-FMR/Ergo (1.1T MoE)** | ✅   | ❌     | ❌        | ❌     | ❌      | ❌      |
| **Kimi K2.5 / GLM-V / Qwen3.5** | ✅   | ✅     | ❌        | ❌     | ❌      | ❌      |
| **Granite Docling V2 2B** | ❌   | ❌     | ✅        | ❌     | ❌      | ❌      |
| **Ascend 310P NPU**      | ❌   | ✅     | ❌        | ❌     | ❌      | ❌      |
| **AMD MI35x / gfx950/gfx942** | ✅   | ✅     | ✅        | ❌     | ❌      | ⚠️ (仅限Windows问题) |
| **Intel XPU (OpenVINO/SSD offload)** | ❌   | ✅     | ✅        | ✅     | ❌      | ⚠️ (静默退出码8) |
| **Apple MLX (M系列)** | ❌   | ❌     | ❌        | ✅     | ❌      | ❌      |

> 🏆 **领先者：** **vLLM** 保持最广泛的模型与硬件覆盖，尤其在企业级多模态及ROCm支持方面优势明显。  
> 🔥 **新兴边缘势力：** **SGLang** 正迅速拓展至小众加速器（如Ascend、Intel XPU），正定位为异构环境下的未来兼容运行时。

---

### **4. 性能前沿**

| 优化方向           | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------|------|--------|-----------|--------|---------|---------|
| **KV缓存效率**     | ✅✅✅ (FP8, 稀疏, 量化) | ✅✅ (AOT固定, RadixAttention) | ✅✅ (Intel xe_fa, 共享位置) | ✅ (上下文缓存) | ❌ | ✅ (Qwen3.8-Flash索引器估算) |
| **推测性解码**    | ✅✅✅ (SoloSpec, LiLiCorr, TreeFlash) | ✅✅ (EAGLE, DFlash2) | ✅ (dflash2, 草稿) | ⚠️ (与inkling-2-mini联用会崩溃) | ❌ | ⚠️ (auto-DSpark导致性能下降) |
| **量化与权重**| ✅✅✅ (Humming取代Marlin, 直接重载) | ✅ (ROCm上的GGUF) | ✅ (内部操作, 量化KV缓存) | ❌ (内存膨胀) | ❌ | ⚠️ (EXL3验证存在缺口) |
| **内核级调优**     | ✅✅✅ (ROCm HiSparse, RoPE融合) | ✅✅ (小规模FP8 GEMM, AutoRound) | ✅✅ (Vulkan Flash Attention, Metal bf16) | ❌ (OOM崩溃) | ❌ | ⚠️ (Windows ROCm下堆损坏) |
| **内存与显存管理**| ✅✅ (容错, 动态重载) | ✅ (MoE复用, SSD卸载RFC) | ✅✅ (MoE临时空间复用, 预填充对齐) | ⚠️ (前缀缓存无界) | ❌ | ⚠️ (上下文UI需加载后才可见) |

> 💡 **主导趋势：** 所有项目正趋同于**量化KV缓存**、**感知MoE的内存复用**以及**通过自草稿或树结构实现的推测性解码**。vLLM与SGLang在内核专精上领先；llama.cpp则在跨后端效率方面表现卓越。

---

### **5. 层级定位**

| 项目        | 主要层级                     | 核心差异化 |
|----------------|-----------------------------------|--------------------|
| **vLLM**       | **推理引擎（核心）**       | 最高性能，完整Rust前端对齐，生产级强化学习支持 |
| **SGLang**     | **推理引擎 + 运行时**    | 统一API.v1，实验性NPU支持，强调整合与交付可靠性 |
| **llama.cpp**  | **本地运行时（边缘/私有部署）**  | 最大可移植性（Vulkan, Metal, Hexagon），轻量级，依赖极少 |
| **Ollama**     | **本地网关 + UX层**      | 开发者优先的CLI/UI，模型加载迅速，但在负载下不稳定 |
| **LiteLLM**    | **网关 / MCP编排器**    | 多提供商路由，智能体身份（Okta），护栏机制，成本追踪 |
| **Unsloth**    | **微调 + Studio运行时**  | 简化LoRA训练，异步检查点，但在混合后端下脆弱 |

> 📌 **战略洞察：** vLLM与SGLang正成为云规模大模型服务的基础引擎。LiteLLM与Ollama扮演“最后一公里”开发者入口角色，而Unsloth则聚焦研究者与微调用户。llama.cpp仍是离线、资源受限环境的首选。

---

### **6. 趋势信号**

#### 🔍 **关键行业趋势提炼：**
1. **硬件普惠化**：AMD ROCm与Intel XPU已不再是小众选择——它们成为新功能发布的中心（如SGLang对Ascend/ROCm/GGUF的支持，Ollama对OpenVINO的提案）。这标志着向**多供应商推理栈**的转变。
2. **自推测是未来**：vLLM的SoloSpec与SGLang的EAGLE表明，**模型可通过训练好的LoRA或树结构自主生成输出**，减少对外部草稿模型的依赖，显著提升连贯性。
3. **稳定性优于功能**：尽管功能快速迭代，但**关键回归问题仍主导问题追踪列表**（如Ollama系统冻结、Unsloth堆损坏）。这暗示成熟度滞后于创新速度——开发者必须优先重视**韧性测试**。
4. **量化统一化**：NVIDIA平台从Marlin转向Humming，预示着向**标准化、高效量化**的推进，这是实现规模化部署的前提。
5. **以智能体为中心的设计**：LiteLLM的Okta集成、vLLM的`Render` gRPC、SGLang的流式KV事件，均指向**结构化、可追溯的智能体工作流**将成为下一前沿。

#### 🛠 **开发者应重点关注：**
- **监控vLLM的`SoloSpec`与`Humming`采用情况** —— 它可在无需外部基础设施的前提下，实现高一致性、低延迟的智能体。
- **若运行大上下文或Apple Silicon任务，请避免升级至Ollama `0.40.19`** —— 已知崩溃与内存泄漏问题依然存在。
- **生产网关请使用LiteLLM的`lts`标签**；避免使用`latest`，因其包含CVE与破坏性变更。
- **对于AMD/ROCm用户**：预计在Windows上存在不稳定性——请锁定已知稳定版本，并在Unsloth中禁用自动推测解码。
- **准备应对混合后端**：随着SGLang与vLLM扩展至Intel XPU与Ascend，未来应用中**跨加速器路由逻辑**将成为必备能力。

---

> ✅ **最终结论：** 生态正在快速成熟——但**稳定性、内存安全与统一工具链仍是最大挑战**。对于生产系统，**vLLM + LiteLLM + llama.cpp（边缘）** 构成稳健组合。对于智能体与研究场景，**SGLang + Unsloth + vLLM** 提供前沿能力，但需谨慎验证。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# vLLM Digest – 2026-12-04

---

### **1. 今日亮点**

vLLM 项目持续推进前端全 Rust 化的进程，并在多模态与强化学习（RL）工作负载的生产级支持方面取得关键进展，包括推测解码（SoloSpec）的优化、针对 Qwen3.8-Flash 与 Muse Spark 在 gfx950/gfx942 架构上的 ROCm 性能调优，以及为强化学习流水线带来的容错性与模型重载的基础性改进。

值得注意的是，社区正逐步统一量化策略——Marlin 将逐步被 Humming 取代，覆盖所有 NVIDIA 架构；同时新提交的 PR 已默认启用权重直接重载，显著降低了动态训练场景下的开销。

---

### **2. 发布与破坏性变更**

- **无**  
  过去 24 小时内未发布新版本。最新稳定版仍为 `v0.29.0`，但夜间构建已包含近期对推测解码（`SoloSpec`）、ROCm 内核及 `vllm.Render` gRPC 服务的更新。

> 🔗 [GitHub Releases](https://github.com/vllm-project/vllm/releases)

---

### **3. 新模型与硬件支持**

#### ✅ **新增模型**
- **Amazon-FMR/Ergo**：新增对 1.1T 参数 MoE 模型的支持，上下文长度最高达 100 万，并提供专用 DSpark 草稿检查点 ([PR #71117](https://github.com/vllm-project/vllm/pull/71117))。
- **Kimi K2.5 / GLM-V / Qwen3.5**：通过 ViT 编码器优化，持续推进视觉语言模型的集成工作 ([Issue #38175](https://github.com/vllm-project/vllm/issues/38175))。

#### ✅ **硬件与后端**
- **ROCm (AMD)**：  
  - 针对 `gfx950`（MI355X）与 `gfx942`（Muse Spark）架构，全面跟踪并优化 `Qwen3.8-Flash` 与 `Muse Spark Open PTPC-FP8` 模型性能 ([Issues #59575](https://github.com/vllm-project/vllm/issues/59575), [#64018](https://github.com/vllm-project/vllm/issues/64018))。  
  - ROCm 上启用 HiSparse ([PR #60358](https://github.com/vllm-project/vllm/pull/60358))，提升稀疏注意力效率。
- **NVIDIA SM121 (DGX Spark GB10)**：  
  - 报告 `Nemotron-3.5-Lightning-NVFP4` 在 `v0.29.0` 之后出现约 16% 的解码速度下降，尚未修复 ([Issue #59770](https://github.com/vllm-project/vllm/issues/59770))。

#### ✅ **量化格式**
- **MXFP4, MXFP8, NVFP4, FP8, INT4/INT8 GPTQ/AWQ**：Humming 现已覆盖所有原 Marlin 支持的格式，正推动在 NVIDIA 架构上全面替换 Marlin ([Issue #65560](https://github.com/vllm-project/vllm/issues/65560))。

---

### **4. 性能与优化**

- **推测解码（SoloSpec）**：  
  三项重要 PR 已合并，引入了 **基于训练好的 LoRA 适配器的自推测解码** ([PR #71379](https://github.com/vllm-project/vllm/pull/71379))、**LiLiCorr 相关性草稿生成** ([PR #71382](https://github.com/vllm-project/vllm/pull/71382)) 以及 **基于树结构的草稿生成**（搭配 TreeFlash 头）([PR #71391](https://github.com/vllm-project/vllm/pull/71391))。这些技术使生成路径更准确、连贯，且无需依赖外部草稿模型。

- **ROCm 优化**：
  - `gfx950` 上 `Qwen3.8-Flash-Next-Quark-MXFP4` 的性能提升已在 [#59575](https://github.com/vllm-project/vllm/issues/59575) 中追踪。
  - `gfx942` 上 `Muse-Spark-Open-816B-A42B-Quark-PTPC-FP8` 的优化计划正在进行中 ([Issue #64018](https://github.com/vllm-project/vllm/issues/64018))。

- **内核级改进**：
  - 修复 ROCm 上 kpool 解码尾环更新中 `num_warps` 错误配置的问题 ([PR #66822](https://github.com/vllm-project/vllm/pull/66822))。
  - 在 gfx950 的 mono 内核上启用 FP8 KV 缓存支持稀疏 MLA ([PR #67560](https://github.com/vllm-project/vllm/pull/67560))。
  - 提升 ROCm 平台上 Transformers 后端的 RoPE + KV 缓存融合性能 ([PR #71456](https://github.com/vllm-project/vllm/pull/71456))。

---

### **5. 稳定性与回归问题**

| 严重性 | 问题 | 概述 | 修复状态 |
|--------|------|--------|-----------|
| ⚠️ 高 | [#59770](https://github.com/vllm-project/vllm/issues/59770) | `Nemotron-3.5-Lightning-NVFP4` 在 DGX Spark（GB10/SM121）上解码速度下降约 16%（自 `v0.29.0` 起） | ❌ 尚未解决 |
| ⚠️ 高 | [#71394](https://github.com/vllm-project/vllm/issues/71394) | `gemma4_unified w4a16` 检查点因 `hidden_size` 不匹配（期望 3840，实际 256）而加载失败 | ❌ 未解决 |
| ⚠️ 中 | [#66960](https://github.com/vllm-project/vllm/issues/66960) | SM80/Ampere DSA 模型因 Triton 回退机制移除，在引擎初始化阶段硬崩溃 | ❌ 回归；暂无修复 PR |
| ⚠️ 中 | [#66460](https://github.com/vllm-project/vllm/issues/66460) | gfx950 上 paged FlexAttention 输出与连续变体存在 1 个 BF16 ULP 的精度差异 | ❌ 已知精度偏差 |

> 💡 *注意：* 多个稳定性问题涉及量化模型（GLM、Gemma）及 ROCm 特定内核行为——对生产部署至关重要。

---

### **6. 对应用开发者的意义**

- **使用 `vllm.Render` 构建健壮网关**：通过 gRPC 或 HTTP 使用 `vllm.Render` 实现本地分词、渲染与反渲染请求——非常适合前缀感知路由与智能体编排 ([Issue #65503](https://github.com/vllm-project/vllm/issues/65503), [#67652](https://github.com/vllm-project/vllm/issues/67652))。未来版本将支持结构化输出与 SSE 包装。

- **利用 SoloSpec 实现自草稿智能体**：借助 `SoloSpec`，你的模型可通过小型 LoRA 适配器充当自身草稿器——完美适用于低延迟、高一致性的智能体工作流 ([PR #71379](https://github.com/vllm-project/vllm/pull/71379))。

- **减少配置意外**：弃用环境变量、转向结构化配置的举措 ([Issue #25700](https://github.com/vllm-project/vllm/issues/25700)) 将提升配置清晰度，降低 CI/CD 流水线中的调试负担。

- **准备迎接原生强化学习工作流**：随着权重重载默认开启 ([PR #71471](https://github.com/vllm-project/vllm/pull/71471)) 以及容错性 RFC 推进中 ([Issue #69590](https://github.com/vllm-project/vllm/issues/69590))，vLLM 正逐步成为强化学习推理与训练循环的一流平台。

> 📌 **行动建议**：若你使用 AMD GPU 或进行强化学习训练，请关注 [#59575](https://github.com/vllm-project/vllm/issues/59575) 与 [#69590](https://github.com/vllm-project/vllm/issues/69590)——性能与可靠性提升即将到来。

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

# SGLang 消息简报 — 2026-12-04

---

### **1. 今日重点**  
SGLang 生态系统正持续推动向 **SGLang 1.0** 前进，核心工作聚焦于稳定性、CI 可靠性以及硬件扩展。关键进展包括：**首次实验性支持 Ascend 310P NPU**、新增 **ROCm/GGUF 量化能力**，以及持续推进 **路由与处理层 API.v1 的统一**。当前主要关注点仍为解决不稳定的 CI 流水线和长期存在的 CUDA/ROCm 崩溃问题。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何发布或破坏性变更。*  
然而，**SGLang 1.0 正在积极准备中**（详见 [#50045](https://github.com/sgl-project/sglang/issues/50045)），重点包括：  
- 用显式错误替代静默的配置变更  
- 明确 1.x 系列的稳定兼容性策略  
- 预计从 0.5.x 升级至 1.0 会带来破坏性变更；详见 [升级说明](#upgrade-notes)

---

### **3. 新模型与硬件支持**  
- **Ascend 310P NPU**：通过 PR [#54960](https://github.com/sgl-project/sglang/pull/54960) 添加实验性后端支持，目标设备为 Atlas 300I Duo。  
- **ROCm + GGUF**：ROCm 上现已完整启用 GGUF 量化功能（PR [#54526](https://github.com/sgl-project/sglang/pull/54526))——支持 AMD 平台上的密集型与 MoE 模型。  
- **Ming-Image-0.2-Design-Layer**：新增对这一多模态图像生成模型的支持（PR [#54998](https://github.com/sgl-project/sglang/pull/54998))。  
- **T-Head PPU**：已规划上游支持 Zhenwu 810/810e/M890P 的路线图（问题 [#37519](https://github.com/sgl-project/sglang/issues/37519)）。  
- **Intel XPU**：提出 RFC 方案，支持基于 SSD 层卸载的分页专家机制及前瞻专家调度（LES）（问题 [#46520](https://github.com/sgl-project/sglang/issues/46520)）。

---

### **4. 性能与优化**  
- **AMD ROCm**：  
  - 为 gfx950 上的 MiniMax-M3.1 TP4 添加小规模 FP8 GEMM 内核（PR [#54983](https://github.com/sgl-project/sglang/pull/54983)）。  
  - 修复 AutoRound 重映射及 ROCm 扩散检查（PR [#55124](https://github.com/sgl-project/sglang/pull/55124)）。  
- **NVIDIA Hopper (SM90)**：  
  - GLM-5.3-Flash 性能优化正在进行中（追踪 [#45373](https://github.com/sgl-project/sglang/issues/45373)）。  
- **推测解码**：  
  - 在 ROCm 上为 GLM-5.3-Flash 添加 EAGLE 草稿树支持（PR [#54755](https://github.com/sgl-project/sglang/pull/54755)）。  
  - 在 SM100 上优化 DFlash2 候选选择（PR [#50621](https://github.com/sgl-project/sglang/pull/50621)）。  
- **内存与内核效率**：  
  - 通过 RadixAttention 中的 KV-Cartridges 实现 AOT 固定前缀缓存（问题 [#53151](https://github.com/sgl-project/sglang/issues/53151)）。  
  - GPU-delta 权重更新与就地权重同步（PR [#42210](https://github.com/sgl-project/sglang/pull/42210)）。

---

### **5. 稳定性与回归问题**  
- **严重崩溃（CUDA）**：  
  - `CUDA coredump tracker` (#26340) 已有 411 条评论——仍在自动收集来自 `pr-test.yml` 的核心转储文件。优先级极高，可能影响 CI 可靠性。  
- **ROCm / AMD**：  
  - `--enable-deterministic-inference` 在 RDNA GPU 上因 LDS 内存溢出失败（问题 [#48968](https://github.com/sgl-project/sglang/issues/48968)）。  
  - `test_tree_attention.py` 因 FlashAttentionBackend 缺失 `device_capability` 属性而失败（PR [#55026](https://github.com/sgl-project/sglang/pull/55026)）。  
- **模型特定崩溃**：  
  - EAGLE 推测解码在 OPT 模型上崩溃（`'OPTModel' object has no attribute 'embed_tokens'`）（问题 [#54854](https://github.com/sgl-project/sglang/issues/54854)）。  
  - `--attention-backend flashmla` 在非 MLA 模型上崩溃（`'ModelConfig' object has no attribute 'kv_lora_rank'`）（问题 [#54851](https://github.com/sgl-project/sglang/issues/54851)）。  
- **CI 基础设施**：  
  - 自 11 月 22 日起，夜间 Docker 镜像因运行器故障已停止构建（问题 [#53341](https://github.com/sgl-project/sglang/issues/53341)）。  

> ✅ **正在修复**：多个 PR 正在解决测试基础设施与回归问题（如 #55124, #55026）。

---

### **6. 对应用开发者的影响**  
- **开发阶段请预期不稳定**：不稳定的测试（#42752）与高频率的 CI 失败仍然存在——建议使用 `/sglang-pr-babysit` 工作流进行验证。  
- **新硬件 = 新部署选项**：现在可支持在 **Ascend 310P**、**AMD MI35x** 和 **Intel XPU** 上部署模型，并具备完整的 MoE 与推测解码支持。  
- **更精细的推理行为控制**：可通过 PR（如 #54472）提供的 `api.v1` API 实现流式 KV 缓存事件推送与动态上下文管理（`use_remaining_context`）。  
- **优化多模态工作流**：对 Qwen/Kimi 图像几何保持的修复（#55100）确保在 EPD（编码器-处理器-解码器）路径下输出一致。  
- **避免已知崩溃模式**：除非使用 `flashinfer`、`fa3` 或 `triton`，否则不要在 ROCm 上使用 `--speculative-eagle-topk > 1`；避免在非 MLA 模型上使用 `flashmla`。  

👉 **行动建议**：在从 0.5.x 升级前，请密切关注 #50045（SGLang 1.0）中的破坏性变更。使用最新 CI 修复，在 AMD/ROCm 上以 GGUF 模型进行测试。

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 消息简报 – 2026-12-04**

---

### **1. 今日亮点**  
最新开发周期聚焦于 **Vulkan 与 Metal 后端优化**，重点提升 Flash Attention 和量化 KV 缓存支持，显著改善 Intel 与 Apple GPU 上的性能表现。一项关键 PR 为 Intel 的 xe_fa 内核新增了 **量化 KV 缓存支持**，彻底解决了长期存在的回退至标量路径的问题。与此同时，新增对 **Qwen4** 与 **Granite Docling V2 2B** 模型的支持，进一步拓展了多模态与大容量推理的应用生态。

---

### **2. 发布与破坏性变更**  
- **发布 b12969**：完整支持 **Qwen4** 模型（通过 #33626），贡献者包括 Hugging Face 与 Serveurperso。  
  🔗 [GitHub 发布 b12969](https://github.com/ggml-org/llama.cpp/releases/tag/b12969)  
- **发布 b12957**：通过 `ggml` 引入 **内部操作（internal ops）**（通过 #33000），允许后端实现自定义操作而无需暴露于公共 API。此举为未来扩展性铺路，但若应用依赖内部操作行为，可能需更新以兼容。

  🔗 [GitHub 发布 b12957](https://github.com/ggml-org/llama.cpp/releases/tag/b12957)

---

### **3. 新模型与硬件支持**  
- **新增模型**：  
  - **Qwen4**（通过 #33626）：现已支持完整推理与草稿生成。  
  - **Granite Docling V2 2B**（通过 #33607）：支持视觉连接器、deepstack 特性及通过 `mtmd` 实现的文档分块处理。  
    🔗 [PR #33607](https://github.com/ggml-org/llama.cpp/pull/33607)  
- **硬件后端**：  
  - **Hexagon（高通）**：深度优化 5×5 卷积内核，引入双缓冲 DMA（通过 #32979）。  
  - **Metal（Apple M 系列）**：现支持 **bf16 K/V 张量**，并修复 `kv_rows` 路径中部分分块处理问题（通过 #33608）。  
  - **OpenVINO**：升级至 **OV 2026.5**，改进集成 GPU 的 USM 使用效率，并支持循环缓存重放（通过 #33505）。

---

### **4. 性能与优化**  
- **Vulkan**：  
  - 在 Intel 的 xe_fa Flash Attention 内核中新增 **量化 KV 缓存支持**（#33636），彻底消除回退至标量路径的情况。  
  - 通过将行索引存储于共享内存并使用独立着色器实例，优化 **Flash Attention 行处理**（#33172）。  
  - 减少预填充阶段的回归问题，并修复 RDNA4 预填充相关缺陷（#33172）。  
- **CUDA**：  
  - 将 D256 两列块的暂存缓冲区大小（`nbatch_K`）从 64 提升至 128，使 K/V 暂存步骤减少一半（#31761）。  
  - 在 RDNA3 架构上，针对 `J=32` 的 Q8_0 MMQ 内核，通过选择性展开避免寄存器溢出（#31751）。  
- **Metal**：  
  - 修复由 `--spec-type draft-dflash2` 引入的 **约 3% 提示处理速度下降** 问题（#33399）；修复待合并。  
- **内存效率**：  
  - **MoE 优化**：在解码阶段复用大型预填充临时空间作为 MoE 缓存（#33473），有效降低显存压力。  
  - **KV 缓存共置**：动态将 KV 缓存设备与注意力张量设备对齐（#33450）。

---

### **5. 稳定性与回归问题**  
- **严重级**：  
  - **Vulkan Flash Attention 回退至 SCALAR 路径** 导致预填充性能呈 O(N²) 崩溃，并引发设备丢失（问题 #27638，22 条评论）。  
    🔗 [问题 #27638](https://github.com/ggml-org/llama.cpp/issues/27638)  
  - **Metal `kv_rows` 部分分块处理错误**，源于不正确的填充逻辑（通过 #33608；修复已合并）。  
- **高严重级**：  
  - **Windows 系统中 `ggml-hrx` 清理路径死锁**，影响所有二进制文件（问题 #33580，2 条评论）。  
    🔗 [问题 #33580](https://github.com/ggml-org/llama.cpp/issues/33580)  
  - **ROCm 机器在大模型下若显存 > 系统内存时会死机**（问题 #33491，2 条评论）。  
    🔗 [问题 #33491](https://github.com/ggml-org/llama.cpp/issues/33491)  
- **其他**：  
  - **SYCL 在 Xe3 平台下除非设置 `GGML_SYCL_USE_ASYNC_MEM_OP=0` 会卡死**（问题 #31547）。  
  - **DeepSeek-V2/V3 转换忽略 `topk_method`、`rope_interleave`，且 YaRN 缩放被重复应用两次**（问题 #33501）。

---

### **6. 对应用开发者的影响**  
- **对于 LLM 网关与智能体**：  
  - 谨慎使用 `--spec-type draft-dflash2`——Metal 平台在 #33399 修复前预计延迟增加约 3%。  
  - 充分利用 **新支持的 Qwen4 与 Granite Docling V2 2B**，实现高级推理与多模态工作流。  
- **对于边缘与本地部署**：  
  - **Intel Arc 与 AMD GPU** 可从更新后的 Vulkan Flash Attention 内核中获益——请确保使用 `b12969+` 以获得最佳性能。  
  - 推荐使用 `-cmoe` + `--split-mode auto` 高效管理 MoE 内存；可考虑通过 #33473 复用预填充临时空间。  
- **对于 CI 与离线构建**：  
  - 在隔离环境中避免使用 `llama serve -hf`——#23156 指出其依赖 Hugging Face 资源。  
- **对于自定义后端集成**：  
  - 内部操作（通过 #33000）为插件式扩展打开通道——请留意后续版本中的潜在破坏性变更。

> ✅ **建议**：为获得 Qwen4 支持与 Vulkan/Metal 稳定性，建议升级至 **b12969 或更高版本**。Intel GPU 用户如需量化 KV 缓存，请关注 #33636。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-04**

---

### **1. 今日亮点**  
Ollama 生态系统持续扩展对硬件和模型的支持，关键改进涵盖 Apple Silicon（MLX）、Intel（OpenVINO）及 AMD Ryzen NPU 平台。围绕内存管理与 GPU 调度的多个高严重性稳定性问题浮现——尤其在双 GPU 系统以及 *inkling-2-mini*、*qwen3.8-flash-next* 等模型上表现明显，反映出复杂工作负载下的压力加剧。针对 MLX 运行器生命周期管理和上下文持久化的大量 PR 活动，表明团队正深入投入本地推理的可靠性建设。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告新发布或破坏性变更。*  
然而，`0.40.19` 及更早版本中的持续变动已引发回归问题：
- `ollama ps` 当前低估模型大小并错误报告 GPU 利用率 ([#19996](https://github.com/ollama/ollama/issues/19996))。
- `embeddinggemma:latest` 模型因张量数量不匹配而无法加载 ([#20129](https://github.com/ollama/ollama/issues/20129))。

> ⚠️ **迁移提示**：从 `0.40.13` 升级至 `0.40.19` 的用户，若使用 `embeddinggemma` 模型，预计将遭遇加载失败，可能需降级或重新拉取模型。

---

### **3. 新模型与硬件支持**  
- **AMD Ryzen NPU**：功能请求 [#5186](https://github.com/ollama/ollama/issues/5186) 呼吁原生支持 Linux/Windows，源于开源驱动的可用性。
- **Intel OpenVINO**：提案 [#2169](https://github.com/ollama/ollama/issues/2169) 希望在 Intel CPU/GPU 上自动启用 OpenVINO 以实现高效推理（如 LLAVA）。
- **Apple Silicon (MLX)**：PRs [#20127](https://github.com/ollama/ollama/pull/20127) 与 [#20130](https://github.com/ollama/ollama/issues/20130) 专注优化 MLX 运行器的速度与进程清理；通过 PR [#20126](https://github.com/ollama/ollama/pull/20126) 新增对 `molmo3` 的支持。
- **RTX Pro 6000 Blackwell**：PR [#20138](https://github.com/ollama/ollama/pull/20138) 为新一代 NVIDIA GPU 添加 CUDA WOA 预设支持。

---

### **4. 性能与优化**  
- **内存效率修复**：PR [#20116](https://github.com/ollama/ollama/pull/20116) 解决小显存 GPU（如 4GB VRAM）上的过度分配问题，此前固定 1024 MiB 空闲空间导致不必要的 CPU 退载。现可动态调整空闲内存目标。
- **推理加速**：PR [#20127](https://github.com/ollama/ollama/pull/20127) 通过将卷积操作折叠进注意力机制，优化 Metal 上的 *Inkling 2 Mini* 推理，减少内核启动次数，提升吞吐量。
- **上下文缓存**：PR [#19745](https://github.com/ollama/ollama/pull/19745) 引入非活跃对话状态的异步检查点机制，可在内存回收后实现更快恢复。
- **JSON 渲染优化**：PR [#20136](https://github.com/ollama/ollama/pull/20136) 移除 JSON 输出中的 HTML 转义，提升工具兼容性并降低解析开销。

---

### **5. 稳定性与回归问题**  
今日报告中高严重性问题占据主导：

| 问题 | 严重性 | 影响 | 状态 |
|------|----------|--------|--------|
| [#19879](https://github.com/ollama/ollama/issues/19879) – *inkling-2-mini* 导致 DGX Spark 崩溃（内存溢出 + CPU 突增） | 关键 | 系统冻结，需强制重启 | 已关闭 |
| [#19927](https://github.com/ollama/ollama/issues/19927) – 从 0.34.4 升级至 0.40.18 导致系统范围不稳定 | 关键 | 整个 DGX Spark 系统卡死 | 开放 |
| [#20130](https://github.com/ollama/ollama/issues/20130) – MLX 运行器子进程在调度器重启后永不退出 | 高 | Mac Studio 上内存泄漏最高达 145 GB | 开放 |
| [#19891](https://github.com/ollama/ollama/issues/19891) – 前缀缓存快照无限制增长（每条提示约 0.6 GiB） | 高 | 大上下文提示下内存耗尽 | 开放 |
| [#19833](https://github.com/ollama/ollama/issues/19833) – 升级后模型内存占用从 51G 跃升至 127G | 中等 | 无法解释的内存膨胀 | 已关闭 |

> ✅ **修复进展**：目前尚未有直接关联这些关键缺陷的 PR。应优先调查内存分配逻辑与 GPU 驱动初始化流程。

---

### **6. 对应用开发者的启示**  
- **在 Apple Silicon 上运行 `embeddinggemma` 或大上下文模型时，请避免使用 `0.40.19`** —— 可能立即出现失败或内存泄漏。
- **在低显存设备上使用 `--fit` 时需谨慎**：默认 1024 MiB 空闲空间对 4GB GPU 不够理想。建议通过 `OLLAMA_MAX_VRAM=...` 覆盖或采用 PR [#20116](https://github.com/ollama/ollama/pull/20116) 的修复方案。
- **在多 GPU 系统上升级时预期不稳定** —— 尤其是 RTX 4090 + 5090 组合。确保 `CUDA_VISIBLE_DEVICES` 正确设置，并监控是否触发仅 CPU 回退（[#19921](https://github.com/ollama/ollama/issues/19921)）。
- **设计工具时务必具备健壮的错误处理机制**：近期多数问题源于 `/api/embed`、`/api/chat` 或嵌入式模型加载器中的静默失败。应验证响应并实现重试逻辑。
- **善用社区集成**，如 [Desearch Web Search](https://github.com/Desearch-ai/desearch-py-examples/tree/main/ollama-web-search) 与 [Ollama Voice Input](https://github.com/jackche8/voice-input)，以增强代理扩展能力。

> 🔗 **建议**：关注 PRs [#20127](https://github.com/ollama/ollama/pull/20127)、[#20130](https://github.com/ollama/ollama/issues/20130) 与 [#20136](https://github.com/ollama/ollama/pull/20136)，它们将影响性能与可靠性，后续修复即将上线。

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 消息简报 – 2026-12-04**

---

### **1. 今日重点**  
最新 LTS 版本 **v1.108.24** 稳定了关键的代理和 MCP 网关功能，修复了护栏、预算控制及工具路由等核心问题。主要更新包括通过 Okta 集成实现增强的代理身份管理、完成交互中的成本跟踪优化，以及对 protobuf 和 TLS 配置的安全加固。

---

### **2. 发布与破坏性变更**  
- **`v1.108.24` (LTS)**：最新长期支持版本现已发布。请使用 `ghcr.io/berriai/litellm:lts` 保持更新。  
  🔗 [GitHub Release v1.108.24](https://github.com/BerriAI/litellm/releases/tag/v1.108.24)  
- **安全修复**：CVE-2025-4565 影响已发布的镜像，因使用了过时的 `protobuf=5.29.6`。必须升级至 `protobuf>=6.31.1` —— 当前版本受依赖项（`grpcio-status`、`google-generativeai`）锁定限制而无法更新。  
  🔗 [Issue #55854](https://github.com/BerriAI/litellm/issues/55854)  
- **破坏性行为变更**：在 MCP 工具中设置 `require_approval: "never"` 现已在服务端自动执行，可能干扰 Claude Code 等 agentic 客户端发送的客户端 tool_use 事件。  
  🔗 [Issue #37031](https://github.com/BerriAI/litellm/issues/37031)

---

### **3. 新模型与硬件支持**  
- **Cloudflare Workers AI 图像生成**：新增对 Flux 与 Leonardo 图像生成的支持，通过 `/v1/images/generations` 接口调用。  
  🔗 [PR #55828](https://github.com/BerriAI/litellm/pull/55828)  
- **Okta 代理集成**：完整支持管理员仪表盘创建和管理绑定 Okta 的代理，包含委托链与经验证的执行者归属功能。  
  🔗 [PR #55555–#55558](https://github.com/BerriAI/litellm/pulls?utf8=%E2%9C%93&q=is%3Aopen+author%3A%22shrey-berri%22+label%3Afeat%3Aagents)  
- **Azure 内容安全通过 Entra ID**：Azure 内容安全护栏现支持无需密钥的身份认证，通过 Microsoft Entra ID 实现。  
  🔗 [PR #55538](https://github.com/BerriAI/litellm/pull/55538)

---

### **4. 性能与优化**  
- **路由器效率**：修复使用模型别名或通配符时错误的最少负载路由计算问题。现在按部署组统计调用次数，防止过载。  
  🔗 [PR #54171](https://github.com/BerriAI/litellm/pull/54171)  
- **Token 计数**：自定义分词器计数现支持 Hugging Face 仓库 ID 或部分映射，减少冷启动期间的 500 错误。  
  🔗 [PR #55362](https://github.com/BerriAI/litellm/pull/55362)  
- **OTel 指标导出**：OTel v2 指标读取器中硬编码的 5 秒间隔阻止了通过 `OTEL_METRIC_EXPORT_INTERVAL` 动态调整，运维人员需手动覆盖。  
  🔗 [Issue #38052](https://github.com/BerriAI/litellm/issues/38052)

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 修复 PR |
|--------|------|-------|------|
| ⚠️ 高 | 团队拥有的密钥上 `opted_out_global_guardrails` 被忽略 | 开放 | N/A |
| ⚠️ 高 | `ssl_verify` 静默移至 `extra_body`，导致自定义 CA 证书失效 | 开放 | N/A |
| ⚠️ 高 | `vertex_ai/deepseek-v4.1-flash-maas` 输出 token 上限设为 100 万 → 达限请求返回 400 | 已关闭 | [PR #55999](https://github.com/BerriAI/litellm/pull/55999) |
| ⚠️ 中 | 原生 `/messages` 流在未记录 `message_stop` 时结束，仍标记为成功 | 开放 | N/A |
| ⚠️ 中 | 代理重启后若 `store_model_in_db=false`，数据库护栏将失效 | 开放 | N/A |
| ⚠️ 低 | `DecisionsResponse` 在消息脱敏过程中被替换为 dict | 开放 | N/A |

> 注：多个高危问题影响企业部署的安全性、计费准确性和系统稳定性。

---

### **6. 对应用开发者的意义**  
- **生产环境使用 `lts` 标签**，确保运行稳定且经过测试的版本。除非测试新功能，否则避免使用 `latest`。  
- **护栏与预算逻辑**：若使用基于团队的密钥或数据库支撑的护栏，请注意禁用与重启相关的问题——重启后务必验证行为是否正常。  
- **Agentic 客户端**：使用 `MCP.auto_execute(require_approval="never")` 时需谨慎，可能破坏 Claude Code 等客户端的工具调用流程。建议改由客户端处理工具调用。  
- **成本准确性**：确保 `custom_cost_per_token` 配置不会重复计算缓存读取（如 Anthropic 场景）。核对支出日志与预期的 token 使用量一致。  
- **代理工作流**：利用新的 Okta 代理支持，在企业环境中构建安全、可审计的委托链。  
- **安全性**：立即升级运行环境以规避 `CVE-2025-4565` —— 将 `protobuf` 锁定在 `6.31.1+` 是必要措施。  

👉 **推荐操作**：  
- 审查所有虚拟密钥的项目绑定（`require_project_for_virtual_key`）—— 最新合并请求中已启用。  
- 检查 `deepseek-v4.1-flash-maas` 等模型的成本映射，防止触发 400 错误。  
- 监控 `/v1/models` 响应是否存在通配符匹配问题（如 `gemini-*` 未出现）。  
- 更新 OpenTelemetry 导出器，使其尊重 `OTEL_METRIC_EXPORT_INTERVAL`。

🔗 [LiteLLM GitHub](https://github.com/BerriAI/litellm) | 🔗 [变更日志 v1.108.24](https://github.com/BerriAI/litellm/releases/tag/v1.108.24)

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-04**

---

### **1. 今日亮点**  
在 Windows 上使用 AMD ROCm 的用户仍面临严重的稳定性问题，`llama-server` 因堆内存损坏（退出码 `0xC0000374`）而崩溃，并且在推理过程中出现间歇性失败（`0xC0000409`），尤其影响 GGUF 模型如 Inkling-2-Mini。与此同时，Studio UI 中一个关键回归导致上下文长度设置直到模型加载后才可见，阻碍了 OOM 恢复工作流。值得欣慰的是，已合并多个关于异步训练、检查点和量化处理的边缘情况修复。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未检测到新发布或破坏性变更。*  
最新测试版（`v0.1.926-beta`，包版本 `2026.11.13`）保持不变，未报告迁移说明或 API 更新。

---

### **3. 新模型与硬件支持**  
- **ROCm（AMD） on Windows**：对 AMD Radeon 890M（gfx1150）和 8060S（gfx1151）的持续支持挑战依然存在，使用 `HIP 7.14.60850` 时会发生崩溃。这些问题并非新出现，而是持续存在的回归。
- **Intel XPU（LTS 驱动）**：在训练工作流中使用 `bf16` 微调并启用 RoPE 内核时，报告静默失败（退出码 8）([#21244](https://github.com/unslothai/unsloth/issues/21244))。
- **EXL3 检查点**：Studio 现已识别 EXL3 格式，但在切换引擎（vLLM/SGLang）后卸载时失败——这是验证逻辑中的已知缺陷([#21263](https://github.com/unslothai/unsloth/issues/21263))。

---

### **4. 性能与优化**  
- **推测解码开销**：在 RTX 4070 上自动选择 DSpark 导致可测量的解码速度下降（约 10–20% 性能损失），相比禁用推测解码的情况([#21204](https://github.com/unslothai/unsloth/issues/21204))。
- **FP8 按行量化**：Studio 后端优化旨在减少编译开销，确保后台编译不会阻塞快速路径渲染([#21270](https://github.com/unslothai/unsloth/pull/21270))。
- **KV 缓存估算修复**：Studio 现在将 Qwen3.8-Flash-Next 的索引器 KV 缓存纳入显存估算，使 262k 上下文长度下的估算准确率提升约 20%([#21269](https://github.com/unslothai/unsloth/pull/21269))。

---

### **5. 稳定性与回归**  
| 严重程度 | 问题 | 受影响平台 | 状态 | PR / 修复 |
|---------|------|-------------------|--------|---------|
| 严重 | `llama-server` 在 ROCm + Windows 上因堆损坏（`0xC0000374`）崩溃 | AMD Radeon 890M（gfx1150）、8060S（gfx1151） | 开放 | [PR #20451](https://github.com/unslothai/unsloth/pull/20451)（修复重试循环） |
| 严重 | Inkling-2-Mini-GGUF 在约 100 个 token 后出现 `0xC0000409` 崩溃 | Windows + ROCm | 开放 | 尚无修复 |
| 高 | 上下文长度 UI 直到模型加载后才显示 → 阻碍 OOM 恢复 | 所有平台 | 开放 | [Issue #21171](https://github.com/unslothai/unsloth/issues/21171) |
| 高 | Intel XPU 上 `bf16` 微调期间静默出现退出码 8 | Intel LTS 驱动 | 开放 | [Issue #21244](https://github.com/unslothai/unsloth/issues/21244) |
| 中等 | LoRA 适配器重新加载时不必要的基线 GGUF 重载 | 仅限 GGUF 的 LoRA（如 Qwen3.8-Flash-Next） | 开放 | [PR #21256](https://github.com/unslothai/unsloth/pull/21256) |

---

### **6. 对应用开发者的影响**  
- **避免在 AMD 平台上使用自动推测解码**：若在 Windows 上使用 ROCm，应显式禁用推测解码（设为 `None`），以防止意外性能下降([#21204](https://github.com/unslothai/unsloth/issues/21204))。
- **主动处理上下文长度**：不要依赖 UI 在 OOM 场景下调整上下文长度——应在客户端实现预加载验证或回退机制。
- **警惕混合后端环境**：在同时拥有 NVIDIA 与 AMD GPU 的系统上，确保 `UNSLOTH_FORCE_ROCM_TORCH=1` 能通过配置持久化跨更新保留([PR #20461](https://github.com/unslothai/unsloth/pull/20461))。
- **检查量化兼容性**：使用 `bitsandbytes`、`FP8` 或 `compressed-tensors` 检查点时，避免加载后切换引擎——验证不完整([#21262](https://github.com/unslothai/unsloth/issues/21262))。
- **使用显式错误处理**：由于错误提示弹窗在失去焦点时会自动消失且不支持复制/暂停，建议实现日志钩子或诊断导出功能以支持稳健调试([#21169](https://github.com/unslothai/unsloth/issues/21169))。

> ✅ *建议*：在 AMD/Intel 硬件上用于生产环境时，锁定稳定版本，并密切关注 `UNSLOTH_ZOO_DISABLE_GPU_INIT` 与 `UNSLOTH_PARALLEL=auto` 的行为。

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*