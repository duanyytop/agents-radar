# AI 基础设施日报 2026-12-06

> 生成时间: 2026-12-06 03:27 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

### **跨项目AI基础设施生态报告 – 2026-12-06**

---

#### **1. 生态概览**  
截至2026年末，AI推理与服务领域正迅速向**高吞吐、低延迟、多模态、跨平台部署**方向收敛。各项目日益聚焦于在多样化硬件（从消费级GPU到边缘SoC及NPU加速器）上对下一代模型（Qwen4、MoE、Mamba2）进行优化。一个明显的趋势是：**生产就绪的稳定性**、**安全的CI/CD流水线**以及**以智能体为中心的工作流**正成为核心关注点，同时对可复现性、内存安全性与成本感知推理也给予了高度重视。生态系统已超越单纯性能指标，如今更注重可靠性、正确性与开发者体验。

---

#### **2. 活动对比**

| 项目       | 开放问题 | 开放PR | 发布状态         | 关键活动重点                     |
|---------------|-------------|----------|------------------------|----------------------------------------|
| **vLLM**      | 78          | 142      | 无新版本发布（开发中）   | 调度器创新，FP8/NVFP4修复 |
| **SGLang**    | 63          | 91       | v1.0路线图活跃    | 多模态、HiCache、SM120支持   |
| **llama.cpp** | 58          | 117      | `b13023`、`b13017`、`b13007` | Hexagon/Vulkan/CUDA内核调优     |
| **Ollama**    | 82          | 67       | `v0.40.22-rc0` 已发布 | ROCm/Windows稳定性，VRAM修复     |
| **LiteLLM**   | 45          | 78       | `v1.114.0-dev.2`，LTS `v1.108.26` | 安全加固，工具链修复    |
| **Unsloth**   | 76          | 89       | 无新版本发布         | MoE优化，NVFP4，上下文管理 |

> *注：问题/PR数量反映截至2026-12-06的GitHub状态。Ollama和LiteLLM发布频率更高；vLLM与SGLang在功能创新方面领先。*

---

#### **3. 模型支持竞赛**

| 新模型 / 架构       | 支持项目                          | 说明                                                                 |
|-------------------------------|----------------------------------------|----------------------------------------------------------------------|
| **Qwen4Exp**                  | vLLM、SGLang、llama.cpp、Unsloth       | 通过融合GEMM、PLE合并及MTP优化实现完整支持。vLLM在推测解码集成方面领先。 |
| **Qwen4-35B-A3B (MoE)**       | SGLang（Ascend 950）、Unsloth（MLX）、vLLM（ROCm） | SGLang在Ascend上早期启动；Unsloth聚焦MLX/macOS。vLLM支持前缀缓存与MTP草稿继承。 |
| **DeepSeek-V4.1-Flash (SM120)** | SGLang（PR #55715–#55716）             | 首个在SM120上原生支持FP4 KV缓存 + MXFP8 SWA的项目。 |
| **Gemma 4 全球层**      | vLLM（Issue #68778）                   | 提议仅存储一次KV缓存——独特的效率设计。 |
| **Kimi-K2.5/K3 & Qwen-VL**    | SGLang（bit-exact预处理）       | 通过#55535/#55512强制实现GPU可复现性——行业首创。 |
| **FreeTPU / Cambricon MLU**   | llama.cpp（初期阶段）、SGLang（跟踪） | 新兴开源硅支持；仍处于实验阶段。 |

✅ **胜出者**：**SGLang** —— 在新模型家族与架构（尤其是SM120、Ascend）的采纳速度上最快。  
⚠️ **差距**：Unsloth尽管需求旺盛，但在macOS/MLX支持上滞后；vLLM面临关键量化缺陷。

---

#### **4. 性能前沿**

| 优化方向        | 领先项目                              | 关键进展                                                                 |
|--------------------------|-----------------------------------------------|----------------------------------------------------------------------------------|
| **KV缓存与内存**    | vLLM、SGLang、Unsloth                         | `peek-lpm`调度器（vLLM），SPARE压缩（vLLM），token-scale FP4（SGLang），溢出感知固定（Unsloth） |
| **量化**         | vLLM（FP8/NVFP4）、Unsloth（NVFP4 QAT）、llama.cpp（F8_E4M3） | Unsloth实现LoRA步骤快1.74倍；llama.cpp新增少数行MMQ用于F8 |
| **内核级调优**  | llama.cpp（Hexagon/HMX、Vulkan）、Unsloth（sm_120） | HMX ping-pong分块（b13023），dual_hvx GEMM，融合4位解码（+6.6%） |
| **批处理与调度**| vLLM（`peek-lpm`）、SGLang（混合缓存修复）   | vLLM的`peek-lpm`在前缀重用场景中降低TTFT；SGLang修复重新填充漏洞 |
| **分布式服务**  | SGLang（CustomAllReduceV2）、vLLM（MTP草稿）   | SGLang推动超PCIe P2P传输；vLLM优化ROCm上的MTP草稿继承 |

🔥 **趋势**：**面向特定硬件的微内核优化**已成为当前最主要的性能差异来源——尤其在AMD（RDNA3/4）、Intel Arc、Apple Silicon及新兴NPU平台上。

---

#### **5. 层级定位**

