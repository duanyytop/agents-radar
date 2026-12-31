# AI 基础设施日报 2026-12-31

> 生成时间: 2026-12-31 03:00 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-31**

---

### **1. 生态概览**  
截至2026年末，AI基础设施领域呈现出明显的两极分化：一端是**高性能、低层级的推理引擎**（vLLM、SGLang、llama.cpp），另一端则是**统一部署、编排与智能体工作流的抽象层**（Ollama、LiteLLM、Unsloth）。尽管vLLM和SGLang凭借先进的内核优化与分布式系统成熟度持续推动推理效率边界，但Ollama与LiteLLM正逐步演变为以开发者为中心的完整大模型应用开发平台。与此同时，Unsloth作为混合型选手崭露头角——通过创意工作室（Creative Studio）的发布，实现了训练、微调与多模态生成的无缝衔接。整个生态日益聚焦于**零停机升级**、**多模态鲁棒性**以及**跨平台一致性**，反映出真实生产环境对稳定性和可维护性的迫切需求。

---

### **2. 活动对比**

| 项目       | 近24小时开放的问题数 | 近24小时合并的PR数 | 近24小时发布的版本数 | 状态 |
|---------------|----------------------------|-------------------------|----------------------|--------|
| **vLLM**      | 8                          | 5                       | 无                 | 活跃研发，受RFC驱动 |
| **SGLang**    | 7                          | 4                       | 无                 | 注重稳定性 |
| **llama.cpp** | 6                          | 5                       | 无                 | 关键修复与性能调优 |
| **Ollama**    | 9                          | 3                       | 无                 | 存在大量回归问题 |
| **LiteLLM**   | 7                          | 3                       | 无                 | 专注智能体工作流修复 |
| **Unsloth**   | 11                         | 2                       | 1（beta）             | 新产品发布 |

> 🔍 *注：Unsloth因创意工作室上线导致活动量领先；而vLLM与SGLang在优化与系统设计方面仍保持最高技术深度。*

---

### **3. 模型支持竞赛**

