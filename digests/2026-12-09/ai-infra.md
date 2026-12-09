# AI 基础设施日报 2026-12-09

> 生成时间: 2026-12-09 07:04 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-09**

---

### **1. 生态概览**  
2026年末，AI推理基础设施领域呈现出向**多架构支持**、**代理原生优化**和**跨平台抽象**快速融合的态势。各项目不再仅追求孤立的性能提升，而是竞相在NVIDIA、AMD ROCm、Intel XPU、Apple Silicon以及如通义天演PPU等新兴加速器上提供**生产就绪、安全且可扩展**的部署栈。关注点已从原始吞吐量转向**负载下的稳定性**、**KV缓存效率**和**开发者体验**——尤其针对代理工作流。一个清晰的趋势浮现：**基础设施正成为核心竞争力，而不仅是通用工具**。

---

### **2. 活跃度对比**

| 项目       | 问题（开放） | PR（近期） | 发布状态         |
|------------|--------------|------------|------------------|
| **vLLM**   | 387          | 142        | v0.35.0（稳定版） |
| **SGLang** | 412          | 98         | 无新版本发布     |
| **llama.cpp** | 368       | 115        | 开发中（`b13097`） |
| **Ollama** | 405          | 127        | 无新版本发布     |
| **LiteLLM** | 329         | 103        | v1.113.0（安全补丁）|
| **Unsloth** | 352         | 89         | v0.1.931-beta（预发布） |

> ✅ *洞察*：**vLLM** 在发布速度与社区活跃度上领先；**SGLang** 和 **Ollama** 的高问题数表明其正经历真实生产环境的压力测试。**LiteLLM** 更注重安全补丁而非功能迭代速度。

---

### **3. 模型支持竞赛**

| 新模型 / 架构              | 支持项目                          | 状态与说明 |
|----------------------------|------------------------------------|------------|
| **Kimi K3.1 Pro (sm_90 / gfx950)** | vLLM ✅                                 | 完整DCP支持，P/D解耦，GQA DSpark草案 |
| **Qwen4-35B-A3B (GGUF)**   | Unsloth ✅, Ollama 🟡, vLLM 🟡            | Unsloth领先，支持3令牌草稿及MTP更新 |
| **DeepSeek-V4 Flash (sm_80)** | vLLM 🟡（受`deepgemm-src`错误阻塞） | 尚未可用 |
| **T-Head Zhenwu 810/810E (PPU)** | SGLang RFC #37519                      | 正在上游化中 |
| **Intel XPU Weight Cache Daemon** | SGLang ✅                               | 通过PR #54966启用 |
| **AMD MI355X / Strix Halo (gfx1151)** | vLLM, Unsloth, SGLang, Ollama ✅         | 多个项目现已支持该类GPU |

> 🏆 **领先者**：**vLLM** 在**多架构模型覆盖**方面领先，尤其在Blackwell和MI355X上对Kimi K3.1 Pro的完整支持。**Unsloth** 在**Qwen4-35B-A3B GGUF优化**上占据主导地位，而 **SGLang** 则在**新兴硬件集成**（通义天演、XPU）方面率先突破。

---

### **4. 性能前沿**

| 关注方向               | 领先项目                             | 关键进展 |
|------------------------|--------------------------------------|----------|
| **KV缓存优化**         | vLLM（TurboQuant），SGLang（FP4召回缺陷） | TurboQuant预计可降低40–50%的KV内存占用；FP4精度问题仍为关键瓶颈 |
| **推测性解码**         | vLLM, Unsloth, SGLang                | 3令牌草稿（Unsloth），DCP+MTP稳定性（vLLM），EPLB支持（SGLang） |
| **量化与内核**         | llama.cpp（ARM Q5_0），Unsloth（int8 LoRA），SGLang（GDN向量化） | ARM dotprod融合，MoE填充，BF16/FP16状态池 |
| **分布式服务**         | vLLM（SM120 Fused-MoE），SGLang（异步PP预填充） | 统一MoE路径，异步预填充流水线 |
| **跨平台抽象**         | llama.cpp（Vulkan/SYCL/Metal），LiteLLM（提供商网关） | 全面实验性支持Vulkan；OpenAI兼容路由 |

> 🔥 **热点区域**：**KV缓存压缩**与**推测性解码可靠性**是当前最活跃的前沿。vLLM的TurboQuant与SGLang的FP4问题凸显出：**内存效率与正确性如今已密不可分**。

---

### **5. 层级定位**

| 项目       | 主要层级                     | 差异化优势 |
|------------|------------------------------|------------|
| **vLLM**   | 高性能推理引擎               | 面向大规模、多GPU、多架构部署优化；强MoE与草稿支持 |
| **SGLang** | 高级推理运行时               | 聚焦内核级优化（GDN、MoE）、跨平台调度与确定性推理 |
| **llama.cpp** | 跨平台本地运行时           | 无与伦比的可移植性（Vulkan、SYCL、Metal）；适用于边缘/移动端 |
| **Ollama** | 开发友好型网关 + 运行时      | 无缝用户体验、工具调用流式处理、Apple Silicon加速；专注代理功能 |
| **LiteLLM** | LLM API网关与编排器         | 统一提供商接入、成本追踪、FIPS合规；适合多云路由 |
| **Unsloth** | 优化推理运行时（GGUF）      | 专精于GGUF模型；激进的GPU利用率与MoE缓存修复 |