| 项目       | 主要层级               | 角色概述                                                                 |
|---------------|-----------------------------|------------------------------------------------------------------------------|
| **vLLM**      | **推理引擎**        | 高性能、可扩展引擎；众多云大模型网关的核心。聚焦：调度、内存、量化。 |
| **SGLang**    | **多模态服务端平台** | 具备内置多模态、智能体路由与HiCache的端到端运行时。弥合推理引擎与应用之间的鸿沟。 |
| **llama.cpp** | **本地运行时 / 边缘推理** | 通用本地执行器；适用于设备端、嵌入式及隐私敏感型应用。在移动/边缘硬件上表现最强。 |
| **Ollama**    | **开发者网关 / CLI工具** | 简化本地推理层；以用户界面驱动，聚焦模型。作为通往底层引擎的友好入口。 |
| **LiteLLM**   | **通用API网关**   | 将多个后端（vLLM、SGLang、NVIDIA NIM、Gradient AI）整合为单一接口。对多语言部署至关重要。 |
| **Unsloth**   | **微调 + 推理优化器** | 专精于高效训练（LoRA）与优化推理（MoE、上下文管理）。面向高效率流水线。 |

📌 **层级融合**：LiteLLM与SGLang正在模糊边界——既充当网关，也提供全栈推理平台。Unsloth与llama.cpp仍深植于底层执行。

---

#### **6. 趋势信号**

**从2026-12-06活动提取的关键行业趋势：**

1. **以智能体为中心的设计已成为主流**  
   → vLLM的推测解码电路断路器（RFC #71275）、SGLang的`tool_choice`验证、Unsloth计划中的智能体路由，表明**智能体可靠性**已不再是事后补充。

2. **硬件多样性要求专用优化**  
   → Hexagon（移动端）、RDNA3/4（AMD）、SM120（RTX 50系列）、NPU（高通、FreeTPU）均有专属PR。这证实了**不存在“一劳永逸”的推理栈**。

3. **安全与可复现性不容妥协**  
   → LiteLLM的Cosign校验、SGLang的bit-exact预处理、vLLM的`dump-config`提案，反映出生产环境中对**可审计性与一致性**的需求日益增长。

4. **生产环境优先考虑稳定性 > 速度**  
   → 多个关键回归出现在FP8、ROCm与Windows环境（如vLLM #54521、Ollama #17847），凸显**正确性已高于原始吞吐量**。

5. **模型服务正演变为可组合堆栈**  
   → LiteLLM充当粘合剂；SGLang提供端到端运行时；vLLM提供引擎骨架。开发者必须现在**编排多个层级**，而非仅选择单一工具。

---

### ✅ **面向应用开发者的可操作建议**
- **避免在修复vLLM #54521前将`Qwen3.8-Flash-Next-FP8`投入生产**——输出存在非确定性。
- **使用`v1.108.26`或`v1.114.0-dev.2`版本的LiteLLM**——优先保障安全性和稳定流式行为。
- **仅在使用回退机制的前提下，在ROCm/gfx1151系统上测试Qwen4**——避免状态泄漏风险。
- **在vLLM中启用`peek-lpm`**，以应对频繁前缀重用的长上下文智能体。
- **为SGLang 1.0的破坏性变更做准备**——尽早升级配置。
- **监控HiCache与混合缓存行为**——近期漏洞影响多轮对话准确性。

> 🔮 **核心结论**：基础设施生态已不再关乎“选哪个工具”——而是如何为你的智能体、硬件与合规需求**构建正确的技术栈**。稳定性、正确性与跨平台可移植性，如今已是基本门槛。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-12-06**

#### **1. 今日亮点**  
vLLM 项目持续深化对下一代模型与硬件的支持，重点推进 Qwen4Exp 在 ROCm 平台上的推测解码优化，并引入一项新的调度策略（`peek-lpm`），以提升前缀缓存效率。针对 FP8/NVFP4 量化及 GB10/DGX Spark 系统内存管理的高严重性问题正在积极排查，尤其关注贪婪解码中的非确定性行为以及引擎启动时的主机内存耗尽问题。

#### **2. 发布与破坏性变更**  
*过去 24 小时内无新发布。*  
但正在进行的变更包括：  
- **`--scheduling-policy peek-lpm`**（PR #72116）：一种基于 PEEK 论文（arXiv:2607.02525）的新调度策略，优先处理具有缓存前缀的请求。该策略预计将成为高前缀缓存利用率场景下的默认推荐方案。[PR #72116](https://github.com/vllm-project/vllm/pull/72116)  
- **`--dump-config` 提案**（Issue #70265）：一项功能请求，用于将解析后的 `vllm serve` 设置导出为 YAML 格式，便于部署复现。对 DevOps 与 CI/CD 流水线极具价值。[Issue #70265](https://github.com/vllm-project/vllm/issues/70265)

#### **3. 新模型与硬件支持**  
- **Qwen4Exp 支持 Intel Arc XPU**：PR #61644 已移除关键限制，使 Qwen4Exp 可通过序列并行与融合 GEMM 在 Intel GPU 上运行。此举将跨平台推理支持扩展至 CUDA/ROCm 之外。[PR #61644](https://github.com/vllm-project/vllm/pull/61644)  
- **ROCm 平台下 Qwen4-35B-A3B 的优化**：一系列 PR（如 #71967、#72099）已合并，包括 `--quantization-config` 的 MTP 草稿继承、前缀缓存下的融合 GDN 预填充支持，以及单核内核（monokernel）支持。这些优化显著提升了在 AMD GPU 集群上的性能表现。[PR #71967](https://github.com/vllm-project/vllm/pull/71967)，[PR #72099](https://github.com/vllm-project/vllm/pull/72099)  
- **GB10（SM121）支持**：多个问题凸显统一内存（121.7 GiB）面临的挑战，包括 OOM 崩溃（#56824）、persistent_topk 非确定性问题（#54521），以及解码预热阶段的非法内存访问（#72074）。

