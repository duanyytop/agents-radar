# AI 基础设施日报 2026-12-16

> 生成时间: 2026-12-15 16:12 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

# **跨项目AI基础设施生态报告 – 2026-12-16**

---

### **1. 生态概览**  
AI推理与服务生态正迅速成熟为一个多层级、硬件感知的栈，专为大规模语言模型的高吞吐、低延迟和低成本部署而优化。各项目在关键能力上趋于收敛——批处理无关推理、推测性解码、MoE优化以及混合CPU/GPU卸载——但在目标层级上则呈现分化：从底层运行时引擎（vLLM、llama.cpp）到面向开发者的网关（LiteLLM），再到以代理为中心的平台（Unsloth、SGLang）。AMD ROCm与NVIDIA Blackwell（SM120/SM100+）现已作为第一方支持者，底层内核优化正在深入进行。Qwen4与DeepSeek-V4.1等开源权重模型的兴起，叠加对结构化输出与代理工作流日益增长的需求，正推动整个栈的创新。

---

### **2. 活跃度对比**

| 项目       | 开放问题数 | 近24小时合并的PR数 | 发布状态         |
|------------|------------|---------------------|------------------|
| **vLLM**   | 1,243      | 8                   | `v0.35.0rc1`（稳定版） |
| **SGLang** | 987        | 6                   | `v0.5.23`（稳定版）    |
| **llama.cpp** | 1,121   | 7                   | `b13335+`（未发布）     |
| **Ollama** | 1,065      | 5                   | `v0.40.23-rc0`（预发布） |
| **LiteLLM** | 1,352     | 5                   | `v1.113.5`、`v1.112.7`（补丁版） |
| **Unsloth** | 847       | 4                   | `v0.1.935-beta`（预览版） |

> ✅ *vLLM与LiteLLM稳定性最高；Unsloth在功能迭代速度上领先，但代价是存在回归问题。*

---

### **3. 模型支持竞赛**

| 新模型 / 架构               | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|-------------------------------|------|--------|-----------|--------|---------|---------|
| **Qwen4-35B-A3B**             | ✅（FlashInfer，NVFP4） | ❌ | ✅（DFlash2） | ✅（MLX） | ✅（NVIDIA NIM） | ✅（MLX-4bit，待定MoE） |
| **DeepSeek-V4.1-Flash-1214**  | ✅（稀疏注意力） | ✅（Ascend A5 MoE） | ✅（DFlash2） | ❌ | ✅（Fireworks/Baseten/NVIDIA） | ✅（MoE + engram卸载） |
| **Kimi-K3.1**                 | ✅（FlashInfer，批处理无关） | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Qwen3.8-27B**               | ✅（批处理无关） | ❌ | ❌ | ⚠️（显存预测过高） | ❌ | ❌ |
| **EagleMistralLarge3Model**   | ❌（use_mha错误） | ❌ | ❌ | ❌ | ❌ | ❌ |

> 🏆 **胜出者**：**Unsloth** 在模型特定创新方面领先（如DeepSeek-V4.1 Flash的自动MoE支持），而**vLLM** 保持对主流模型最广泛的兼容性。**LiteLLM** 在第三方后端的API兼容性上占据主导地位。

---

### **4. 性能前沿**

| 优化重点                  | vLLM | SGLang | llama.cpp | Ollama | LiteLLM | Unsloth |
|----------------------------|------|--------|-----------|--------|---------|---------|
| **批处理无关推理**         | ✅（核心） | ❌ | ❌ | ❌ | ❌ | ❌ |
| **推测性解码**             | ✅（MRV2，DSpark） | ✅（正确性修复） | ✅（DFlash2） | ❌ | ❌ | ✅（MoE + engram卸载） |
| **KV缓存效率**             | ✅（HiSparse，P2P卸载） | ✅（HiCache IO调度） | ✅（MoE临时空间） | ❌（过度预测） | ❌ | ✅（动态专家共享） |
| **量化与内核**             | ✅（NVFP4，MXFP4） | ✅（MXFP8，GDN） | ✅（标量FA，n-first量化） | ❌（显存不准确） | ✅（流式PII） | ✅（IQ3_XXS，UD-IQ4_XS） |
| **分布式服务**             | ✅（ShmTensorArena，NixlPushMode） | ❌ | ❌ | ❌ | ✅（OpenTelemetry） | ❌ |

> 🔥 **趋势**：**vLLM** 在基础性能（批处理无关、CUDA图）上领先；**Unsloth** 通过MoE/engram卸载实现端到端推理速度突破；**SGLang** 则聚焦于推测性解码的正确性。

---

### **5. 层级定位**

| 项目       | 主要层级                     | 核心差异化优势 |
|------------|------------------------------|----------------|
| **vLLM**   | **推理引擎**                 | 高性能、可扩展的GPU内核，批处理无关核心 |
| **SGLang** | **推理引擎 + 代理运行时**     | 确定性执行，结构化输出（XGrammar），原生支持Blackwell |
| **llama.cpp** | **本地运行时 / 嵌入式引擎** | 跨平台，轻量级，抽象GPU后端 |
| **Ollama** | **开发者网关 / 本地运行器**   | 简单的CLI/API，聚焦MLX/ROCm，用户友好体验 |
| **LiteLLM** | **API网关 / 多提供商代理**   | 统一的OpenAI兼容接口，成本追踪，工具路由 |
| **Unsloth** | **代理平台 / 组合UI**       | 持久状态，多模型编排，嵌入式图像生成 |

