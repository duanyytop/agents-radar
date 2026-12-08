# AI 基础设施日报 2026-12-08

> 生成时间: 2026-12-08 07:51 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-08**

---

### **1. 生态概览**  
AI推理与服务生态正进入深度专业化与硬件融合的新阶段，各项目日益聚焦于在多样后端（AMD ROCm、Apple Silicon（MLX）、寒武纪NPU、Blackwell GPU）上实现高性能、低延迟部署。vLLM、SGLang和llama.cpp在内核级优化与内存效率方面持续突破，而Ollama与LiteLLM则专注于开发者体验与智能体可靠性。Unsloth在本地微调与模型生命周期管理中崭露头角，实现了从训练到部署的端到端工作流。多模态、MoE及长上下文模型的日益重视，标志着向复杂真实场景智能体应用的转型。

---

### **2. 活跃度对比**

| 项目       | 近24小时开放问题数 | 近24小时合并PR数 | 发布状态        |
|------------|------------------|------------------|----------------|
| **vLLM**   | 7                | 5                | 无新版本发布     |
| **SGLang** | 6                | 3                | 无新版本发布；v1.0 即将发布 |
| **llama.cpp** | 5             | 4                | v1.112.3（稳定版） |
| **Ollama** | 4                | 3                | 无新版本发布     |
| **LiteLLM** | 3               | 2                | v1.112.3 已发布   |
| **Unsloth** | 4               | 2                | v0.1.930-beta（测试版） |

> ✅ *注：SGLang与vLLM技术活跃度最高，反映出重大发布前密集的优化投入。*

---

### **3. 模型支持竞赛**

| 新模型/架构             | 支持项目                     | 状态与备注 |
|------------------------|------------------------------|------------|
| **Qwen4系列（W4A4/MXFP4）** | vLLM、SGLang、Unsloth         | vLLM在AMD ROCm + RDNA4支持上领先；SGLang正在优化针对Hopper SM90的性能 |
| **DeepSeek-VL2 / OCR-2**   | vLLM、SGLang                  | vLLM新增完整媒体URL验证；SGLang修复图谱捕获期间崩溃问题 |
| **GroveMoe / Inkling 2**   | llama.cpp                     | 通过PR #33071完成完整路由修复；对正确性至关重要 |
| **Qwen4 GGUF训练**         | **Unsloth（v0.1.930-beta）** | 首个支持完整GGUF训练+LoRA导出的项目 |
| **FP8 / MXFP8 Flash模型**  | vLLM、Ollama、SGLang          | vLLM支持最成熟；Ollama新增mxfp8融合功能 |
| **Apple MLX（MLX驱动）**   | Ollama、SGLang、Unsloth       | Ollama集成领先；Unsloth暂不支持`qwen4_moe` |

> 🏆 **排行榜**：  
> - **vLLM**：硬件与模型支持最全面  
> - **Unsloth**：本地训练与GGUF工作流推进最快  
> - **Ollama**：MLX/Apple Silicon用户体验最佳

---

### **4. 性能前沿**

| 优化方向           | 主要项目                         | 关键进展 |
|------------------|----------------------------------|----------|
| **KV缓存效率**    | vLLM、SGLang、Ollama              | vLLM实现请求级提升；SGLang发现`fp4_mx_block16`召回缺陷；Ollama修复缓存失效问题 |
| **MoE与专家缓存** | vLLM、SGLang、llama.cpp、Unsloth  | vLLM推出W4A4 MXFP4内核；Unsloth实现融合MoE专家堆栈；llama.cpp支持主机端MoE层批处理 |
| **量化与内核**    | vLLM、SGLang、llama.cpp、Unsloth  | FP8 WMMA（RDNA4）；MXFP4融合；INT8基础模型（Unsloth）；IQ4_NL matmul（Vulkan） |
| **分布式服务**    | vLLM、SGLang                      | vLLM实现DP+EP容错；SGLang引入HiCache语义 |
| **批处理与推理流水线** | SGLang、vLLM、Ollama           | SGLang实现注意力流水线融合；llama.cpp支持批处理层预填充；Ollama降低流式延迟 |

> 🔥 **热点区域**：  
> - **AMD ROCm/RDNA4**：vLLM凭借MXFP4内核优化占据主导  
> - **Apple MLX**：Ollama与Unsloth在原生支持上领先  
> - **长上下文**：SGLang的HiCache重复计数与召回问题凸显持续挑战

---

### **5. 层级定位**

| 项目       | 核心层级                        | 核心差异化优势 |
|------------|-----------------------------------|----------------|
| **vLLM**   | 高性能推理引擎                   | 内核优化，支持GPU卸载，分布式服务，强聚焦AMD/ROCm |
| **SGLang** | 分布式推理引擎                   | 高级流水线控制，MegaMoE，HiCache，面向大规模智能体 |
| **llama.cpp** | 本地运行时 / CPU/GPU后端      | 跨平台，轻量，对Vulkan/SYCL支持强劲，适合边缘设备 |
| **Ollama** | 开发者网关与CLI工具              | 统一用户体验，模型托管，工具链，专注智能体稳定性 |
| **LiteLLM** | LLM API网关与编排               | 多供应商路由，预算控制，追踪收集，支持Soniox/WebSocket |
| **Unsloth** | 微调与模型生命周期管理         | 端到端GGUF训练，LoRA导出，专为Mac优化的工作流 |

