# AI 基础设施日报 2026-12-07

> 生成时间: 2026-12-07 03:46 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-07**

---

### **1. 生态概览**

截至2026年末，AI推理与服务生态正迅速向**高性能、分布式、异构化部署**演进，覆盖GPU、NPU及边缘设备。各项目日益聚焦于**预填充/解码（P/D）分离**、**MoE可扩展性**以及**跨平台运行时抽象**，这主要由如Qwen4-35B-A3B等超大规模模型，以及SM12x（RTX 5090）和Ascend 950等新兴架构推动。尽管vLLM和SGLang在高级调度与集群感知推理方面处于领先地位，llama.cpp和Ollama仍主导本地低延迟、跨设备部署场景。LiteLLM和Unsloth正巩固其作为集成层的地位——连接模型提供方、后端与应用工作流，同时在成本控制、安全性和开发者体验方面持续突破。

---

### **2. 活跃度对比**

| 项目 | 开放问题 | 近24小时合并的PR | 发布状态 |
|--------|-------------|------------------------|----------------|
| **vLLM** | 182 | 12 | RC候选：`0.35.0rc1.dev283+gd4d531388`（预计存在破坏性变更） |
| **SGLang** | 134 | 9 | 稳定版：`0.5.20`；暂无新版本发布 |
| **llama.cpp** | 147 | 14 | 补丁版本：`b13040`–`b13042`（侧重稳定性） |
| **Ollama** | 211 | 5 | 暂无新版本；`0.40.21`中存在严重回归问题 |
| **LiteLLM** | 208 | 6 | 暂无新版本；高严重性代理性能回归 |
| **Unsloth** | 198 | 7 | 暂无新版本；报告Windows GPU检测异常 |

> ✅ *注：* vLLM与Unsloth在功能开发上势头最强；尽管贡献活跃，但Ollama与LiteLLM面临稳定性挑战。

---

### **3. 模型支持竞赛**