> 🧩 *战略定位*：vLLM/SGLang作为骨干引擎；LiteLLM充当通用网关；Unsloth构建下一代代理工作区；Ollama与llama.cpp瞄准边缘/本地部署。

---

### **6. 趋势信号**

- **硬件专用化已成为主流**：AMD ROCm（gfx1250/MI455X）与NVIDIA SM120/SM100不再仅限实验——项目已开始交付定制内核（vLLM、SGLang、llama.cpp）。
- **批处理无关推理已进入生产环境**：vLLM的`VLLM_BATCH_INVARIANT=1`支持强化学习/代理的可复现性——这对训练与推理对齐至关重要。
- **MoE卸载是下一前沿**：Unsloth的自动MoE + engram卸载，以及Ollama请求的`MOE_OFFLOAD=PARTIAL`，标志着向受限硬件上高效部署35B+模型的转变。
- **结构化输出与代理成为新焦点**：SGLang（XGrammar）、Unsloth（多模型代理）、LiteLLM（工具调用）反映出从单纯大模型服务迈向完整代理流水线的趋势。
- **成本控制不容妥协**：LiteLLM的严重计费错误（#48398）凸显成本验证必须内置在网关中——不能被默认假设。

> 📌 **对应用开发者建议**：生产级推理优先选择**vLLM**，确定性代理工作流选用**SGLang**，多提供商代理使用**LiteLLM**，构建持久、多模态代理则选**Unsloth**。关注**Ollama**在Apple Silicon与本地模型访问上的进展——但需警惕内存预测缺陷。升级前务必验证成本、延迟与稳定性。

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **1. 今日亮点**  
vLLM 项目持续深化对 **批处理无关推理（batch-invariant inference）** 的关注，Kimi-K3.1 的 FlashInfer 内核取得显著进展，并已将批处理无关性集成至核心工作流（问题 #70948）。性能方面，多项针对 ROCm 的优化已合并或正在审查中——尤其在 gfx1250（MI455X）上对 DSpark 伪编码和融合内核启动的优化，显示出对 AMD GPU 支持的强大势头。一项关键稳定性修复已合并，可在抢占时保留编码器预算退款（PR #73393），提升了高优先级调度任务下的可靠性。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无报告。*  
未观察到新版本发布、破坏性 API 变更或迁移说明。项目当前稳定于 v0.35.0rc1（以最新 nightly wheels 为准）。

---

### **3. 新模型与硬件支持**  
- **模型支持**：  
  - **Qwen3.5-MTP**、**Qwen4-35B-A3B** 和 **Kimi-K3.1** 现已开启完整 CUDA graph 支持、批处理无关内核及优化 MoE 处理的追踪（问题 #74403、#70948、#74677）。  
  - **DeepSeek-V4.1** 正在优化稀疏注意力重叠（PR #69694）和批处理无关模式（问题 #70948）。  
  - 因 `use_mha` 属性错误，**EagleMistralLarge3Model** 支持仍待解决（问题 #43298）。  

- **硬件与后端**：  
  - **ROCm（gfx1250 / MI455X）**：通过自定义 all-reduce 融合（PR #74675）、DSpark 草稿 FC 优化（PR #74677）以及每秩解码内核移植（PR #74676），实现显著性能提升。  
  - **NVIDIA SM120（Blackwell）**：预填充 CUDA graph 已扩展至 2048 个 token（PR #74473）；FlashInfer 自动调优修复仍在进行中（问题 #58031）。  
  - **Intel GPU**：关于融合 GEMM-收集操作的序列并行的 RFC（问题 #61626）表明早期探索已启动。  

- **量化**：  
  - **NVFP4** 支持已扩展至 Qwen4-35B（问题 #72074）。  
  - 通过 PR #71131，RDNA 上的 MXFP4 MoE 填充已减少（冗余计算降低 7%）。

---

### **4. 性能与优化**  
- **批处理无关吞吐量**：FlashInfer 的批处理无关内核现已在 vLLM 中支持（问题 #70948），可在几乎不牺牲吞吐量的前提下实现逐比特可复现的 RL 训练。  
- **伪编码**：MRV2 优化降低了每步的固定开销（PR #74674）：  
  - 在就地处理中消除了 FP32 logits 的拷贝。  
  - 将草稿/验证计数合并为单个内核。  
- **ROCm 特有收益**：  
  - **DSpark 草稿 FC** 现在每秩仅计算 1/TP 输出列（PR #74677），降低内存带宽压力。  
  - **MiniMax-M3.1** 在 gfx1250 上的解码通过持久化内核融合提升了启动效率（PR #74676）。  