> 🧩 **战略洞察**：  
> - **vLLM/SGLang** = 基础设施核心  
> - **llama.cpp/Ollama** = 本地部署先锋  
> - **LiteLLM** = 企业级API抽象  
> - **Unsloth** = 普及微调能力

---

### **6. 趋势信号**

#### **当前活动揭示的新兴行业趋势：**
1. **硬件多样化加速演进**  
   - AMD ROCm（gfx950/gfx1201）、Apple MLX、寒武纪MLU、昆仑芯XPU均已成为活跃目标。vLLM与SGLang推动ROCm普及；Ollama与Unsloth主导Apple Silicon支持。

2. **MoE与长上下文模型已成生产关键**  
   - 多个回归问题源于MoE路由（llama.cpp）、KV缓存召回（SGLang）、上下文处理（vLLM），表明这些模型不再仅限于实验阶段。

3. **智能体稳定性成为新竞争焦点**  
   - 工具调用静默失败（Ollama #19187）、状态无效化（Ollama #20253）、非确定性行为（vLLM #54521）反复出现——表明可靠性 > 极致速度。

4. **微调工作流正向本地迁移**  
   - Unsloth的GGUF训练+LoRA导出能力标志着向自包含、隐私保护、边缘友好型微调的转变，是对云依赖担忧的回应。

5. **安全与可观测性不可妥协**  
   - LiteLLM的TLS统一、预算控制修复、`/metrics`端点（#3144）等举措，反映对安全、可审计、可观测推理管线的日益增长需求。

#### **开发者应重点关注：**
- ✅ **避免使用 `fp4_mx_block16`**，直到SGLang修复32k上下文下的召回损失。
- ✅ **在 `llama.cpp` 中固定至 `b13067+` 及以上版本**，以确保Grovemoe路由正确。
- ✅ **生产环境使用 `ghcr.io/berriai/litellm:lts`**，防止预算绕过。
- ✅ **监控Ollama中的MLX内存泄漏**，尤其长期运行的智能体。
- ✅ **若在AMD或低显存系统上使用Qwen4-35B-A3B，暂缓使用Unsloth v0.1.930-beta**。

> 🔮 **前瞻展望**：未来6个月将围绕**智能体级可靠性**、**跨硬件可移植性**以及**端到端微调流水线**实现整合，由vLLM、SGLang与Unsloth共同塑造可扩展、可信赖推理的未来。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

**vLLM Digest – 2026-12-08**

---

### **1. 今日亮点**  
vLLM 持续加速推进对 AMD ROCm 的完整支持，多个合并请求（PR）已落地，针对 RDNA4 以及 gfx950/gfx942 架构优化，重点提升 Qwen4、Muse Spark 和 Kimi 模型的性能。关键稳定性修复解决了 P2P 通信中的 GPU 停滞问题以及解码阶段 CUDA graph capture 失败的问题。值得注意的是，新引入的推测性解码安全检查与多模态 URL 验证机制显著提升了生产环境部署的可靠性。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未检测到新版本发布或破坏性变更。*  
项目仍聚焦于功能对齐与性能优化，为即将到来的稳定版发布做准备。

---

