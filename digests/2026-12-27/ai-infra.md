# AI 基础设施日报 2026-12-27

> 生成时间: 2026-12-27 01:52 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目 AI 基础设施生态报告 – 2026-12-27**

---

### **1. 生态概览**

截至2026年末，AI 推理与服务领域正迅速向**多架构、代理就绪、生产级强化系统**融合。项目不再仅关注原始吞吐量，而是转向优化**可预测性、并发下的正确性以及跨平台一致性**，尤其是在代理工作流中。一个明显的转变正在显现：从单一的推理引擎演变为模块化、可组合的堆栈，其中服务（vLLM、SGLang）、本地运行时（llama.cpp）、网关编排（LiteLLM）和训练加速（Unsloth）在日益专业化的同时共存。新型芯片（T-Head、Olmicro、K-EXAONE）与模型类型（MoE、多模态、视觉-语言）的涌现，正推动一场竞赛——在不牺牲稳定性的前提下，支持异构硬件与复杂工作负载。

---

### **2. 活动对比**

| 项目       | 开放问题数 | 合并的 PR | 过去24小时发布 | 备注 |
|---------------|-------------|------------|-----------------------|-------|
| **vLLM**      | 89          | 14         | ❌ 无                  | 高度聚焦于卸载、CUDA 图和推测解码的鲁棒性 |
| **SGLang**    | 103         | 17         | ❌ 无                  | 积极拓展对 T-Head/Ascend 的支持；CI/CD 稳定性问题突出 |
| **llama.cpp** | 95          | 13         | ❌ 无                  | 重点投入于 CPU/SYCL/Vulkan 优化；报告了严重的 GPU 崩溃 |
| **Ollama**    | 76          | 11         | ❌ 无                  | 稳定性修复为主；显存报告与模型拉取回归问题尤为关键 |
| **LiteLLM**   | 112         | 15         | ❌ 无                  | 企业级可观测性与路由完整性受到审查 |
| **Unsloth**   | 108         | 16         | ❌ 无                  | 在 UI/UX、内存规划与多 GPU 稳定性方面最活跃 |

> 🔍 *观察*：尽管无新版本发布，所有项目均展现出高开发速度。LiteLLM 与 Unsloth 在问题数量上领先，反映出企业级与边缘部署的复杂性正在加深。

---

### **3. 模型支持竞赛**

| 新模型 / 架构 | vLLM | SGLang | llama.cpp | Ollama | Unsloth |
|--------------------------|------|--------|-----------|--------|---------|
| **Kimi K2.5 / Qwen3-VL** | ✅ RFCs | ⚠️ 进行中 | ❌ | ❌ | ❌ |
| **DeepSeek-V4/V4.1-Flash** | ✅ ROCm/MoE 优化 | ✅ MoE + DSpark | ✅ Draft-dflash2 | ⚠️ 待定 | ❌ |
| **Quark MXFP4/MXFP8** | ✅ 导出支持 | ✅ 调整（AMD） | ✅ 通过 `--spec-type draft-mtp` 支持 | ❌ | ✅ 磁盘卸载（Vulkan） |
| **GLM-5.4** | ✅ 推测解码 | ❌ | ✅ 崩溃（CUDA） | ❌ | ❌ |
| **K-EXAONE** | ❌ | ❌ | ✅ (`--spec-type draft-mtp`) | ❌ | ❌ |
| **Olmicro** | ❌ | ❌ | ✅ (GGUF) | ❌ | ❌ |
| **T-Head PPU** | ❌ | ✅ 路线图（Issue #37519） | ❌ | ❌ | ❌ |
| **Ascend NPU** | ❌ | ✅ DSpark + 共享图池 | ❌ | ❌ | ❌ |
| **Hexagon HTP** | ❌ | ❌ | ✅ (TTS 操作) | ❌ | ❌ |

> 🏆 **领先者**：**llama.cpp** 在**底层模型与硬件多样性**方面领先，尤其在对新型架构（K-EXAONE、Olmicro）的 GGUF 支持上表现突出。  
> 🥈 **亚军**：**SGLang** 在**企业级、跨硅片部署**方面最具优势，其对 T-Head、Ascend 与 AMD 后端的积极开发使其处于有利位置。  
> 🥉 **新锐**：**vLLM** 在**多模态与 MoE 模型优化**方面保持主导地位，尤其在 ViT 与深层 MoE 内核方面表现优异。

---

### **4. 性能前沿**

| 优化重点        | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------|------|--------|-----------|--------|---------|---------|
| **KV 缓存管理**     | ✅✅ (卸载、准入逻辑) | ✅ (排名池化、块验证) | ✅ (GATED_DELTA_NET) | ✅ (自动上下文大小调整) | ⚠️ (缓存防护机制) | ✅ (内存规划) |
| **推测解码**    | ✅✅ (零开销、回滚修复) | ✅✅ (基于树的 EAGLE、分片检查) | ✅ (Draft-MTP、词汇修剪) | ⚠️ (回归风险) | ✅ (路由超限预防) | ✅ (MTP 上下文处理) |
| **量化与格式**   | ✅ (MXFP4 导出) | ✅ (Quark MXFP4/MXFP8) | ✅✅ (SYCL DPAS、Vulkan GATED_DELTA_NET) | ⚠️ (Q4XS 请求) | ⚠️ (模型类型暴露) | ⚠️ (ExLlamaV3 验证) |
| **分布式服务**     | ✅✅ (P/D 解耦、弹性 CUDA 图) | ✅ (DSpark、跨秩检查) | ❌ | ❌ | ✅ (按使用量路由) | ✅ (FSDP2 梯度平均) |
| **内核级调优**     | ✅ (Triton、FP8 DeepGEMM) | ✅ (HIP、FlyDSL) | ✅✅ (SYCL、Vulkan、CUDA) | ⚠️ (Metal 降速) | ⚠️ (HTTP 结果日志) | ✅ (CPU 线程池填充) |