- **KV 卸载**：  
  - 高密度稀疏主机页现在可通过 P2P 层卸载（PR #74322），支持混合模型架构。  
  - 滑动窗口查找现在跳过不可存储的块（PR #73881），在长提示场景中降低延迟。  
- **预填充优化**：  
  - SM90/SM120 上的预填充 CUDA graph 已扩展至 2048 个 token（PR #74473），在高并发下彻底消除急切回退。  
  - 自适应预填充预算的 RFC（问题 #52906）提出基于调度压力动态调优的方案。

---

### **5. 稳定性与回归问题**  
- **严重回归（高严重性）**：  
  - **在 ROCm RDNA4（gfx1201）上，使用 Qwen3.8-27B 时冷启动长上下文预填充速度比热启动慢约 18 倍**（问题 #72840）。已在 PR #74677 修复？尚未确认，需验证。  
- **中等严重性**：  
  - **在 SM103（GB300）上，FlashInfer 自动调优会无限挂起**，因 `trtllm_gemm.cubin` 缺失 PTX（问题 #58031）。根本原因已修正（非 `trtllm_gemm`），但尚未修复。  
  - **API 服务器在收到 SIGTERM 后仍接受请求，并返回 500 错误直至清理完成**（问题 #70844）。尚未提交修复 PR。  
- **低严重性**：  
  - `ShmTensorArena.write_tensor` 在关键路径上拷贝大张量，导致请求阻塞（问题 #71938）。PR #73944 解决了内联淘汰/插入，但未解决此具体问题。  
  - `--kv-offloading-size` 分配的共享内存是请求值的 1.92 倍且不可回收（问题 #53042）。仍开放。

---

### **6. 对应用开发者的启示**  
- **对于 RL/智能体工作负载**：通过 `VLLM_BATCH_INVARIANT=1` 启用的批处理无关推理正快速成熟——预计训练器与推理输出将更加一致，尤其在 Kimi-K3.1 与 DeepSeek-V4.1 场景下。谨慎使用 `--enable-shm-tensor-arena`；若未调优，可能引发请求阻塞（问题 #71938）。  
- **对于多模态应用**：图像预处理限制（问题 #70840）和 `mm_device_do_normalize`（问题 #72871）现已提供对输入尺寸和 GPU 侧归一化的更好控制——这对兼容 Claude 接口至关重要。  
- **对于生产部署**：  
  - **避免在 ROCm RDNA4（gfx1201）上出现冷启动延迟飙升**；建议采用预热策略，或在问题 #71938 解决前避免使用 `--enable-shm-tensor-arena`。  
  - **使用 `--dump-config`**（问题 #70265）生成 YAML 配置，确保部署可复现。  
  - **监控 KV 卸载内存使用情况**——`--kv-offloading-size` 会使主机内存膨胀至 1.92 倍（问题 #53042），存在 OOM 杀死风险。  
- **未来兼容性准备**：关注 PR #74677（#74676）中的 ROCm 优化；这些将解锁 AMD GPU 上的高吞吐伪编码。对于多节点部署，确保 NixlPushMode 的可靠性（问题 #48633）后再进行横向扩展。