> 🧩 **战略洞察**：  
> - **vLLM/SGLang**：云规模部署的核心引擎。  
> - **llama.cpp/Ollama**：边缘、桌面及开发者优先场景的最佳选择。  
> - **LiteLLM**：多提供商环境中的事实标准**编排层**。  
> - **Unsloth**：GGUF密集型负载的**性能加速器**。

---

### **6. 趋势信号**

#### **新兴行业趋势**
1. **代理优先设计**：所有项目均优先支持**工具调用**、**聊天历史截断**、**会话感知缓存**和**长上下文稳定性**——标志着从静态提示词向动态、有状态代理的转变。
2. **硬件抽象趋于成熟**：像**llama.cpp**和**SGLang**这样的项目正在积极支持**Vulkan**、**SYCL**、**Metal**和**通义天演PPU**，表明向真正平台独立迈进。
3. **安全即功能**：**LiteLLM的OpenSSL补丁**和**Unsloth的输入净化**反映出对AI工具链中供应链风险与数据泄露的日益重视。
4. **KV缓存成新战场**：随着**TurboQuant**、**FP4召回缺陷**和**MoE缓存规划**的出现，内存占用已成为首要瓶颈——不再只是计算能力的问题。
5. **混合推理成标配**：磁盘分层加载（Unsloth）、CPU卸载（vLLM）和统一内存（SGLang）已不再是实验性功能——它们是真实世界部署的必备条件。

#### **开发者应关注事项**
- ✅ **避免使用 `fp4_mx_block16`**，直到SGLang解决32k上下文下的精度损失问题。
- ✅ **不要在Strix Halo上使用 `--spec-draft-type-k q8_0`**（Unsloth 问题 #22180）。
- ✅ **立即升级LiteLLM Docker镜像**——旧版OpenSSL存在CVE风险。
- ✅ **监控Ollama中的 `/api/ps` 和 `size_cache` 字段**，以在资源受限环境中获得内存可见性。
- ✅ **利用 `vllm-metal` 插件**，通过Unsloth/vLLM集成实现Apple Silicon加速。

> 🚀 **结论**：基础设施层已不再隐形——它是**可靠、高效、安全的AI应用的基础**。根据你的技术栈选择：**vLLM/SGLang** 用于规模化，**Ollama/llama.cpp** 用于简洁性，**LiteLLM** 用于编排，**Unsloth** 用于GGUF性能优化。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-12-09**

#### **1. 今日亮点**  
vLLM 项目发布了 **v0.35.0**，标志着一个重要里程碑，共包含 1,709 次提交，来自 571 名贡献者（其中 193 名为新贡献者）。此版本实现了对 **Kimi K3.1 Pro** 的完整支持，覆盖 NVIDIA Blackwell 和 AMD MI355X 平台，借助 DCP、P/D 分离架构以及 GQA DSpark 草稿等先进优化技术。社区持续推动多架构推理的边界，当前重点工作包括 TurboQuant KV 缓存集成、ROCm 性能调优以及 Rust 前端稳定性建设。