> 🔥 **顶级表现**：**vLLM** 与 **SGLang** 在**分布式推理与推测解码鲁棒性**方面领先，而 **llama.cpp** 则在**多样硬件上的低层内核与后端效率**方面占据绝对主导。

---

### **5. 层级定位**

| 项目       | 主要层级               | 次要角色                     | 核心差异点 |
|---------------|-----------------------------|------------------------------------|--------------------|
| **vLLM**      | **推理引擎**        | 模型服务、KV 卸载       | 高吞吐、可扩展大模型服务的行业标准 |
| **SGLang**    | **推理引擎**        | 代理框架、多后端支持     | 内置代理语义，强大的分布式设计 |
| **llama.cpp** | **本地运行时 / 边缘**    | CPU/GPU 备用、量化模型 | 无与伦比的可移植性与低开销执行 |
| **Ollama**    | **模型网关 / CLI**     | 本地部署、用户体验  | 为开发者与非专家提供简化体验 |
| **LiteLLM**   | **API 网关 / 编排** | 路由、缓存、安全 | 多提供商大模型管道的集中控制平面 |
| **Unsloth**   | **训练与微调**  | 推理加速（FastModel）| 快速微调 + 优化推理栈 |

> 💡 **战略洞察**：生态正朝着**专业化层级**分化：  
> - **vLLM/SGLang**：规模化生产推理  
> - **llama.cpp**：边缘、CPU 与小众硬件  
> - **Ollama/LiteLLM**：面向开发者的网关与工具链  
> - **Unsloth**：从训练到推理的全栈流程

---

### **6. 趋势信号**

#### 🔮 **关键行业趋势提取**
1. **以代理为中心的鲁棒性已成为强制要求**  
   → 所有主要项目（vLLM、SGLang、Unsloth）均优先修复工具调用解析、状态回滚与流式失败恢复中的严重缺陷。这表明**代理可靠性 > 原始性能**。

2. **硬件多样性已不再是可选项**  
   → 对 T-Head、Ascend、Intel XPU 与 Vulkan 的主动支持正在加速。**无单一厂商主导**——项目必须具备硬件无关性。

3. **推测解码正超越贪婪采样**  
   → 对 `topk > 1`、基于树的草稿（EAGLE）与非线性接受检查（SGLang）的支持，表明行业正迈向**更丰富、更智能的推测能力**。

4. **跨平台一致性成为首要任务**  
   → `ollama ps` 显存报告、`mmap` 错误与无声崩溃的修复，凸显对**跨平台可预测、可观测行为**的日益增长需求。

5. **安全与合规已嵌入核心功能**  
   → LiteLLM 的 OCSF 日志、交付后防护机制强制执行与 API 密钥规范，反映出即使在开源工具中也需满足**企业级期望**。

#### 📌 **应用开发者行动建议**
- **优先保证正确性而非速度**：验证推测解码输出，并妥善处理部分失败。
- **采用硬件无关模式**：使用 SGLang 或 LiteLLM 等抽象后端差异的框架。
- **密切监控缓存与内存行为**：即使是微小的泄漏或分配错误，在长周期代理中也可能引发级联故障。
- **规划多模型、多供应商环境**：依赖 LiteLLM 进行路由与缓存，但确保防护机制同样适用于缓存响应。
- **提前应对配置变更**：尽早将 `VLLM_*` 环境变量迁移至 CLI 标志；预计近期将出现破坏性变更。

---

> ✅ **最终结论**：AI 基础设施栈已不再只是“有多快”——而是关于**如何在多样化硬件、工作负载与安全要求下，可靠且一致地提供模型服务**。下一代应用将不会建立在任一单一引擎之上，而是基于**可组合、强韧且代理感知的堆栈**构建。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

# vLLM Digest – 2026-12-27

---

### **1. 今日亮点**

vLLM 项目持续推进其多层次推理基础设施建设，在 **KV 卸载**、**Rust 前端成熟度** 和 **P/D 分离架构稳定性** 方面取得显著进展。关键进展包括面向智能体工作负载的会话感知缓存提示开发、零开销卸载连接器的重大推进，以及弹性部署中 CUDA graph 生命周期管理的基础性改进。

---

### **2. 发布与破坏性变更**