#### **4. 性能与优化**  
- **推测解码改进**：  
  - PR #71075 实现了融合的 MTP 解码 + 门控 RMSNorm，适用于混合推测前缀批次，在基于 GDN 的模型上可实现更高吞吐量。  
  - RFC #71275 提出“闭环实现 τ 断路器”机制，动态管理非英文或领域不匹配负载下的推测解码。  
- **KV 缓存与内存效率**：  
  - PR #69854 提出对 Mamba2 混合模型的递归状态使用 SPARE 压缩，降低大规模场景下的内存带宽压力。  
  - Issue #68778 建议仅存储一次 Gemma 4 全局层 KV 缓存（容量减少 37.5%），利用注意力核函数的兼容性实现。  
- **调度器与吞吐量**：  
  - `peek-lpm` 调度策略（PR #72116）旨在通过优先接纳前缀缓存请求来降低解码延迟。  
  - PR #71228 优化了 GPU 缓存未命中后 CPU 编码器的复用，避免冗余的 ViT 前向传播。

#### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 描述 | 修复状态 |
|---------|-------|-------------|------------|
| 🔴 严重 | [#54521](https://github.com/vllm-project/vllm/issues/54521) | `Qwen3.8-Flash-Next-FP8` 在提示接近 `indexer_budget`（QSA 切换点）时，贪婪解码出现非确定性行为。五个相同输入产生五个不同输出。 | ❌ 开放 – 影响生产推理正确性 |
| 🔴 严重 | [#72074](https://github.com/vllm-project/vllm/issues/72074) | 2× RTX 5060 Ti 16GB（sm_120）上解码预热阶段因 `qsa_select_paged_decode` 导致非法内存访问。 | ❌ 开放 – 阻碍新款消费级显卡部署 |
| 🟡 高 | [#56824](https://github.com/vllm-project/vllm/issues/56824) | DGX Spark（GB10）上引擎启动崩溃，尽管主机内存剩余约 22 GiB。 | ❌ 开放 – 系统性内存计数错误 |
| 🟡 高 | [#71487](https://github.com/vllm-project/vllm/issues/71487) | A100（SM 8.0）上的批处理无关 matmul 使用通用配置 → 解码速度慢 2–3 倍。目前无调优配置可用。 | ❌ 开放 – 批处理无关路径回归问题 |

#### **6. 对应用开发者的意义**  
- **若服务长上下文模型且频繁重用前缀**（如检索增强型代理、文档摘要工具），请使用 `--scheduling-policy peek-lpm`。该策略可显著降低 TTFT。  
- **在 #54521 修复前，请避免在 `temperature=0` 下使用 `Qwen3.8-Flash-Next-FP8`**——即使输入完全相同，模型也可能返回不一致结果。  
- **在 GB10 与 DGX Spark 系统上需密切监控内存使用情况**，尤其是启用统一内存与 FP8/NVFP4 量化时。若发生 OOM，建议限制 `max_num_seqs` 并启用 `--disable-keep-alive`。  
- **对于视觉语言类应用**，请注意 #70840 后将有更严格的图像限制；请确保客户端逻辑符合托管 API 的约束（如 Claude 的 `--limit-mm-per-prompt`）。  
- **若基于推测解码构建代理系统**，请为动态断路器（RFC #71275）做好准备，并确保提示模板避免引发领域错配而提前退出。

---  
*数据来源：github.com/vllm-project/vllm | 最后更新：2026-12-06*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 摘要 – 2026-12-06**

---

### **1. 今日亮点**  
SGLang 正持续推进至 **SGLang 1.0**，核心功能持续强化，并逐步聚焦于 **多模态 AI 服务、物理 AI（机器人）以及跨后端支持**。关键进展包括为 HiCache 增加原生 FP4 KV 缓存支持、对 Qwen-VL 与 Kimi 模型实现比特级精确的图像预处理，以及 DeepSeek-V4.1 与 SM120 优化的深度集成。社区正积极解决混合缓存及 NPU/AMD CI 流水线中的关键稳定性问题。

---

### **2. 发布与破坏性变更**  
过去 24 小时内无新发布。  
- **SGLang 1.0 路线图 (#50045)**：现已进入主动追踪阶段；由于更严格的配置校验与 API 稳定化，v0.5.x 版本将引入破坏性变更。请参阅 [升级说明](#upgrade-notes) 获取迁移指引。  
- **HiCache L3 配额合约 RFC (#47021)**：提议为基于共享文件系统的 L3 存储引入新语义，使用 `file`、`mooncake` 或 `hf3fs` 时将影响部署设计。

---

### **3. 新模型与硬件支持**  
- ✅ **DeepSeek-V4.1-Flash (SM120)**：通过 PR #55715（原生 KV 记录、MXFP8 SWA、FP4 压缩缓存）、#55716（RTX PRO 6000 配方）和 #55714（优化 GEMV 内核）完成支持。  
- 🚀 **Qwen4-35B-A3B (FP8/BF16)**：在 **Ascend 950 (`arch35`)** 上的 Day-0 引入与优化正在进行中，相关工作见 #55298。  
- 💡 **Kimi-K2.5/K3 与 Qwen-VL**：通过 #55535 和 #55512 强制启用比特级精确的 GPU 预处理，显著提升结果可复现性。  
- 🧩 **寒武纪 MLU 后端**：进度跟踪见 #45615 —— 处于早期阶段但持续开发中。  
- ⚙️ **AMD RDNA3/RDNA4 (gfx1100/gfx1201)**：CI 及上游合并计划已启动，详见 #46900。

---

### **4. 性能与优化**  
- 🔥 **SM120 优化**：  
  - 新增小规模矩阵 W8A16 GEMV 支持 32×32 块 FP8 线性层 (#55714)。  
  - 通过 PCIe P2P 通道推送 CustomAllReduceV2 用于分布式推理 (#55713)。  
- 📈 **HiCache 内存效率**：  
  - 引入按 token 缩放的 FP4 KV 缓存（`MHATokenToKVPoolFP4Host`），有效降低主机内存占用 (#55481)。  
- 🖼️ **图像预处理加速**：  
  - 比特级精确的 GPU 缩放操作减少约 30% 的额外 CUDA 内存使用，且不影响吞吐量 (#55512)。  
- ⏱️ **混合缓存修复**：解决第二轮预填充重新编码完整 prompt 问题 (#52720)，显著改善长对话场景下的首字延迟（TTFT）。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | PR / 修复？ |  
|---------|------|--------|-----------|  
| 严重 | CUDA 核心转储追踪 (#26340) | 开放 | 自动收集；421 条评论 —— 高关注度 |  
| 高 | HiCache L3 键共享缺陷：流水线阶段互相加载对方的 KV (#55639) | 开放 | 正在调查根本原因 |  
| 高 | `tool_choice="required"` 导致丢失旧版 `#/definitions/...` 引用 (#55707) | 开放 | 影响工具调用中的 JSON Schema 解析 |  
| 中 | 扩散基准测试中接受空 `image_paths` (#55695) | 开放 | 已在 #55698 修复 |  
| 中 | 混合缓存在第二轮重新预填充整个 prompt (#52720) | 开放 | 部分修复；需更深层解决方案 |  
| 低 | `multimodal_gen` 在转置的 FP8 权重上失败 (#55635) | 开放 | `WeightsUpdater` 中需修复 |  

> 🔍 *注：多个回归问题源于近期多模态与 HiCache 功能变更——测试覆盖率仍处于高压状态。*

---

### **6. 对应用开发者的启示**  
- **预期更稳定、可投入生产的部署**：SGLang 1.0 即将发布，请为配置与 API 的破坏性变更做好准备。使用 [升级说明](#upgrade-notes) 以确保应用未来兼容性。  
- **充分利用 DeepSeek-V4.1 与 Qwen4-35B-A3B 在新硬件上的能力**：最新 PR 已支持在 **H200、GB300、RTX PRO 6000 与 Ascend 950** 上实现高吞吐、低延迟的服务。  
- **确保工具调用处理稳健**：避免在旧版 draft-07 Schema 中使用 `tool_choice="required"`；务必验证 JSON Schema 结构。  
- **使用 `sglang generate` CLI 扩展功能**：新增参数（`--task`、`--target`、`--conditions`）简化 MiniMax-H3 系列模型的部署流程。  
- **密切关注 HiCache 与多模态行为**：近期漏洞揭示了缓存与预处理中的边缘情况——在生产部署前，务必在预发环境验证端到端正确性。

👉 [查看所有开放问题](https://github.com/sgl-project/sglang/issues) | [加入 Slack 以获取实时更新](https://slack.sglang.io)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp Digest – 2026-12-06**

---

### **1. 今日亮点**  
最新更新聚焦于 Hexagon（HMX/HVX）的深度内核优化、AMD RDNA3/4 Vulkan 性能提升以及 CUDA F8_E4M3 支持，同时在推测解码稳定性和 MoE 专家选择方面取得显著进展。关键修复解决了 Qwen4-35B-A3B MTP 路径中的越界内存访问问题以及 ROCm 上的模型加载卡顿，新提交的 PR 实现了 `qwen4exp` 的融合 QKV 支持并提升了量化灵活性。

---

### **2. 发布与破坏性变更**  
- **b13023**: Hexagon 后端现在通过乒乓分块 tiling、奇数步长 VTCM 填充和深层 GEMM 优化了分块 HMX GATED_DELTA_NET 预填充，对移动 SoC 上的高吞吐推理至关重要 ([#33831](https://github.com/ggml-org/llama.cpp/pull/33831))。
- **b13017**: Vulkan 后端扩展 FA 翻转着色器以支持头宽为 8 的倍数，并优化了视觉解码器的 fp16 矩阵乘法 —— 提升 RDNA3/4 上视觉编码器的吞吐量 ([#33800](https://github.com/ggml-org/llama.cpp/pull/33800))。
- **b13007**: CUDA 新增对 Ada/Ampere GPU 上 F8_E4M3 权重的少行 MMQ 支持 —— 实现高效低比特精度推理 ([#33584](https://github.com/ggml-org/llama.cpp/pull/33584))。

> ⚠️ **迁移提示**：`b13017` Vulkan 修复可能影响依赖部分 KV tile 处理的模型；如使用自定义视觉编码器，请验证行为是否正常。

---

### **3. 新模型与硬件支持**  
- **新模型**：`qwen4exp` 现已完全支持，通过 `convert_hf_to_gguf.py` 合并 PLE 表输入 —— 简化从 NVIDIA Model Optimizer 导出的转换流程 ([#33849](https://github.com/ggml-org/llama.cpp/pull/33849))。
- **硬件后端**：  
  - **Hexagon**：新增对门控增量网络和基于 SVE 的 gemv（`q5_Kx8_q8_K`）的完整 HMX/HVX 微内核支持 —— 适用于边缘 AI 设备 ([#33831](https://github.com/ggml-org/llama.cpp/pull/33831), [#31736](https://github.com/ggml-org/llama.cpp/pull/31736))。  
  - **ROCm**：修复分阶段上传期间 mmap 卡死问题 —— 解决 AMD GPU 上的持续加载问题 ([#31886](https://github.com/ggml-org/llama.cpp/pull/31886), [#33482](https://github.com/ggml-org/llama.cpp/pull/33482))。  
  - **FreeTPU**：新增初始 `ggml-freetpu` 后端，仅支持 F32 MUL_MAT —— 处于早期阶段，但为开源硅加速开辟路径 ([#33715](https://github.com/ggml-org/llama.cpp/pull/33715))。
- **量化**：  
  - **Q2_0 三值支持**已加入 OpenVINO 后端 —— 拓展低比特推理选项 ([#33579](https://github.com/ggml-org/llama.cpp/pull/33579))。  
  - **IQ3_S**：PR 提议禁用幅度项（`--pure iq3_s`）—— 在基准测试中显示更低的 KL 散度 ([#33852](https://github.com/ggml-org/llama.cpp/pull/33852))。

---

### **4. 性能与优化**  
- **Hexagon**：消除 vscatter/vextract 开销，启用 dual_hvx + 深层 HMX GEMM —— 预计在移动 SoC 上预填充延迟降低约 15–25%。
- **Vulkan (AMD)**：优化 FP16 矩阵乘法并扩展 FA 翻转着色器 —— 在 RDNA3/4 上将视觉编码器延迟降低最多 18% ([#33800](https://github.com/ggml-org/llama.cpp/pull/33800))。
- **CUDA**：F8_E4M3 的少行 MMQ 减少注意力计算期间约 30% 的内存带宽占用 —— 对密集型低精度 LLM 至关重要。
- **MoE**：TopK 专家选择现采用编译时边界 → 避免寄存器溢出 → MoE 路由速度最高提升 22% ([#33170](https://github.com/ggml-org/llama.cpp/pull/33170))。
- **MTP**：`qwen4exp` 现支持带有步进视图的融合 QKV —— 消除冗余权重访问并改善缓存局部性 ([#33853](https://github.com/ggml-org/llama.cpp/pull/33853))。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复 PR |
|------|----------|--------|--------|
| [#25618](https://github.com/ggml-org/llama.cpp/issues/25618): 量化目标上的 Draft-MTP 贪心输出发散 | 🔴 高 | 开放 | 尚无修复 |
| [#33673](https://github.com/ggml-org/llama.cpp/issues/33673): Qwen4-35B-A3B 上 `draft-mtp` 深度 ≥2 时 CUDA 非法内存访问 | 🔴 高 | 开放 | 尚无修复 |
| [#33763](https://github.com/ggml-org/llama.cpp/issues/33763): Intel UHD iGPU 上 23k token 提示后 Vulkan 输出为空 | 🟡 中等 | 开放 | 尚无修复 |
| [#30794](https://github.com/ggml-org/llama.cpp/issues/30794): 长提示后 RPC 工作线程损坏 | 🟡 中等 | 已关闭 | 已在 v1.1.0-dev 修复 |
| [#33705](https://github.com/ggml-org/llama.cpp/issues/33705): RMSNorm ROPE 读取越界 | 🟢 低 | 已修复 | [PR #33705](https://github.com/ggml-org/llama.cpp/pull/33705) |

> ✅ **已修复**：RMSNorm 中的越界读取（`b13006`）以及 ROCm 上的 GPU 加载卡顿（`b13017`）。

---

### **6. 对应用开发者的意义**  
- **场景化调优**：针对设备端推理使用 `b13023`（Hexagon），AMD 视觉模型使用 `b13017`（Vulkan），低比特效率需求则使用 `b13007`（CUDA F8）。
- **MTP 谨慎使用**：在 [#33673](https://github.com/ggml-org/llama.cpp/issues/33673) 修复前避免在 `qwen4exp` 上使用 `draft-mtp` —— 深度 ≥2 时可能出现崩溃。
- **模型转换**：对 `qwen4exp` 使用 `convert_hf_to_gguf.py` 并配合 `--fuse-qkv` 与 `--ple-merged` —— 确保兼容性并获得更优性能。
- **内存调试**：启用 `--show-weights` 或使用 `#33631`（待定）以检查每层内存分布 —— 对大型 MoE 部署优化至关重要。
- **未来兼容性**：关注 `#33794`（降级一个 Delta-KL）以实现更智能的自动量化 —— 将很快取代基于启发式的目标大小估算。

> 💡 **实用技巧**：生产服务器建议使用 `ghcr.io/ggml-org/llama.cpp:server-cuda` 并搭配 `b13007+` 版本，通过 `--no-magic-bias` 禁用 RDNA3 上的 `magic bias`（参见 [#33651](https://github.com/ggml-org/llama.cpp/pull/33651)）以避免 9% 的延迟惩罚。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

# **Ollama Digest – 2026-12-06**

---

### **1. 今日亮点**  
最新发布的 `v0.40.22-rc0` 版本在 Qwen4 推理行为方面引入了关键改进，并通过 Metal 后端显著提升了 Inkling 2 Mini 在 Apple Silicon 上的性能。关键稳定性修复解决了多 GPU 及 ROCm 系统中长期存在的显存（VRAM）统计问题，同时新提交的 PR 针对模型状态泄露、图像解析及 GPU 内存管理中的历史遗留缺陷进行了修复——尤其针对 AMD Strix Halo（gfx1151）和 Windows 笔记本平台。

---

### **2. 发布与破坏性变更**  
- **`v0.40.22-rc0`** 已发布，包含若干重要更新：  
  - ✅ *渲染器*：仅通告 Qwen4 的推理努力等级（`#20178`）——减少 API 响应中的噪声。  
  - ⚠️ *MLXRunner*：默认启用持久化非活跃对话缓存（`#20197`, `#20205`）——可能影响 SSD 使用；用户需监控存储空间。  
  - 🔧 *内存管理*：修复 `OLLAMA_GPU_OVERHEAD` 集成及显存统计问题（`#20190`, `#20189`），确保多 GPU 环境下行为一致。

> 📌 **迁移提示**：使用 ROCm（尤其是 gfx1151）或多 GPU 系统的用户应测试 `v0.40.22`，因已修正显存追踪与状态隔离问题。

---

### **3. 新模型与硬件支持**  
- **Qwen4**：在 MLX 与 llama.cpp 运行器中新增对横向图像输入的处理支持（*Issue #20206*）——此前会错误解析宽幅图像。  
- **Inkling 2 Mini (MLX)**：通过优化内核调度，在 Metal 后端实现显著提速（*PR #20127*）。  
- **ROCm (gfx1151)**：持续修复混合 GDN 模型中请求间的状态泄露问题（*Issues #18528*, #17847），但完整稳定性仍在积极修复中。  
- **OpenCL 请求**：开放功能请求，以拓展对 CUDA/ROCm 之外的更广泛 GPU 兼容性支持（*Issue #4373*）。

> 🔗 [Issue #4373](https://github.com/ollama/ollama/issues/4373) | [PR #20127](https://github.com/ollama/ollama/pull/20127)

---

### **4. 性能与优化**  
- **Inkling 2 Mini (Metal)**：通过在 Apple Silicon GPU 上优化内核执行，实现性能提升（*PR #20127*）。  
- **显存预测修复**：修正了混合模型（如 Qwen3.5/3.8）KV 缓存的过度预测（4–8 倍）问题（*Issue #19463*，修复于 `#20190`），避免 `keep_alive=-1` 模型过早被驱逐。  
- **CPU/GPU 层级分配**：修复 `--fit` 逻辑，此前即使模型可适配也强制保留 1024 MiB 显存空闲（*Issue #20114*），显著改善 4 GB 显存设备上的性能表现。  
- **模型加载效率**：`embeddinggemma:latest` 在修复先前张量数量不匹配问题后现已正确加载（*Issue #20129*，修复于 `#20129`）。

> 🔍 **影响**：提升推理吞吐量，降低低显存设备上的 CPU 卸载负担。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 修复进展 | 链接 |
|--------|------|--------|--------------|------|
| 🔴 高 | **ROCm 请求间状态泄露**（Strix Halo gfx1151） | 开放 | 修复中 | [#17847](https://github.com/ollama/ollama/issues/17847) |
| 🔴 高 | **qwen3.5 家族 GDN 模型在 ROCm 上状态泄露** | 开放 | 跟踪上游修复 | [#18528](https://github.com/ollama/ollama/issues/18528) |
| 🔴 高 | **Windows GPU 在 RTX 4060 笔记本上进行 CUDA 探测时崩溃** | 开放 | 尚无修复 | [#17375](https://github.com/ollama/ollama/issues/17375) |
| 🟡 中 | **`qwen3.8:27b` 在 Windows 上出现非法指令错误** | 开放 | 正在调查 | [#20212](https://github.com/ollama/ollama/issues/20212) |
| 🟡 中 | **`inkling-2-mini`（MLX）中提示缓存未复用** | 开放 | PR 待审 | [#20209](https://github.com/ollama/ollama/issues/20209) |
| 🟢 低 | **图像路径解析失败，含空格或特殊字符** | 已修复 | 已合并 | [#20202](https://github.com/ollama/ollama/pull/20202) |

> ⚠️ **重要提醒**：多个影响 ROCm（AMD Strix Halo）和 Windows GPU 驱动的回归问题，凸显跨平台运行环境的不稳定性。

---

### **6. 对应用开发者的意义**  
- 在 `#20190` 合并后，可**可靠使用 `OLLAMA_GPU_OVERHEAD`** ——对共享或容器化部署中预留显存至关重要。  
- **在 `#18528` 和 `#17847` 修复前，避免在 ROCm（gfx1151）上使用 `qwen3.5`/`qwen3.8` 混合 GDN 模型**。  
- 若启用 `persist inactive conversation caches`（`v0.40.22` 默认开启），请**监控 SSD 使用情况**；若空间紧张，可通过配置禁用（`#20205`）。  
- **利用 `OLLAMA_NO_THINK=true`**（通过 `#17739`）可在生产环境中全局关闭思考模式，适用于无需推理开销的代理场景。  
- 在 `#20206` 修复后，**Apple Silicon 上 `qwen4` 的图像输入准确性将显著提升**——对多模态代理极具价值。  

> 💡 **实用建议**：对于涉及长提示（>4000 标记）的代理工作流，建议在修复落地前避免使用 gfx1151 上的 ROCm，改用 Vulkan 或 CPU 回退方案。

---  
*数据来源：[github.com/ollama/ollama](https://github.com/ollama/ollama)*  
*摘要生成时间：2026-12-06*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 消息简报 – 2026-12-06**

---

### **1. 今日重点**  
最新版本 `v1.114.0-dev.2` 引入了通过 Cosign 实现的 Docker 镜像完整性安全验证，强化了 CI/CD 流水线中的信任机制。关键修复解决了模型翻译中的严重问题——特别是工具调用、Vertex AI Claude 的提示词缓存以及 Snowflake 与 vLLM 的流式行为，显著提升了生产环境推理负载的可靠性。

---

### **2. 发布与破坏性变更**  
- **`v1.114.0-dev.2`（最新开发版）**：经过安全加固的构建版本，使用 Cosign 对镜像进行签名验证。  
  🔗 [验证签名](https://github.com/BerriAI/litellm#verify-docker-image-signature)  
- **`v1.108.26`（LTS）**：稳定长期支持版本；推荐用于生产环境。`ghcr.io/berriai/litellm:lts` 标签始终指向此版本。  
  🔗 [发布说明](https://github.com/BerriAI/litellm/releases/tag/v1.108.26)

> ✅ **迁移提醒**：使用旧版 LTS 版本的用户应升级至 `v1.108.26`，以获得持续的稳定性与安全补丁。

---

### **3. 新模型与硬件支持**  
- **新增 OutrCore 模型**：正式支持定价与上下文窗口：  
  - `outrcore/qwen/qwen3.8-27b`（262K 输入 / 131K 输出，输入 $0.05/M，输出 $1.25/M）  
  - 通过 OpenAI 兼容 API 支持 `outrcore/...` 系列模型  
  🔗 [PR #56609](https://github.com/BerriAI/litellm/pull/56609)  
- **Gradient AI（DigitalOcean 无服务器推理）**：初始集成现已支持模型路由，但工具调用与 `max_retries` 功能暂不支持。  
  🔗 [问题 #56585](https://github.com/BerriAI/litellm/issues/56585)，[问题 #56582](https://github.com/BerriAI/litellm/issues/56582)  
- **Authentik OIDC SSO 预设配置**：管理员 UI 现已包含基于 Authentik 的 SSO 预配置选项。  
  🔗 [PR #56567](https://github.com/BerriAI/litellm/pull/56567)

---

### **4. 性能与优化**  
- **流式传输效率**：修复了 SSE 事件解析错误（`event:name` 在冒号后缺少空格），解决了重试/回退场景下的部分流失败问题。  
  🔗 [PR #56487](https://github.com/BerriAI/litellm/pull/56487)  
- **RPM 计算**：工具调用现在仅计为一次，避免在多工具调用场景中出现重复计费。  
  🔗 [PR #56480](https://github.com/BerriAI/litellm/pull/56480)  
- **支出数据批量限制**：每张支出表并发批次上限设为两个，防止多代理部署中数据库争用。  
  🔗 [PR #56511](https://github.com/BerriAI/litellm/pull/56511)  
- **类型安全性**：提前构造模型可避免类型校验期间出现 `MockValSer` 错误。  
  🔗 [PR #56608](https://github.com/BerriAI/litellm/pull/56608)

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 状态 | 修复 PR |
|--------|------|--------|--------|
| ⚠️ 高 | **DashScope 异步任务状态失败**，针对 `wan2.7-video` 与 `wan3.0-video`，因 `X-DashScope-Async` 头部格式错误 | 开放 | [问题 #56426](https://github.com/BerriAI/litellm/issues/56426) |
| ⚠️ 高 | **Vertex AI Claude 提示词缓存命中失败**，尽管写入成功；消息顺序错误导致缓存键不匹配 | 已关闭 | [PR #56268](https://github.com/BerriAI/litellm/pull/56268) |
| ⚠️ 高 | **Snowflake 流式返回显示 LiteLLM 的令牌估算值而非实际提供商用量**，导致成本跟踪错误 | 已关闭 | [PR #56437](https://github.com/BerriAI/litellm/pull/56437) |
| ⚠️ 中 | **路由 Gemini → Anthropic 时并行函数调用引发工具调用去重与 ID 冲突** | 开放 | [问题 #53345](https://github.com/BerriAI/litellm/issues/53345) |
| ⚠️ 中 | **NVIDIA NIM 拒绝 `thinking_blocks` 重播**，因 `/v1/messages` 接口格式无效 | 开放 | [问题 #56500](https://github.com/BerriAI/litellm/issues/56500) |

> 🛑 **重要提示**：`gradient_ai` 当前不支持工具调用或 `max_retries`，除非设置 `drop_params=True`，否则将静默丢弃参数或返回 400 错误。

---

### **6. 对应用开发者的影响**  
- **生产工作负载**：请使用 `ghcr.io/berriai/litellm:lts`（`v1.108.26`）版本，确保具备验证构建的稳定且安全的推理能力。  
- **智能体设计**：在路由 Gemini 与 Anthropic 之间时需谨慎——并行工具调用可能导致重复或丢失。务必验证 `tool_call_id` 的处理逻辑。  
- **成本准确性**：确保 `include_usage` 正确处理；在完整提供商指标返回前，避免依赖 Snowflake 或 vLLM 的流式成本数据。  
- **流式可靠性**：若使用自定义 SSE 客户端或重试逻辑，请升级至 `v1.114.0-dev.2` 及以上版本——部分流已正确解析。  
- **安全与合规**：在 CI/CD 流水线中启用 Cosign 验证容器镜像。考虑集成 Corveil 日志记录以实现会话级审计追踪。  
  🔗 [PR #56607](https://github.com/BerriAI/litellm/pull/56607)

---  
*简报生成时间：2026-12-06 | 来源：[BerriAI/litellm GitHub](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-06**

---

### **1. 今日亮点**  
Unsloth 团队持续推进推理优化，重点聚焦 MoE（专家混合）效率、上下文感知的内存管理，以及对新兴硬件后端的支持。关键进展包括针对 **Qwen4-35B-A3B** 的性能调优，采用自适应上下文规划和溢出感知的 KV 缓存；同时新增多个 PR，涵盖 NVFP4 QAT 量化及在 RTX 50 系列显卡上的融合 4 位解码支持。关键稳定性修复解决了 ROCm 性能分析问题和 Windows 内存映射行为异常。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告任何内容。*  
未发布新版本或破坏性 API/配置变更。用户应继续使用 `unsloth v0.1.926-beta` 及更高版本以获取最新功能和稳定性改进。

---

### **3. 新模型与硬件支持**  
- **Qwen4-MoE (qwen4_moe)**：请求为 macOS 提供原生 MLX 运行时支持（`unsloth/Qwen4-35B-A3B-MLX-4bit`）——目前因捆绑 MLX 运行时缺少架构支持而受阻 ([#21543](https://github.com/unslothai/unsloth/issues/21543))。  
- **AMD Strata Engine**：提议在 Studio 中可选集成原生支持，以实现 MoE 流式传输和 AMD GPU 加速 ([#16626](https://github.com/unslothai/unsloth/issues/16626), [#18895](https://github.com/unslothai/unsloth/issues/18895))。  
- **高通 HTP NPU**：请求在 unsloth 后端中提供原生加速支持 ([#21397](https://github.com/unslothai/unsloth/issues/21397))。  
- **Apple Silicon (macOS)**：请求在 M 系列芯片上原生支持 **oMLX** 与 **Splash** 推理引擎 ([#21528](https://github.com/unslothai/unsloth/issues/21528))。  
- **Windows CUDA**：当主机内存允许时，改进了 MoE 模型的溢出感知固定逻辑 ([#21751](https://github.com/unslothai/unsloth/pull/21751))。

---

### **4. 性能与优化**  
- **NVFP4 QAT 量化**：单次前向量化降低开销；在 RTX 5090 上实现 **Qwen3-1.7B LoRA 步骤提速 1.74 倍** ([#21746](https://github.com/unslothai/unsloth/pull/21746))。  
- **反量化优化（Backward Dequantize）**：每张量仅读取一次 amax，使 LoRA 训练速度提升 **21%** ([#21762](https://github.com/unslothai/unsloth/pull/21762))。  
- **融合 4 位解码（sm_120）**：已启用适用于 GeForce RTX 50 系列（最多 8 行），在批量大小为 8 时实现 **解码吞吐量提升 +6.6%** ([#21765](https://github.com/unslothai/unsloth/pull/21765))。  
- **上下文管理**：自动上下文现优先考虑上下文长度，用于 Qwen4-35B-A3B，避免不必要的截断；推理模型保持 **每槽 32K 下限** ([#21720](https://github.com/unslothai/unsloth/pull/21720), [#21759](https://github.com/unslothai/unsloth/pull/21759))。  
- **显存减少**：Int8 GGUF LoRA 基础模型将打包块移至固定主机内存，使 Qwen3-4B Q4_K_M 的峰值显存使用量降低 **29%** ([#21723](https://github.com/unslothai/unsloth/pull/21723))。

---

### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 状态 | 修复 PR |
|------|----------|--------|--------|
| [ROCm: `bnb_shim` 在 `rocprofiler` 中崩溃](https://github.com/unslothai/unsloth/issues/21763) | 严重 | 开放 | ❌ 尚无修复 |
| [Qwen4 无法加载，卡在“查找 GPU 层分割”](https://github.com/unslothai/unsloth/issues/21711) | 高 | 开放 | ❌ 尚无修复 |
| [若禁用长路径，Windows 仅聊天安装失败](https://github.com/unslothai/unsloth/issues/21398) | 中等 | 开放 | ❌ 尚无修复 |
| [未检测到 GPU！Qwen4 启动时程序崩溃](https://github.com/unslothai/unsloth/issues/21554) | 高 | 开放 | ❌ 尚无修复 |
| [长对话在模型重载后因槽位 KV 丢失而重新执行完整预填充](https://github.com/unslothai/unsloth/issues/9037) | 中等 | 开放 | ❌ 尚无修复 |

> ⚠️ 多个影响 **Qwen4**、**Windows** 和 **ROCm** 环境的回归问题仍在活跃中。最严重的影响在于 **模型加载可靠性** 和 **推理工作流中的系统稳定性**。

---

### **6. 对应用开发者的启示**  
- **对于智能体与多模型流水线**：预计即将支持 **自动代理路由**（规划器/工作者/验证器）功能，通过专用模型路由器实现跨多种模型角色的高效本地推理 ([#10777](https://github.com/unslothai/unsloth/issues/10777))。  
- **对于微调工作流**：在训练请求中使用新的 `chat_template` 覆盖选项 ([#19663](https://github.com/unslothai/unsloth/pull/19663))，可独立于模型默认设置自定义格式——对数据集对齐至关重要。  
- **对于高性能部署**：利用 **自适应采样模式** 和 **学习解码头** ([#21546](https://github.com/unslothai/unsloth/issues/21546))，降低手动调优负担并提升输出一致性。  
- **对于跨平台应用**：关注 **Strata**、**oMLX**、**Splash** 与 **NPU** 集成进展——这些将推动 Unsloth 超越 CUDA/ROCm，拓展至移动端、嵌入式设备及 Apple Silicon 环境。  
- **立即提醒**：在修复落地前，请避免对 Qwen4 等大模型使用基于 `mmap` 的配置——可能导致 **零内存占用** ([#21549](https://github.com/unslothai/unsloth/issues/21549))。

> 🔧 **建议**：在 Windows ROCm 系统上使用 `--lazy-mode on-direct` 以避免 mmap 相关卡顿 ([#18805](https://github.com/unslothai/unsloth/issues/18805))，并通过 `--cache-ram` 限制测试模型加载，防止内存超额分配。

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*