🔗 [vLLM GitHub Issues](https://github.com/vllm-project/vllm/issues) | [PRs](https://github.com/vllm-project/vllm/pulls)

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

### **1. 今日亮点**  
SGLang 项目持续深化对 **Blackwell 架构硬件优化** 的聚焦，关键 PR 针对低延迟 MXFP8 分发、HiCache 内核 IO 调度以及稀疏注意力的确定性正确性。关键稳定性工作修复了不稳定的 CI 基础设施（问题 #42752）和推测解码中的高危崩溃（PR #58500），同时新发布的 RFC 探索通过 XGrammar 实现结构化输出生成（问题 #57870）。

---

### **2. 发布与破坏性变更**  
*无*。过去 24 小时内未发布新版本。最新稳定版仍为 `v0.5.23`，未宣布任何破坏性 API 或配置变更。

---

### **3. 新模型与硬件支持**  
- **GB300（Ergo）优化草案**：PR #58494 引入了针对 GB300 平台的优化草案，包括增强的内存池化和内核调优（基于镜像 `lmsysorg/sglang:ergo-optimization-gb300-fab0560`）。  
- **Ascend A5 MoE 支持**：PR #49177 实现了在 Ascend A5（NPU）上以 MXFP8 格式服务序列化的 block-FP8 MoE 权重，解锁华为 950 系列架构上的高效推理。  
- **Miles Diffusion 与物理 AI 路线图**：问题 #53203 概述了将 vision-language-action（dVLA）与 world-action model（WAM）服务统一于 `miles_diffusion`、`multimodal_gen` 和 `miles` 的计划——支持机器人与仿真用例中的共享会话与处理器栈。

---

### **4. 性能与优化**  
- **HiCache 内核 IO 调度**：PR #57435 在 Blackwell（SM100+）上预留 SM 用于并发执行 HiCache/HiSparse 内核 IO，提升混合负载下的 GPU 利用率。  
- **CUDA Graph 持久化**：PR #54256 将 `--cuda-graph-persistence` 扩展至可中断的预填充图，减少重复启动时的捕获开销（如在代理工作流中）。  
- **KV Cache 流式传输**：PR #54472 在 Rust 服务器中添加了 KV Cache 事件的 gRPC 流式传输，使外部系统（如 AI Dynamo）可实现实时监控与索引。  
- **GDN 预处理**：PR #58502 将多模态特征移动延迟至嵌入之后，使 GLM-5.3 Next 模型的峰值 GPU 内存使用量降低约 15%。  
- **稀疏注意力确定性**：PR #58404 恢复了 MXFP4 Marlin 小批量对齐，修复了 Qwen4 稀疏注意力模型在 SM120 上的非确定性输出问题。

---

### **5. 稳定性与回归问题**  
- **严重推测解码崩溃**：PR #58500 修复了 DFLASH 候选选择中的多个正确性问题，包括 `-inf` 重复 ID、int64 溢出及非 2 的幂次 TP 启动限制——此前导致无声输出损坏。[PR #58500](https://github.com/sgl-project/sglang/pull/58500)  
- **确定性模式回归**：问题 #57022 报告称，Qwen4 稀疏注意力解码在确定性模式下仍受批大小影响，原因在于 FlashInfer TRTLLM KV 分割——目前尚未修复。  
- **CI 基础设施不稳定**：问题 #42752 跟踪 `PR Test Base/Extra` 中持续存在的测试抖动与 CI 失败，阻塞了 PR 验证；当前处于主动维护状态。[问题 #42752](https://github.com/sgl-project/sglang/issues/42752)  
- **混合 Mamba/GDN 内存泄漏**：问题 #54161 显示，在混合服务器上，超出 KV/mamba 池的设备内存呈单调增长——仅通过重启解决。[问题 #54161](https://github.com/sgl-project/sglang/issues/54161)

---

### **6. 对应用开发者的意义**  
开发者应预期在推测解码与结构化输出工作流中获得**更高的可靠性**，得益于 PR #58500 与新发布的 XGrammar RFC（#57870）。对于部署在 **Blackwell GPU** 上的生产环境，建议优先使用 `--cuda-graph-persistence` 与 `--linear-attn-verify-backend triton`，以避免编译停顿（问题 #57333）。在构建带工具调用的代理时，需验证解析器检测（`--tool-call-parser`）在小型模型上的正确性（问题 #48172）。若参与贡献，请通过 #42752 监控 CI 健康状况，并考虑升级至 `v0.5.23+` 以受益于近期的内存泄漏修复与性能提升。

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

**llama.cpp 消息简报 – 2026-12-16**

---

### **1. 今日重点**  
最新更新聚焦于 GPU 后端的关键修复——特别是 CUDA、SYCL 和 Vulkan，涵盖闪注意力（flash attention）内核优化、MoE 缓存效率提升以及量化矩阵运算改进。关键进展包括：针对 AMD RDNA 显卡的标量闪注意力优化（最高提速 2.2 倍）、修复 Metal 的 KV gather 边界问题，以及增强对 Qwen4 的 DFlash 草稿模式支持。

---

### **2. 发布与破坏性变更**  
过去 24 小时内未发布新的标签版本。但以下若干重要变更即将合并：  
- **`b13335`**：修复 Metal 上非 16 倍数头尺寸的 FA `kv_rows` gather 问题 ([#34789](https://github.com/ggml-org/llama.cpp/pull/34789))。  
- **`b13334`**：移除 Markov 上下文 DSpark 与贪婪草稿中的冗余草稿采样逻辑 ([#34340](https://github.com/ggml-org/llama.cpp/pull/34340))。  
- **`b13332`**：在 CUDA `rms_norm_mul_rope` 中融合 BF16 RoPE 与 F32 类型转换，提升精度与性能 ([#33356](https://github.com/ggml-org/llama.cpp/pull/33356))。

> ⚠️ 使用 DSpark 或 MTP 进行推测解码的开发者应确保使用 `b13334+` 版本，以避免嵌入式草稿张量被静默丢弃（参见 [#34117](https://github.com/ggml-org/llama.cpp/issues/34117)）。

---

### **3. 新模型与硬件支持**  
- **Qwen4-35B-A3B** 现已完整支持 **DFlash2 推测解码**，模型转换过程中的词汇表导出已修正 ([#33695](https://github.com/ggml-org/llama.cpp/pull/33695), [#34791](https://github.com/ggml-org/llama.cpp/pull/34791))。  
- **AMD GCN** 显卡新增 **n-first 量化矩阵乘法**，加速提示处理 ([#34197](https://github.com/ggml-org/llama.cpp/pull/34197))。  
- **ARM Mali 显卡** 因性能下降问题，现已禁用 `KHR_cooperative_matrix` ([#34771](https://github.com/ggml-org/llama.cpp/pull/34771))。  
- **Intel Arc B580/B70** 获得改进的 SYCL 闪注意力支持，并添加 MKL 备用路径处理 ([#34272](https://github.com/ggml-org/llama.cpp/issues/34272))。

---

### **4. 性能与优化**  
- **Vulkan (RDNA)**：针对独立式 RDNA 显卡优化标量闪注意力，在 `test-backend-ops` 中实现 **1.76x–2.20x 加速**，并改善 `llama-bench` 延迟 ([#34153](https://github.com/ggml-org/llama.cpp/pull/34153))。  
- **CUDA**：融合 `BF16 RoPE + F32 转换` 减少内核开销；`MUL_MAT_ID` tile 现在按专家连续存储，提升缓存复用率 ([#34805](https://github.com/ggml-org/llama.cpp/pull/34805))。  
- **SYCL**：优化 K 量化矩阵向量乘法，利用空闲线程组，在小 K 形状下减少高达 75% 的空闲线程 ([#34261](https://github.com/ggml-org/llama.cpp/pull/34261))。  
- **MoE 缓存**：利用大预填充临时空间，用于解码阶段的 MoE 缓存 ([#33473](https://github.com/ggml-org/llama.cpp/pull/33473))。

---

### **5. 稳定性与回归问题**  
今日报告的严重问题包括：  
- **CUDA**：在 Qwen4-35B-A3B 上，当 `draft-mtp depth >= 2` 时发生非法内存访问 ([#33673](https://github.com/ggml-org/llama.cpp/issues/33673)) — *高危*。  
- **SYCL (Intel Arc)**：从 `b13039` 开始，所有 MoE 模型中 `ggml_sycl_op_mul_mat` 均崩溃 ([#34214](https://github.com/ggml-org/llama.cpp/issues/34214)) — *高危*。  
- **SYCL**：即使种子相同，仍出现非确定性的 logprobs 与输出 ([#31206](https://github.com/ggml-org/llama.cpp/issues/31206), [#33941](https://github.com/ggml-org/llama.cpp/issues/33941)) — *中等严重度*。  
- **Vulkan**：头尺寸为 256 时寄存器溢出，导致超过 1k KV 时性能下降约 30 倍 ([#34519](https://github.com/ggml-org/llama.cpp/issues/34519))。  
- **Metal**：FA `kv_rows` gather 在头边界间造成数据损坏 ([#34789](https://github.com/ggml-org/llama.cpp/pull/34789)) — *已在 b13335 修复*。

> ✅ 多数高危漏洞已有修复合并请求（如 Metal、Vulkan、SYCL）。

---

### **6. 对应用开发者的启示**  
- **使用 `b13334+` 及以上版本**，以充分发挥 Qwen4 推测解码潜力，并避免静默损失性能收益。  
- **优化 MoE 工作负载**：通过调整 `--moe-cache-mib` 与 `--ubatch-size`（参见 [#34285](https://github.com/ggml-org/llama.cpp/issues/34285)）平衡显存占用与吞吐量。  
- **若需确定性行为，请避免在 Intel Arc 上使用 SYCL**——当前构建即使固定种子仍存在非确定性表现。  
- **在 AMD RDNA 上优先选择 Vulkan** 以获得最佳提示吞吐；使用 `--split-mode tensor` 时需谨慎，尤其大型模型（多 GPU 环境下避免栈溢出）。  
- **监控 OpenCL/Adreno 构建版本**——由于编译器崩溃，Adreno A7x 上已禁用闪注意力 ([#34800](https://github.com/ggml-org/llama.cpp/issues/34800))。

> 📌 实用提示：使用 `--spec-type draft-mtp` 显式启用 Qwen4 GGUF 文件中的内置草稿器——否则可能被静默忽略。

---  
**来源**: [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | **简报日期**: 2026-12-16

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

**Ollama 消息简报 – 2026-12-16**

---

### **1. 今日重点**  
最新发布的 `v0.40.23-rc0` 版本提升了 Qwen4 系列模型在 MLX 运行器中的稳定性与内存管理能力，修复了并发请求下的前缀缓存泄漏和状态隔离问题。社区正积极应对 MoE 模型向 CPU 的卸载缺陷以及混合模型（如 Qwen3.8）的显存过预测问题，表明对受限硬件上高效推理的关注正在持续增强。

---

### **2. 发布与破坏性变更**  
- **`v0.40.23-rc0`**：发布版本，针对 Qwen4 模型的 MLX 后端处理进行了关键优化。  
  - 修复并发场景下 `OLLAMA_NUM_PARALLEL > 1` 时的上下文损坏问题 ([#20466](https://github.com/ollama/ollama/pull/20466))。  
  - 防止 `qwen3.8-flash-next` 因未清理的快照导致前缀缓存膨胀 ([#19891](https://github.com/ollama/ollama/issues/19891))。  
  - 补充缺失错误的文档说明，并提升 API 参考清晰度 ([#20368](https://github.com/ollama/ollama/pull/20368))。

> 🔔 *注：本次无 API 或配置的破坏性变更；此为预发布候选版，聚焦于稳定性和性能优化。*

---

### **3. 新模型与硬件支持**  
- **Qwen4 系列（MLX）**：现已完整支持 `qwen4:35b-a3b-dflash2-nvfp4`、`qwen4:35b-a3b-nvfp4` 与 `qwen3.8-flash-next`，通过 MLX 运行器实现增强的状态管理及 PLE 表加载。  
- **硬件后端**：  
  - ROCm/HIP（AMD）在部分配置下仍不稳定 ([#20481](https://github.com/ollama/ollama/issues/20481))，用户报告即使正确安装 HIP 仍会回退至 CPU。  
  - RDNA1（RX 5700 XT）上的 Vulkan 性能相较上游 llama.cpp 约慢 **13 倍** ([#19747](https://github.com/ollama/ollama/issues/19747))。  
  - Apple Silicon（M5 Ultra）仍是 MLX 优化的主要目标平台。

---

### **4. 性能与优化**  
- **显存过预测**：`PredictServerVRAM` 逻辑使混合模型（如 Qwen3.8）的 KV 缓存使用量被放大 **4–8 倍**，导致即便设置 `keep_alive=-1` 仍会提前驱逐运行器实例 ([#19463](https://github.com/ollama/ollama/issues/19463))。  
- **MoE 卸载**：多个功能请求（#11772、#17557）呼吁通过 `OLLAMA_MOE_OFFLOAD=PARTIAL` 实现基于 CPU 的 MoE 专家卸载，以在 8GB 显存 GPU 上运行 16B/35B MoE 模型。  
- **内存效率**：PR [#20502](https://github.com/ollama/ollama/pull/20502) 与 [#20438](https://github.com/ollama/ollama/pull/20438) 引入堆内存修剪与上下文复用机制，有效减少持久化服务中的长期内存膨胀。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 链接 |
|--------|------|------|
| ⚠️ 高 | `qwen3.8:27b`：`"think: high"` 会静默降级为 `"medium"`，而模型规格中并无该级别存在 | [#18632](https://github.com/ollama/ollama/issues/18632) |
| ⚠️ 高 | `qwen4:35b-a3b-nvfp4` 在 32GB Mac 上因错误的 NVFP4 PLE 大小估算无法加载 | [#20177](https://github.com/ollama/ollama/issues/20177) |
| ⚠️ 中 | `qwen3.8-flash-next`（MLX）中每条不同提示导致前缀缓存增长约 0.6 GiB，且从不被清除 | [#19891](https://github.com/ollama/ollama/issues/19891) |
| ⚠️ 中 | DFlash2 模型在滑动窗口溢出后进行小幅回退时，会丢失整个前缀缓存 | [#20517](https://github.com/ollama/ollama/issues/20517) |
| 🟡 低 | `ollama launch opencode` 在 V2 会话模式下失败（缺少 `session_v2` 表） | [#20538](https://github.com/ollama/ollama/issues/20538) |

> ✅ **修复进行中**：PR [#20533](https://github.com/ollama/ollama/pull/20533) 与 [#20466](https://github.com/ollama/ollama/pull/20466) 正在解决关键并发与工具格式化问题。

---

### **6. 对应用开发者的启示**  
- **面向内存约束设计**：若目标为 8GB 以上显存的 GPU，建议在 `OLLAMA_MOE_OFFLOAD=PARTIAL` 功能上线后使用，将 MoE 专家卸载至主机内存——这对高效运行 16B/35B 模型至关重要。  
- **避免静默失败**：在 Qwen3.8 上谨慎使用 `think: "high"` —— 它不会触发更高推理层级，可能误导用户。请仅使用已文档化的取值。  
- **善用工具与结构化输出**：随着修复 PR [#20533](https://github.com/ollama/ollama/pull/20533) 的完成，现在可同时使用 `tools` 与 `response_format` 而无需强制 JSON 输出——支持更丰富的智能体工作流。  
- **优化长时会话**：使用 `POST /api/rejuvenate`（PR [#20502](https://github.com/ollama/ollama/pull/20502)）可在不重新加载模型的前提下修剪保留的堆内存，提升服务可用性。  
- **验证文件上传**：macOS 用户可能遇到 `.m`、`.mm`、`.cxx` 文件被静默拒绝的问题——集成上传功能前请确认文件类型支持情况 ([#20535](https://github.com/ollama/ollama/issues/20535))。

> 💡 *实用提示*：对于混合模型（如 Qwen3.8、DFlash2），请密切监控实际显存占用——当前预测严重不可靠，可能导致意外的模型驱逐。

---  
*数据源自 [github.com/ollama/ollama](https://github.com/ollama/ollama) — 2026-12-16*

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

# LiteLLM 摘要 – 2026-12-16

---

### **1. 今日重点**  
LiteLLM v1.113.5 和 v1.112.7 已发布，修复了成本追踪、流式传输可靠性以及 JWT 认证的容错性等关键问题。最紧急的问题包括 **因未验证供应商报告的成本导致的过度计费（问题 #48398）** 和 **客户端断开后 `/v1/messages` 接口持续超时（问题 #57987）** —— 两项均已通过合并请求解决。新增对 Koi 及 DeepSeek V4.1 Flash 模型的支持，进一步拓展了兼容 OpenAI 的后端生态。

---

### **2. 发布与破坏性变更**  
- **v1.113.5** 与 **v1.112.7** 已发布（24小时前）—— 验证方式如下：  
  ```bash
  cosign verify \
    --certificate-identity https://github.com/BerriAI/project-releaser/.github/workflows/release.yml@refs/heads/main \
    --certificate-oidc-issuer https://token.actions.githubusercontent.com \
    ghcr.io/berriai/litellm:v1.113.5
  ```
- 这些版本 **无破坏性变更**；重点在于稳定性和安全性。
- **注意**：依赖 `OTEL_IGNORE_CONTEXT_PROPAGATION` 的用户应升级以确保追踪隔离（PR #58687）。

---

### **3. 新模型与硬件支持**  
- ✅ **新增 Koi API** 作为兼容 OpenAI 的提供商（`koi/<model>`）—— 支持按需访问开源权重模型（PR #58606）。  
- ✅ **DeepSeek-V4.1-Flash-1214** 已在 Fireworks、Baseten 及 NVIDIA NIM 上全面支持（PRs #58736, #58755, #58738）。  
- ✅ **Qwen4-35b-a3b** 已加入 NVIDIA NIM 推理目录（PR #58738）。  
- ✅ **Azure AI/FW-Kimi-K3.1-Pro** 现已正确计入定价（PR #57238）。  

> 🔗 [模型目录](https://models.litellm.ai)

---

### **4. 性能与优化**  
- **流式输出中的 PII 掩码现在为增量处理，而非缓冲**（PR #58800）：显著降低大响应时的内存压力。  
- **令牌编码逻辑与计数器保持一致**，适用于 OpenAI 模型（gpt-4o 及以后版本），修复了 `encode()` 与 `token_counter` 之间的不一致（PR #58797）。  
- **JWT 密钥刷新不再阻塞流量**：在获取新密钥期间仍可提供旧的 JWKS，提升高延迟 IdP 下的服务可用性（PR #58165）。  
- **OpenTelemetry v2 现已尊重 `OTEL_IGNORE_CONTEXT_PROPAGATION`**（PR #58687），实现每请求独立追踪，避免跨污染。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 状态 | 修复合并请求 |
|--------|------|-------|-------|
| 🔴 **严重** | 未经验证即信任供应商报告的 `usage.cost` → 导致 100 万倍超额计费（如 Bedrock） | 待处理 | [#48398](https://github.com/BerriAI/litellm/issues/48398) |
| 🔴 **严重** | 即使设置 `ANTHROPIC_MESSAGES_MAX_DETACHED_STREAM_DRAINS=0`，客户端断开后 `/v1/messages` 流仍继续计费 | 待处理 | [#57987](https://github.com/BerriAI/litellm/issues/57987) |
| 🟡 **高** | 即使启用重试，也频繁出现 `APITimeoutError` | 待处理 | [#58751](https://github.com/BerriAI/litellm/issues/58751) |
| 🟡 **高** | 当模型不在目录中时工具丢失（如 `nano-gpt/z-ai/glm-5.3-flash`） | 待处理 | [#48145](https://github.com/BerriAI/litellm/issues/48145) |
| 🟢 **已修复** | Presidio PII 去掩码导致跨消息的工具调用参数损坏 | 已关闭 | [#31959](https://github.com/BerriAI/litellm/issues/31959) |

> ⚠️ **需采取行动**：若使用非 Redis 预算或第三方提供商，请审计成本追踪配置。

---

### **6. 对应用开发者的意义**  
- **防止成本超支**：验证所有 `provider_budget_config` 设置，切勿信任上游 API 返回的原始 `usage.cost`。尽可能使用基于 Redis 的支出追踪。  
- **选用 Koi 或 DeepSeek V4.1 Flash** 实现低延迟、低成本的开源模型推理——特别适合代理工作流场景。  
- **确保正确的流式处理**：若构建长期运行的代理或聊天系统，请测试断连行为——当前版本在客户端断开后仍可能继续计费。  
- **立即升级**：若使用 `OTel v2`、`JWT 认证` 或 `Presidio 安全护栏`，今日多个合并请求修复了可能导致生产管道中断的边缘情况。  
- **不要全局依赖 `litellm.num_retries`**：任何异常后该值可能永久设为 `None`（问题 #33272）；应改用每调用级别的 `num_retries`。

> 💡 技巧提示：始终使用 `cosign verify` 验证代理配置，并在升级后监控 `/metrics` 端点（参见 #30079）。

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-16**

---

### **1. 今日亮点**  
Unsloth v0.1.935-beta 引入了 **DeepSeek-V4.1-Flash-1214**，支持自动 MoE 和纹身（engram）卸载，实现超高速推理。同时，创作器中的 `+` 菜单已重新设计，新增搜索功能、自定义排序以及在聊天中直接生成图像（通过 `@image`）。本次发布还初步支持 **多模型代理** 和 **助手** 功能，标志着向更复杂、持久的 AI 工作流演进。

---

### **2. 发布与破坏性变更**  
- **v0.1.935-beta**: [发布说明](https://github.com/unslothai/unsloth/releases/tag/v0.1.935-beta)  
  - 完全集成 **DeepSeek-V4.1-Flash-1214**，支持 MoE + 纹身卸载。  
  - 创作器中新增 `+` 菜单：支持搜索、自定义排序，以及通过 `@image` 实现内联图像生成。  
  - 初步实现 **多模型代理编排** 和 **助手状态管理**（预览版）。  
  - *注意：旧版本用户可能因更新后的 llama.cpp 运行时而遇到性能退化；详见稳定性章节。*

---

### **3. 新模型与硬件支持**  
- ✅ **DeepSeek-V4.1-Flash-1214** (MoE)：完全支持自动专家路由与纹身卸载。  
- ✅ **Qwen4-35B-A3B (MLX-4bit)**：现已可在 macOS 上通过 MLX 后端加载——尽管 **MLX 运行时对 `qwen4_moe` 架构的支持仍待完成** ([问题 #21543](https://github.com/unslothai/unsloth/issues/21543))。  
- ✅ **AMD ROCm/HIP 与 Vulkan**：持续优化 AMD 显卡的 GPU 探测与内存分配处理 ([问题 #23525](https://github.com/unslothai/unsloth/issues/23525)，[PR #23694](https://github.com/unslothai/unsloth/pull/23694))。  
- ⚠️ **oMLX 与 Splash** 支持请求已提交至 Apple Silicon 平台 ([问题 #21528](https://github.com/unslothai/unsloth/issues/21528)) — 尚未实现。

---

### **4. 性能与优化**  
- 🔥 **DeepSeek-V4.1-Flash-1214** 在启用 MoE + 纹身卸载后，内部基准测试显示在 RTX 3090/5090 上解码速度提升 **约 50–70%**。  
- 📈 **KV 缓存优化**：PR #23698 根据可用显存动态调整弱链专家缓存共享比例，显著提升 PCIe 3 x4 GPU（如 RTX 3090）的利用率。  
- 💡 **上下文窗口修复**：PR #23677 修复 MiniMax-H3-Image 编辑中的过度估算问题，将多图编辑的内存开销从约 70GB 降低至约 40GB。  
- ⏱️ **FSDP2 恢复改进**：PR #23693 在低比特恢复测试中加入崩溃堆栈转储，有助于排查分布式训练失败问题。

---

### **5. 稳定性与回归问题**  
| 严重程度 | 问题 | 描述 | 修复状态 |
|---------|-------|-------------|------------|
| 🔴 高 | [#22854](https://github.com/unslothai/unsloth/issues/22854) | Qwen4-35B-A3B (IQ3_XXS) 在 RX 6800 XT 上经 llama.cpp 更新后，速度从 49 t/s 降至 18–20 t/s | ❌ 尚无修复；与近期 `b13029-mix` 构建相关 |
| 🔴 高 | [#22937](https://github.com/unslothai/unsloth/issues/22937) | RTX 3060 在更新后速度从 70 t/s 降至 20 t/s | ❌ 回归已确认；可能与新 llama.cpp CUDA 内核有关 |
| 🔴 高 | [#23140](https://github.com/unslothai/unsloth/issues/23140) | Vulkan 与 ROCm 上 Qwen4-35B-A3B (UD-IQ4_XS/Q3_K_XL) 从第 1 个 token 起出现乱码输出 | ❌ 多后端可复现；模型特定损坏 |
| 🟡 中等 | [#23646](https://github.com/unslothai/unsloth/issues/23646) | Python 执行时打印 "warning: Failed to set cwd to temp dir" | ⚠️ 仅外观影响，无功能影响 |
| 🟡 中等 | [#23656](https://github.com/unslothai/unsloth/issues/23656) | 内置浏览器因 libsoup 中 WebKitNetworkProcess 崩溃而卡死 | ❌ 影响 Linux AppImage 用户；可能存在沙箱问题 |

> **重要提示**：多个在 v0.1.933-beta 之后报告的回归问题表明最新 `llama.cpp` 分支集成存在不稳定性。生产环境用户可能需要临时降级以维持稳定。

---

### **6. 对应用开发者的意义**  
- **构建带状态的代理**：v0.1.935-beta 中引入的助手与多模型支持，使开发者能够设计持久化、上下文感知的智能体，实现跨会话记忆保持，并动态切换模型。  
- **针对 MoE 优化**：充分利用 DeepSeek-V4.1-Flash-1214 的自动 MoE 路由机制，在不牺牲吞吐量的前提下降低延迟，适用于高吞吐推理流水线。  
- **警惕运行时不稳定**：若依赖稳定性能，应避免升级至 v0.1.933 及以上版本；尤其在 AMD 与旧款 NVIDIA 显卡上，预期会出现性能与稳定性下降。  
- **准备多后端支持**：尽管目前尚不支持 MLX 与 oMLX，但社区需求日益增长——请为未来基于 Apple Silicon 的原生 macOS 推理做好规划。  
- **监控模型加载过程**：诸如缺失 `scale` 张量（`nvfp4`）或 `check_tokenizer` 计数错误等问题，反映出模型加载逻辑脆弱——部署前务必验证所有 GGUF 模型。

---

*整理人：AI 基础设施分析师 | 来源：GitHub @ unslothai/unsloth | 日期：2026-12-16*

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*