过去 24 小时内未发布新版本。  
然而，多项 **配置变更** 正在积极讨论和实施中：
- **弃用环境变量**：社区正推动将 `VLLM_*` 环境变量（如 `VLLM_MAX_AUDIO_PREPROCESS_WORKERS`）替换为 CLI 标志，相关 PR [#78162](https://github.com/vllm-project/vllm/pull/78162) 与 #25700 对齐。
- **前端重构**：如 PR [#72700](https://github.com/vllm-project/vllm/pull/72700) 与 [#78154](https://github.com/vllm-project/vllm/pull/78154) 所示，前端健壮性与配置整洁性正受到越来越多关注。

---

### **3. 新模型与硬件支持**

#### ✅ **新模型支持**
- **Kimi K2.5 / Qwen3-VL / GLM-V**：正在进行的 RFC ([#38175](https://github.com/vllm-project/vllm/issues/38175), [#60523](https://github.com/vllm-project/vllm/issues/60523)) 聚焦于全量 ViT CUDA graph 支持及多模态模型的 MooncakeConnector 集成。
- **DeepSeek-V4/V4.1-Flash**：针对 ROCm 平台的 MoE 解码持续优化 ([#75980](https://github.com/vllm-project/vllm/pull/75980), [#77580](https://github.com/vllm-project/vllm/pull/77580))，并提升推测解码性能 ([#72049](https://github.com/vllm-project/vllm/pull/72049))。
- **Quark MXFP4 导出**：支持以 MXFP4 格式打包的令牌嵌入与语言模型头部服务，相关进度由 PR [#77588](https://github.com/vllm-project/vllm/pull/77588) 跟踪。

#### ✅ **硬件与后端扩展**
- **ROCm**：MI300X (gfx942) 与 MI355X 的持续改进，包括更快的解码步骤、融合的 MoE 启动机制以及更优的注意力缩放能力 ([#75980](https://github.com/vllm-project/vllm/pull/75980), [#77580](https://github.com/vllm-project/vllm/pull/77580), [#78157](https://github.com/vllm-project/vllm/pull/78157))。
- **Intel XPU**：通过 PR [#72700](https://github.com/vllm-project/vllm/pull/72700) 新增对 `vmm_ipc` 权重缓存后端的支持。
- **Vulkan**：仍待实现；高优先级功能请求 [#21182](https://github.com/vllm-project/vllm/issues/21182) 仍处于开放状态。

---

### **4. 性能与优化**

#### 🔥 **已落地的关键优化**
- **零开销卸载连接器**：PR [#77160](https://github.com/vllm-project/vllm/issues/77160) 实现了无缓存命中时近乎零开销的卸载行为——对生产环境中低延迟敏感的服务至关重要。
- **异步加载提交**：PR [#72410](https://github.com/vllm-project/vllm/pull/72410) 将异步加载提交提前至前向执行之前，减少了 P/D 分离工作流中的空闲时间。
- **推测解码**：PR [#72049](https://github.com/vllm-project/vllm/pull/72049) 通过右到左早期退出与动态网格尺寸调整，优化了 `ngram_gpu` Triton 内核，降低二次扫描复杂度。

#### 📈 **基准测试提升**
- **FP8 DeepGEMM**：通过 PR [#78160](https://github.com/vllm-project/vllm/pull/78160) 修复了 MoE 基准测试中的执行失败问题，使可靠的 FP8 路径测试成为可能。
- **ROCm 上的 MoE**：PR [#77580](https://github.com/vllm-project/vllm/pull/77580) 通过将专家并行性融合为每秩单次 EP 启动，提升了 DP8×EP8 MoE 性能。

#### ⚙️ **进行中的优化**
- **批处理无关推理**：议题 [#27433](https://github.com/vllm-project/vllm/issues/27433) 跟踪跨模型变体的确定性批处理无关行为的最终优化。
- **统一 KV 接入逻辑**：PR [#76227](https://github.com/vllm-project/vllm/issues/76227) 致力于统一智能体与多轮对话工作负载的接入策略——对长上下文效率至关重要。

---

### **5. 稳定性与回归问题**

#### ❌ **报告的关键错误**
1. **DeepSeek-V3 中工具调用参数截断**：PR [#78051](https://github.com/vllm-project/vllm/issues/78051) 报告包含工具调用标记（`{`, `}`）的参数在解析过程中被错误截断。
2. **推测解码状态回滚失败**：PR [#77096](https://github.com/vllm-project/vllm/issues/77096) 揭示使用 `method="draft_model"` 部分接受后，草稿模型状态未正确回滚，可能导致输出错误。
3. **预填充阶段关闭返回 HTTP 200 但实际中止**：议题 [#75317](https://github.com/vllm-project/vllm/issues/75317) 显示尚未被接纳的请求在关闭期间返回 `HTTP 200 abort`，导致解码引擎因缺少 `remote_block_ids` 而崩溃。

#### ✅ **正在修复的问题**
- **卸载连接器崩溃修复**：PR [#75362](https://github.com/vllm-project/vllm/pull/75362) 修复了在关闭截止时间被切断请求时的可重试错误处理。
- **LoRA 类型不匹配崩溃**：PR [#78154](https://github.com/vllm-project/vllm/pull/78154) 增加验证逻辑，防止因 `lora_dtype` 不匹配导致的启动崩溃。
- **仓库列表中的空格处理**：PR [#78138](https://github.com/vllm-project/vllm/pull/78138) 修复了 `VLLM_LORA_RESOLVER_HF_REPO_LIST` 中的空格保留问题。

---

### **6. 对应用开发者意味着什么**

- **智能体工作流现在更具可预测性**：借助会话感知的 KV 提示 ([#52113](https://github.com/vllm-project/vllm/issues/52113)) 与统一的接入逻辑 ([#76227](https://github.com/vllm-project/vllm/issues/76227))，你可以构建更高效的智能体，精准控制缓存复用，避免不必要的卸载。
- **生产部署所需开销更低**：向零开销卸载 ([#77160](https://github.com/vllm-project/vllm/issues/77160)) 与改进的 CUDA graph 生命周期管理 ([#77119](https://github.com/vllm-project/vllm/issues/77119)) 的推进，带来更高吞吐与更低尾部延迟——非常适合实时系统。
- **多模型与多硬件支持日趋成熟**：随着对 ROCm 与 XPU 的活跃支持，以及 Kimi/Qwen3-VL 的 ViT/CUDA graph 特性逐步推出，vLLM 正发展为真正的跨平台推理引擎——特别适合异构环境。
- **未来可期的配置设计**：请开始从 `VLLM_*` 环境变量迁移至 CLI 标志（如 [#78162](https://github.com/vllm-project/vllm/pull/78162) 所示），为即将到来的破坏性变更做好准备，并提升配置可重现性。

> 💡 **行动建议**：关注与 **卸载**、**Rust 前端对齐** ([#44280](https://github.com/vllm-project/vllm/issues/44280)) 以及 **推测解码正确性** 相关的 PR——这些将塑造下一代可扩展的 AI 应用。

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 消息简报 – 2026-12-27**

---

### **1. 今日重点**  
SGLang 继续推进高性能、多架构推理的进程，针对推测解码、扩散模型及跨后端兼容性实施关键稳定性修复与优化。主要进展包括修复流式工具输入中格式错误的 Unicode 转义问题（PR #61996）、提升 AMD GPU 上 DSpark 块验证的可靠性（PR #61673），以及启动对 T-Head PPU 的基础支持工作（Issue #37519）。社区持续关注系统健壮性，尤其聚焦 CI 可靠性与内存安全。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
然而，`--speculative-use-rejection-sampling` 与 `--speculative-use-block-verification` 的持续更新现已通过 PR #59809 与 #59810 支持非线性 EAGLE 草稿树（`topk > 1`）——这对采用随机采样的智能体而言是一次重大升级。若使用基于树结构的草稿，请开发者检查其推测解码配置。

> 🔗 [PR #59809: 支持采样生成的 EAGLE 草稿树](https://github.com/sgl-project/sglang/pull/59809)  
> 🔗 [PR #59810: 采样 EAGLE 的树块验证](https://github.com/sgl-project/sglang/pull/59810)

---

### **3. 新模型与硬件支持**  
- **T-Head SAIL PPU**: 正在制定正式路线图（Issue #37519），以原生支持真武 810/810E 与 M890P 显卡，标志着向中国 AI 芯片领域的战略拓展。
- **Ascend NPU**: Issue #56267 与 PR #59147 处于积极开发中，实现 DSpark 后端与 Ascend 的深度集成，包括目标模型与草稿模型间共享图内存池。
- **AMD ROCm**: 针对 gfx942/gfx950 的 MoE 内核持续调优（PRs #60526, #60162, #58965），显著提升 Quark MXFP4/MXFP8 与 Inkling-2-Small 模型的性能。
- **Intel XPU**: PR #60285 完成统一启用，改善 Intel 新一代加速器的兼容性与易用性。

> 🔗 [Issue #37519: 支持 T-Head PPU](https://github.com/sgl-project/sglang/issues/37519)  
> 🔗 [PR #59147: 在 Ascend 上共享解码图内存池](https://github.com/sgl-project/sglang/pull/59147)

---

### **4. 性能与优化**  
- **推测解码**: PR #61673 在 AMD HIP 上启用 DFlash 验证期间的分片级接受检查，降低跨秩通信开销，显著提升分布式场景下的吞吐量。
- **扩散服务**: PR #61861 引入零拷贝 StepKV BCG 与跨块归一化+量化功能，应用于 Vidu-S3，提升视频生成流水线的内存效率与速度。
- **MoE 效率**: PRs #60526 与 #60162 优化 gfx942/gfx950 上 FlyDSL GEMM 的调度，适用于大批次 MoE（>64 行），旨在提升 GPU 利用率。
- **KV 缓存管理**: PR #61990 重构 `KVStorage` 上的 rank KV 池注册逻辑，实现更高效的内存池化与复用——对高吞吐推理至关重要。

> 🔗 [PR #61673: AMD 上 DSpark 块验证的词表分片](https://github.com/sgl-project/sglang/pull/61673)  
> 🔗 [PR #61861: Vidu-S3 条件式 KV 缓存与零拷贝 BCG](https://github.com/sgl-project/sglang/pull/61861)

---

### **5. 稳定性与回归问题**  
今日报告若干关键正确性与崩溃类缺陷：
- **非贪婪推测解码导致服务器崩溃**（Issue #43412）：使用 pip 安装的 CUDA 工具包时，FlashInfer JIT 失败引发崩溃。*待修复。*
- **无效 `--page-size` 绕过验证**（Issue #53828）：静默崩溃启动。*需立即修复。*
- **`fused_k_indexer_norm_rope_store` 中越界索引写入**（Issue #61255）：可能导致内存损坏并引发未定义行为。*内核调度契约缺陷。*
- **CPU `shm_allgather` 使用未经验证的维度**（Issue #60743）：存在越界访问风险。*中等严重性，需打补丁。*
- **流式工具输入中的畸形 Unicode**（PR #61996）：解码时触发 `chr()` 错误；现已修复。

> 🔗 [Issue #43412: 非贪婪请求下推测解码导致崩溃](https://github.com/sgl-project/sglang/issues/43412)  
> 🔗 [PR #61996: 修复流式工具输入中的畸形 Unicode](https://github.com/sgl-project/sglang/pull/61996)

---

### **6. 对应用开发者的意义**  
构建智能体或基于 LLM 的应用的开发者应：
- **更新推测解码逻辑**，若使用 `topk > 1` 的 EAGLE 风格树状草稿——PR #59809/#59810 新增的支持可实现更丰富、更高效的推测能力。
- **严格验证输入负载**，特别是自定义工具与扩散操作——近期修复（PRs #61996, #61994）解决了畸形 JSON/Unicode 引发的注入风险。
- **监控 CI 稳定性**——Issue #17050 报告存在 1 个失败测试与 19 个不稳定测试；预计 CI 流水线可能出现临时性失败。
- **为硬件多样性做好准备**：随着对 T-Head、Ascend 与 AMD 后端的活跃支持，SGLang 正逐步成为真正的跨平台推理引擎——非常适合部署于 NVIDIA 之外的环境。

> 🔗 [CI 追踪：测试失败与修复情况](https://github.com/sgl-project/sglang/issues/17050)  
> 🔗 [智能体运行时兼容性 RFC](https://github.com/sgl-project/sglang/issues/47763)

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 摘要 – 2026-12-27**

---

### **1. 今日亮点**  
最新更新聚焦于推测解码与 MoE 缓存的关键性能优化，重点改进了 SYCL（Xe2 DPAS）、Vulkan（GATED_DELTA_NET 减少）以及 CPU 线程池的伪共享缓解。值得注意的是，一项研究级的推测解码功能正在探索中，采用 FR-Spec 风格的草稿词表裁剪，预示着向先进推理技术迈进的势头。

---

### **2. 发布与破坏性变更**  
过去 24 小时内未发布新版本。但若干修复已合并至 `main`：
- **#35961**：修复 `--moe-cache-fit` 在设备适配阶段过早终止的问题 —— 现在会更积极地重试。
- **#35899**：避免在 OpenCL Conv3D_GMEM 中直接调用 `clCreateBufferWithProperties`，提升对旧版 OpenCL 实现的兼容性。
- **#35447**：在英特尔 Xe2 GPU 上启用基于 DPAS 的 F16 KV 解码（头大小为 128）—— 对高吞吐量混合专家（MoE）推理至关重要。

> 🔗 [PR #35961](https://github.com/ggml-org/llama.cpp/pull/35961) | [PR #35899](https://github.com/ggml-org/llama.cpp/pull/35899) | [PR #35447](https://github.com/ggml-org/llama.cpp/pull/35447)

---

### **3. 新模型与硬件支持**  
- ✅ 通过 `--spec-type draft-mtp` 新增对 **K-EXAONE** 的支持 —— 现有 GGUF 文件无需重新转换；MTP 层使用 RoPE 与完整注意力机制。
- ✅ 新增 **Olmicro** 模型架构（`OlmicroForCausalLM`）：混合门控 DeltaNet + NoPE 注意力（4:1 比例），缩放 RMS 归一化嵌入，输出层解耦。
- ✅ **Hexagon HTP 后端** 现在支持 `PAD_REFLECT_1D` 与 `CONV_TRANSPOSE_1D` 操作 —— 对 Kokoro-82M TTS 模型至关重要。
- ✅ **Panther Lake 与 Wildcat Lake** 的 SYCL 内核现已通过 XMX ESIMD 支持启用。

> 🔗 [PR #36005](https://github.com/ggml-org/llama.cpp/pull/36005) | [PR #36004](https://github.com/ggml-org/llama.cpp/pull/36004) | [PR #36003](https://github.com/ggml-org/llama.cpp/pull/36003)

---

### **4. 性能与优化**  
- **SYCL（Xe2）**：通过在 16 个查询头（头大小 128）间复用 DPAS 内核，F16 KV 解码吞吐量最高提升 **~2.5 倍**。
- **Vulkan**：GATED_DELTA_NET 现在每个 token 使用一个子组归约而非两个 —— 降低着色器开销并改善延迟。
- **CUDA**：通过 `__expf` 加速 MMA 注意力中的 softmax 并移除逐元素边界检查 —— 在 AMD AI PRO R9700（RDNA 4）上完成基准测试。
- **CPU**：正开展基于 FR-Spec 风格草稿词表裁剪的研究，以缓解推测解码瓶颈（问题 #25187）。
- **GPU 内存**：Vulkan 现在跳过标量 `MUL_MAT_ID` 着色器中的空列 —— 显著减少专家密集型模型（如 Qwen4）中的无效计算。

> 🔗 [PR #35447](https://github.com/ggml-org/llama.cpp/pull/35447) | [PR #35618](https://github.com/ggml-org/llama.cpp/pull/35618) | [PR #35996](https://github.com/ggml-org/llama.cpp/pull/35996) | [PR #35994](https://github.com/ggml-org/llama.cpp/pull/35994)

---

### **5. 稳定性与回归问题**  
今日报告关键问题：
- ❌ **CUDA 崩溃**：`GLM-5.4` + `--spec-type draft-dflash2` 在首次请求时因空层输入张量而崩溃（#35931）。*修复待处理。*
- ❌ **推测爆发崩溃**：`Muse Glimmer 1.5` 在 RTX 4060 Ti 上经历高接受率推测爆发后生成中途崩溃（#35476）。*可能为草稿图中的内存访问问题。*
- ❌ **SYCL MoE 缓存 I/O 失败**：直接 I/O 因 `EFAULT` 失败，回退至 `mmap` —— 影响大规模 MoE 系统性能（#35829）。
- ⚠️ **Metal Flash Attention 性能下降**：自 #29075 起，M4 Mac 上头大小 256 的 flash 解码速度慢约 2.3 倍 —— Metal 后端回归问题。
- ⚠️ **CPU 线程池伪共享**：分块 KV flash attention 路径中存在潜在缓存行竞争 —— 建议通过填充修复（问题 #35870）。

> 🔗 [Issue #35931](https://github.com/ggml-org/llama.cpp/issues/35931) | [Issue #35476](https://github.com/ggml-org/llama.cpp/issues/35476) | [Issue #35829](https://github.com/ggml-org/llama.cpp/issues/35829) | [Issue #33546](https://github.com/ggml-org/llama.cpp/issues/33546) | [Issue #35870](https://github.com/ggml-org/llama.cpp/issues/35870)

---

### **6. 对应用开发者的启示**  
- **推测解码**：开始测试 `draft-mtp` 与 `draft-dflash2` 与新版模型（如 K-EXAONE、GLM-5.4）的兼容性；注意边缘情况下的回归问题 —— 密切监控空张量错误。
- **多 GPU/MoE 系统**：在异构设备上使用 `--moe-cache-fit` 时需谨慎；确保具备充分的重试逻辑。
- **性能调优**：对于 MoE 及专家密集型模型，优先选择 SYCL（Intel Xe2）与 Vulkan（AMD）后端。若预填充缓慢，在 Mali 上可启用 `GGML_VK_DISABLE_COOPMAT=1`。
- **内存安全**：警惕 MTP 草稿中的 `kpool` 缓冲区溢出（问题 #35474）及推测生成期间的 CUDA 内存访问违规。
- **未来准备**：关注自适应草稿长度（#34109）与 FR-Spec 风格词表裁剪（#25187）相关 PR —— 这些将决定下一代智能体效率。

> 📌 推荐：从包含近期补丁的 `main` 构建；在修复落地前，避免对不稳定模型使用 `--spec-type draft-dflash2`。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama 摘要 – 2026-12-27**

---

### **1. 今日亮点**  
Ollama 生态系统持续成熟，关键改进包括模型服务可靠性提升与代理集成优化。已合并多项关键修复：`ollama ps` 的 VRAM 报告不准确问题，以及因缺少 `Location` 头导致从 `hf.co` 拉取模型失败的问题。一项重大性能优化已上线——模型现在默认自动选择可容纳在内存中的最大上下文长度，显著提升了不同硬件配置下的运行效率。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无新版本发布。*  
但多个 PR 引入了具有影响力的行为变更：  
- **PR #20883** (`server: use the largest context that fits in memory by default`) — Ollama 现在根据可用内存动态选择最优上下文长度，减少手动调优需求。在内存受限的系统上可能影响推理行为。  
- **PR #20941** (`agent: retry malformed tool calls that fail mid-stream`) — 通过在流式传输过程中对无效工具调用最多重试两次，增强代理工作流的鲁棒性，防止任务中断。  
- **PR #20729** (app redesign) — 新版 UI 默认禁用代理模式；用户需通过设置显式开启。

> 🔗 [PR #20883](https://github.com/ollama/ollama/pull/20883) | [PR #20941](https://github.com/ollama/ollama/pull/20941) | [PR #20729](https://github.com/ollama/ollama/pull/20729)

---

### **3. 新模型与硬件支持**  
- **新模型支持**：未直接新增模型，但针对 Qwen4 变体的开发工作仍在进行中。  
- **功能请求**：用户呼吁提供 **Qwen4** 的 **Q4XS (~26 GB)** GGUF 构建版本，以实现有限显存机器上的高效本地部署。  
- **硬件/后端更新**：  
  - **ROCm gfx1150**：PR #20702 禁用了 Gemma 4 31B 的 HIP 图形以防止在 Linux 上引发段错误。  
  - **MLX/Metal**：PR #20640 优化了 MLX 运行器中对齐预填充状态的缓存复用，对 Apple Silicon 上长上下文代理至关重要。  

> 🔗 [Issue #20910](https://github.com/ollama/ollama/issues/20910) | [PR #20702](https://github.com/ollama/ollama/pull/20702) | [PR #20640](https://github.com/ollama/ollama/pull/20640)

---

### **4. 性能与优化**  
- **吞吐量下降**：Issue #20398 报告在非连续 KV slot 情况下并发请求时，解码吞吐量下降约 **43%**。建议解决方案：当 `OLLAMA_NUM_PARALLEL > 1` 时，默认启用 `--kv-unified`。  
- **内存效率**：PR #20883 实现自动上下文大小调整，有望提升吞吐量并减少内存浪费——尤其适用于多模型环境。  
- **模型加载速度**：PR #20939 允许直接返回 `200 OK` blob 响应而无需重定向，解决了此前因缺少 `Location` 头导致的 Hugging Face 模型拉取失败问题。  

> 🔗 [Issue #20398](https://github.com/ollama/ollama/issues/20398) | [PR #20939](https://github.com/ollama/ollama/pull/20939) | [PR #20883](https://github.com/ollama/ollama/pull/20883)

---

### **5. 稳定性与回归问题**  
今日报告了若干严重稳定性问题：  
1. **VRAM 报告缺陷**（严重程度：高）：  
   - `ollama ps` 持续低估实际 VRAM 使用量（例如显示 23GB 而真实为 32GB），导致资源分配误判。  
   - 影响：多个 GPU 后端，包括 ROCm 和 CUDA。  
   - 修复：PR #20941 与 #19996 修复了缓冲区解析及服务器端大小跟踪的根本原因。  
   > 🔗 [Issue #17251](https://github.com/ollama/ollama/issues/17251) | [Issue #19996](https://github.com/ollama/ollama/issues/19996)

2. **glm-ocr 回归问题**（严重程度：高）：  
   - 更新至 `0.40.26` 后，模型陷入无限循环或触发“达到令牌重复限制”错误。在 Windows + RTX 5060 Ti 上可复现。  
   - 已确认为从 `0.34.0` → `0.40.26` 的回归问题。  
   > 🔗 [Issue #18810](https://github.com/ollama/ollama/issues/18810) | [Issue #20938](https://github.com/ollama/ollama/issues/20938)

3. **模型拉取失败**（严重程度：中等）：  
   - 包含 `mmproj` 文件的 `hf.co` 仓库在下载完整 blob 后仍报错 `http: no Location header in response`。  
   - 修复：PR #20939 已合并，用于处理不含重定向的 `200 OK` 响应。  
   > 🔗 [Issue #20912](https://github.com/ollama/ollama/issues/20912) | [PR #20939](https://github.com/ollama/ollama/pull/20939)

---

### **6. 对应用开发者的影响**  
- **代理开发者**：若使用多个并发请求，请启用 `OLLAMA_NUM_PARALLEL=1` 或手动设置 `--kv-unified`，以避免约 43% 的吞吐量下降。  
- **本地部署工程师**：关注 `glm-ocr` 回归问题——建议暂定版至 `0.34.0`，直到修复发布。使用 `ollama ps` 输出时需谨慎，建议结合 `rocm-smi` 或 `nvidia-smi` 验证。  
- **CI/CD 与工具集成者**：更新逻辑以处理从 Hugging Face 拉取模型时可能出现的不含 `Location` 头的 `200 OK` 响应。  
- **跨平台用户**：注意 gfx1150 平台的 ROCm 特定崩溃问题；必要时使用 `--disable-hip-graphs` 作为临时规避方案。  
- **UI/工具作者**：新版应用设计（PR #20729）将代理模式移至开关控制——确保你的集成逻辑尊重该设置。

> 📌 小贴士：对于高并发应用，建议将 `--kv-unified` 与 `OLLAMA_FLASH_ATTENTION=true` 结合使用，并借助 `nvidia-smi` 等外部工具监控 `size_vram` 的差异。

---  
*摘要生成时间：2026-12-27 | 来源：github.com/ollama/ollama*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 摘要 – 2026-12-27**

---

### **1. 今日亮点**  
LiteLLM 代理在企业级可观测性与路由容错能力方面持续增强，新增对 OCSF 安全事件的支持（#60995），并提升了对缓存流式响应的防护覆盖（#61874）。关键修复解决了高负载下模型路由的回归问题（例如 `usage-based-routing-v2` 中的 TPM 超限，#60826），并确保错误信息在各服务商间正确传播，包括 OpenAI 兼容模型和 Bedrock。

---

### **2. 版本发布与破坏性变更**  
*过去 24 小时内未发布新版本。*  
但多项破坏性变更正在积极处理中：  
- **修复：** 流式 `/v1/messages` 回退机制现在正确记录失败，而非误标为成功（#61868）。  
- **修复：** 缓存不再绕过交付后防护机制和 Presidio 掩码（#61874）。  
- **修复：** 当禁用 DeepSeek V4.1 的思考功能时，其隐藏的思考提示将不再计入 token 统计（#61873）。  
*所有修复均已合并或处于评审状态；使用流式传输、缓存或高级路由功能的开发者应升级至最新 main 分支。*

---

### **3. 新模型与硬件支持**  
- **新增服务提供商集成：** 通过 PR #58047 添加了 **Token Kiosk**（`token_kiosk`）作为受支持的 LLM 服务提供商，支持通过 `https://agent-router.gaib.ai/v1` 实现基于代理的推理。  
- **模型专属修复：**  
  - Bedrock 推理配置中的 Claude Opus 5.6 工具对话现在能正确处理推理块，不会再因 400 错误而失败（#61870）。  
  - 在历史记录截断后的边缘情况下，Gemini 工具调用结果处理已优化（#46467）。

---

### **4. 性能与优化**  
- **路由效率：** `usage-based-routing-v2` 策略现在在请求开始时即统计 TPM，以应对并发请求突发情况，防止活跃流期间部署超限（#60826）。  
- **延迟与可靠性：** 网关可靠性告警现直接从代理日志获取 HTTP 结果，不再依赖下游指标（#61869），显著提升检测准确性。  
- **内存与流式处理：** 修复了启用使用量追踪时 Azure 文本补全中的不当分块处理问题，避免因空选择项导致 500 错误（#61867）。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 描述 | 修复状态 | 链接 |
|---------|-------|-------------|------------|------|
| P0 | `GET /user/daily/activity/aggregated` 在长日期范围下返回 500 | 当 `database_disable_prepared_statements: true`（pgbouncer 模式）时失败 | ✅ 已关闭 | [#61803](https://github.com/BerriAI/litellm/issues/61803) |
| P1 | 通过 OAuth token 覆盖 Anthropic API key | 第三方 `api_base` 请求收到客户端的 OAuth token，而非配置的 `api_key` | 🔴 开放 | [#42172](https://github.com/BerriAI/litellm/issues/42172) |
| P2 | 按类型暴露模型，而不仅按名称 | 模型可通过代理 API 同时通过名称和类型访问（如 `gpt-4.1` 与 `gpt-4`） | 🔴 开放 | [#14257](https://github.com/BerriAI/litellm/issues/14257) |
| P2 | Claude Code → OpenAI 流程中工具结果丢失 | `/v1/messages` → OpenAI 兼容模型时 `tool_reference` 块被丢弃 | 🔴 开放 | [#61828](https://github.com/BerriAI/litellm/issues/61828) |
| P2 | 部署重新启用导致突发失败 | 失败的部署在冷却期结束后完全恢复，引发立即失败循环 | 🔴 开放 | [#60981](https://github.com/BerriAI/litellm/issues/60981) |

---

### **6. 对应用开发者的启示**  
- **谨慎使用 `usage-based-routing-v2`**：确保应用程序妥善处理并发请求——当前行为若无外部监控，可能导致 TPM 超限。建议启用早期限流或配置 `classifier_current_ask_max_chars`（#61615）以降低分类器负载。  
- **增强可审计性**：借助针对认证失败和防护拦截的 OCSF 1.5 日志记录（#60995），可集成 Splunk、Sentinel 或 S3 实现合规与事件响应。  
- **防护机制完整性**：切勿假设缓存响应已被过滤——近期修复确认缓存流式响应 *确实* 会经过交付后防护机制（#61874），但前提是该功能已启用。  
- **API key 清洁管理**：注意非 ASCII 字符在密钥中的问题（已在 #60873 修复），并在多租户环境中监控 `master_key`/`api_key` 的作用域（问题 #14257）。  

> 💡 **实用技巧**：对于高可用代理，启用 `budget_rollover`（#61415），并配置 `deployment_affinity` + `reserves`（#61602），可在限速事件中避免粘性会话失败。

---  
*摘要源自 GitHub 数据：[BerriAI/litellm](https://github.com/BerriAI/litellm)*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

**Unsloth Digest – 2026-12-27**

---

### **1. 今日亮点**  
Unsloth 项目持续快速优化推理与训练基础设施，重点提升在多 GPU 及异构后端环境下的稳定性与性能。今日关键 PR 包括：Gemma 4 中 MTP（多张量流水线）上下文处理的修复、并行训练中梯度平均逻辑的改进，以及仅 CPU 回退内存规划的优化。一项重大 UI/UX 修复提升了视觉模型中的图像加载可靠性，同时针对工具调用解析和模型溢出行为等长期问题的开发工作仍在进行。

---

### **2. 发布与破坏性变更**  
*无* — 过去 24 小时内未发布新版本。但多个破坏性变更正通过 PR 积极集成：

- **PR #27270**：修复手动设置 MTP/draft 长度时 Gemma 4 的上下文长度分配错误，避免不必要的 GPU 内存预留。
- **PR #27274**：确保“重新加载”按钮在模型卸载后正确重置回退路径，解决模型重载时的静默失败问题。
- **PR #27251**：更新 Studio 的 `sd.cpp` 构建至版本 `ua1f8282`，将仅 CPU 图像解码速度提升约 25%（1024x1024 FLUX.2 klein 4B 从 51 秒降至 38 秒）。

> 🔗 [PR #27270](https://github.com/unslothai/unsloth/pull/27270) | [PR #27274](https://github.com/unslothai/unsloth/pull/27274) | [PR #27251](https://github.com/unslothai/unsloth/pull/27251)

---

### **3. 新模型与硬件支持**  
今日未新增模型或硬件后端，但在现有支持方面取得显著进展：

- **Qwen4 系列** 现可通过 `UNSLOTH_SPILL_MTP_PAGING_OFF=1` 在 Vulkan 上正确处理磁盘卸载场景下的 MTP 分页（PR #27093）。
- **ExLlamaV3 引擎** 现可正确验证非 GPTQ/AWQ 检查点（如 bitsandbytes、FP8、压缩张量），修复卸载后的静默失败问题（PR #21262）。
- **视觉模型**（Gemma 4、Muse Glimmer、NemoChonk）在图像附件方面表现更稳健；问题 #6305 确认此前因缺少 `mmproj` 导致的图像加载回归。

> 🔗 [Issue #6305](https://github.com/unslothai/unsloth/issues/6305) | [PR #27093](https://github.com/unslothai/unsloth/pull/27093) | [PR #21262](https://github.com/unslothai/unsloth/pull/21262)

---

### **4. 性能与优化**  
大量性能提升与内部优化已合并：

- **图像解码速度**：得益于更新的 `sd.cpp` 构建（PR #27251），仅 CPU 图像处理性能提升 **约 25%**（38 秒 → 51 秒）。
- **并行训练效率**：PR #27268 修复数据并行副本间梯度平均的错误，确保 FSDP2 配置下正确收敛。
- **内存规划**：PR #25136 解决自动内存规划中持续出现负判的情况，防止在 CPU 回退后仍保留大尺寸 GPU 上下文。
- **MTP 上下文处理**：PR #27270 确保自动上下文选择尊重手动设置的 MTP/draft 参数，避免在 24GB GPU 上过度分配。

> 🔗 [PR #27251](https://github.com/unslothai/unsloth/pull/27251) | [PR #27268](https://github.com/unslothai/unsloth/pull/27268) | [PR #25136](https://github.com/unslothai/unsloth/pull/25136)

---

### **5. 稳定性与回归问题**  
今日报告若干关键稳定性问题，部分已修复：

| 问题 | 严重性 | 状态 | 修复 PR |
|------|----------|--------|--------|
| 卸载 `input_embeddings` 至磁盘时出现 `mmap` 错误（问题 #570） | 高 | 开放 | ❌ |
| 视觉模型在未加载 `mmproj` 时图像附件失败（问题 #6305） | 高 | 开放 | ❌ |
| 工具调用在解析后 <1ms 收到确认时发生卡死（问题 #26651） | 严重 | 开放 | ❌ |
| Unsloth 在 Windows 上执行 QLoRA 训练时崩溃（问题 #27081） | 严重 | 开放 | ❌ |
| 代理对话在最终回复后重复回答，因尾随工具调用残留（问题 #25766） | 中等 | 开放 | ❌ |

> 🔗 [Issue #570](https://github.com/unslothai/unsloth/issues/570) | [Issue #6305](https://github.com/unslothai/unsloth/issues/6305) | [Issue #26651](https://github.com/unslothai/unsloth/issues/26651) | [Issue #27081](https://github.com/unslothai/unsloth/issues/27081) | [Issue #25766](https://github.com/unslothai/unsloth/issues/25766)

---

### **6. 对应用开发者的影响**  
开发者应预期在代理工作流与多轮工具调用中获得更可预测的行为，尤其是在使用视觉模型或复杂 JSON Schema 时（参见问题 #27194）。通过 #26059、#26062 等 PR 正在重构模型加载与内存管理机制，未来版本将在 CUDA、ROCm 与 Vulkan 平台间提供更一致的跨平台行为。

核心建议：
- 除非已验证专家缓存适配情况，否则勿在 Vulkan 上使用 `UNSLOTH_SPILL_MTP_PAGING_OFF=1`（PR #27093）。
- 谨慎使用 `FastModel` + FSDP2 + GRPO 组合——该组合现已稳定（PR #27272），但旧版本存在崩溃风险。
- 使用视觉模型前，请确保显式加载 `mmproj` 再附加图像。
- 建议切换至最新 `sd.cpp` 构建版本 `ua1f8282`，以获得更快的仅 CPU 图像渲染性能。

> 🔗 [PR #27272](https://github.com/unslothai/unsloth/pull/27272) | [PR #27251](https://github.com/unslothai/unsloth/pull/27251) | [PR #27093](https://github.com/unslothai/unsloth/pull/27093)

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*