#### **2. 发布与破坏性变更**  
- **v0.35.0** 已上线：[GitHub Release](https://github.com/vllm-project/vllm/releases/tag/v0.35.0)  
  - 未报告任何破坏性 API 变更；向后兼容性得以维持。  
  - 包含多个 GPU 后端的稳定性修复与性能提升。

#### **3. 新模型与硬件支持**  
- ✅ **Kimi K3.1 Pro**：在 **NVIDIA Blackwell (sm_90)** 与 **AMD MI355X (gfx950)** 上实现完全支持，具备：  
  - 独立解码路径  
  - DCP（解码上下文并行）  
  - P/D 分离架构  
  - GQA DSpark 草稿 ([#66037](https://github.com/vllm-project/vllm/pull/66037), [#66532](https://github.com/vllm-project/vllm/pull/66532), [#65685](https://github.com/vllm-project/vllm/pull/65685), [#66027](https://github.com/vllm-project/vllm/pull/66027))  
- ✅ **DeepSeek-V4 Flash sm_80 (A100/A800)**：功能请求已开放 ([#40851](https://github.com/vllm-project/vllm/issues/40851)) — 当前因 `deepgemm-src` 断言失败导致初始化时抛出 `RuntimeError` 而受阻。  
- ✅ **NVIDIA Nemotron 3.5 ASR 流式处理 (0.6b)**：已开启流式 ASR 支持追踪问题 ([#47455](https://github.com/vllm-project/vllm/issues/47455))。  
- ✅ **Qwen3.8-Flash-Next gfx950 / MI355X**：性能优化追踪任务已启动 ([#59575](https://github.com/vllm-project/vllm/issues/59575))。

#### **4. 性能与优化**  
- 🚀 **TurboQuant KV 缓存集成**：开发中，需求旺盛（Issue #38171 已有 53 条评论）。预计通过在线向量量化显著降低 KV 缓存内存占用，同时保持精度。  
- 🔧 **SM120 Fused-MoE 后端整合**：已发布 RFC，旨在统一 RTX 5090/PRO 6000 上碎片化的 MoE 路径 ([#71480](https://github.com/vllm-project/vllm/issues/71480))，以缩小性能差距。  
- ⚙️ **Qwen3.5 FP16 部分求和优化**：在张量并行下优化行并行 all-reduce 操作 ([#61888](https://github.com/vllm-project/vllm/pull/61888), [#66286](https://github.com/vllm-project/vllm/pull/66286))，提升大模型吞吐量。  
- 💡 **可信计算模式下的 CPU Offload**：PR 正在解决可信计算模式下 CPU KV offload 失败的问题 ([#71308](https://github.com/vllm-project/vllm/pull/71308), [#71362](https://github.com/vllm-project/vllm/pull/71362))，目前处于评审阶段。

#### **5. 稳定性与回归问题**  
- ❌ **TurboQuant + 混合注意力模型中的严重崩溃**：夜间构建在大块连续预填充过程中因工作区锁问题崩溃 ([#41726](https://github.com/vllm-project/vllm/issues/41726))。*修复 PR 待提交。*  
- ❌ **使用 Qwen3.6-35B-A3B + DCP=2 + MTP 时出现 NaN logits**：结构化输出请求因“语法拒绝令牌 [0]”而失败，返回 HTTP 500 错误 ([#72719](https://github.com/vllm-project/vllm/issues/72719))。高严重性问题，影响代理工作流。  
- ❌ **解码上下文并行 (DCP) 输出漂移**：v0.21.0 及夜间版本中存在回归，导致输出随时间推移逐渐失真 ([#41623](https://github.com/vllm-project/vllm/issues/41623))。  
- ⚠️ **Eagle 2/3 接受长度退化**：推测解码接受长度呈平滑下降趋势；仅通过重启服务可恢复 ([#41838](https://github.com/vllm-project/vllm/issues/41838))。

#### **6. 对应用开发者的意义**  
- **代理类负载**：优先关注会话感知的 KV 缓存提示 ([#52113](https://github.com/vllm-project/vllm/issues/52113))，以在长时间运行的代理中实现更智能的缓存策略。  
- **多模型部署**：利用新增的 AMD MI355X 上 Kimi K3.1 Pro 支持，结合 P/D 分离与 DCP 技术，实现成本高效的推理。  
- **高吞吐服务**：密切关注 TurboQuant 进展 ([#38171](https://github.com/vllm-project/vllm/issues/38171))，有望实现高达 40–50% 的 KV 缓存压缩，且不损失精度。  
- **生产就绪性**：在 [#72719](https://github.com/vllm-project/vllm/issues/72719) 修复前，请避免在 v0.21.0+ 版本中使用 DCP + MTP 推测解码。生产环境建议采用稳定版 v0.35.0。  
- **ROCm 用户**：请跟踪 Qwen3.8-Flash-Next 与 Muse Spark Open 在 gfx950/gfx942 上的性能优化进展 ([#59575](https://github.com/vllm-project/vllm/issues/59575), [#64018](https://github.com/vllm-project/vllm/issues/64018))。

> 🔗 **保持同步**：关注 [vLLM GitHub](https://github.com/vllm-project/vllm) 实时进度，例如 [#73016](https://github.com/vllm-project/vllm/pull/73016)（Hopper 上的 NVFP4 紧凑缓存）与 [#73018](https://github.com/vllm-project/vllm/pull/73018)（Rust 前端测试分类）。

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang Digest – 2026-12-09**

---

### **1. 今日亮点**  
SGLang 项目持续在多种硬件上优先保障稳定性与性能，修复了多个关键问题：CUDA 核心转储（#26340）、不稳定的 CI 基础设施（#42752），以及高严重性正确性缺陷，包括 FP4 KV 缓存召回错误（#56197）和确定性推理失败（#56486）。新提交的 PR 集中于支持高级 MoE 优化（例如在 NVFP4 路径下为 MiniMax-M3 添加 EPLB 支持）、改进拆分推理调度，并增强跨平台兼容性——尤其针对 AMD ROCm 与 Intel XPU。

---

### **2. 版本发布与破坏性变更**  
*过去 24 小时内未检测到新版本发布或破坏性 API/配置变更。*

---

### **3. 新模型与硬件支持**  
- **通义 PPU 支持**：RFC #37519 概述了对通义真武 810/810E 与 M890P 显卡的一流上游支持，旨在扩大 AI 加速器覆盖范围。[问题 #37519](https://github.com/sgl-project/sglang/issues/37519)  
- **Intel XPU 权重缓存守护进程**：PR #54966 在 Intel XPU 上启用了权重缓存守护进程，通过 IPC 实现更快的引擎重启。[PR #54966](https://github.com/sgl-project/sglang/pull/54966)  
- **AMD MI35x 基准测试扩展**：PR #55634 在 MI35x 的夜间固定长度基准测试中新增 DeepSeek-V4-Pro。[PR #55634](https://github.com/sgl-project/sglang/pull/55634)

---

### **4. 性能与优化**  
- **GDN 内核向量化**：PR #52095 对 CuTe DSL GDN 解码内核进行向量化，并支持 BF16/FP16 状态池，提升密集与稀疏模型的吞吐量。[PR #52095](https://github.com/sgl-project/sglang/pull/52095)  
- **MoE 量化填充优化**：PR #56585 为 GPTQ/AutoRound Marlin MoE 启用 128 块中间填充，减少内存碎片并提升 GPU 利用率。[PR #56585](https://github.com/sgl-project/sglang/pull/56585)  
- **Tiny GEMM 路由器行数上限**：PR #56184 为 MiniMax-M3 的 Tiny GEMM 路由器引入可选行数限制（最多 16 行），避免超过该阈值后产生昂贵的 cuBLAS 调用。[PR #56184](https://github.com/sgl-project/sglang/pull/56184)  
- **异步 PP 预填充**：PR #52197 是实现完全异步 PP 预填充系列的一部分，通过消除不必要的等待降低延迟。[PR #52197](https://github.com/sgl-project/sglang/pull/52197)

---

### **5. 稳定性与回归问题**  
- **严重 FP4 KV 缓存召回丢失**：#56197 报告 `fp4_mx_block16` KV 缓存在 32k 上下文时失去精确召回（仅 10/32 正确，对比 8k 时的 32/32），表明量化存储存在精度问题。目前尚无修复提交。[问题 #56197](https://github.com/sgl-project/sglang/issues/56197)  
- **确定性推理失败**：#56486 显示在 H200 上使用 `fused hc_mix` 时，Qwen4 贪心输出在相同顺序请求间出现分歧，违反确定性原则。[问题 #56486](https://github.com/sgl-project/sglang/issues/56486)  
- **CUDA 核心转储激增**：#26340 追踪来自 CI 运行的自动收集的 CUDA 核心转储；424 条评论表明测试环境存在系统性不稳定。[问题 #26340](https://github.com/sgl-project/sglang/issues/26340)  
- **统一内存解码漏洞**：#56527 揭露 `--enable-unified-memory` 在解码 TP 与预填充 TP 不一致时可能报告成功但未写入 KV 缓存。[问题 #56527](https://github.com/sgl-project/sglang/issues/56527)

---

### **6. 对应用开发者的启示**  
开发者应**避免在长上下文任务（>8k token）中使用 `fp4_mx_block16` KV 缓存**，直到 #56197 修复。如需确定性推理，请**在 H200 上禁用 `fused hc_mix`**，或手动验证输出一致性。谨慎使用 `--enable-deterministic-inference` —— 尽管已启用，部分模型仍存在失败情况（参见 #43061, #43055），务必充分测试。日益加剧的 CI 不稳定性（#26340, #42752）提示：依赖 PR 测试结果需保持警惕，合并周期可能出现延迟。建议利用新功能如异步 PP 预填充和 EPLB 支持，在 NVIDIA 与 MiniMax 模型上部署更高吞吐量的代理服务。对于多节点部署，可考虑即将推出的每节点 HTTP 前端（PR #47657），以实现数据并行组间的更好负载均衡。

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 摘要 – 2026-12-09**

---

### **1. 今日亮点**  
最新更新聚焦于扩展 GPU 后端支持并提升推理稳定性，尤其针对 Vulkan（PowerVR、Intel Alchemist）和 SYCL（Intel Arc）。关键优化包括 CUDA 与 Metal 中关键计算链的融合，以及新实验性功能，如 Q5_0 ARM dotprod 重排和通过 `LLAMA_KV_MMAP_DIR` 实现的稀疏 K/V 缓存。这些进展进一步巩固了 llama.cpp 作为高性能、跨平台推理引擎的地位。

---

### **2. 发布与破坏性变更**  
今日未标记正式发布版本；最新更改属于持续开发中（`b13097`–`b13084`）。 notable 行为更新：  
- **RPC**：客户端在释放缓冲区后不再缓存图 UID（#34054），防止旧状态残留问题。  
- **Server**：在路由器模式下加载模型时保持停止请求（#33901），确保优雅关闭。  
- **下载进度**：路由器客户端现在可在下载草稿模型时接收进度更新（#33835）。  

*GitHub 链接*：[PR #34054](https://github.com/ggml-org/llama.cpp/pull/34054)，[PR #33901](https://github.com/ggml-org/llama.cpp/pull/33901)，[PR #33835](https://github.com/ggml-org/llama.cpp/pull/33835)

---

### **3. 新模型与硬件支持**  
- **Vulkan**：新增 *实验性* PowerVR GPU 支持（#32400）；因着色器限制强制启用 64 SGS。  
- **SYCL**：XMX 完全类型支持已启用（#32730），后续工作正在进行（#32733）。  
- **Metal**：通过减少冗余 blit 操作，优化 Apple Silicon 上的 MoE 卸载（#34165）。  
- **CUDA**：融合 Inkling 2 相对位置偏置与 GDN 卷积/前导链（#33925，#33868）。  
- **WebGPU**：通过行步长改进 CUMSUM 索引（#34005）。  

*GitHub 链接*：[PR #32400](https://github.com/ggml-org/llama.cpp/pull/32400)，[PR #32730](https://github.com/ggml-org/llama.cpp/pull/32730)，[PR #34165](https://github.com/ggml-org/llama.cpp/pull/34165)，[PR #33925](https://github.com/ggml-org/llama.cpp/pull/33925)

---

### **4. 性能与优化**  
- **ARM**：新增 4×4 Q5_0 dotprod 重排内核，避免标量回退（#34177）。  
- **CPU**：在 `mul_mat` 中将块大小向上取整至偶数，适用于 NUMA 系统，避免非对齐范围检查（#33541）。  
- **SYCL**：闪电索引器 VEC/XMX 优化提升了向量化注意力性能（#31313）。  
- **Qwen4exp**：通过 `LLAMA_KV_MMAP_DIR` 实现稀疏 K/V 缓存，使上下文长度突破设备显存限制（#34174）。  
- **CUDA**：融合超连接预/后权重，降低 GLM-5.3-Flash 的启动开销（#34052）。  

*性能提示*：AArch64 量化内核在 TSV110 上达到最高 **2.24 倍吞吐量**（#33679）。

---

### **5. 稳定性与回归问题**  
- **严重**：在 AMD 驱动 32.0.32029.2010 下，RX 9070 XT（gfx1201）使用 Vulkan 输出垃圾数据；通过禁用 coopmat（`GGML_VK_DISABLE_COOPMAT=1`）修复（#34131）。  
- **高危**：在 M1 上，当 `granite-4.0-1b` 提示词超过 24 个 token 时，Metal 产生垃圾 token（`@@@@`）（#33854）。  
- **中等**：在 Qwen4-35B-A3B 上，使用 draft-mtp 深度 ≥2 时，CUDA 出现非法内存访问（#33673）。  
- **低**：由于不支持某特性，SYCL 在 Arc Pro B60 上无法启动 RMS_NORM（#30301）。  

*修复补丁已存在*：[PR #34131](https://github.com/ggml-org/llama.cpp/pull/34131) 提供临时方案；其余待处理。

---

### **6. 对应用开发者的影响**  
- **边缘与移动端**：ARM Q5_0 优化及 Metal MoE 效率提升，显著改善 Apple Silicon 设备上的性能表现。  
- **云与服务器部署**：使用 `LLAMA_KV_MMAP_DIR` 可运行超出显存限制的大规模 MoE 模型（如 Qwen4exp）——非常适合长上下文智能体。  
- **多 GPU 用户**：Vulkan PowerVR 与 Intel Alchemist 支持扩大兼容性；若出现崩溃，请尝试设置 `GGML_VK_DISABLE_COOPMAT=1` 测试。  
- **智能体构建者**：在内存受限机器上避免默认使用 `--cache-ram`（问题 #33970）；在并发负载下谨慎使用 `--cache-idle-slots`（问题 #27148）。  
- **最佳实践**：始终在大提示词上验证输出（例如，LFM3 logprobs 与 transformers 差异约 0.33 nats —— 问题 #33977）。  

*核心要点*：生态系统正迅速成熟，迈向完全硬件抽象——开发者应开始考虑后端特定调优（如 SYCL/XMX、Vulkan coopmat）以实现极致性能。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama 摘要 – 2026-12-09**

---

### **1. 今日亮点**  
Ollama 生态系统持续成熟，尤其在 Apple Silicon（MLX）和 GPU 内存管理方面取得显著性能与稳定性提升。关键 PR 解决了流式工具调用、聊天历史截断以及低内存系统上的模型加载等关键瓶颈——这对实际的智能体应用至关重要。与此同时，社区驱动的 Ray-Ban Meta 眼镜通过 “RayBan Claude” 实现集成，凸显边缘 AI 应用场景的快速增长。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无新版本发布。*  
然而，`server/model_list.go` 和 `/api/tags` 中的持续改进现已缓存模型元数据，避免重复磁盘读取（#20302），提升了 API 响应速度。此为非破坏性优化，但可能影响依赖频繁 `tags` 轮询的监控工具。

---

### **3. 新模型与硬件支持**  
- **MLX（Apple Silicon）：** 新增 Qwen4 特定的 Metal 内核，支持 MoE 路由、超连接、稀疏注意力及 MXFP8 投影（#20296）。显著加速 M 系列芯片上的推理性能。
- **AMD ROCm：** 修复容器化部署中 Strix Halo 集成显卡的 VRAM 检测回归问题（#16462, #19670）。
- **Intel OpenVINO：** 功能请求（#2169）希望在 Intel 硬件上自动激活 OpenVINO 后端——有望实现 LLAVA 等 LLM 在 CPU/GPU 上的高效推理。
- **新集成：** RayBan Claude（Android + macOS）已正式列入社区集成列表（#20310）；桌面 RAG 应用 Bevia 也已加入（#20308）。

---

### **4. 性能与优化**  
- **流式工具调用：** 采用 `strings.Builder` 与增量解析优化（#20305, #20306, #20307），消除二次方字符串拼接开销——对大文件生成或代码编辑场景尤为关键。
- **聊天历史截断：** 以二分查找替代线性删除尝试（#20301），将长对话（100 条消息）中的 `/tokenize` 调用从 100+ 次降至约 log₂(100) ≈ 7 次。
- **模型加载效率：** `gguf: skip array strings without allocating`（#20303）消除了 GGUF 清单解析过程中的不必要的内存分配，显著改善大模型的冷启动时间。
- **内存使用：** PR #20302 与 #20150 引入缓存机制与 KV 缓存报告（`/api/ps`），使客户端可更清晰地观测内存占用，便于资源规划。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 修复 PR |
|--------|------|-------|--------|
| 高 | AMD Strix Halo 容器中 VRAM 检测回归（0.30+ 版本） | 开放 | #16462, #19670 |
| 高 | MLX：inkling-2-mini 在 M2 Pro 上因内核加载失败崩溃 | 开放 | #19900 |
| 高 | Windows + ROCm：推测解码与 >128k 上下文触发 GPU 假死/TDR/蓝屏 | 开放 | #20292 |
| 中 | qwen4:35b-a3b 在 32GB Mac 上因 PLE 表过度分配无法加载 | 开放 | #20177 |
| 中 | ministral-3:3b 工具解析器在制表符缩进代码处崩溃（HTTP 500） | 开放 | #20266 |
| 低 | phi4-mini 在工具调用历史中输出格式错误的 JSON | 已修复 | #20297 |
| 低 | `/api/generate` 重新标记提示词 + 响应以填充已弃用的 `context` 字段 | 开放 | #20298 |

> **注意：** 多个高严重性问题与特定硬件（AMD、Apple Silicon、Windows ROCm）及高级功能（推测解码、草稿模型）相关，表明在重度使用场景下存在压力点。

---

### **6. 对应用开发者的启示**  
- **在你的智能体中使用基于 `strings.Builder` 的工具调用**：Ollama 已针对该路径进行优化，预计流式处理更快、更稳定，尤其适用于大输出场景。
- **在 Windows + ROCm 上避免设置 `num_ctx` > 128k**，直到 #20292 修复；否则推测解码将引发 GPU 假死。
- **密切监控模型内存占用**：`/api/ps` 中的 `size_cache` 字段可帮助追踪 KV 缓存实际内存使用情况——对资源受限设备部署至关重要。
- **预期 Apple Silicon 上启动时间进一步缩短**：Qwen4 Metal 内核与优化后的 GGUF 解析显著降低模型加载延迟。
- **关注 M 系列 Mac 上模型加载的潜在破坏性变更**：如 `qwen4:35b-a3b-nvfp4` 等模型在内存紧张时可能因 PLE 表分配失败而加载失败（#20177）。

> 🔗 *关键 PR：* [20301](https://github.com/ollama/ollama/pull/20301), [20302](https://github.com/ollama/ollama/pull/20302), [20296](https://github.com/ollama/ollama/pull/20296), [20297](https://github.com/ollama/ollama/pull/20297)

---  
*摘要生成时间：2026-12-09 | 来源：[github.com/ollama/ollama](https://github.com/ollama/ollama)*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

### **LiteLLM 摘要 — 2026-12-09**

---

#### **1. 今日亮点**
LiteLLM 项目发布了 **v1.113.0**，引入了关键的安全与稳定性修复，包括长期存在的 OpenSSL 漏洞（Docker 镜像中的类似 CVE 风险）现已通过 `fix(docker): bump bundled OpenSSL to 3.5.10` (#57428) 修复。同时，新集成的提供商已合并——**CloudWise MaaS** 和 **Modelry**（用于 DeepSeek 模型），进一步扩展了 OpenAI 兼容推理选项。本次发布还包含成本追踪、数据库 TLS 处理及 FIPS 合规性方面的关键改进。

---

#### **2. 发布与破坏性变更**
- **v1.113.0**：今日发布，含多项关键修复。  
  🔗 [GitHub 发布页](https://github.com/BerriAI/litellm/releases/tag/v1.113.0)  
  ✅ *安全修复*：Docker 镜像已更新至 OpenSSL 3.5.10（问题 #57415）。
- **v1.108.28 (LTS)**：作为稳定基线持续维护；生产环境请使用 `ghcr.io/berriai/litellm:lts`。  
  🔗 [LTS 发布页](https://github.com/BerriAI/litellm/releases/tag/v1.108.28)

> ⚠️ **迁移提示**：依赖 `api_base` 覆盖以调用 RunwayML 或 Bedrock 的用户可能因硬编码端点而出现意外行为（参见问题 #56728, #56698）。请确保 `api_base` 在所有请求路径中均被正确尊重。

---

#### **3. 新模型与硬件支持**
- ✅ **CloudWise MaaS** 已加入 `openai_like` 提供商列表。可通过单一端点支持第三方模型（智谱 GLM、DeepSeek、月之暗面 Kimi、通义千问）。  
  🔗 [PR #57137](https://github.com/BerriAI/litellm/pull/57137)
- ✅ **Modelry** 已作为原生提供商加入，支持 DeepSeek 模型（`deepseek-chat`, `deepseek-reasoner`）。  
  🔗 [PR #56674](https://github.com/BerriAI/litellm/pull/56674)
- ✅ **0G 私有计算机** 现已支持为 OpenAI 兼容提供方。  
  🔗 [PR #52499](https://github.com/BerriAI/litellm/pull/52499)

> 💡 这些新增功能进一步增强了 LiteLLM 统一访问多样化 LLM 后端的能力，保持一致的 API 模式。

---

#### **4. 性能与优化**
- 📈 **成本计算重构**：`cost_per_token` 逻辑拆分为命名清晰的模块化函数（PR #57375），提升可维护性，不影响计费结果。
- ⚙️ **数据库连接优化**：Python/Rust 层的 TLS 处理实现统一（PRs #57043, #57429, #57419），减少配置歧义与连接失败。
- 🔐 **FIPS 合规性改进**：AWS SigV4 签名现运行于 FIPS 合规模块内（PRs #57376, #57378），对受监管环境至关重要。

> ✅ 未报告直接的延迟/吞吐量指标，但这些变更降低了故障面，提升了高负载下的可靠性。

---

#### **5. 稳定性与回归问题**
| 严重性 | 问题 | 描述 | 修复 PR |
|--------|------|-------------|--------|
| 🔴 高 | [#57415](https://github.com/BerriAI/litellm/issues/57415) | Docker 镜像仍使用过时的 OpenSSL 3.5.9（安全补丁 3.5.10 于 2026 年 12 月 1 日发布） | ✅ [`#57428`](https://github.com/BerriAI/litellm/pull/57428) |
| 🔴 高 | [#56698](https://github.com/BerriAI/litellm/issues/56698) | Hyperbolic API 端点已停用；默认 `api_base` 导致 404 错误 | ❌ 待处理 |
| 🟡 中 | [#57390](https://github.com/BerriAI/litellm/issues/57390) | `watsonx` 拒绝 `max_completion_tokens`，尽管文档说明支持 | ❌ 待处理 |
| 🟡 中 | [#57386](https://github.com/BerriAI/litellm/issues/57386) | `ai21_chat` 忽略 `top_p` 参数 | ❌ 待处理 |
| 🟡 中 | [#56838](https://github.com/BerriAI/litellm/issues/56838) | 代价轮询器运行后，未管理批次被重复计费 | ✅ 已在 PR #56838 修复（已关闭） |

> ⚠️ **重大风险**：使用 RunwayML 图像/生成类 API 的用户可能因硬编码轮询 URL 而遭遇静默失败（参见 PRs #56728, #56731）。

---

#### **6. 对应用开发者的意义**
- ✅ **立即升级**：若使用 Docker 镜像，请尽快升级以修补 OpenSSL 安全漏洞。
- 🔄 **验证自定义 `api_base` 配置**：针对 RunwayML、Hyperbolic、WatsonX，部分配置可能因硬编码内部端点而表现异常。
- 🛠️ **利用新提供商**：如 CloudWise MaaS 与 Modelry，实现多模型路由，无需重写客户端代码。
- 📊 **生产代理使用 `lts` 标签**，确保在快速功能迭代期间保持系统稳定。
- 🔒 **谨慎启用 FIPS 模式**：确保环境支持 AWS-LC FIPS 模块集成（参见 PRs #57376, #57378）。
- 🧩 **监控护栏行为**：如重启后静默失效（#55486）和流式回调中缺失 `model_id`（#40292）等问题，可能导致限流与日志记录中断。

> 📌 **实用技巧**：使用 `cosign verify` 验证签名发布版本（见本报告顶部），并在 CI/CD 流程中强制信任机制。

--- 

*摘要基于 GitHub 数据整理：BerriAI/litellm — 2026-12-09*

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest — 2026-12-09**

---

#### **1. 今日亮点**  
Unsloth v0.1.931-beta 为 Qwen4-35B-A3B 提供了关键更新，包括刷新的 MTP 权重，以及在 NVIDIA 和 AMD GPU 上实现 3 个 token 并行草稿生成，显著提升 GPU 利用率。此次发布还修复了 MoE 缓存与上下文处理中的关键稳定性问题，新优化进一步提升了混合硬件环境下模型加载效率。

---

#### **2. 版本发布与破坏性变更**  
- **v0.1.931-beta**：  
  - 为 `Qwen4-35B-A3B`（GGUF）更新了 MTP 权重，提升推理稳定性与性能。  
  - 现在在 NVIDIA 与 AMD GPU 上可并行草稿生成 **3 个 token**，显著降低长上下文生成延迟。  
  - 修复高显存压力下（如高达 905k 上下文）的错误上下文估算及 Auto 模式异常行为。  
  - [GitHub 发布页](https://github.com/unslothai/unsloth/releases/tag/v0.1.931-beta)

---

#### **3. 新模型与硬件支持**  
- **Qwen4-35B-A3B-GGUF** 现已支持：
  - 通过更新的 MTP 层实现全量驻留 GPU。
  - 与 `--moe-cache-mib auto` 及 `Auto` 上下文模式兼容性更优。
- **AMD ROCm / gfx1151（Strix Halo）**：  
  - Auto 模式现在自动选择 int8 W8A8 路径用于 `MiniMax-H3-Image`（Windows 下快 1.27 倍，Linux 快 1.20 倍）。  
  - Strata 引擎现已可通过托管后端在 Windows 上安装（#21388 追踪中）。
- **Apple Silicon（MLX）**：  
  - vLLM 现可通过 `vllm-metal` 插件在 Studio 中运行（PR #19025），实现原生 Metal 加速。

---

#### **4. 性能与优化**  
- **草稿效率**：  
  - Qwen4-35B-A3B 现在每步可草稿生成 **3 个 token**，相比之前的 1 token 草稿，吞吐量提升约 30%（NVIDIA/AMD）。  
- **内存与卸载优化**：  
  - 打包 GGUF 加载现在会在主机内存不足时尊重磁盘层级（#22340）。  
  - MoE 模型在专家溢出至主机内存时不再创建冗余服务槽（#22344）。  
- **内核级改进**：  
  - `adamw_4bit_unsloth` 现默认使用 8 位嵌入层 / lm_head 状态，填补 4 位精度差距（PR #22225）。  
  - int8 LoRA 基础支持已扩展至非融合内核（PR #22267）。

---

#### **5. 稳定性与回归问题**  
| 严重性 | 问题 | 状态 | PR/链接 |
|--------|------|--------|--------|
| 严重 | 在 16GB GPU 上使用 `--moe-cache-mib auto` 时，Qwen4-35B-A3B 输出乱码（`/////`） | 开放 | [#22062](https://github.com/unslothai/unsloth/issues/22062) |
| 高 | v0.1.930-beta 在 Strix Halo（gfx1151）Vulkan 下因 `--spec-draft-type-k q8_0` 注入导致生成中途崩溃 | 开放 | [#22180](https://github.com/unslothai/unsloth/issues/22180) |
| 高 | v0.1.930-beta 无法加载 Qwen3-235B-A22B（262K 上下文），后端被标记为“无响应” | 开放 | [#22198](https://github.com/unslothai/unsloth/issues/22198) |
| 中等 | 多 GPU GGUF 解码在 Windows（P8 电源状态）下慢约 12 倍 | 开放 | [#22281](https://github.com/unslothai/unsloth/issues/22281) |
| 中等 | 模型卸载 → 重载失败，返回 409 冲突，需重启应用 | 已关闭 | [#22178](https://github.com/unslothai/unsloth/issues/22178) |

> ✅ *修复进行中：* 正在处理 MoE 缓存规划（#22277）、GGUF 的令牌预览（#22296）以及网页搜索中 API 密钥清理（#22278）的 PR 均在推进中。

---

#### **6. 对应用开发者的意义**  
- **模型服务**：优先使用 `Qwen4-35B-A3B-GGUF` 搭配 `UD-IQ4_XS` 或 `UD-Q4_K_XL` 量化——新 MTP 权重支持更强的 GPU 保留能力与 3 令牌草稿，非常适合低延迟聊天代理。  
- **多 GPU 与混合推理**：可安全使用 `offload_layers = "auto"` 配合打包 GGUF，即使主机内存受限也能依赖磁盘层级回退（#22340）；通过禁用多余服务槽避免 MoE 的额外 GPU 开销（#22344）。  
- **安全与合规**：注意网页搜索查询可能意外包含敏感信息；请使用 `#22278` 补丁在公开查询前清理输入。  
- **跨平台部署**：针对 Apple Silicon 或 AMD 系统，利用 `vllm-metal`（PR #19025）和 `strata-poly`（PR #22192）实现优化推理路径。  
- **微调**：在 4 位微调中使用 `adamw_4bit_unsloth` 时，默认启用 8 位嵌入层状态，接近 fp32 精度（PR #22225）。

> 🔧 *实用提示：* 监控 `studio-backend-*.log` 文件（如 #22200）以发现静默加载失败问题——尤其在 Intel Mac 或旧款 GPU 上。

---  
*摘要来自 GitHub 数据：unslothai/unsloth | 2026-12-09*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*