### **3. 新模型与硬件支持**  
- **AMD ROCm (gfx950 / MI355X)**：针对 `amd/Qwen3.8-2.4T-A95B-Quark-MXFP4` (#57149) 与 `amd/Qwen3.8-Flash-Next-Quark-MXFP4` (#59575) 的活跃优化，包含 RDNA4 上的 W4A4 MXFP4 MoE 内核支持 (#72625, #72613)。  
- **RDNA4 (gfx1200/gfx1201)**：新增基于原生 FP8 WMMA 的 FlyDSL MXFP4 线性后端 (#66130)，可高效支持 W4A4 量化模型的推理。  
- **多模态**：通过 `mm_device_do_normalize` (#72717) 实现对 `DeepSeek-VL2` 的完整支持；改进媒体 URL 验证机制以防止 SSRF 攻击 (#72652)。  
- **新模型支持**：`Qwen3.8-Flash-Next-FP8` 因稀疏注意力导致非确定性输出，正受到关注 (#54521)。

---

### **4. 性能与优化**  
- **ROCm/内核**：  
  - 在 gfx950 上的 Triton W4A16 内核中新增 Split-K + 基于形状的 tile 选择 (#62736)，显著提升 256 个计算单元的利用率。  
  - 打包后的 GLM-ASR 编码器现支持 CUDA graph (#72599)，通过消除冗余内核启动降低编码延迟。  
- **内存与卸载**：  
  - 请求级别的 KV 提升机制现已实现决策时间与数据物化解耦 (#66782)，减少过度分配与驱逐冲突。  
  - 专用于 XCCL all-reduce 输出的内存池避免了内存碎片化 (#72709)。  
- **量化**：  
  - 为 RDNA4 新增 W4A4 MXFP4 MoE 预填充/解码内核 (#72625, #72613)，对 Qwen4-35B-A3B-Quark-MXFP4 的性能至关重要。

---

### **5. 稳定性与回归问题**  
- **严重级别**：  
  - `Qwen3.8-Flash-Next-FP8`：当上下文接近 `indexer_budget` 时，贪婪解码返回非确定性结果，触发 QSA 切换 (#54521)。*待修复。*  
  - `DeepSeek-OCR-2` 在 H100 上以 FULL 模式进行 CUDA graph capture 时崩溃 (#37451)。*已报告，暂无修复方案。*  
- **高严重性**：  
  - `vllm serve` 在长时间运行会话后，EngineCore 出现 `TimeoutError` 导致崩溃 (#19668)。  
  - Qwen3.5 在 H200 上的 GDN 内核存在非法内存访问问题 (#34948)。  
- **长期未解决**：  
  - ROCm 上无数学 SDP 时 `vision_embeddings` 存在精度问题 (#30167)。  
  - `deepseek-ai/DeepSeek-OCR-2` 在 H100 上图形捕获期间崩溃 (#37451)。

---

### **6. 对应用开发者的启示**  
- **对于 AMD 用户**：在 MI355X 与 gfx950 系统上使用 Qwen3.8/4 系列模型将获得显著性能提升——请确保使用 `MXFP4` 或 `W4A4` 变体，并启用 `--enable-rocm`。注意在高上下文长度下 `Qwen3.8-Flash-Next` 可能出现非确定性行为。  
- **对于多模态应用**：使用 `mm_device_do_normalize` 为 DeepSeek-VL2 卸载预处理任务；始终验证客户端提供的媒体 URL，防范 SSRF 风险。  
- **对于智能体与工具调用**：若目标 token 超出剪枝词汇表范围，EAGLE-3 草稿头可能静默失败 (#71515)——建议添加运行时警告。  
- **对于容错性大规模部署**：Rust 前端现已支持 DP+EP 容错能力 (#69913)，可实现高韧性大规模部署。  
- **对于开发者**：避免对 GGUF 模型使用 `--hf-config-path`——即使配置覆盖，架构错误仍会持续存在 (#36456)。  

👉 [GitHub Issues](https://github.com/vllm-project/vllm/issues) | [PRs](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 消息简报 – 2026-12-08**

---

### **1. 今日重点**  
SGLang 项目持续推进大规模推理的激进优化，Qwen4-Exp 在 Hopper（SM90）上的性能获得关键提升，MegaMoE 和 DP 配置下注意力与 MoE 执行的内核级优化也取得显著进展。当前重点仍集中在稳定 HiCache 语义，并解决影响 PR 验证的不稳定的 CI/CD 基础设施问题。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告新发布或破坏性变更。*  
即将推出的 **SGLang 1.0 版本**（跟踪于 [#50045](https://github.com/sgl-project/sglang/issues/50045)）将强化配置校验，并为 1.x 系列定义稳定的 API 合约——预计从 0.5.x 起将出现破坏性变更，尤其涉及静默配置默认值。

---

### **3. 新模型与硬件支持**  
- **Qwen3.8-Flash-Next（`qwen4_exp`）**：SM90（Hopper）性能追踪已启用，针对性优化正在进行中 ([#55419](https://github.com/sgl-project/sglang/issues/55419))。  
- **Apple Silicon（MLX）**：正在添加对 `/update_weights_from_disk` 的原生支持，以在 Apple Silicon 工作节点上实现 RL 训练工作流 ([#55253](https://github.com/sgl-project/sglang/issues/55253))。  
- **Cambricon MLU**：后端支持路线图已启动 ([#45615](https://github.com/sgl-project/sglang/issues/45615))。  
- **Ascend NPU**：多项修复与功能新增，包括 `--prefill-only-disable-kv-cache`、改进 EAGLE3 兼容性，以及 Mooncake 设备上下文处理 ([#55776](https://github.com/sgl-project/sglang/pull/55776), [#54932](https://github.com/sgl-project/sglang/pull/54932), [#55560](https://github.com/sgl-project/sglang/pull/55560))。

---

### **4. 性能与优化**  
- **注意力流水线优化**：针对 MiniMax-M3.1 在 attention DP + MegaMoE 配置下，通过融合操作减少了 MoE 与注意力内核之间的冗余启动 ([#56274](https://github.com/sgl-project/sglang/pull/56274), [#56275](https://github.com/sgl-project/sglang/pull/56275))。  
- **Mamba 内存效率**：B300 服务器上默认 `mamba_full_memory_ratio` 已下调至 `0.4`，在维持高前缀缓存命中率（>82%）的同时释放更多内存 ([#55441](https://github.com/sgl-project/sglang/pull/55441))。  
- **多模态推理**：像素值现在在传输前转换为模型数据类型（如 BF16/FP16），提升了基于 CPU 的多模态流水线的 TTFT ([#55538](https://github.com/sgl-project/sglang/pull/55538))。  
- **内核融合**：DeepGEMM 中实现 SwiGLU + FP8 量化融合 ([#46776](https://github.com/sgl-project/sglang/pull/46776))，Ascend 上 MoE 实现 clipping + INT8 量化融合 ([#55776](https://github.com/sgl-project/sglang/pull/55776))。

---

### **5. 稳定性与回归问题**  
- **关键 CUDA 核心转储追踪**：[#26340](https://github.com/sgl-project/sglang/issues/26340) 报告来自 CI 运行的 423 条自动收集的核心转储；很可能与负载下的 GPU 内核不稳定有关。  
- **HiCache 重复计数错误**：由于每页大小计算错误，DeepSeek-V4 上 `load_back_bytes_total` 与 `hicache_backup_bytes_total` 出现 86–145 倍的过计数 ([#56067](https://github.com/sgl-project/sglang/issues/56067))。  
- **KV 缓存召回丢失**：`fp4_mx_block16` KV 缓存在 32k 上下文长度时失去精确召回（仅 10/32 正确查找，而 8k 时为 32/32）([#56197](https://github.com/sgl-project/sglang/issues/56197))。  
- **陈旧缓存重载**：在执行 `update_weights_from_disk(flush_cache=True)` 后，v1.0.0 中 HiCache 仍会重新加载陈旧的 KV 数据 ([#56109](https://github.com/sgl-project/sglang/issues/56109))。  
- **缺失方法调用**：因缺少 LFM2 MoE 方法，EAGLE 初始化失败 ([#56143](https://github.com/sgl-project/sglang/issues/56143))。  
- **JIT 编译失败**：NGRAM JIT 因 `result.h` 中未声明 `size_t` 而失败 ([#56136](https://github.com/sgl-project/sglang/issues/56136))。

> ✅ *今日无相关修复合并，但均已主动追踪。*

---

### **6. 对应用开发者的影响**  
- **生产部署稳定性将显著提升**，随着 SGLang 推向 **1.0**，配置校验更严格，静默失败将减少。  
- 若使用 **HiCache 或分页专家**，请留意指标过计数及潜在陈旧缓存行为——尤其是在权重更新后。  
- **性能敏感型工作负载**（尤其是 Qwen4-Exp、Mamba 及 MoE 模型）将受益于近期的内核融合与注意力流水线优化，尤其在 Hopper GPU 上表现更佳。  
- **多模态与 RL 训练场景** 应关注新增的 MLX 与 NPU 支持——可实现 Apple Silicon 与 Cambricon 的原生部署。  
- 在召回问题修复前，请避免使用 `fp4_mx_block16` 进行长上下文推理；建议使用 `fp8_e4m3` 或 `auto`（BF16）作为更安全的替代方案。

---  
*简报内容源自 GitHub 活动（2026-12-08）。完整信息请见 [sgl-project/sglang](https://github.com/sgl-project/sglang)*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

### **1. 今日亮点**  
`llama.cpp` 的最新更新聚焦于 MoE 模型（GroveMoe、Inkling）以及 Vulkan/ROCm 后端的关键正确性修复，同时在 Flash Attention 和 MoE 专家缓存方面带来了性能提升。值得注意的是，针对 Vulkan 中整数舍入边界情况的修复确保了跨平台的一致性，而新优化则实现了主机端 MoE 专家更高效的逐层预填充。

---

### **2. 发布与破坏性变更**  
- **vulkan**：修复了略低于 0.5 的值及大奇数的 ROUND 操作 (#33528)，现与 CPU/WebGPU 行为一致。  
  → *影响*：防止因舍入不一致导致 WebGPU 及 et 后端的 CI 失败。  
  [PR #33528](https://github.com/ggml-org/llama.cpp/pull/33528)  

- **model**：修正了 GroveMoe 模型中伴随专家输入和路由权重的问题 (#33071)。  
  → *影响*：修复混合 Mixture-of-Experts 模型中的错误路由；推理正常运行所必需。  
  [PR #33071](https://github.com/ggml-org/llama.cpp/pull/33071)  

- **model, convert**：新增对 Command-R 与 Cohere2 模型中未绑定 `lm_head` 的支持 (#33896)。  
  → *影响*：实现这些新型 LLM 的完整量化兼容性。  
  [PR #33896](https://github.com/ggml-org/llama.cpp/pull/33896)  

- **vocab**：修复解码时长度累加过程中的 int32 溢出问题 (#33802)。  
  → *影响*：防止因过大的 token 片段导致静默缓冲区溢出。  
  [PR #33802](https://github.com/ggml-org/llama.cpp/pull/33802)  

---

### **3. 新模型与硬件支持**  
- **模型支持**：  
  - **GroveMoe**：全面支持伴随专家路由，并验证 top-k 分组。  
    [PR #33071](https://github.com/ggml-org/llama.cpp/pull/33071)  
  - **Inkling 2 Mini / Inkling 2 Loop**：通过 `--reasoning-budget` 优化处理，并修复 GPU 注意力路径问题。  
    [Issue #32836](https://github.com/ggml-org/llama.cpp/issues/32836)  

- **硬件与后端增强**：  
  - **Vulkan**：新增 IQ4_NL 标量 MMQ 矩阵乘法（整数点积）及 Flash Attention split_k/MLA 优化。  
    [PR #31764](https://github.com/ggml-org/llama.cpp/pull/31764), [PR #33267](https://github.com/ggml-org/llama.cpp/pull/33267)  
  - **SYCL**：实现 top_k 掩码支持，并扩展对 XMX 支持设备（如 Intel Arc）的类型覆盖。  
    [PR #33697](https://github.com/ggml-org/llama.cpp/pull/33697), [PR #32730](https://github.com/ggml-org/llama.cpp/pull/32730)  
  - **Hexagon**：启用 16 对齐的 2D 浮点张量的分块 HMX FP16 执行。  
    [PR #34064](https://github.com/ggml-org/llama.cpp/pull/34064)  
  - **Kunlunxin XPU**：已开启功能请求以添加原生后端支持。  
    [Issue #33894](https://github.com/ggml-org/llama.cpp/issues/33894)  

---

### **4. 性能与优化**  
- **MoE 专家缓存**：  
  - PR #33963 实现了在计算图内部进行 MoE 缓存查找，减少同步开销与每层的往返次数。  
    → *收益*：小 ubatch（≤8 tokens）下解码速度最高提升 30%。  
    [PR #33963](https://github.com/ggml-org/llama.cpp/pull/33963)  

- **Flash Attention**：  
  - Vulkan：split_k reduce 着色器通过在线 max/sum 聚合优化 → **8.48 → 10.2 t/s**（解码 FA，4096 KV）。  
    [PR #33267](https://github.com/ggml-org/llama.cpp/pull/33267)  

- **逐层预填充（主机 MoE）**：  
  - PR #33946 引入主机存储 MoE 专家的批处理层处理机制，缓解带宽瓶颈。  
    → *收益*：避免每次 ubatch 都需上传全部专家，降低预填充延迟。  
    [PR #33946](https://github.com/ggml-org/llama.cpp/pull/33946)  

- **CPU/SVE**：新增 F8_E4M3 × F32 点积的 SVE gather 路径 → 避免在 ARM64 上回退到标量模式。  
  [PR #33516](https://github.com/ggml-org/llama.cpp/pull/33516)  

---

### **5. 稳定性与回归问题**  
- **严重级别**：  
  - **Vulkan**：AMD RX 7900 XTX 上出现 `decode() failed: vk::Queue::submit: ErrorDeviceLost` (#30010) — 可能由长时间会话期间 GPU 上下文丢失导致。  
    [Issue #30010](https://github.com/ggml-org/llama.cpp/issues/30010)  
  - **Metal**：`granite-4.0-1b` 在 GPU 上处理超过 24 个 token 时产生垃圾输出。  
    [Issue #33854](https://github.com/ggml-org/llama.cpp/issues/33854)  

- **高严重级别**：  
  - **CUDA**：IQ3_S 量化在 RTX 5060TI（Blackwell GPU）上产生垃圾输出 (#28581)。  
    [Issue #28581](https://github.com/ggml-org/llama.cpp/issues/28581)  
  - **SYCL**：Gemma 4 26B-A4B 专家在 b12808 之后错误地放置在 CPU 上 → 提示处理速度慢 10 倍。  
    [Issue #33494](https://github.com/ggml-org/llama.cpp/issues/33494)  

- **回归报告**：  
  - Vulkan：在 AMD Strix Halo APU 上，权重在 1.5 秒内被从设备内存中驱逐 (#32124)。  
  - `conversation_id` 泄露至 MCP 工具调用参数中，破坏严格模式服务器 (#33818)。  

> ✅ *修复进行中*：多个 PR 正在解决底层问题（如 CUDA 图无效化、行步长处理）。

---

### **6. 对应用开发者的意义**  
- **使用 MoE 模型需谨慎** —— 确保使用 `b13067+` 版本以获得正确的 Grovemoe 路由；若使用主机 MoE 专家，请避免旧版构建。  
- **优化低延迟推理**：在并发负载下谨慎使用 `--cache-ram` + `--cache-idle-slots` —— `server_prompt_cache` 存在已知竞态条件。  
- **优先保障 Vulkan/SYCL 稳定性**：避免在 Blackwell GPU 上使用 `IQ3_S`，并在 Apple M 系列上验证 Metal 对长提示的行为。  
- **利用新优化**：启用 `--moe-cache-graph`（通过 PR #33963）以加速 MoE 解码，使用 `--mixed-step` 基准测试（PR #33674）来调优批处理策略。  
- **监控 GPU 内存管理**：如权重驱逐（AMD APU）或设备丢失等问题表明需要加入稳健的会话超时与错误恢复逻辑。

> 🔗 对于稳定部署：建议锁定至 `b13067` 或更高版本；检查发布证明文件请访问 [attestations.ggml.org](https://github.com/ggml-org/llama.cpp/attestations)。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama Digest – 2026-12-08**

---

### **1. 今日亮点**  
Ollama 生态系统持续成熟，针对长时间运行的代理型工作负载的关键稳定性修复取得进展，尤其在 MLX 内存管理及 Qwen 模型中的 KV 缓存行为方面。关键 PR 修复了基于 Metal 的运行中资源耗尽问题（修复 #20216），提升了工具调用流式传输的一致性，并增强了下载容错能力——这对大模型部署的可靠性至关重要。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内未报告新版本或破坏性变更。*

---

### **3. 新模型与硬件支持**  
- **MLX 后端增强**：PR #19667 为 MLX 添加对 DeepSeek V4.1 Flash（混合 MXFP4/MXFP8）的支持，包含主机托管张量生命周期管理与批处理解码功能。这使得 Apple Silicon 设备上的高效推理成为可能。  
- **FP8 量化支持**：PR #20265 将 mxfp8 融合扩展至接受 F32 缩放张量以适配 F8_E4M3 权重，从而提升与 Hugging Face FP8 检查点的兼容性。  
- **Hugging Face Hub 备用机制**：PR #20263 在直接 `ollama pull` 因格式不匹配失败时，引入对 HF Hub 的回退拉取，改善模型可用性。

> 🔗 [PR #19667](https://github.com/ollama/ollama/pull/19667) | [PR #20265](https://github.com/ollama/ollama/pull/20265) | [PR #20263](https://github.com/ollama/ollama/pull/20263)

---

### **4. 性能与优化**  
- **KV 缓存效率**：PR #20061 通过考虑循环状态隔离，改进了混合 Qwen 模型的 KV 缓存估算，减少调度过程中的非必要内存压力。  
- **下载容错能力**：PR #20245 确保当某部分下载停滞时，已下载内容可保留并继续尝试，防止每次失败后最多重下 1GB 冗余数据。  
- **流式延迟降低**：PR #20090 将聊天侧边栏渲染按批次处理（每次 50 项），在高负载合成测试下将首次渲染中位时间从 **1.67s 降至约 150ms**。  
- **工具调用流式传输**：PR #13581 提出逐步流式输出工具参数——对文档生成等长周期工具至关重要。

> 🔗 [PR #20061](https://github.com/ollama/ollama/pull/20061) | [PR #20245](https://github.com/ollama/ollama/pull/20245) | [PR #20090](https://github.com/ollama/ollama/pull/20090) | [Issue #13581](https://github.com/ollama/ollama/issues/13581)

---

### **5. 稳定性与回归问题**  
**严重问题**：  
- **MLX 内存耗尽** (#20216)：在长时间代理会话中，MLX 运行器因 `metal::malloc] Resource limit (499000) exceeded` 而崩溃。 ✅ **修复 PR**：#20261（在 Metal 限制下保留数组）。  
- **KV 缓存失效** (#20253)：切换 `think` 等级会导致缓存状态被无效化，强制重新处理完整提示。 ❗ 尚无修复方案；影响推理效率。  
- **CUDA 初始化崩溃** (#20241)：特定 Qwen4-35B-A3B-Heretic GGUF 模型在 GPU 加载时崩溃，尽管在 CPU 上正常运行。极可能是驱动或量化相关问题。

**高影响缺陷**：  
- **工具调用静默丢失** (#19187)：无效函数调用被忽略且无错误响应——破坏代理逻辑完整性。  
- **前缀缓存泄漏** (#19891)：在 MLX 上，由于淘汰失败，每个不同提示导致前缀缓存快照增长约 0.6 GiB。

> 🔗 [Issue #20216](https://github.com/ollama/ollama/issues/20216) | [PR #20261](https://github.com/ollama/ollama/pull/20261) | [Issue #20253](https://github.com/ollama/ollama/issues/20253) | [Issue #19891](https://github.com/ollama/ollama/issues/19891)

---

### **6. 对应用开发者的启示**  
- **代理型工作负载**：在 MLX 上使用 `qwen4:35b-a3b-nvfp4` 与 `qwen3.8-flash-next` 时需谨慎，建议设置 `OLLAMA_KEEP_ALIVE=-1` 并监控内存使用。近期对 Metal 资源限制的修复对生产环境代理至关重要。  
- **工具集成**：若调用未声明的工具，可能静默失败（问题 #19187）。发送请求前务必验证工具定义。  
- **流式 API**：使用 `/v1/responses` 时需小心——除非应用了 PR #20182 修复（已合并），否则含工具调用的回合中文本可能丢失。推荐采用结构化消息处理方式。  
- **模型部署**：对于大模型（>10B），避免在网络不稳定环境下使用 `ollama pull`——PR #20245 已实现断点续传，可保留进度。  
- **监控**：待实现的 `/metrics` 端点（#3144）即将支持 Prometheus 集成——请提前准备对 GPU/CPU/内存/延迟的监控。

> 🔗 [Issue #3144](https://github.com/ollama/ollama/issues/3144) | [PR #20182](https://github.com/ollama/ollama/pull/20182)

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

**LiteLLM 摘要 – 2026-12-08**

---

### **今日亮点**  
LiteLLM 发布了 **v1.112.3**，这是最新的稳定版本，修复了 v1.82.3 中预算控制绕过的关键漏洞，以及 MCP 工具处理器中的 CPU 精确绑定问题。在 Prisma、Rust 和 psycopg 客户端之间实现了数据库安全一致性的重大进展，确保 TLS/SSL 设置得到统一强制执行。新增功能包括原生 Soniox WebSocket 支持，以及通过 Lens 网关增强的追踪数据收集。

---

### **发布与破坏性变更**  
- **v1.112.3**（最新）：修复了一个严重漏洞，即在 v1.82.3 版本中 `max_budget` 控制被绕过的问题。[GitHub 问题 #26672](https://github.com/BerriAI/litellm/issues/26672)  
- **v1.108.27**（LTS）：`lts` 标签现已指向此版本；推荐用于生产环境的稳定性。[GitHub 发布](https://github.com/BerriAI/litellm/releases/tag/v1.108.27)  
- **破坏性变更**：数据库 URL 处理现在尊重 `channel_binding=require`，并移除不支持的片段部分（如 `#fragment`）。[PR #57082](https://github.com/BerriAI/litellm/pull/57082)，[PR #57074](https://github.com/BerriAI/litellm/pull/57074)

---

### **新模型与硬件支持**  
- ✅ **原生 Soniox 实时 WebSocket 支持**：通过 LiteLLM 代理使用虚拟密钥，实现低延迟、流式语音转录。[PR #57047](https://github.com/BerriAI/litellm/pull/57047)  
- ✅ **RunwayML 图像生成**：修复了比例格式错误（`1792:1024` → 无效枚举）；现已正确映射至支持的比例。[问题 #56726](https://github.com/BerriAI/litellm/issues/56726)  
- ✅ **Fireworks 重排序器**：解决模型路径前缀问题（`fireworks/` 前缀）；现支持专用重排序部署。[问题 #56720](https://github.com/BerriAI/litellm/issues/56720)

---

### **性能与优化**  
- 🔥 **数据库连接安全性**：通过同步 URL 解析逻辑，统一了 Prisma、Rust 连接池和 psycopg 的 TLS 验证机制。消除证书信任间隙风险。[PRs #57096, #57054, #57073](https://github.com/BerriAI/litellm/pulls?utf8=%E2%9C%93&q=is%3Aopen+author%3Ayujonglee-berri)  
- 📉 **内存占用修复**：解决了 Vertex Gemini 图像模型中的内存膨胀问题（单次请求内存消耗约为图像大小的 7–9 倍）。对 Kubernetes 规模部署至关重要。[问题 #53120](https://github.com/BerriAI/litellm/issues/53120)  
- ⚡ **批量与文件路由访问**：虚拟密钥现在可访问带有提供商标识的批量/文件路由（例如 `/hosted_vllm/v1/batches`），不再受管理员独占限制。[PR #56126](https://github.com/BerriAI/litellm/pull/56126)

---

### **稳定性与回归问题**  
| 严重性 | 问题 | 状态 | 修复 PR |  
|--------|------|--------|--------|  
| 🔴 高 | v1.82.3 中预算控制被绕过 | 开放 | [问题 #26672](https://github.com/BerriAI/litellm/issues/26672) |  
| 🔴 高 | MCP 工具处理器在标准输入取消时将事件循环固定在 100% CPU | 已关闭 | [PR #46657](https://github.com/BerriAI/litellm/pull/46657) |  
| 🔴 高 | `tiktoken.encode()` 阻塞就绪探针，导致 Pod 被杀死 | 已关闭 | [PR #26193](https://github.com/BerriAI/litellm/pull/26193) |  
| 🟡 中 | 在 `/v1/search` 上使用表单编码内容时出现 `RuntimeError: Stream consumed` | 已关闭 | [PR #56821](https://github.com/BerriAI/litellm/pull/56821) |  
| 🟡 中 | MiniMax TTS 错误被掩盖为 "No audio data"（500） | 已关闭 | [PR #56724](https://github.com/BerriAI/litellm/pull/56724) |  
| 🟡 中 | Mistral 转录将 `context_bias` 与 `speaker_references` 的 Python 表示形式发送出去 | 已关闭 | [PR #56733](https://github.com/BerriAI/litellm/pull/56733) |  

---

### **对应用开发者的影响**  
- **生产环境请使用 `ghcr.io/berriai/litellm:lts`** —— 确保版本不低于 v1.108.27，以避免已知回归问题。  
- **谨慎启用 `forward_traceparent_to_llm_provider: true`**：防止高并发场景下跨请求跨度泄漏（参见 [问题 #40124](https://github.com/BerriAI/litellm/issues/40124)）。  
- **使用 Vertex Gemini 图像模型时监控内存使用情况** —— 根据需要合理分配资源。  
- **验证特定提供方的输入参数**（如 RunwayML 比例、MiniMax 认证）—— 错误信息现在更清晰可见。  
- **充分利用新的 Soniox 与 MCP 资源功能**，构建实时语音代理，并通过网关托管链接安全共享可执行代理输出。  

> 💡 *技巧提示*：使用 `cosign verify` 验证发布版本：  
> ```bash
> cosign verify \
>   --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
>   --certificate-oidc-issuer https://token.actions.githubusercontent.com \
>   ghcr.io/berriai/litellm:v1.112.3
> ```

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

### **Unsloth Digest — 2026-12-08**

#### **1. 今日亮点**  
Unsloth v0.1.930-beta 为 Qwen4 带来重大升级，支持完整的 GGUF 训练与 LoRA 导出，并在 Mac 上实现 2 倍加速推理。新版本引入了 INT8 基础模型以加速微调，并新增导入/导出 UI，简化模型工作流管理。

#### **2. 发布与破坏性变更**  
- **v0.1.930-beta**：今日发布，核心更新来自 llama.cpp（b13042-mix-4eb7550），新增 Qwen4 GGUF 训练支持并优化了 Mac 性能。  
  🔗 [发布说明](https://github.com/unslothai/unsloth/releases/tag/v0.1.930-beta)  
- **破坏性变更**：更新的 `llama.cpp` 运行时可能导致 GPU 利用率下降（如 #21945 报告的 CUDA 3090 问题）。用户升级前请验证兼容性。

#### **3. 新模型与硬件支持**  
- ✅ **Qwen4 GGUF 训练**：通过 Unsloth 集成的 GGUF 引擎，现已支持完整训练流程。在 Qwen4 上训练的 LoRAs 可直接加载至其 GGUF 版本中运行于 `llama.cpp`。  
  🔗 [问题 #21790](https://github.com/unslothai/unsloth/issues/21790)  
- ✅ **INT8 基础模型**：全新 GGUF int8 基础模型可显著加快 LoRA 训练速度并降低内存占用。  
- ⚠️ **MLX 运行时**：仍不支持 macOS 上的 `qwen4_moe` 架构（`unsloth/Qwen4-35B-A3B-MLX-4bit`）。PR #21543 跟踪进展。  
  🔗 [功能请求 #21543](https://github.com/unslothai/unsloth/issues/21543)  
- 📌 **AMD ROCm / Vulkan**：持续关注 AMD GPU 支持；报告存在 gfx1201（Radeon AI PRO R9700）及统一内存 APU 的问题（#21520, #20563）。

#### **4. 性能与优化**  
- **Qwen4 推理速度**：在更新至 v0.1.930-beta 后，Mac 系统上最高提升至 **2 倍**。  
  🔗 [亮点：Qwen4 2 倍加速](https://github.com/unslothai/unsloth#highlights)  
- **LoRA 训练优化**：  
  - Muon 现已支持 AdamW 8-bit 学习率（较此前默认值提升 5 倍）。  
  - PR #22123 详细说明该变更，显著提升短周期微调的收敛速度。  
  🔗 [PR #22123](https://github.com/unslothai/unsloth/pull/22123)  
- **内核效率**：  
  - PR #22169 跳过打包的 W4A8/W6A8 层中不必要的 int8 解码，减少加载时间。  
  - PR #22176 实现 MoE 专家堆栈的融合单遍 NVFP4 伪量化，提升全量微调效率。  
  🔗 [PR #22169](https://github.com/unslothai/unsloth/pull/22169), [PR #22176](https://github.com/unslothai/unsloth/pull/22176)

#### **5. 稳定性与回归问题**  
| 问题 | 严重性 | 摘要 | 状态 |  
|------|----------|--------|--------|  
| [#22062](https://github.com/unslothai/unsloth/issues/22062) | 关键 | 在 16GB GPU 上使用 `--moe-cache-mib auto` 时，Qwen4-35B-A3B 输出乱码（`/////`）；上下文计算也错误，最多达 905k tokens。 | 开放 |  
| [#21520](https://github.com/unslothai/unsloth/issues/21520) | 关键 | 在 Radeon AI PRO R9700（gfx1201）上加载 Qwen4-35B-A3B GGUF 时卡死。gfx1151 上正常。 | 开放 |  
| [#21945](https://github.com/unslothai/unsloth/issues/21945) | 高 | Windows/CUDA：新版 `llama.cpp` 显示检测到 GPU 但无法使用，自动降级至 CPU。 | 开放 |  
| [#21397](https://github.com/unslothai/unsloth/issues/21397) | 中等 | Qwen4 无法在网页 UI 中启动。 | 开放 |  

> ⚠️ 多个回归问题与最近的 `llama.cpp` 更新（b13042）相关。若需稳定性，建议回退至 b13019。

#### **6. 对应用开发者的意义**  
- **微调流程**：利用新增的 GGUF 训练 + INT8 基础模型，显著降低训练延迟与内存消耗——非常适合边缘或本地部署场景。  
- **模型服务**：使用新版导入/导出 UI，轻松管理跨环境的 LoRA/GGUF 生命周期。  
- **硬件考量**：在 PR #21543 合并前，请避免在 MLX 上使用 `qwen4_moe`。AMD gfx1201 用户应持续关注 #21520 的修复进展。  
- **智能体工具链**：谨慎处理涉及推理（如 #21056）和定时任务（如 #22100）的工具调用，当前版本可能引发意外行为。  
- **未来规划**：关注如 #22177（终端命令白名单）和 #22161（Qwen-Image-2.1 自动 TP-2）等 PR，以增强智能体自主性与可扩展性。

👉 **推荐操作**：若在 AMD 平台或低显存环境下使用 Qwen4-35B-A3B，建议暂缓升级至 v0.1.930-beta。暂时使用 v0.1.929-beta 直至回归问题修复。

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*