| 新模型 / 架构 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4-35B-A3B (FP8)** | ✅ | ✅ (`arch35`) | ✅ (`qwen4exp`) | ⚠️ (MLX上崩溃) | ❌ | ⚠️ (待处理) |
| **Gemma 4 Global-Layer KV Cache** | ✅ (RFC #68778) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **SM12x (RTX 5090/PRO 6000)** | ✅ (fused-MoE RFC) | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Ascend 950 (`arch35`)** | ❌ | ✅ (Day-0引入) | ❌ | ❌ | ❌ | ❌ |
| **WeMM-Video Audio Encoder** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Sarvam AI Saaras/Bulbul (语音)** | ❌ | ❌ | ❌ | ❌ | ✅ (提议中) | ❌ |

> 🏆 **领先者**：SGLang在NPU与多模态支持（如Ascend 950）方面领先；而vLLM在下一代GPU架构就绪性（SM12x、Mooncake P/D）方面占据主导。  
> 📉 **差距**：Ollama在MoE与混合模型稳定性方面落后，尤其在非MLX后端表现不佳。

---

### **4. 性能前沿**

| 优化重点 | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|--------------------|------|--------|-----------|--------|---------|---------|
| **KV缓存与卸载** | ✅ Infinia分层、ARC淘汰、块级缩放SP | ✅ NPU内存池化 | ✅ 稀疏flash attention (`q8_0`)、`--cache-ram` | ❌ 高内存波动 | ✅ 花费缓冲恢复 | ✅ gfx1151上的Int8 |
| **批处理与调度** | ✅ `peek-lpm`、`prefill_tokens` DP负载均衡 | ✅ Hybrid-SWA、提示跳过 | ✅ 主机专家固定 | ❌ 并行引发重复处理 | ✅ 速率限制提前跳过 | ✅ 扩散小型CPU测试 |
| **量化与内存** | ✅ FP8块级缩放SP、矩阵乘法调优 | ✅ FP8解码索引 | ✅ F8_E4M3、RVV内核 | ❌ JSON空白字符膨胀 | ✅ 成本追踪 | ✅ LoRA合并中的随机舍入 |
| **分布式服务** | ✅ MooncakeConnector、RDMA/TCP P/D | ❌ | ❌ | ❌ | ✅ 模型路由、成本追踪 | ❌ |
| **内核级调优** | ✅ FlashInferMLA、Triton优化矩阵乘 | ✅ VPP、解码重播 | ✅ CUDA融合、im2col | ❌ Vulkan/Metal崩溃 | ❌ | ✅ MTPLX推测（Apple Silicon） |

> 🔥 **顶尖梯队**：vLLM与SGLang正在推动**分布式、多GPU、混合精度推理**的前沿。  
> 🛠️ **边缘聚焦**：llama.cpp与Unsloth在**底层内核优化**与**硬件特定调优**（RISC-V、AMD、Apple Silicon）方面表现卓越。

---

### **5. 层级定位**

| 项目 | 主要层级 | 角色概述 |
|--------|---------------|--------------|
| **vLLM** | **服务引擎** | 高吞吐、可扩展推理，支持P/D分离、推测解码与高级调度，适用于云规模大模型集群。 |
| **SGLang** | **服务引擎 + 网关** | 全栈推理引擎，具备强大的多模态与NPU支持；通过统一API实现模型与应用的无缝对接。 |
| **llama.cpp** | **本地运行时 / 嵌入式引擎** | 跨平台、轻量级推理引擎，专为边缘、移动及CPU/GPU混合部署优化。 |
| **Ollama** | **网关 + 本地运行时** | 面向开发者的本地模型封装工具；强调易用性，但在复杂工作负载下稳定性不足。 |
| **LiteLLM** | **LLM网关 / 编排层** | 通用API代理，支持模型路由、成本追踪与提供方抽象——对多提供商、生产级智能体系统至关重要。 |
| **Unsloth** | **工作室 + 运行时集成器** | 以开发者为中心的平台，支持项目级工作流管理、工具链集成与后端抽象——作为多个引擎之上的元层存在。 |

> 🧩 *战略洞察*：生态正分化为**性能优先**（vLLM/SGLang）与**开发者体验优先**（Ollama/Unsloth）两大技术栈，而LiteLLM则扮演关键整合纽带角色。

---

### **6. 趋势信号**

#### 🔍 **从当前活动提炼出的关键行业趋势：**
1. **P/D分离日趋成熟**：vLLM的MooncakeConnector与Infinia分层表明，**预填充与解码分离**正从研究阶段迈向生产可用基础设施。
2. **MoE扩展成为新战场**：所有主流项目均瞄准MoE模型（如Qwen4-35B-A3B），其中vLLM在后端整合上领先，llama.cpp则在主机专家固定方面表现突出。
3. **硬件异构已成为常态**：对Intel XPU、AMD RDNA3/RDNA4、Snapdragon NPU及Ascend 950的积极支持，反映出一个**多后端现实**，亟需抽象层（如LiteLLM、Unsloth）来应对。
4. **稳定性胜过新功能**：尽管创新不断，但**严重回归问题**（Ollama、LiteLLM、SGLang）凸显可靠性仍是瓶颈——开发者必须优先考虑测试与回滚策略。
5. **安全与合规日益重要**：LiteLLM集成0G Private Computer，Unsloth推出项目级技能管理，显示对**安全、可审计、隔离推理**的需求持续增长。

#### ✅ **开发者应重点关注事项：**
- **避免使用`DFlash`，直至修复落地**（vLLM）——存在静默输出损坏风险。
- **不要在混合/SWA模型中启用`OLLAMA_NUM_PARALLEL > 1`**——会导致不必要的重复处理。
- **在llama.cpp中使用`b13040+`或更高版本**，以获得完整工具调用支持与媒体安全。
- **在LiteLLM中锁定至`v1.110.3`或更早版本**——避免`v1.112.1`带来的67%延迟飙升。
- **关注Unsloth中的Windows GPU检测问题**——`b13029-mix`版本导致CUDA/AMD检测失效。

> 🎯 **最终结论**：未来属于**模块化、韧性好、硬件感知**的推理架构。根据需求选择技术栈：若追求极致吞吐选vLLM，若注重开发速度选Ollama，若需要灵活编排则选LiteLLM。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# vLLM Digest – 2026-12-07

---

### **1. 今日亮点**

vLLM 持续推进对 **P/D 解耦** 的支持，`MooncakeConnector`（PR #71858）取得显著进展，并通过 `NixlPushMode`（Issue #48633）提升了可靠性追踪能力。关键性能瓶颈正被解决，包括多 GPU 系统上的长预填充解码饥饿问题（Issue #62574），以及 A100 上的批处理无关矩阵乘法效率低下问题（Issue #71487）。新增的调度策略如 `peek-lpm` 和 `peek`（PRs #72116, #72311）增强了对混合长度工作负载的集群感知准入能力。

---

### **2. 发布与破坏性变更**

过去 24 小时内无报告。  
**注意：** vLLM 0.35.0rc1.dev283+gd4d531388 正在积极测试中；用户应预期后续版本中与推测解码（`DFlash`）、MoE 后端整合以及 KV offload 语义相关的破坏性变更。

---

### **3. 新模型与硬件支持**

- ✅ **Mooncake 传输引擎集成**：通过 `mooncake` 后端原生支持单边 RDMA/TCP 权重传输（PR #71858）。
- ✅ **Infinia 对象存储分层**：通过 NIXL 增加对 DDN Infinia 作为二级 KV offload 层的支持（PR #71244）。
- ✅ **Intel XPU 支持扩展**：现已提供完整的 NUMA 感知绑定和 ZesXPUPlatform 实现（PR #69845）。
- ✅ **Qwen3.5/4 FP8 块缩放序列并行**：在 Intel XPU 上启用融合 all-gather/reduce-scatter GEMMs（PR #70557）。
- ✅ **SM12x（RTX 5090/PRO 6000）融合 MoE 优化**：已提交 RFCs（#71480）及多个 PR，解决后端碎片化与内核配置问题。
- ⚠️ **Gemma 4 全局层 KV 缓存优化**：提议通过重用 attention_k_eq_v 实现 37.5% 存储空间减少（RFC #68778）。

---

### **4. 性能与优化**

- 📈 **推测解码改进**：
  - 增加 EAGLE-3 草稿词汇不匹配警告（Issue #71515），防止静默失败。
  - 针对非英文/XGrammar 工作负载引入闭环 τ 电路断路器（Issue #71275），提升稳定性。
- 🔥 **内核与内存优化**：
  - FlashAttention KV 缓存转置/拆分视图按数据指针缓存（PR #61129），消除冗余操作。
  - A100（SM8.0）上的批处理无关矩阵乘法现已采用调优后的 Triton 配置（Issue #71487）；预计解码速度提升 **2–3倍**。
  - FlashInferMLA 立即解码通过预准备运行器启动（PR #72327），降低主机开销。
- 🧩 **调度与负载均衡**：
  - 新增 `--scheduling-policy peek-lpm`（PR #72116）：基于树结构实现最长前缀匹配准入，减少重复哈希检查。
  - `--data-parallel-lb-mode prefill_tokens`（PR #72218）：感知预填充令牌的 DP 负载均衡，避免 MoE 工作负载中的不平衡。

---

### **5. 稳定性与回归问题**

| 问题 | 严重性 | 描述 | 状态 |
|------|----------|-------------|--------|
| [Issue #62574](https://github.com/vllm-project/vllm/issues/62574) | ⚠️ 高 | 即使在 2× GB10 上启用交错预填充/解码，长预填充解码饥饿仍持续存在；影响共享服务 | 开放 |
| [Issue #56824](https://github.com/vllm-project/vllm/issues/56824) | ⚠️ 高 | 在 DGX Spark（GB10，统一内存）上因 NV_ERR_NO_MEMORY 导致引擎崩溃，尽管仍有 22 GiB 空闲 | 开放 |
| [Issue #72074](https://github.com/vllm-project/vllm/issues/72074) | ❌ 严重 | 在 Qwen4-35B-A3B（sm_120）上使用 TP=2 时，解码预热阶段发生非法内存访问 | 开放 |
| [Issue #69047](https://github.com/vllm-project/vllm/issues/69047) | ⚠️ 高 | 在 H200 上使用 CUDA MPS 时，Qwen3.5 MTP（k=3）出现非法内存访问 | 开放 |
| [Issue #72100](https://github.com/vllm-project/vllm/issues/72100) | ❌ 严重 | 当 `num_speculative_tokens < block_size` 时，DFlash 会静默破坏输出 | **已撤回** |

> 🔍 *已有修复 PR*：  
> - #70743：修正外部命中状态下的 Mamba 分配预测器  
> - #72324：修复 `poolside_v1` 解析器中的工具调用参数丢失问题  
> - #72328：修复 ARC 淘汰策略中的 T1 前缀共享问题  

---

### **6. 对应用开发者的影响**

- **采用 `--scheduling-policy peek-lpm`**：在具有可变长度提示的多模态或基于代理的系统中，可获得更高吞吐量。
- **监控推测解码行为**：使用 `--draft-vocab-size` 调优，并关注 `EAGLE-3` 词汇不匹配问题（Issue #71515）。
- **避免在小 `num_speculative_tokens` 下使用 `DFlash`**：在修复发布前，这可能导致输出静默损坏。
- **使用 `MooncakeConnector`** 实现跨 RDMA/TCP 介质的低延迟 P/D 解耦，尤其适用于大规模部署。
- **谨慎使用统一内存（如 GB10）**：监控主机内存压力；高负载推理下存在已知的 OOM 风险。
- **利用新的 `ARC` 与 `Infinia` 层级**：在 CPU 密集型多模态应用中实现成本高效的 KV offload。

👉 *推荐操作*：升级至 `v0.35.0rc1`，提前体验 SM12x 优化与改进的调度逻辑——请在生产环境使用前进行充分测试。

---  
*来源: [vLLM GitHub](https://github.com/vllm-project/vllm)*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-07**

---

### **1. 今日亮点**  
SGLang 生态系统持续成熟，多模态与 NPU 支持势头强劲，尤其聚焦于 Ascend 950（arch35）上的 Qwen4-35B-A3B。DeepSeek-V4.1 FP8 解码索引在 SM90 上的关键性能优化，以及混合式 SWA 入驻稳定性进展顺利。值得注意的是，一项重大 PR 实现了在多个 GLM 与 Kimi 模型间跨 GPU 的位级精确图像预处理——这对生产推理中的可复现性至关重要。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无报告。*  
未发布新版本或破坏性 API/配置变更。最新稳定版仍为 `0.5.20`（截至 2026 年初冬），当前工作重点在于内部正确性与基础设施改进。

---

### **3. 新模型与硬件支持**  
- ✅ **Qwen4-35B-A3B (FP8/BF16, MTP/非 MTP)**：在 **Ascend 950 (`arch35`)** 上的 Day-0 上线与优化正在 [#55298](https://github.com/sgl-project/sglang/issues/55298) 中跟踪，涵盖内核泛化与性能调优。
- ✅ **AMD RDNA3/RDNA4 (gfx1100/gfx1201)**：CI 与上游计划已上线 [#46900](https://github.com/sgl-project/sglang/issues/46900)，测试覆盖范围持续扩展。
- ✅ **DeepSeek-V4.1 Prefill VPP**：在 [#55816](https://github.com/sgl-project/sglang/issues/55816) 中启动路线图，旨在上游支持可变预填充策略（VPP）与解码器重播功能。
- ✅ **MLX 集成**：通过 [#55253](https://github.com/sgl-project/sglang/issues/55253) 添加对 `/update_weights_from_disk` 的原生 MLX 支持，使 Apple Silicon 推送工作节点可动态重新加载强化学习策略检查点。

---

### **4. 性能与优化**  
- 🚀 **SM90 上 DeepSeek-V4.1 FP8 解码索引评分**：PR [#55269](https://github.com/sgl-project/sglang/pull/55269) 在目标验证期间实现共享 K tile 上的 FP8 操作数复用，减少冗余计算，提升长上下文解码吞吐量。
- ⚡ **多模态预处理效率**：PRs [#55611](https://github.com/sgl-project/sglang/pull/55611) 与 [#55535](https://github.com/sgl-project/sglang/pull/55535) 通过在 `/dev/shm` 中硬链接缓存图像，消除每个请求的 CPU 特征拷贝，显著降低高并发场景下的延迟。
- 🔥 **调度器优化**：PR [#54923](https://github.com/sgl-project/sglang/pull/54923) 在等待队列排序阶段跳过提示词拷贝，直接提升缓存感知策略（如 `lpm` 与 `uniboost`）下的调度吞吐量。
- 📈 **NPU 内存池化**：PRs [#54006](https://github.com/sgl-project/sglang/pull/54006) 与 [#54005](https://github.com/sgl-project/sglang/pull/54005) 移除 Ascend 分配器与注意力元数据中的冗余主机-设备同步及过大收集操作，降低 A3 系列 NPU 上的调度开销。

---

### **5. 稳定性与回归问题**  
- ❌ **混合式 SWA 入驻活锁** ([#41579](https://github.com/sgl-project/sglang/issues/41579))：当 SWA 前缀锁在严格资源池约束下钉住已完成请求的未修剪片段时，调度器可能冻结。*尚未提交修复 PR。*
- ❌ **多模态模型中音频静默丢失** ([#55761](https://github.com/sgl-project/sglang/issues/55761))：发送至非音频能力模型的音频输入被静默忽略（返回 HTTP 200），导致无声失败。*严重程度高；尚未提交修复 PR。*
- ❌ **并发大图像内存溢出** ([#55738](https://github.com/sgl-project/sglang/issues/55738))：同一 ViT 前向传播中同时编码多个大图像，导致调度器内存溢出并引发服务崩溃。*对多模态应用属关键问题。*
- ⚠️ **Qwen4 Mamba SSMDtype 切换** ([#55769](https://github.com/sgl-project/sglang/issues/55769))：`--mamba-ssm-dtype bfloat16` 会静默将 GDN 预填充从 FlashInfer 切换至 Triton，且无日志警告——可能影响性能可预测性。

---

### **6. 对应用开发者的影响**  
- **可复现性现已可强制实现**：借助跨 GLM/Kimi 模型的位级精确 GPU 预处理（通过 [#55648](https://github.com/sgl-project/sglang/pull/55648)、[#55535](https://github.com/sgl-project/sglang/pull/55535)），现在可在训练与推理环境之间获得一致结果——对 RLHF 与评估流水线至关重要。
- **为混合式 SWA 与多图像工作负载做好准备**：注意多模态系统中存在的已知活锁与内存溢出问题。建议使用较小批次或禁用激进缓存，直至修复落地。
- **利用 Apple Silicon 上的动态权重更新**：一旦 [#55253](https://github.com/sgl-project/sglang/issues/55253) 落地，强化学习代理可在不重启引擎的前提下热替换策略权重——非常适合持续学习场景。
- **关注 NPU 与 AMD 进展**：若目标为 Ascend 或 AMD GPU，需预期持续的验证与调优过程——请使用 `run-ci-npu-extra` 与 `run-ci-amd-extra` 工作流尽早测试自定义模型。

> 🔗 *实时追踪：[SGLang GitHub Issues](https://github.com/sgl-project/sglang/issues)*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp 摘要 – 2026-12-07**

---

### **1. 今日亮点**  
最新版本聚焦于 MoE（专家混合）模型及 Vulkan/Metal 后端的关键稳定性修复，尤其解决了高负载下的无声崩溃和内存损坏问题。关键性能提升包括针对 Qwen4-35B-A3B 的 CUDA 内核融合优化，以及 Intel oneAPI 平台的 SYCL 后端增强。一项重大 PR 现已支持在使用 `-lm auto` 时锁定主机专家，显著提升大模型缓存系统上的 MoE 推理速度。

---

### **2. 发布与破坏性变更**  
- **`b13042`**：当通过 `-lm auto` 启用 MoE 缓存时锁定主机专家 ([PR #33612](https://github.com/ggml-org/llama.cpp/pull/33612)) — 避免解码过程中昂贵的 mmap 到设备传输。*无 API 变更，但若此前未启用锁存而使用 `mmap`，需重新加载模型。*  
- **`b13041`**：修复服务器模式下模板媒体标记丢失问题 ([PR #33933](https://github.com/ggml-org/llama.cpp/pull/33933)) — 防止并发会话中多模态提示被破坏。  
- **`b13040`**：在服务器 API 中新增对 Anthropic 模型的命名工具支持（`tool_choice`, `response_format`）([PR #33931](https://github.com/ggml-org/llama.cpp/pull/33931)) — 提升与 OpenAI 风格工具调用工作流的兼容性。

> 🔗 [GitHub 发布页面](https://github.com/ggml-org/llama.cpp/releases)

---

### **3. 新模型与硬件支持**  
- **模型支持**：  
  - 完全支持 **Qwen4-35B-A3B** (`qwen4exp`)，含实验性稀疏 flash attention 与融合 GDN 层。  
  - 通过 MTMD 新增对 **WeMM-Video 音频编码器** (`arch=wemm_audio`) 的支持 ([PR #32829](https://github.com/ggml-org/llama.cpp/pull/32829))。  
  - 支持 **NVIDIA Model Optimizer 导出模型**：`convert_hf_to_gguf.py` 现可接受合并的 n-gram PLE 表 ([PR #33849](https://github.com/ggml-org/llama.cpp/pull/33849))。

- **硬件与后端**：  
  - **SYCL**：将 `sycl-id-queries-range` 扩展为 `size_t`，修复大规模任务中的溢出问题 ([PR #33906](https://github.com/ggml-org/llama.cpp/pull/33906))。  
  - **HIP**：为 `warp_prefix_inclusive_sum` 实现 DPP 路径，提升 RDNA4 (gfx1201) 性能 ([PR #33035](https://github.com/ggml-org/llama.cpp/pull/33035))。  
  - **RISC-V**：新增 `F16` 与 `F8_E4M3` 量化类型对应的 RVV 点积内核 ([PR #33440](https://github.com/ggml-org/llama.cpp/pull/33440))。  
  - **FreeTPU**：初步添加 F32 `MUL_MAT` 后端 ([PR #33715](https://github.com/ggml-org/llama.cpp/pull/33715))。

---

### **4. 性能与优化**  
- **CUDA**：  
  - 为 Qwen4-35B-A3B (`qwen4exp`) 融合 SIGMOID → SCALE → DSV4_HC_POST，降低内核启动开销 ([PR #33707](https://github.com/ggml-org/llama.cpp/pull/33707))。  
  - 优化小输入通道情况下的 `im2col`（`IC*KH*KW < 16`）——密集卷积性能最高提升 **~15%** ([PR #33791](https://github.com/ggml-org/llama.cpp/pull/33791))。  
  - 稀疏 flash attention 现支持 `q8_0` K/V 缓存 —— 内存占用减少约 50%，同时保持精度 ([PR #33682](https://github.com/ggml-org/llama.cpp/pull/33682))。

- **通用优化**：  
  - 将 RMSNorm + SwiGLU 激活预量化至调度器临时空间，避免冗余的 F32 写入和额外量化启动 ([PR #33426](https://github.com/ggml-org/llama.cpp/pull/33426))。  
  - 基于 GPU 的 `ngram-mod` 现使用键检查槽哈希，防止令牌覆盖 —— 提升长提示下的草稿一致性 ([Issue #33542](https://github.com/ggml-org/llama.cpp/issues/33542))。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 影响 | 状态 |
|---------|------|--------|--------|
| 严重 | **Vulkan 在 gfx1151（Strix Halo）上解码时无声崩溃（>1 个 token）** ([Issue #33827](https://github.com/ggml-org/llama.cpp/issues/33827)) | AMD Strix Halo 显卡崩溃；临时方案：`GGML_VK_DISABLE_COOPMAT=1` | ✅ 修复进行中 |
| 高 | **Qwen4-35B-A3B：23k token 提示后输出为空（Vulkan）** ([Issue #33763](https://github.com/ggml-org/llama.cpp/issues/33763)) | 提示被破坏；重复返回 `( ( ( (` 令牌 | ❌ 尚无修复 |
| 高 | **Metal：M1 上 granite-4.0-1b 超过 24 个令牌时出现垃圾输出** ([Issue #33854](https://github.com/ggml-org/llama.cpp/issues/33854)) | GPU 批处理在第 3 块失败；CPU 正常 | ❌ 尚无修复 |
| 中等 | **Flash attention（gfx1201）：head_dim 为 256 时立即结束生成** ([Issue #30884](https://github.com/ggml-org/llama.cpp/issues/30884)) | 长上下文生成早期失败 | ⚠️ 临时方案：禁用 flash attention |
| 低 | **llama-bench 内存泄漏（默认线程数错误）** ([Issue #17611](https://github.com/ggml-org/llama.cpp/issues/17611)) | NUMA 系统上基准测试结果误导 | ✅ 已在 PR 中修复 |

> 💡 注意：v1.0.0–v1.1.1 版本区间报告了多个回归问题；建议测试 `b13039+` 版本。

---

### **6. 对应用开发者的意义**  
- **对于 LLM 网关与智能体**：对 MoE 模型（如 Qwen4-35B-A3B）启用 `-lm auto` + `--cache-ram`，避免内存抖动 —— 使用 `b13042` 或更新版本以实现专家锁定加载。  
- **对于多模态应用**：升级至 `b13041+` 以防止通过 `/props` 泄露媒体标记 —— 避免下游工具出现分词失败。  
- **对于高吞吐推理**：使用 `b13040+` 配合 `--tool-choice required` 与 `--response-format json_schema`，实现完整 OpenAI 兼容的工具调用。  
- **对于边缘部署（Apple Silicon）**：在 `b13044` 之前避免使用 `granite-4.0-1b` 与 Metal —— 限制提示长度低于 24 令牌，或回退至 CPU。  
- **对于 GPU 优化**：利用 `qwen4exp` 的稀疏 flash attention（`q8_0` KV 缓存），在 35B 模型上将显存占用减少约 50%。  

> 📌 实用提示：始终用生产负载测试新的 `b13xxx` 构建 —— 近期变更暴露出长上下文与多 GPU 环境中的细微正确性缺陷。

🔗 [官方网站](https://llama.app) | [验证文件](https://github.com/ggml-org/llama.cpp/attestations)

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

### **1. 今日亮点**  
Ollama 0.40.21 在大型 MoE 和混合模型上仍面临稳定性问题，尤其在 MLX 与 Vulkan 后端，报告了内存耗尽和提示重处理等问题。今日已落地关键修复，包括解决 JSON 模式中的空白字符膨胀（PR #20235）、Qwen4 不完整响应处理（PR #20231）以及 Web 搜索上下文溢出（PR #20226），同时正在进行 FP8 支持与并行行为优化的工作。

---

### **2. 发布与破坏性变更**  
过去 24 小时内无新发布。  
- **注意**：`ollama launch` 现在因上下文窗口查找缺陷（#20021）无法识别 `:latest:local` 模型引用，可能破坏自动化脚本。  
- **仅限 MLX 的限制**：macOS Homebrew 安装包现在默认为仅支持 MLX 的构建版本，不再包含 GLM 或 Translategemma 等非 MLX 模型（#20232）。如需完整后端访问，请使用 `.dmg` 安装包。

---

### **3. 新模型与硬件支持**  
- **FP8（F8_E4M3）咨询**：社区对 Ollama 中支持 FP8 的兴趣持续增长，尤其是新兴的 MOE 模型如 *Qwen3-Coder-Next-FP8*（#14156），目前尚无官方实现。  
- **RDNA1（RX 5700 XT）上的 Vulkan**：性能仍不理想（约 540 t/s 对比上游约 40 t/s），表明可能存在驱动或内核效率问题（#19747）。  
- **M2 Pro 上的 MLX**：`inkling-2-mini` 因缺少 Metal 内核（`custom_kernel_relative_attention_bf16_probabilities`）而崩溃——此为硬件相关回归问题（#19900）。

---

### **4. 性能与优化**  
- **冷加载延迟**：在 DGX Spark 上，`qwen3.5:122b-a10b` 的冷加载时间在 0.40.21 版本中相比 0.40.19 延长了约 2 倍（50–51 秒对 20–29 秒）（#20219）。  
- **结构化输出延迟**：MLX 运行器在 JSON 模式输出中产生无界空白字符，导致每次调用延迟高达 **50 秒**，原因是有数千个换行符标记（#20234，由 PR #20235 修复）。  
- **并行推理开销**：当设置 `OLLAMA_NUM_PARALLEL > 1` 时，混合模型 / SWA 模型在 GPU 插槽间切换，并强制重新处理整个提示（最高达 8k 标记）（#20227，由 PR #20228 修复）。  
- **提示处理性能**：在 RX 5700 XT 上，Vulkan 后端的提示处理速度比上游 llama.cpp 慢 13 倍（#19747）。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 影响 | 修复状态 |
|---------|------|--------|------------|
| 🔴 高 | `qwen3.5:4b` 在长对话中仅返回 `thinking` 内容（#18916） | 应用逻辑失效；虽完成但未生成答案 | 开放 |
| 🔴 高 | `qwen4:35b-a3b` 通过 MLX 运行器执行代理会话时因超出 Metal 内存限制而崩溃（#20216） | 会话完全失败；资源泄漏 | 开放 |
| 🔴 高 | `qwen4` 结束时不输出 `</think>`，却将整个响应作为 `thinking` 返回（#20230） | 结构化输出损坏；代理工作流失败 | 已由 PR #20231 修复 |
| 🟡 中等 | MLX 提示缓存从未被重用；`think=false` 导致隐藏标记泄露（#20209） | 推理效率低下；隐私风险 | 开放 |
| 🟡 中等 | `inkling-2-mini` 在 M2 Pro 上因缺少内核而崩溃（#19900） | 在 Apple Silicon 上不可用 | 开放 |
| 🟡 中等 | macOS 桌面版的 Web 搜索超出上下文窗口（#20225） | 本地模型使用时出现 HTTP 400 错误 | 已由 PR #20226 修复 |

---

### **6. 对应用开发者的启示**  
- **若在 macOS 上使用非 MLX 模型，请避免使用 MLX**：Homebrew 安装包默认为仅支持 MLX 构建版本（#20232），请使用 `.dmg` 以获得更广泛的兼容性。  
- **防范结构化输出膨胀**：若使用 MLX 的 JSON 模式，请预期因无界空白字符带来的高延迟——确保你的模式中包含严格的空白字符限制。  
- **对混合/SA 模型禁用 `OLLAMA_NUM_PARALLEL > 1`**：防止不必要的提示重处理，提升一致性（#20227）。  
- **谨慎处理 Qwen4 响应**：不要假设 `</think>` 一定会被输出——需显式检查 `done_reason` 并验证 `message.content`（#20230）。  
- **警惕代理中的上下文溢出**：Web 搜索结果可能超出模型容量限制；在发送至本地模型前请进行截断或过滤（#20225）。  

> ✅ **可操作建议**：立即审查 PRs #20231、#20235 与 #20226，以在生产流程中快速规避风险。  
> 🔗 [问题 #20230](https://github.com/ollama/ollama/issues/20230) | [PR #20231](https://github.com/ollama/ollama/pull/20231) | [PR #20235](https://github.com/ollama/ollama/pull/20235)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 摘要 – 2026-12-07**

---

### **1. 今日重点**  
LiteLLM 代理持续演进，关键修复与功能增强聚焦于模型路由、成本追踪及安全。值得注意的是，今日解决了两个高严重性问题：`/v1/models` 端点去重逻辑回归（#56675）以及在 MCP 请求取消时导致 CPU 占用率飙升的事件循环阻塞（#46657）。此外，已提出对 Sarvam AI 的语音转文本（Saaras）和文本转语音（Bulbul）模型的原生支持，进一步拓展多模态能力。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告。*  
无新版本发布或破坏性变更。用户应警惕 `v1.81.3`（如 #20727）和 `v1.112.1`（如 #56532）中近期出现的回归问题，这些问题可能影响代理吞吐量及 LLM 翻译行为。

---

### **3. 新模型与硬件支持**  
- **Sarvam AI 语音转文本（Saaras）** 和 **文本转语音（Bulbul）**：通过 OpenAI 风格音频端点提出原生集成（#52452），支持低延迟推理的印地语语音应用。  
- **OutrCore 模型**：为 `outrcore/qwen/qwen3.8-27b` 及相关变体添加定价与上下文窗口定义（#56609），支持严格的 ZDR 合规推理。  
- **0G 私有计算机**：作为 OpenAI 兼容提供方加入，基于 TEE 技术的模型仅需单一密钥访问（#52499），实现安全的私有推理。

> 🔗 [PR #52452](https://github.com/BerriAI/litellm/pull/52452) | [PR #56609](https://github.com/BerriAI/litellm/pull/56609) | [PR #52499](https://github.com/BerriAI/litellm/pull/52499)

---

### **4. 性能与优化**  
- **代理吞吐量下降**：在 `v1.110.3` 与 `v1.112.1` 之间报告显著延迟上升，在 60 req/s 且上游延迟为 1 秒的情况下，中位延迟从 **1.01 秒增至 1.68 秒**（#56532）。此为关键性能退化，需立即调查。  
- **速率限制器优化**：一项性能优化 PR 引入了当无速率限制生效时提前跳过速率限制钩子的机制，降低高吞吐场景下的开销（#56719）。  
- **内存效率**：修复了代理关闭时内存中支出缓冲区无声丢失的问题（#34805），并改进了数据库写入失败时的队列恢复逻辑（#35531）。

> 🔗 [Issue #56532](https://github.com/BerriAI/litellm/issues/56532) | [PR #56719](https://github.com/BerriAI/litellm/pull/56719)

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 描述 | 修复状态 |
|--------|------|------|----------|
| 严重 | #46657 | 取消正在进行的 stdio 工具调用会导致事件循环占用 100% CPU 并泄漏进程 | ✅ **修复合并** (#46657) |
| 高 | #56532 | 在 60 req/s 场景下，v1.110.3 到 v1.112.1 间代理吞吐量下降 66% | ⚠️ 进行中 — 尚无修复 |
| 高 | #34805 | 代理关闭时内存中的支出缓冲区丢失 | ❌ 尚无修复 |
| 中 | #35531 | 主支出队列在数据库写入失败时丢失批次 | ❌ 尚无修复 |
| 低 | #56675 | 因共享部署名称导致 `/v1/models` 中出现重复模型条目 | ✅ **修复合并** (#56675) |

> 🔗 [Issue #46657](https://github.com/BerriAI/litellm/issues/46657) | [Issue #56532](https://github.com/BerriAI/litellm/issues/56532) | [PR #56675](https://github.com/BerriAI/litellm/pull/56675)

---

### **6. 对应用开发者的意义**  
- **暂时避免使用 `v1.112.1`** — 在负载下预计延迟最高提升 **67%**。若性能至关重要，请使用 `v1.110.3` 或更早版本。  
- **使用 `model_info_to_remove`**（PR #56460）可干净地管理元数据而无需重建部署。  
- **启用每模型代理设置**（通过 #25563），以实现出站流量隔离，满足合规或网络分段需求。  
- **监控支出完整性** — 内存预算在重启时可能无声失效；请确保开启 `use_spend_logs_ledger=true`，或使用 Redis。  
- **预期更丰富的诊断信息**：即将推出 Ecologits 绿色成本指标（#31226）与可配置的 TTFT 超时（#50176），助力可观测性与用户体验调优。

> 🔗 [PR #56460](https://github.com/BerriAI/litellm/pull/56460) | [Issue #31226](https://github.com/BerriAI/litellm/issues/31226) | [Issue #50176](https://github.com/BerriAI/litellm/issues/50176)

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-07**

---

### **1. 今日亮点**  
Unsloth 生态系统持续扩展其跨平台与多后端支持能力，重点更新了 Windows 平台（尤其是 CUDA/AMD）上的模型加载稳定性，并对 Studio 的推理监控与工作流管理进行了显著优化。值得注意的是，新提交的 PR 解决了长期存在的 GPU 内存估算问题、后台聊天中工具执行的保真度问题，以及扩散模型的性能回归测试问题。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
然而，用户需关注 `llama.cpp` 集成相关的持续变更——特别是从 `b13019-mix-d3b4684` 到 `b13029-mix` 的破坏性更新，已在 Windows 上导致 RTX 3090 等设备的 GPU 检测失败（参见 [Issue #21945](https://github.com/unslothai/unsloth/issues/21945)）。临时解决方案是回退至之前的 `b12966-mix` 版本，直至修复上线。

---

### **3. 新模型与硬件支持**  
- **NPU 支持**：社区正积极推进通过 Qualcomm HTP 与 AdrenoCL SDK 构建自定义 `llama.cpp` 来实现 Snapdragon NPU 集成（[Issue #21488](https://github.com/unslothai/unsloth/issues/21488)），但官方支持仍在等待中。  
- **MLX 运行时**：迫切请求在 macOS MLX 运行时上支持 `qwen4_moe` 架构（[Issue #21543](https://github.com/unslothai/unsloth/issues/21543)），反映出对 Apple Silicon 上 MoE 模型兼容性的日益增长需求。  
- **Basalt 引擎**：有功能请求希望在 Windows 上增加 Basalt 推理引擎支持（[Issue #21630](https://github.com/unslothai/unsloth/issues/21630)），表明对 llama.cpp 之外高性能替代方案的兴趣。  
- **ROCm/APU 增强**：针对 AMD 统一内存 APU 的改进，包括更精准的显存统计和多任务处理期间的模型保留能力（[PR #20625](https://github.com/unslothai/unsloth/pull/20625)，[PR #16148](https://github.com/unslothai/unsloth/pull/16148)）。

---

### **4. 性能与优化**  
- **Apple Silicon 上的 MTP 加速**：社区正推动通过 MTPLX 实现 Apple Silicon 上的 MTP（多标记预测）推测解码支持，目前该功能仅限于 CUDA 路径（[Issue #20796](https://github.com/unslothai/unsloth/issues/20796)）。  
- **AMD gfx1151 上的 Int8**：最近的 PR 实现了 *与 BF16 相当或更优的性能*，同时将 FLUX.3 Klein Base 的峰值内存使用量从 **23.3 GiB 降低至 16.0 GiB**（[PR #21940](https://github.com/unslothai/unsloth/pull/21940)）。  
- **扩散模型迷你版回归测试**：新增 CI 任务（`Studio diffusion mini`）现在强制对推理 PR 执行 CPU 性能检查，以防止性能退化（[PR #21935](https://github.com/unslothai/unsloth/pull/21935)）。  
- **LoRA 合并优化**：重构支持在合并操作中启用 FP8 基础反量化及可选的随机舍入（[PR #21931](https://github.com/unslothai/unsloth/pull/21931)），提升精度与兼容性。

---

### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 描述 | 状态 |
|--------|------|-------------|--------|
| 严重 | [Issue #21945](https://github.com/unslothai/unsloth/issues/21945) | `llama.cpp b13029-mix` 在 Windows 上尽管检测到 GPU，仍无法使用（如 RTX 3090），自动降级为 CPU。此前的 `b12966-mix` 可正常工作。 | 开放 |
| 高 | [Issue #21790](https://github.com/unslothai/unsloth/issues/21790) | `llama.cpp` 更新后：因 NVFP4 模型缺少 `scale` 张量导致模型加载卡死或崩溃。 | 开放 |
| 高 | [Issue #21835](https://github.com/unslothai/unsloth/issues/21835) | Qwen3.8 27B 在最近的 `llama.cpp` 更新后出现严重性能下降。 | 开放 |
| 中 | [Issue #20563](https://github.com/unslothai/unsloth/issues/20563) | 在 Linux AMD APU 上，“保持多个模型常驻”功能无法保留图像/视频模型，仅能保留聊天模型。 | 开放 |
| 中 | [Issue #20647](https://github.com/unslothai/unsloth/issues/20647) | 因 GGUF 文件无效或内存不足导致模型加载失败；错误信息不清晰。 | 开放 |

> ✅ **修复进行中**：多个 PR 正在解决根本原因：
> - [PR #21930](https://github.com/unslothai/unsloth/pull/21930)：为 Windows 上 Vulkan AMD 崩溃添加重试逻辑。
> - [PR #21940](https://github.com/unslothai/unsloth/pull/21940)：修复 gfx1151 上的 int8 性能问题。
> - [PR #21942](https://github.com/unslothai/unsloth/pull/21942)：重新设计实时监控，实现更准确的 CPU 读数。

---

### **6. 对应用开发者的意义**  
- **构建健壮性**：在更新 `llama.cpp` 版本时预计会遇到更多不稳定情况——若依赖 Windows 上的 GPU 加速，请锁定至已知稳定的提交（例如 `b12966-mix`）。  
- **优化多后端部署**：随着对 MLX、NPU 与 Basalt 引擎的支持不断增强，建议在你的智能体中抽象后端选择逻辑。通过环境变量或配置覆盖动态切换运行时。  
- **善用项目级工具**：新功能如 *项目范围技能管理*（[Issue #21841](https://github.com/unslothai/unsloth/issues/21841)）与 *嵌套项目文件夹*（[PR #17779](https://github.com/unslothai/unsloth/pull/17779)）支持模块化、团队友好的智能体工作流。  
- **监控内存与延迟**：引入自动化扩散模型迷你版 CPU 回归测试，表明对真实场景性能的关注加强——部署前请在资源受限环境下验证你的模型表现。  

> 🔧 **实用技巧**：仅在确认硬件支持 `stochastic_round_to_bf16` 后，才使用 `merge_and_unload` 与 FP8 基础模型（参见 [PR #21931](https://github.com/unslothai/unsloth/pull/21931)）——否则可能遭遇运行时错误。

---  
*本摘要基于 GitHub 活动整理：unslothai/unsloth @ 2026-12-07*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*