| 新模型 / 架构       | 支持项目                | 核心进展 |
|-------------------------------|-----------------------------|----------------|
| **Qwen4-35B-A3B**             | vLLM、SGLang、Unsloth       | FP8 + MTP推测解码问题正在调查中；AMD/ROCm支持滞后 |
| **Kimi K3 XTML**              | vLLM                        | 针对流式与非流式空响应问题的专项修复 |
| **Granite Docling V2 (500M)** | llama.cpp                   | 首个企业级文档推理模型加入CPU/边缘运行时 |
| **HunyuanImage 2.1 / LTX-2.5**| Unsloth                     | 全面集成至创意工作室UI，支持多模态生成 |
| **NemoChonk-Nano-95B (UD-Q4_K_XL)** | Unsloth               | 修复崩溃问题后新增；支持超轻量级内容创作 |
| **Cohere ASR Encoder**        | vLLM                        | 批次拆分帧保留问题已修复 |
| **Apple Silicon (MLX)**       | SGLang (RFC #32321)         | 提出重构方案，拟实现原生Torch拥有的SRT路径 |
| **Intel Arc (XPU)**           | Unsloth、SGLang、Ollama     | 支持参差不齐：检测功能存在，但后端激活仍不稳定 |

> 🏆 **领先者**：**Unsloth** 在新模型多样性与多模态整合方面遥遥领先。**vLLM** 在高端大模型稳定性与量化严谨性上保持主导地位。**SGLang** 在跨架构兼容性方面表现最强（支持NVIDIA、AMD、Ascend、Intel）。

---

### **4. 性能前沿**

| 优化重点          | 主要项目                     | 关键进展 |
|------------------------------|---------------------------------------|------------------|
| **KV缓存卸载**      | vLLM、SGLang、Ollama                  | vLLM实现TP无关卸载，SGLang支持EPLB感知迁移，Ollama推出TurboQuant v3/v4 |
| **推测解码**     | vLLM、SGLang、llama.cpp               | DFly2草稿机制（llama.cpp），SGLang自适应重叠，vLLM修复DCP=2/MTP问题 |
| **量化与内存管理**    | vLLM、llama.cpp、Unsloth              | vLLM修复FP8解码，llama.cpp引入SYCL top-k行，Unsloth提升INT8 LoRA精度 |
| **分布式服务**      | vLLM、SGLang                          | vLLM支持ROCm点对点all-reduce，SGLang修复NCCL/Gloo集体通信 |
| **内核级调优**      | SGLang、vLLM、llama.cpp               | SGLang支持SM103 TMA内核，gfx950 GEMMs，llama.cpp支持f16 matvec |

> ⚙️ **趋势**：性能前沿正转向**系统智能**——不再仅追求极致速度，而是强调智能内存管理（准入逻辑）、拓扑感知路由（EPLB）以及零开销配置重载（热重载）。

---

### **5. 层级定位**

| 项目       | 层级定位                          | 核心差异化 |
|---------------|------------------------------------------|---------------------|
| **vLLM**      | **高性能推理引擎**      | 大规模低延迟推理行业标准；强调整合性与正确性 |
| **SGLang**    | **分布式推理框架**      | 专为流水线并行、多GPU协同与硬件抽象设计 |
| **llama.cpp** | **本地运行时 / 边缘推理**       | 针对CPU、边缘设备及GGUF模型优化；适合离线/低资源场景 |
| **Ollama**    | **开发者导向的网关与CLI**      | 通过简洁命令行、Web UI与模型管理抽象复杂性；“开箱即用” |
| **LiteLLM**   | **通用大模型网关 / 代理**        | 支持多供应商路由、工具调用、成本追踪与动态发现 |
| **Unsloth**   | **训练 + 多模态应用平台** | 统一微调、推理与内容创作于一体；适用于创意智能体 |

> 📊 **洞察**：当前栈结构已形成清晰层级：**Unsloth（训练 → 应用）** → **vLLM/SGLang（基础设施）** → **LiteLLM/Ollama（应用接口）**。这标志着从单体推理堆栈向模块化、可组合流水线的演进。

---

### **6. 趋势信号**

#### ✅ **从活动数据中提炼的关键行业趋势**：
1. **零停机运维已成为标配**：  
   - vLLM的RFC #73184（实时引擎重配置）表明，生产环境中更新时完全重启已不可接受。
   - 开发者必须为全栈系统准备热重载能力。

2. **多模态不再是可选项**：  
   - Unsloth创意工作室发布与vLLM默认启用`mm_device_do_normalize`显示，图像/音频预处理已深度嵌入引擎层。
   - 下一代智能体中视觉、音频与语言模型的融合将更加紧密。

3. **智能体负载驱动系统设计**：  
   - 推测解码、长上下文KV缓存保留、流式工具调用等问题在报告中占据主导。
   - 系统优化目标不仅限于吞吐量，更关注**智能体生命周期**、**上下文连续性**与**实时反馈**。

4. **硬件抽象正在快速成熟**：  
   - SGLang与vLLM在ROCm、AMD RDNA4、Intel XPU支持方面取得进展——这对降低厂商锁定至关重要。
   - 然而，回归问题（如AMD RDNA3性能下降）也暴露了跨平台一致性仍脆弱。

5. **生产环境更重稳定性而非速度**：  
   - 尽管性能显著提升，多个项目仍面临严重回归（OOM、静默截断、输出混乱）。
   - 行业已越过临界点：**正确性与可靠性**的重要性已超越单纯的基准测试成绩。

#### 📌 **应用开发者应重点关注**：
- **谨慎锁定版本** —— 避免使用 `0.40.26`（Ollama）、`v0.1.943-beta+`（Unsloth）、`1.108.x`（LiteLLM），直至补丁发布。
- **验证推测解码行为** —— 尤其在FP8 + MTP组合场景下（如Qwen4、Kimi）。
- **使用 `--fit-ctx`（Ollama）与 `--enable-eplb`（vLLM）** 以提前适配上下文处理。
- **监控OpenTelemetry/Rust前端集成**（vLLM、LiteLLM）以实现复杂智能体系统的可观测性。

---

> 🎯 **最终观点**：当前AI基础设施生态已不再只是选择最快的推理引擎——而是需要构建一个**一致、稳健且可扩展的完整技术栈**，以支撑智能体应用的全生命周期。优先选择具备强大可观测性、实时更新能力与经验证稳定性的项目，而非一味追逐理论峰值性能。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **1. 今日亮点**  
vLLM 项目持续推进其高性能、生产级大模型服务的愿景，重点聚焦于 **KV 缓存卸载**、**零开销推理引擎动态重配置** 和 **多模态模型鲁棒性**。关键进展包括：`mm_device_do_normalize` 在基于 GPU 的图像预处理中趋于稳定（现为默认行为），向与 TP 无关的 KV 卸载迈进，以及针对 Qwen4 与 Kimi 模型在推测解码和工具调用中的关键错误修复。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
然而，正在进行的 RFC 预示着重大即将更新：  
- **RFC #73184**：提议实现 *实时引擎重配置*（热重载），以消除更新时的完整重启——目前大型模型更新仍需数分钟停机时间。[链接](https://github.com/vllm-project/vllm/issues/73184)  
- **RFC #72871**：将 `mm_device_do_normalize` 设为受支持模型的默认行为，通过融合核函数将图像归一化从 CPU 移至 GPU。[链接](https://github.com/vllm-project/vllm/issues/72871)  
- **RFC #25700**：倡导减少对环境变量的依赖，转而采用结构化配置 API，以提升可维护性和清晰度。[链接](https://github.com/vllm-project/vllm/issues/25700)

---

### **3. 新模型与硬件支持**  
- **模型支持**：  
  - **Qwen4-35B-A3B** 因 FP8 + MTP 推测导致输出偏差，正被重点关注。[问题 #74051](https://github.com/vllm-project/vllm/issues/74051)  
  - **Kimi K3 XTML** 在流式与非流式模式下均修复了空响应问题。[PR #79210](https://github.com/vllm-project/vllm/pull/79210)  
  - **MiniCPM-o 音频嵌入** 已修正批量填充引起的伪影。[PR #79220](https://github.com/vllm-project/vllm/pull/79220)  
  - **Cohere ASR 编码器** 已修复分批处理时丢失最后一帧的问题。[PR #79219](https://github.com/vllm-project/vllm/pull/79219)  

- **硬件与后端**：  
  - **ROCm 支持扩展**：为 RDNA4 GPU 上的 Mistral Large 4 提供新的性能调优。[PR #76636](https://github.com/vllm-project/vllm/pull/76636)  
  - **AMD RDNA4 PCIe 点对点 all-reduce 功能启用**，用于分布式训练与推理。[PR #61848](https://github.com/vllm-project/vllm/pull/61848)  
  - **HiSparse + KV 卸载** 验证正在进行，适用于混合模型。[问题 #73859](https://github.com/vllm-project/vllm/issues/73859)  
  - **Ascend 插件集成**：PR #78634 允许非树内平台提供 VMM 驱动，实现可扩展的 KV 缓存。[链接](https://github.com/vllm-project/vllm/pull/78634)

---

### **4. 性能与优化**  
- **零开销 OffloadingConnector**：Issue #77160 目标是消除空闲连接器开销——对长周期代理和低延迟服务至关重要。[链接](https://github.com/vllm-project/vllm/issues/77160)  
- **统一存储准入逻辑**：RFC #76227 倡导通过优先准入而非驱逐来优化代理/多轮任务场景下的 CPU 层使用。[链接](https://github.com/vllm-project/vllm/issues/76227)  
- **网络感知 EPLB**：RFC #71632 引入拓扑感知迁移与局部性感知副本选择，以降低节点间通信成本。[链接](https://github.com/vllm-project/vllm/issues/71632)  
- **FP8 解码速度下降修复**：正在调查一个回归问题——在启用 `--kv-cache-dtype-skip-layers` 时，MI300X 上解码速度下降约 14 倍。[问题 #70172](https://github.com/vllm-project/vllm/issues/70172)  
- **推测解码优化**：正在解决 Qwen3.6-35B-A3B 中 DCP=2 + MTP 推测解码引发的 NaN logits 问题。[问题 #72719](https://github.com/vllm-project/vllm/issues/72719)

---

### **5. 稳定性与回归**  
| 严重性 | 问题 | 描述 | 修复状态 |
|--------|------|-------------|------------|
| ⚠️ 关键 | #72719 | Qwen3.6-35B-A3B：DCP=2 + MTP 推测解码导致 NaN logits | PR 待提交 |
| ⚠️ 高 | #73922 | DCP=2 + ngram 推测解码 + TRITON_MLA：重复草稿标记或提前失败 | PR 待提交 |
| ⚠️ 高 | #74051 | Qwen4-35B-A3B FP8：MTP 改变字面输出提示下的贪婪输出 | PR 待提交 |
| ⚠️ 中 | #74863 | 默认前缀缓存保留策略在混合 Mamba 模型上填满 KV 缓存 → 被抢占 | PR 待提交 |
| ⚠️ 中 | #78689 | 分片权重加载器静默截断过大张量 | PR 待提交 |

> 🔍 注：多个稳定性问题涉及 **推测解码**、**FP8 量化** 和 **多模态模型处理** —— 这些是实际部署中的常见痛点。

---

### **6. 对应用开发者的启示**  
- **构建更健壮的智能体**：随着 KV 卸载能力提升（特别是与 TP 无关及统一准入逻辑），您可在有限显存下运行更长、多轮对话，且无明显延迟波动。一旦 HiSparse+卸载集成稳定，可放心使用 `--enable-eplb` 与 `--offload-kv` 配合混合模型。  
- **避免静默失败**：静默张量截断漏洞（#74846）与错误的工具调用解析（#47179）凸显了输入验证与测试的重要性——尤其在使用 LoRA、工具调用或自定义分词器时。  
- **准备热升级**：若您的服务要求零停机更新，请密切关注 RFC #73184——它承诺热重载功能，有望彻底消除昂贵的全量重启。  
- **善用可观测性**：新增的 Rust 前端 OpenTelemetry 支持（PR #78642）与 Mooncake EC 指标（PR #79091）将助力生产环境深度追踪与调试。  
- **监控量化异常**：FP8 + MTP 交互（如 #74051）可能导致意外输出漂移——在修复落地前，建议禁用推测解码进行测试。

> 💡 **实用建议**：对于多模态应用，尽早使用 `--mm-encoder-only` 以避免下载不必要的语言模型分片。参见 PR #78689。

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

### **1. 今日亮点**  
SGLang 项目持续强化其可扩展、高性能大模型服务的基础，重点聚焦稳定性与跨架构支持。关键修复解决了不稳定的 CI 基础设施（问题 #42752）以及 CUDA Graph、KV 缓存处理和内存管理中的多个底层正确性问题——尤其影响 Blackwell GPU 上的流水线并行部署。新的性能优化覆盖了 MoE、注意力核函数及量化路径，适用于 NVIDIA、Ascend 和 AMD 后端。

---

### **2. 发布与破坏性变更**  
*无*。过去 24 小时内未发布新版本。但根据问题 #63235，**`--enable-dp-attention` 已在 SGLang 1.0 中正式移除**。用户现在必须使用 `--attn-dp-size` 替代；相关文档更新待完成。

> 🔗 [问题 #63235 – 文档：移除 `--enable-dp-attention`](https://github.com/sgl-project/sglang/issues/63235)

---

### **3. 新模型与硬件支持**  
- **Apple Silicon (MLX):** 正在讨论一项重大重构提案 (#32321)，旨在通过导出的 MLX 区域实现完整的 Torch 所有 SRT 路径，以达到原生 Apple Silicon 推理性能。
- **Intel Xeon (CPU):** 通过 PR #60216 扩展每日测试覆盖范围，新增专用 CPU 测试套件，用于早期捕获回归问题。
- **Ascend NPU:** 持续集成融合算子（如针对 gfx950 GEMM 的 PR #60069），近期内核标签已更新至 `post13`（PR #63381）。
- **AMD ROCm:** 在 MI355X 上对 DeepSeek-V4 Pro 实现性能提升（PR #60069），并扩展了 CI 测试覆盖。
- **GGUF 量化：** 正跟踪 Intel GPU 支持进展（问题 #52458），但尚未实现。

> 🔗 [RFC #32321 – Apple Silicon 服务重构](https://github.com/sgl-project/sglang/issues/32321)  
> 🔗 [问题 #52458 – Intel GPU 上的 GGUF 支持](https://github.com/sgl-project/sglang/issues/52458)

---

### **4. 性能与优化**  
- **NVIDIA Hopper (SM90):**  
  - 启用 SM103 TMA mHC Sinkhorn 内核及小 M 解码网格 → 提升低并发吞吐量（PR #63351）。  
  - 直接输出对齐的 FP32 缩放值 → 降低 block-FP8 量化中的内存开销（PR #63348）。  
- **NVIDIA H100:**  
  - 将 Triton MoE 下投影分块大小从 32 列调优至 64 列 → **融合专家计算时间中位数降低 10.02%**（PR #63418）。  
- **AMD:**  
  - 增加快速路径注意力模块，并为 DeepSeek-V4-Pro 在 gfx950 上优化 wqkv_a/o_proj GEMM → 显著降低延迟（PR #60069）。  
- **DSpark / 预测解码:**  
  - 将融合环形提交注入布局合并为单个 Triton 启动（PR #60196）→ 减少内核开销。  
  - 启用自适应预测解码，支持双批次重叠（PR #62662）——对动态代理工作负载至关重要。

> 🔗 [PR #63418 – H100 上的 MoE Triton 调优](https://github.com/sgl-project/sglang/pull/63418)  
> 🔗 [PR #63351 – SM90 TMA mHC 内核启用](https://github.com/sgl-project/sglang/pull/63351)  
> 🔗 [PR #60069 – AMD DSV4 快速路径](https://github.com/sgl-project/sglang/pull/60069)

---

### **5. 稳定性与回归问题**  
今日报告的高严重性问题：

1. **流水线并行（Blackwell）中的严重崩溃：**  
   在使用 `--decode-cuda-graph` 运行 GLM-5.4-NVFP4（GB300 上三阶段 PP）时，上下文超过约 4K 后解码输出出现乱码。立即解码模式正常工作。  
   > 🔗 [漏洞 #61988 – GLM-5.4 NVFP4 解码乱码](https://github.com/sgl-project/sglang/issues/61988)  

2. **CUDA Graph + 内存损坏：**  
   `IndexerKPool` 双流路径缺少 `record_stream()` → 在 `cudaMallocAsync` 下引发流顺序的使用后释放错误。  
   > 🔗 [漏洞 #63390 – IndexerKPool 中缺失 record_stream()](https://github.com/sgl-project/sglang/issues/63390)  

3. **NCCL 集体通信不匹配 / 死锁：**  
   若 `resolve_physical_device_index()` 抛出异常，则 `agree_on_copy_engine()` 失败 → 触发 Gloo 集体通信不匹配。  
   > 🔗 [漏洞 #63166 – 流水线复制引擎中的 Gloo 不匹配](https://github.com/sgl-project/sglang/issues/63166)  

4. **调度器崩溃退出漏洞：**  
   作为 PID 1 运行时，调度器崩溃后服务器以代码 0 退出 → 隐藏失败状态。  
   > 🔗 [漏洞 #59843 – 调度器崩溃后服务器以代码 0 退出](https://github.com/sgl-project/sglang/issues/59843)  

> ✅ *备注：* 多项修复正在开发或已提出（如针对 NPU 超时问题的 PR #63388），但目前尚无合并的 PR 解决这些顶级漏洞。

---

### **6. 对应用开发者的意义**  
- **在大型上下文模型（如 GLM-5.4）上使用 `--decode-cuda-graph` 时需谨慎**，直到 #61988 修复为止——若发现输出乱码，请临时禁用该选项。
- **避免依赖 `--enable-dp-attention`** ——请立即迁移到 `--attn-dp-size`。
- **对于需要动态批处理的代理任务，且要求预测解码功能**，请关注 PR #62662，以获得支持双批次重叠的自适应预测解码完整能力。
- **期待 Apple Silicon 上的稳定性提升**，随着 MLX 集成逐步成熟（RFC #32321）。
- **监控 CI 健康状况**：不稳定的测试（问题 #42752）可能导致合并延迟；生产部署期间建议锁定到稳定提交版本。

> 📌 *实用提示：* 使用 `lmsysorg/sglang-nightly:dev`（PR #63383）获取最新性能修复与实验性功能——非常适合基准测试与预生产验证。

--- 

**SGLang 摘要 | 2026-12-31**  
*专为大规模部署 AI 的基础设施工程师打造。*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

# **llama.cpp 摘要 – 2026-12-31**

---

### **1. 今日亮点**  
最新提交集中于 `llama-server` API 的关键稳定性修复，尤其聚焦于 Anthropic 兼容端点中的流式内容块生命周期管理，以及非因果模型中的提示词处理。性能优化方面，针对 HY4 Flash 的原生推测解码通过 DFly2 草稿机制实现增强，并对基于 SYCL 的 GPU 执行（特别是 Intel Arc）进行了优化。新增对 Granite Docling V2（500M）的支持，标志着向企业级文档推理迈出了重要一步。

---

### **2. 发布与破坏性变更**  
过去 24 小时内未发布新的标签版本。但以下 **API 与行为变更** 值得注意：  
- **服务端**：修复 `/v1/messages` 流式生命周期问题，防止块过早关闭 (#35853)。  
- **服务端**：在混合/循环模型中隔离提示词，防止客户端间提示词泄漏 (#35597)。  
- **填充端点**：现在会自动截断输入以适应上下文预算，避免因提示词过大导致的 400 错误 (#36366)。  

> 🔗 [PR #36366](https://github.com/ggml-org/llama.cpp/pull/36366) | [PR #35853](https://github.com/ggml-org/llama.cpp/pull/35853)

---

### **3. 新模型与硬件支持**  
- ✅ **Granite Docling V2 (2B)**：已添加核心支持，包含 500M 变体；可在 CPU 与边缘设备上实现高精度文档推理。  
  > 🔗 [PR #33607](https://github.com/ggml-org/llama.cpp/pull/33607)  
- ✅ **XDNA 后端**：已开启针对 XDNA 加速器的硬件专用后端功能请求（高优先级，44 条评论）。  
  > 🔗 [Issue #21725](https://github.com/ggml-org/llama.cpp/issues/21725)  
- ✅ **MongrelKV v1/v2**：通过服务端 API 提供实验性稀疏 KV 与混合状态页支持，可用于缓存复用。  
  > 🔗 [PR #36268](https://github.com/ggml-org/llama.cpp/pull/36268)

---

### **4. 性能与优化**  
多个后端取得显著性能提升：  
- **推测解码**：针对 HY4 Flash 的原生 DFly2 草稿现已实现每块 **5 个 token** 的草稿生成，采用目标缓存归一化与稀疏 MLA 行——有效降低草稿延迟。  
  > 🔗 [PR #35929](https://github.com/ggml-org/llama.cpp/pull/35929)  
- **SYCL（Intel Arc）**：针对 Xe2 GPU 优化了矩阵-向量核函数——在小 n（`n=1–8`）场景下解码速度提升高达 **~15%**，并改善了 matvec 着色器溢出行为。  
  > 🔗 [PR #35859](https://github.com/ggml-org/llama.cpp/pull/35859)  
- **SYCL Top-K 行**：通过子组内排名重实现，**top_k_rows 性能提升 13 倍**，使 Qwen4-35B-A3B 在深度 32K–40K 时解码效率提升 **5.9–8.0%**。  
  > 🔗 [PR #35256](https://github.com/ggml-org/llama.cpp/pull/35256)  
- **CUDA MOE**：对 `moe_weighted_reduction` 实现向量化，采用 16 字节加载（`int4`/`nv_bfloat16`），显著提升大型 MoE 模型吞吐量。  
  > 🔗 [PR #36363](https://github.com/ggml-org/llama.cpp/pull/36363)  

---

### **5. 稳定性与回归问题**  
今日报告多起关键稳定性问题：  
- ❌ **Vulkan**：在 RTX 5090 上使用 f32 累加器执行 `coopmat2` 矩阵乘法时出现间歇性设备丢失——可能由内存或内核溢出引起。  
  > 🔗 [Issue #35145](https://github.com/ggml-org/llama.cpp/issues/35145)  
- ❌ **Vulkan（AMD RDNA3）**：当掩码 KV 单元值为负数时（`0 × 负数 = −0`），输出变化达 1 个 fp16 ulp。  
  > 🔗 [Issue #34760](https://github.com/ggml-org/llama.cpp/issues/34760)  
- ❌ **Hexagon NPU**：Qwen2-VL 7B GGUF 模型在 Galaxy S26 Ultra（Snapdragon 8 Elite Gen 5 / v81）和 OnePlus 11（Gen 2 / v73）上运行失败。  
  > 🔗 [Issue #36211](https://github.com/ggml-org/llama.cpp/issues/36211)  
- ⚠️ **CUDA**：非对齐的 MUL_MAT 视图会导致在奇数元素起始位置触发 CUDA 中止——已在 PR #36267 中修复。  
  > 🔗 [PR #36267](https://github.com/ggml-org/llama.cpp/pull/36267)  

> 💡 *注：若干回归问题（如 Volta 预填充速度下降、Vulkan 提示词处理性能下降）仍处于开放状态，但并非今日新报告。

---

### **6. 对应用开发者的意义**  
- **使用 `--spec-type draft-mtp`** 可在 Qwen4 GGUF 文件中获得约 **56% 的解码加速**——此前在 b13077 版本前被静默忽略。  
  > 🔗 [Issue #34117](https://github.com/ggml-org/llama.cpp/issues/34117)  
- **避免在 Qwen4exp 中使用 `-np 4 -kvu` 并发模式**，若提示词长度超过 512 tokens——已知会导致输出陷入无限“////”循环。  
  > 🔗 [Issue #34920](https://github.com/ggml-org/llama.cpp/issues/34920)  
- **启用 `GGML_SYCL_DYNAMIC_PRECISION=F16`** 可在 Intel Arc GPU 上获得更好性能——现已路由至优化的 f16 GEMM 路径。  
  > 🔗 [PR #35498](https://github.com/ggml-org/llama.cpp/pull/35498)  
- **升级至构建版本 b13840+** 以规避 CUDA 非对齐崩溃问题，并确保 `moe_weighted_reduction` 正确行为。  
- **关注 `server-cuda12-b9354` 与 `v1.1.1-dev` 构建版本中的模型特定回归问题**——尤其在 AMD 与旧版 NVIDIA GPU 上。

> 📌 **实用技巧**：若发现 Qwen4 模型输出不一致，可使用 `--skip-chat-parsing` 绕过有缺陷的聊天解析逻辑。  
> 🔗 [Issue #33751](https://github.com/ggml-org/llama.cpp/issues/33751)

---  
*数据来源：[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) —— 更新于 2026-12-31*

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama 摘要 – 2026-12-31**

---

### **1. 今日亮点**  
Ollama 生态系统持续成熟，模型兼容性、UI 国际化和运行时稳定性方面取得显著进展。关键更新包括聊天 UI 中原生支持从右到左（RTL）语言（PR #21102）、针对 Intel Arc 集成显卡上 GPU 卸载回归问题的关键修复（Issue #19158），以及 `0.40.26` 版本中引入的重大回归：导致 CUDA OOM 错误和 CPU 数据溢出（Issue #21117）。此外，上下文内存优化（`--fit-ctx`）的基础工作及工具调用处理的改进已开始主导下一版本周期的开发。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无新发布。*  
但 **`0.40.26` 引入了严重回归**：  
- 多 GPU 环境下（如 RTX 6000 PRO 双卡）出现 CUDA 内存不足（OOM）问题，由推理阶段内存压力增加引发（Issue #21117）。  
- GPU 溢出行为变更：使用 DFlash 草稿的大上下文模型即使显存充足，仍会将约 7 层数据溢出至 CPU，性能下降约 5 倍（Issue #21108）。  
- **修复补丁待定**：尚未发布官方修复；建议用户在高显存 GPU 上回退至 `0.40.25` 以获得稳定推理体验。

> 🔗 [Issue #21117: 0.40.26 版本中的 CUDA OOM 回归](https://github.com/ollama/ollama/issues/21117)  
> 🔗 [Issue #21108: 0.40.26 升级后出现的 CPU 溢出问题](https://github.com/ollama/ollama/issues/21108)

---

### **3. 新模型与硬件支持**  
- **Intel Arc 130V（Lunar Lake iGPU）**：`gemma4:12b` 的 Vulkan 后端支持已恢复，但自 `0.40.x` 自动更新后仍存在兼容性问题（Issue #19158）。  
- **KZ22 (.kz) 检查点**：功能请求 (#20776) 提议原生支持 Kestrel 风格微调模型的导入，实现 `.kz` 文件无需转换即可直接使用。  
- **多文件 GGUF 模型**：高优先级功能请求 (#5245) 希望支持加载拆分的 GGUF 文件——对 `nemotron-3.5-lightning` 等大型模型至关重要。  
- **Anthropic SDK CORS 头部支持**：已在预检检查中加入支持（PR #21143），提升与基于 Web 的 Anthropic 客户端的兼容性。

> 🔗 [功能请求：多文件 GGUF 导入](https://github.com/ollama/ollama/issues/5245)  
> 🔗 [支持 .kz 检查点](https://github.com/ollama/ollama/issues/20776)  
> 🔗 [PR：添加 Anthropic SDK CORS 头部](https://github.com/ollama/ollama/pull/21143)

---

### **4. 性能与优化**  
- **上下文内存优化**：PR #20883 引入 `--fit-ctx`，可动态选择当前可用内存中最大的上下文长度——替代原有的静态默认值（4k/32k/256k）。该功能显著提升高显存系统（≥48GB）利用率，避免不必要的模型驱逐。  
- **KV 缓存压缩**：通过设置 `OLLAMA_KV_CACHE_TYPE=tq3` 支持 TurboQuant v3/v4（`tq3`, `tq4`）（PR #15090）。在长上下文推理中极大提升内存效率，精度损失极小。  
- **工具调用流式输出**：PR #21140 在网络搜索响应中增强流式输出，对 `thinking` 与 `tool_use` 块实时输出增量变化——对实时代理用户体验至关重要。  
- **内存效率优化**：PR #14804 绕过绑定嵌入（Gemma3）的 CPU 回退机制，消除冗余主机传输，在统一内存系统上显著提升吞吐量。

> 🔗 [PR：动态上下文适配 --fit-ctx](https://github.com/ollama/ollama/pull/20883)  
> 🔗 [PR：TurboQuant KV 缓存压缩](https://github.com/ollama/ollama/pull/15090)

---

### **5. 稳定性与回归问题**  
**严重回归问题：**  
1. **`0.40.26` 中的 CUDA OOM**（Issue #21117）：双卡 RTX 6000 PRO 系统尽管显存充足，推理仍失败。*影响：高 —— 打破生产工作流。*  
2. **更新后的 CPU 溢出问题**（Issue #21108）：使用 DFlash 草稿的大上下文模型现将约 7 层数据溢出至 CPU，推理速度下降约 5 倍。*影响：高 —— 影响所有大模型用户。*  
3. **Intel Arc iGPU 设备丢失**（Issue #19158）：`gemma4:12b` 在 Lunar Lake iGPU 上因 `ggml_vulkan: device lost` 报错崩溃。*影响：中 —— 限制集成显卡上的可用性。*

**正在进行的稳定性修复：**  
- PR #21124：在 OpenAI 接口达到令牌上限时丢弃不完整的工具调用——解决 `max_tokens` 在工具调用中途截断时引发的 `HTTP 500` 错误（Issue #21122）。  
- PR #21139：修复父模型本地缺失时 `/save` 失败的问题——即使父标签未发布，也能保留对话状态。

> 🔗 [Issue #21117: 0.40.26 中的 CUDA OOM 问题](https://github.com/ollama/ollama/issues/21117)  
> 🔗 [PR #21124: 达到令牌上限时丢弃不完整工具调用](https://github.com/ollama/ollama/pull/21124)

---

### **6. 对应用开发者的意义**  
- **使用 `--fit-ctx`** 实现跨硬件的动态上下文调节——尤其适用于 ≥48GB 内存的系统。避免硬编码 `num_ctx` 值。  
- **避免在生产环境使用 `0.40.26`**，尤其是涉及大模型或多 GPU 的场景——请回退至 `0.40.25`，直到 CUDA/OOM 问题修复。  
- **预期更严格的工具调用验证**：部分工具调用现在返回 `finish_reason: "length"` 而非崩溃（PR #21124）。基准测试时请使用 `ignore_eos` + `max_tokens`（Issue #21109）。  
- **RTL 语言支持已上线**：通过已合并的 PR #21102 启用聊天界面的从右到左渲染——适合阿拉伯语、波斯语、希伯来语等应用。  
- **规划多文件模型支持**：未来更新将支持拆分的 GGUF 文件；今天请避免手动合并大型模型。

> 🔗 [PR #21102: RTL 聊天渲染支持](https://github.com/ollama/ollama/pull/21102)  
> 🔗 [Issue #21109: 基准测试需要 ignore_eos](https://github.com/ollama/ollama/issues/21109)

---  
*摘要整理自截至 2026-12-31 的 GitHub 活动。请关注 [Ollama 的问题追踪器](https://github.com/ollama/ollama/issues) 获取实时状态更新。*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

# **LiteLLM 摘要 – 2026-12-31**

---

### **1. 今日重点**  
2026 年最后一周，针对代理工作流的关键修复集中爆发，尤其集中在 **Claude Code 集成**、**MCP 工具路由**以及 **响应缓存一致性** 方面。关键 PR 修复了 `messages-to-chat` 桥接中的回归问题（PR #62572），修正了流式防护机制的行为（PR #62754），并解决了 `/usage` 仪表板中的内存泄漏问题（Issue #62360）。这些更新确保了使用 LiteLLM 作为代理的智能体系统运行更加可靠。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
然而，**v1.116.0**（即将发布）将包含若干破坏性变更：
- 修复：`use_chat_completions_url_for_anthropic_messages` 现在能正确处理 `thinking.budget_tokens` 的上限限制（PR #62018）。
- 修复：消息到聊天桥接不再向 OpenAI 拒绝的 schema 发送无效的 `strict: true`（PR #62539）。
- **升级提示**：使用 `1.108.x` LTS 版本的用户应尽快升级，以避免因请求头被剥离导致 Claude Code 工作流出现静默失败（Issue #62572）。

> 🔗 [PR #62572](https://github.com/BerriAI/litellm/pull/62572) | [PR #62539](https://github.com/BerriAI/litellm/pull/62539)

---

### **3. 新模型与硬件支持**  
- ✅ **新增 Kling 文本生成视频与图像生成视频支持**：通过 LiteLLM 网关原生支持 Kling 的视频生成模型（PR #62744）。开发者现在仅需一个开发密钥，即可从文本提示或帧对生成视频。
- ✅ **GitHub Copilot 动态模型发现**：启用实时端点发现后，LiteLLM 可动态从 GitHub Copilot 的 `/models` API 获取每个用户的可用模型列表（PR #57439），显著提升 OAuth/GitHub App 部署中的个性化体验。
- 🚧 **火山引擎 Seedance 视频模型（基于令牌计费）**：功能请求 (#60568) 正待实现；预计可支持异步视频生成的成本追踪。

> 🔗 [PR #62744](https://github.com/BerriAI/litellm/pull/62744) | [PR #57435](https://github.com/BerriAI/litellm/pull/57435)

---

### **4. 性能与优化**  
- ⚠️ **用量仪表板内存泄漏**：当处理 **100 万+ 唯一标签** 时，打开 `/usage` 页面可能导致 **超过 10 GB 内存占用**（Issue #62360）。根本原因是未加限制地将全部标签数据加载进内存。
- 📈 **改进降级延迟表现**：PR #60444 修复了降级过程中 `first-token-time` 传播错误的问题，防止 Prometheus 指标中出现负值的 TTFB —— 对可观测性至关重要。
- 🔄 **优化提示压缩机制**：PR #56234 确保即使单行消息（如压缩后的 JSON）也能被正确压缩，减少溢出风险并避免不必要的上下文膨胀。

> 🔗 [Issue #62360](https://github.com/BerriAI/litellm/issues/62360) | [PR #60444](https://github.com/BerriAI/litellm/pull/60444)

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 摘要 | 修复状态 |
|---------|-------|--------|------------|
| P0（严重） | [#62572](https://github.com/BerriAI/litellm/issues/62572) | `/v1/messages` 桥接会剥离 `x-anthropic-billing-header`，导致 OpenAI 上游的提示缓存失效 | **PR 已提交** (#62572) |
| P1（高） | [#48145](https://github.com/BerriAI/litellm/issues/48145) | JSON 定义的提供者若模型不在目录中，则丢失工具配置 | **已在 v1.116.0 中修复** |
| P2（中等） | [#62360](https://github.com/BerriAI/litellm/issues/62360) | 大量标签负载下，用量页面因内存过高而崩溃 | **PR 已提交** (#62360) |
| P2 | [#61880](https://github.com/BerriAI/litellm/issues/61880) | 提示压缩误将工具结果识别为用户输入，破坏上下文完整性 | **PR 已提交** (#61880) |
| P2 | [#62539](https://github.com/BerriAI/litellm/issues/62539) | 消息到聊天桥接向 OpenAI 拒绝的 schema 发送 `strict: true` | **PR 已提交** (#62539) |

> 🔗 上述所有问题链接

---

### **6. 对应用开发者的启示**  
- **智能体系统（尤其是 Claude Code）**：请谨慎使用 `1.108.x` 版本——务必升级至 `1.116.0` 或更高版本，以避免因请求头被剥离导致工具执行和提示缓存出现静默故障。
- **成本监控与预算控制**：避免因过时的支出数据触发 `BudgetExceededError`（Issue #27735）；通过 `/key/info` 监控虚拟密钥支出，并考虑升级以解决数据漂移问题。
- **扩展智能体与代理**：若存在高基数标签（如 10 万+ 标签），除非进行限流或过滤，否则请勿随意打开 `/usage` UI —— 否则可能引发容器崩溃。
- **未来准备**：启用动态模型发现（GitHub Copilot）并为基于令牌计费（火山引擎）做好准备，以应对异步视频生成成为主流的趋势。

> ✅ **可操作建议**：审查您的代理配置中关于 `model_info`、`tools` 与 `stream_options` 的设置——特别是当混用 Nano-GPT、Bedrock、OVHcloud 等非标准提供方时。

---  
*摘要基于 GitHub 活动（2026-12-30–31）整理。实时状态请查阅 [BerriAI/litellm](https://github.com/BerriAI/litellm)。*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest – 2026-12-31**

---

#### **1. 今日亮点**  
Unsloth 正式推出 **Creative Studio**，一个统一的图像、视频、音频与语音生成界面——现已在 [unsloth.ai/creative](https://unsloth.ai/creative) 上线。这标志着 Unsloth 从仅支持 LLM 推理，迈入全模态内容创作的新阶段。与此同时，AMD RDNA3（RX 7900 系列）上的关键性能下降问题，以及 Qwen4-35B-A3B 在 ROCm 平台上的特定问题，持续占据问题报告的主导地位，凸显跨平台优化仍面临严峻挑战。

---

#### **2. 发布与破坏性变更**  
- **v0.1.944-beta**：正式发布，引入 **Unsloth Creative Studio**，支持图像、视频、音乐、语音克隆及音频生成。  
  🔗 [GitHub Release v0.1.944-beta](https://github.com/unslothai/unsloth/releases/tag/v0.1.944-beta)  
- **Windows 签名文件**：新发布的签名库文件（如 `libtorchaudio.pyd`）用于解决 Windows Smart App Control 阻断问题。这些非安装包形式，仅建议开发者在打包 Unsloth 到自有应用时使用。  
  🔗 [Windows-signed-files](https://github.com/unslothai/unsloth/releases/tag/windows-signed-files)

> ⚠️ **迁移提示**：若在 Windows 上遇到 `0xc0e90002` 错误，用户可能需要更新环境以使用签名库。

---

#### **3. 新模型与硬件支持**  
- **AMD ROCm (gfx1201)**：R9700 32GB 已支持，但推理过程中出现非有限 logits 问题仍存在（详见 #24619）。  
- **Intel Arc (Meteor Lake)**：桌面应用现在可在 Fedora 45 上检测到具备 XPU 能力的 Intel Arc GPU，但目前仍安装 CPU-only PyTorch，而非 XPU 后端（详见 #28205）。  
- **Creative Studio 新增模型**：通过 UI 可用的 HunyuanImage 2.1、LTX-2.5 与 NemoChonk-Nano-95B（UD-Q4_K_XL），并已扩展引导逻辑与模型加载机制。  
  🔗 [HunyuanImage 2.1 引导修复 PR #28901](https://github.com/unslothai/unsloth/pull/28901)  
  🔗 [NemoChonk-Nano-95B 崩溃修复 PR #28894](https://github.com/unslothai/unsloth/pull/28894)

---

#### **4. 性能与优化**  
- **上下文并行 + 张量并行（CP+TP）**：`UNSLOTH_PARALLEL=pp=2,cp=2` 现已支持 SFT、DPO、KTO、ORPO 与 GRPO 训练，实现跨流水线阶段的可扩展多 GPU 训练。  
  🔗 [PR #28719](https://github.com/unslothai/unsloth/pull/28719)  
- **INT8 LoRA 优化**：小规模 LoRA 更新不再因提前的 bf16 四舍五入而丢失；启用张量并行后，训练速度提升 **5%**。  
  🔗 [PR #28858](https://github.com/unslothai/unsloth/pull/28858)  
- **LTX-2.5 内存效率**：首次加载时，在提示读取阶段通过延迟 VAE 内核编译，将内存占用降低约 2.5 GB。  
  🔗 [PR #28869](https://github.com/unslothai/unsloth/pull/28869)  
- **FP8/INT4 合并行为**：`merge_and_unload()` 现已正确处理存储于磁盘或内存中的层中 LoRA，此前会无声丢失。  
  🔗 [PR #28903](https://github.com/unslothai/unsloth/pull/28903)

---

#### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 摘要 | 修复状态 | GitHub |
|--------|------|------|----------|--------|
| 严重 | #23735 | 自 `b13121-mix-3cb2ae4` 版本起，Qwen4-35B-A3B 在 RX 7900 XT/XTX（gfx1100）上提示处理性能下降 **18–22%** | 归因于 `libllama x CUDA-pin 交互问题` | ❌ 开放 |
| 高 | #24619 | 在使用 Qwen4-35B-A3B（ROCm）的 R9700（gfx1201）上出现非有限 logits —— 即使未启用推测解码也失败 | 未解释，疑似与 MTP/CUDA 13 相关 | ❌ 开放 |
| 高 | #22854 | 在 RX 6800 XT 上，自 llama.cpp 更新至 v0.1.933-beta 后，速度从 **49 t/s 降至 18–20 t/s** | 很可能为新版 `llama.cpp` 分支的回归问题 | ❌ 开放 |
| 中 | #28524 | 模型加载似乎拆分为 SSD 访问（出现意外的 I/O 行为） | 疑似内存映射问题 | ❌ 开放 |
| 中 | #28094 | 从 v0.1.943-beta 之后内存使用量增加；中等/大上下文加载失败 | 可能与 KV 缓存或自动卸载逻辑有关 | ❌ 开放 |
| 低 | #28205 | 尽管支持 XPU，Intel Arc（Meteor Lake）上仍安装了 CPU-only PyTorch | 设置脚本中误检所致 | ❌ 开放 |

> 🔍 **注意**：多个高严重性问题影响 **AMD ROCm（gfx1100/gfx1201）** 与 **Qwen4-35B-A3B**，覆盖推理与训练全流程。目前尚无修复 PR 涉及这些核心回归问题。

---

#### **6. 对应用开发者的启示**  
- **对 AI 代理与应用开发者**：新的 **Creative Studio** 可直接集成图像/视频/音频生成流程——非常适合需要多模态输出的代理系统。使用 `UNSLOTH_PARALLEL=pp=2,cp=2` 实现助理模型的可扩展训练。  
- **对部署工程师**：在 #23735 与 #24619 修复前，请避免在 **AMD RDNA3** 硬件上使用 `v0.1.943-beta` 及更高版本。建议锁定至早期版本（如 `b13121-mix-3cb2ae4`）以保证稳定性。  
- **对 DevOps 与 CI 工程师**：在构建链中启用签名 Windows 库，避免被 Smart App Control 拦截。使用 FP8/INT4 检查点时，需监控 `merge_and_unload()` 行为——存在无声丢失 LoRA 的风险。  
- **对训练流程开发者**：谨慎使用 `--fit-target` —— 默认值 `512` 在 AMD 平台上导致吞吐量不佳（参见 #24637）；手动设置为 `992` 可获得更优性能。

> ✅ **可操作建议**：上线前务必在 **ROCm（gfx1100/gfx1201）** 与 **Qwen4-35B-A3B** 上充分测试。关注 PR #28858、#28719 与 #28894，它们有望带来近期稳定性提升。

---  
*本摘要基于 GitHub 活动（2026-12-31 UTC）整理。数据来源：unslothai/unsloth.*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*