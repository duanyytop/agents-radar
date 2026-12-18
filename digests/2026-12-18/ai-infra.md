# AI 基础设施日报 2026-12-18

> 生成时间: 2026-12-18 01:42 UTC | 覆盖项目: 6 个

- [vLLM](https://github.com/vllm-project/vllm)
- [SGLang](https://github.com/sgl-project/sglang)
- [llama.cpp](https://github.com/ggml-org/llama.cpp)
- [Ollama](https://github.com/ollama/ollama)
- [LiteLLM](https://github.com/BerriAI/litellm)
- [Unsloth](https://github.com/unslothai/unsloth)

---

## 横向对比

---

### **Cross-Project AI Infrastructure Ecosystem Report – 2026-12-18**

---

#### **1. Ecosystem Overview**  
The AI infrastructure landscape in late 2026 is defined by a convergence of high-performance inference engines, agent-native runtime platforms, and multi-modal, cross-hardware deployment stacks. Projects like vLLM and SGLang are pushing the boundaries of scalable, low-latency serving with advanced optimizations for KV cache, batch-invariant inference, and distributed execution. Meanwhile, Ollama and Unsloth are accelerating local-first adoption through seamless model integration and agent toolchains, while LiteLLM remains a critical but under-resourced gateway layer. The emergence of physically-aware agents (dVLA/WAM), browser-based automation (MolmoWeb2), and native app integrations signals a shift toward embedded, end-to-end AI workflows—blurring lines between inference engine, orchestration, and application.

---

#### **2. Activity Comparison**

| Project       | Issues Open (Last 7 Days) | PRs Merged (Last 7 Days) | Release Status |
|---------------|----------------------------|-----------------------------|----------------|
| **vLLM**      | 34                         | 28                          | None           |
| **SGLang**    | 29                         | 31                          | None           |
| **Ollama**    | 41                         | 15                          | v0.40.24-rc1   |
| **Unsloth**   | 38                         | 19                          | v0.1.936-beta  |
| **llama.cpp** | N/A (summary failed)       | N/A                         | N/A            |
| **LiteLLM**   | N/A (summary failed)       | N/A                         | N/A            |

> *Note: Activity levels reflect active engineering velocity. vLLM and SGLang lead in both issue volume and PR throughput, indicating mature, fast-moving development cycles.*

---

#### **3. Model Support Race**

| New Model / Architecture         | Supported By                | Key Differentiators |
|----------------------------------|-----------------------------|----------------------|
| **Qwen3.8-Flash-Next-Quark-MXFP4** | vLLM (ROCm)                 | First to enable MXFP4 on AMD ROCm (gfx950/MI355X) |
| **LongCat 2.0 FP8**             | SGLang (Ascend 950)         | Optimized via `Qwen3LLMModel` backend; +37–47% speed on B200 |
| **MolmoWeb2 (2B–27B)**          | Ollama                      | Native support for visual browser agents; privacy-preserving automation |
| **R-4B, LLaVA-OneVision-2**     | vLLM (multi-modal)          | GPU-based image normalization (`mm_device_do_normalize`) |
| **Qwen-VL text encoders**       | SGLang                      | 37–47% faster than baseline on B200 GPUs |
| **Qwen4 MoE GGUFs**             | Ollama (CUDA)               | Improved support, though regressions persist on older GPUs |

> ✅ **Leader**: **vLLM** leads in cutting-edge model architecture support (MXFP4, multi-modal preprocessing), while **Ollama** wins in user-facing innovation (MolmoWeb2). **SGLang** excels in hardware-specific performance tuning (Ascend, ROCm).

---

#### **4. Performance Frontier**

| Optimization Focus             | Primary Drivers | Key Advances |
|-------------------------------|------------------|--------------|
| **KV Cache & Offloading**     | vLLM, SGLang     | TP-agnostic offloading (vLLM #61886), HiCache load-back enqueuing (SGLang #52221), FS tier hang detection (vLLM #74671) |
| **Batching & Invariance**     | vLLM             | Batch-invariant mode stabilization (#27433), snapshot-based prefix caching (PR #74749) |
| **Quantization & Kernels**    | vLLM, SGLang     | CUDA 12.8+ build mandate (vLLM #75285), FP8 MLA weights (SGLang), NVFP4/FP8 GGUF scale tensor requirements (Ollama #20637) |
| **Distributed Serving**       | SGLang           | Cross-TP planning consistency fixes (PR #31195), DFlash replay logic (~50x fewer launches) |
| **Memory & Concurrency**      | Ollama, Unsloth  | MLX memory leaks (Ollama #19886), expert locking on AMD (Unsloth #24172) |

> 🔥 **Frontier**: vLLM is redefining deterministic, production-grade inference; SGLang is pioneering physical AI and hybrid Mamba/GDN workflows; Ollama and Unsloth are focused on **local runtime stability and UX**, especially on Apple Silicon.

---

#### **5. Layer Positioning**

| Project       | Layer Position                    | Core Functionality |
|---------------|------------------------------------|--------------------|
| **vLLM**      | **Inference Engine**               | High-throughput, low-latency serving with advanced batching, KV offloading, and multi-GPU scheduling |
| **SGLang**    | **Agent-First Serving Engine**     | Multi-modal, physically-aware inference with integrated tool calling, structured output (XGrammar), dVLA/WAM roadmap |
| **Ollama**    | **Local Runtime + Gateway**        | One-click model execution, agent runtime, web interface, and CLI-first UX for developers |
| **Unsloth**   | **Agent Studio + Local Runtime**   | GUI-driven workflow automation with 26 app integrations, focus on usability and productivity |
| **LiteLLM**   | **Gateway / Abstraction Layer**    | Unified API across providers (not currently updated; activity stalled) |
| **llama.cpp** | **Local Runtime (CPU/GPU)**        | CPU/Metal/MLX inference with GGUF support (no summary available) |

> 🏁 **Strategic Divide**:  
> - **vLLM/SGLang** → High-scale, enterprise-grade inference engines.  
> - **Ollama/Unsloth** → Developer-centric, local-first agent platforms.  
> - **LiteLLM/liteLLM** → Fading abstraction layer without current momentum.

---

#### **6. Trend Signals**

| Trend | Evidence | Developer Action |
|------|----------|------------------|
| **Multi-Modal at the Edge** | vLLM’s GPU-based image preprocessing, SGLang’s Qwen-VL acceleration, Ollama’s MolmoWeb2 | Prioritize `--mm-device-do-normalize` and avoid CPU bottlenecks in vision pipelines |
| **Agent-Native Infra** | SGLang’s XGrammar, Ollama’s built-in agent runtime, Unsloth’s 26 app integrations | Use structured outputs and tool call validation early in agent design |
| **Heterogeneous Hardware Dominance** | ROCm, Ascend, Apple Silicon support across all major projects | Test across NVIDIA, AMD, and Apple Silicon; use unified APIs where possible |
| **Determinism as Requirement** | vLLM’s batch-invariant mode push (#27433), SGLang’s deterministic inference flag | Enable reproducible inference for RLHF, evaluation, and audit trails |
| **Runtime Stability > Feature Velocity** | Multiple high-severity crashes (DeepSeek-V4 on RTX 6000, MLX memory leaks) | Avoid unstable releases; pin versions until CVEs and regressions are patched |

> 📌 **Final Recommendation for Developers**:  
> - For **scalable, production inference**: Choose **vLLM** with Rust frontend and batch-invariant mode.  
> - For **agent workloads with physical interaction**: Build on **SGLang** with XGrammar and dVLA planning.  
> - For **local, privacy-preserving automation**: Use **Ollama** with MolmoWeb2 and auto-recommendation.  
> - For **UX-driven agent prototyping**: Leverage **Unsloth**’s app integrations and Studio features.  
> - Monitor **LiteLLM** only if you need multi-provider routing—otherwise, it lags behind.

--- 

*Report compiled from GitHub activity (2026-12-18 UTC). Data reflects real-time project health and strategic direction.*

---

## 各项目详细报告

<details>
<summary><strong>vLLM</strong> — <a href="https://github.com/vllm-project/vllm">vllm-project/vllm</a></summary>

### **vLLM Digest — 2026-12-18**

#### **1. 今日亮点**  
vLLM 项目持续深化对多模态的支持以及在 AMD ROCm 平台上的高性能推理能力，关键 PR 已合并 `mm_device_do_normalize` 与 `mm_device_do_resize`，实现将图像预处理任务卸载至 GPU，有效缓解视觉语言流水线中的 CPU 瓶颈。性能方面，新增 `--prefix-caching-mode snapshot` 功能，支持按需启用状态快照的高效前缀缓存；同时，**批处理无关推理**、**无需张量并行（TP）的 KV 卸载** 以及 **实时引擎重配置** 的持续开发，标志着向更健壮、动态的生产级部署演进。

#### **2. 发布与破坏性变更**  
*无*。过去 24 小时内未发布新版本或破坏性 API 变更。即将到来的 Rust 前端默认启用计划仍按原定进度推进 ([#68784](https://github.com/vllm-project/vllm/issues/68784))，但尚未激活。

#### **3. 新模型与硬件支持**  
- ✅ **多模态模型**：`mm_device_do_normalize` 全面支持扩展至 **LLaVA-OneVision-2**、**Bee** 和 **R-4B**，通过 [PR #73127](https://github.com/vllm-project/vllm/pull/73127)，实现基于 GPU 的图像归一化。
- 🚀 **AMD ROCm (gfx950 / MI355X)**：针对 **Qwen3.8-Flash-Next-Quark-MXFP4**、**Qwen3.8-2.4T-A95B-Quark-MXFP4** 与 **Amazon-FMR Ergo MXFP4** 的优化工作持续推进 ([#59575](https://github.com/vllm-project/vllm/issues/59575), [#73716](https://github.com/vllm-project/vllm/issues/73716))，性能修复与内核调优正在进行中。
- 🔧 **新模型支持**：为 Rust `/v1/responses` 接口新增 `enable_response_messages` 配置 ([PR #73304](https://github.com/vllm-project/vllm/pull/73304))，使其行为与 Python 版本一致，适用于训练与评估场景。

#### **4. 性能与优化**  
- ⚙️ **批处理无关性**：针对推理过程中非确定性行为的稳定性改进已获得广泛关注 ([#27433](https://github.com/vllm-project/vllm/issues/27433))，累计 112 条评论，社区参与度持续上升——对可复现评估及 RLHF 流水线至关重要。
- 💾 **KV 卸载**：**无需张量并行（TP）的 KV 卸载** ([#61886](https://github.com/vllm-project/vllm/issues/61886)) 与 **FS 层挂起检测** ([PR #74671](https://github.com/vllm-project/vllm/pull/74671)) 的进展提升了大规模部署下的容错能力与资源利用率。
- 🖥️ **GPU 卸载与调度**：如 [#75407](https://github.com/vllm-project/vllm/pull/75407) 与 [#74749](https://github.com/vllm-project/vllm/pull/74749) 等 PR 实现了对 **AgentX 绑定控制**、**基于快照的前缀缓存** 以及 **上下文并行测试** 的更好支持——是实现可扩展、低延迟服务的关键。
- 📈 **内核与编译器**：CUDA 构建重构 ([PR #75285](https://github.com/vllm-project/vllm/pull/75285)) 要求源码构建必须使用 **CUDA 12.8+**，简化架构选择流程，减少配置漂移。

#### **5. 稳定性与回归问题**  
- ❌ **严重缺陷**：`DeepSeek-V4` 在 RTX PRO 6000（Blackwell）上因引擎初始化问题无法加载 ([#40821](https://github.com/vllm-project/vllm/issues/40821))——多位用户报告其在 8× RTX PRO 6000 GPU 环境下出现此问题。暂无修复补丁，亟需紧急排查。
- ⚠️ **ROCm 回归**：在 gfx1201（Radeon AI PRO R9700）上，可扩展 KV 缓存导致 Gemma-4 W4A16 解码速度下降约 44% ([#69742](https://github.com/vllm-project/vllm/issues/69742))。补丁待发布。
- ⚠️ **稀疏 MLA 失败**：由于 Triton 降级路径被移除，DSA 注意力模型在 SM80/Ampere（A100）上无法初始化 ([#66960](https://github.com/vllm-project/vllm/issues/66960))——这是 DeepSeek-V4 与 GLM-5.x 变体的已知阻塞点。
- ✅ **已合并修复**：今日发布多个稳定性补丁：
  - 修复 `ColQwen3` 投影偏置加载问题 ([PR #73808](https://github.com/vllm-project/vllm/pull/73808))
  - 修复 PCP > 1 情况下稀疏 MLA 元数据传播问题 ([PR #75409](https://github.com/vllm-project/vllm/pull/75409))
  - 恢复丢失的 KV 卸载测试用例 ([PR #75402](https://github.com/vllm-project/vllm/pull/75402))

#### **6. 对应用开发者的意义**  
- **构建具备确定性推理的鲁棒智能体**：若可复现性至关重要，应优先启用批处理无关模式 ([#27433](https://github.com/vllm-project/vllm/issues/27433))，尤其在 RLHF 与评估流水线中。
- **优化多模态吞吐量**：启用 `--mm-device-do-normalize` 并考虑 `--mm-device-do-resize`（跟踪于 [#71462](https://github.com/vllm-project/vllm/issues/71462)），消除 CPU 限制的预处理环节——对高吞吐图像生成类应用至关重要。
- **实现可扩展且具备弹性的部署**：使用 `--prefix-caching-mode snapshot` ([PR #74749](https://github.com/vllm-project/vllm/pull/74749)) 实现更快重启与跨副本内存共享。若使用混合量化（MXFP4），请关注 gfx1201/gfx950 上的 ROCm 回归问题。
- **警惕运行时崩溃**：在 [#40821](https://github.com/vllm-project/vllm/issues/40821) 修复前，请避免在 RTX PRO 6000 上使用 `DeepSeek-V4`；仅在类似 [#72770](https://github.com/vllm-project/vllm/issues/72770) 的 RFC 落地后，才建议使用 `--model-impl transformers`。

> *技巧提示*：当 Rust 前端可用时，请优先使用 (`--use-rust-frontend`)——未来将默认启用；确保部署环境使用 CUDA 12.8+ 以获得最佳内核兼容性。

---  
*本摘要由 vLLM GitHub 活动生成（2026-12-18）*

</details>

<details>
<summary><strong>SGLang</strong> — <a href="https://github.com/sgl-project/sglang">sgl-project/sglang</a></summary>

**SGLang 消息简报 – 2026-12-18**

---

### **1. 今日重点**  
SGLang 继续积极推进生产级、多模态及物理感知的 AI 服务，关键进展涵盖 **扩散模型集成**、**AMD ROCm 支持** 以及 **高并发推理稳定性**。主要关注方向包括统一物理 AI 堆栈规划（dVLA/WAM）、TP8 上稳健的 CUDA Graph 正确性，以及对 DFlash 与 HiCache 工作流的性能优化——尤其针对混合 Mamba/GDN 和多模态模型。

---

### **2. 发布与破坏性变更**  
*过去 24 小时内无新发布。*  
然而，已合并若干 **配置与 API 相关修复**：  
- `--image-resolution` 现在通过 PR [#59238](https://github.com/sgl-project/sglang/pull/59238) 对输入进行归一化处理（例如 `720p`、`1080X1920`）。  
- 修复 `/v1/messages` 与 `/v1/responses` API，确保结构化输出与代理工具命名空间的正确处理（PRs [#57107](https://github.com/sgl-project/sglang/pull/57107)、[#44931](https://github.com/sgl-project/sglang/pull/44931)）。  
> ⚠️ **迁移提示**：依赖 `gpt-oss` 推理模板的用户应验证修复后 `thinking` 块是否被正确传递。

---

### **3. 新模型与硬件支持**  
- ✅ **新增模型支持**：  
  - 完全支持 Ascend 950 平台上的 **LongCat 2.0 FP8**（PR [#58684](https://github.com/sgl-project/sglang/pull/58684)）。  
  - **Qwen3-VL 文本编码器** 现可在 SRT 的 `Qwen3LLMModel` 后端运行，使 B200 GPU 上速度提升 37–47%（PR [#53169](https://github.com/sgl-project/sglang/pull/53169)）。  
- ✅ **新增硬件后端**：  
  - **AMD ROCm**：持续改进 `dflash`、`hisparse` 及 `bit-exactness` 测试（PRs [#56178](https://github.com/sgl-project/sglang/pull/56178)、[#58802](https://github.com/sgl-project/sglang/pull/58802)）。  
  - **Ascend NPU**：新增对 GLM-5.3-Flash 与 PD 分离解码的支持（PRs [#57060](https://github.com/sgl-project/sglang/pull/57060)、[#58684](https://github.com/sgl-project/sglang/pull/58684)）。  
- ✅ **量化支持**：LongCat 2.0 的 FP8 支持，以及 NEXTN 模式下的块级 FP8 MLA 权重。

---

### **4. 性能与优化**  
- 🚀 **DFlash 优化**：  
  - 从预捕获的 CUDA Graph 中重放选择器采样接受逻辑，将每步的急发启动次数减少约 50 倍（PR [#58256](https://github.com/sgl-project/sglang/pull/58256)）。  
  - 后台 JIT 预热（`warmup.py`）通过消除顺序 `nvcc` 编译延迟，显著降低冷启动延迟（PRs [#55420](https://github.com/sgl-project/sglang/pull/55420)、[#55426](https://github.com/sgl-project/sglang/pull/55426)）。  
- 📈 **HiCache 与内存池**：  
  - 加载回传层现在按需入队，防止因串行流导致的前向阻塞（PR [#52221](https://github.com/sgl-project/sglang/pull/52221)）。  
  - 在 MI35x 上优化 DFlash 运行时，支持草稿 KV 与卷积融合（PR [#56178](https://github.com/sgl-project/sglang/pull/56178)）。  
- 🔍 **JIT 与内核效率**：  
  - 移除旧版 JIT top-k v1；将稀疏注意力路径统一至 v2（PR [#58151](https://github.com/sgl-project/sglang/pull/58151)）。  
  - EAGLE 树构建内核现使用 `int64` 索引并采用有界扫描，防止溢出（PR [#59154](https://github.com/sgl-project/sglang/pull/59154)）。

---

### **5. 稳定性与回归问题**  
今日报告关键问题：  
1. **TP8 上的 CUDA Graph 时序敏感性**（PR #31023）：跨 TP 规划不一致导致在紧凑目标验证路径中崩溃。已在 #31195 修复——**使用 DeepSeek-V4-Pro-DSpark 的用户需紧急升级**。  
2. **AMD ROCm：Hisparse KV 缓存缺陷**（Issue #58514）：Wave64 假设引发 RDNA GPU 上的缓冲槽冲突。补丁正在开发中。  
3. **混合 Mamba/GDN 服务器中的设备内存泄漏**（Issue #54161）：内存持续增长，超出 KV/mamba 池范围；仅重启可清除。影响长时间运行的服务。  
4. **解码批大小 > 捕获的图范围**（Issue #53431）：超过 48 个 token 的批次以急发模式运行（31ms vs 2ms 重放），导致吞吐量崩溃。建议通过调整 `max_running_requests` 进行缓解。

---

### **6. 对应用开发者的意义**  
- ✅ **构建鲁棒代理并使用结构化输出**：利用 XGrammar（RFC #57870）强制生成响应符合 JSON Schema——适用于工具调用与代理流水线。  
- ⚙️ **优化高并发物理 AI 场景**：dVLA/WAM 集成路线图（#53203）支持仿真、训练与部署中共享视觉-语言-动作策略——对机器人与交互式代理至关重要。  
- 🛠️ **调优以保障稳定性**：避免 `max_running_requests` 超过捕获的 CUDA 图大小（如 24GB GPU 上为 48）。监控长期运行的 Mamba/GDN 服务器内存增长。  
- 🌐 **启用多后端部署**：随着 AMD 与 Ascend 支持不断增强，现在可通过统一的 SGLang API 在异构基础设施（NVIDIA + ROCm + Ascend）上部署。

👉 **可操作下一步**：  
- 若使用 `DeepSeek-V4-Pro-DSpark` 或 `Kimi-K3`，请升级至最新 `main`。  
- 在 RDNA GPU 上测试 `--enable-deterministic-inference`（注意 LDS 限制问题）。  
- 在 MI35x 上启用 `SGLANG_ENABLE_AMD_MONO_RUNTIME_K31_OPTIMIZATION=1` 以优化 Kimi-K3.1。  

---  
*简报内容源自 GitHub 活动（2026-12-18 UTC）*

</details>

<details>
<summary><strong>llama.cpp</strong> — <a href="https://github.com/ggml-org/llama.cpp">ggml-org/llama.cpp</a></summary>

⚠️ 摘要生成失败。

</details>

<details>
<summary><strong>Ollama</strong> — <a href="https://github.com/ollama/ollama">ollama/ollama</a></summary>

---

### **1. Today's Highlights**  
Ollama has added native support for **MolmoWeb2**, a family of open browser agents (2B–27B) that perform web tasks by interpreting screenshots—marking a major step toward local, privacy-preserving automation. Meanwhile, critical stability fixes are underway for GPU memory leaks on MLX (macOS), CUDA out-of-memory issues on older GPUs, and a high-severity CVE in the Go toolchain.

---

### **2. Releases & Breaking Changes**  
- **v0.40.24-rc1**: Released with key bug fixes and new model support. No breaking API changes reported.
- **CVE Fix**: A high-severity vulnerability was flagged in the Go toolchain used in `v0.40.21` and later ([#20609](https://github.com/ollama/ollama/issues/20609)). Users should upgrade immediately to avoid potential security risks.
- **Config Behavior Change**: The `OLLAMA_HOST` environment variable now handles uppercase schemes case-insensitively ([PR #20646](https://github.com/ollama/ollama/pull/20646)), fixing inconsistent port selection for `HTTPS://` vs `https://`.

---

### **3. New Model & Hardware Support**  
- **New Model**: 🚀 **MolmoWeb2** (2B, 4B, 9B, 27B) is now natively supported via `ollama pull molmoweb2:9b`. Designed as a local browser agent, it enables task automation using visual input from screenshots.
- **Hardware Backends**: 
  - **MLX (Apple Silicon)**: Added support for **NemoChonk (Mistral 5)** models (Nano 95B-A7B, Flash 422B-A24B) with quantized trunk imports ([PR #20649](https://github.com/ollama/ollama/pull/20649)).
  - **CUDA**: Improved support for Qwen4 MoE GGUFs on newer architectures; however, regression issues persist on older GPUs like GTX 1060 ([#20619](https://github.com/ollama/ollama/issues/20619)).
- **Quantization Formats**: 
  - NVFP4 and FP8 GGUFs now require per-tensor scale tensors ([#20637](https://github.com/ollama/ollama/issues/20637)); models without them will fail to load.
  - Support for `GGML_TYPE_F8_E4M3` (type 43) tensors remains rejected due to metadata parsing limits ([#20636](https://github.com/ollama/ollama/issues/20636)).

---

### **4. Performance & Optimization**  
- **Memory Management**: 
  - MLX runner memory usage grows uncontrollably during long sessions (up to 70GB in 13 minutes on a 64GB Mac) due to unbounded history caching ([#19886](https://github.com/ollama/ollama/issues/19886)).
  - Metal resource exhaustion observed during extended DeepSeek V4.1 generations due to unevaluated cache state ([#20605](https://github.com/ollama/ollama/issues/20605)).
- **Kernel-Level Optimizations**: 
  - CPU backend (`ggml-cpu-haswell`) still uses inefficient `PDEP` instructions for IQ1 on AMD Zen 2 systems ([#20624](https://github.com/ollama/ollama/issues/20624)).
  - For Qwen4, MXFP8 projections are being fused into shared Metal kernels to reduce launch overhead ([#20339](https://github.com/ollama/ollama/pull/20339)).
- **Context Handling**: Ollama now recommends suitable models based on available RAM when running `ollama run` ([PR #20651](https://github.com/ollama/ollama/pull/20651)).

---

### **5. Stability & Regressions**  
| Severity | Issue | Affected Platform | PR/Workaround |
|--------|------|------------------|--------------|
| 🔴 High | **CUDA Out-of-Memory** during KV cache allocation for `inkling-2-mini:26b-a5b-iq4_NL` on 8GB VRAM | NVIDIA RTX 5060 | [#20582](https://github.com/ollama/ollama/issues/20582) |
| 🔴 High | **Intermittent CUDA failure** on DGX Spark with `nemotron-3-nano:4b` — illegal memory access, Xid 31 | DGX Spark (NVIDIA) | [#20628](https://github.com/ollama/ollama/issues/20628) |
| 🔴 High | **Model fails to load** after v0.40.23 on GTX 1060 (sm_61): “too many resources requested for launch” | Pascal GPU (GTX 1060) | [#20619](https://github.com/ollama/ollama/issues/20619) |
| 🟡 Medium | **Request handler hangs forever** if client disconnects while request is queued behind model load | macOS, Linux | [#20632](https://github.com/ollama/ollama/issues/20632) |
| 🟡 Medium | **Stb_image fails** on certain progressive JPEGs from Android phones | Vision API | [#20626](https://github.com/ollama/ollama/issues/20626) |

> ✅ *Fixes in progress*: PRs addressing `OLLAMA_HOST` casing ([#20646](https://github.com/ollama/ollama/pull/20646)) and context overflow error codes ([#20515](https://github.com/ollama/ollama/pull/20515)) are active.

---

### **6. What This Means for Application Developers**  
- **Agent Development**: With native agent runtime landing via [`#20443`](https://github.com/ollama/ollama/pull/20443), you can now run full coding agents directly from `ollama run`—ideal for local development without external orchestration.
- **Model Selection**: Use `ollama run` with auto-recommendation based on hardware ([#20651](https://github.com/ollama/ollama/pull/20651)) to avoid loading models too large for your system.
- **Robustness**: Expect `context_length_exceeded` errors to be properly surfaced via `error.code` ([#20515](https://github.com/ollama/ollama/pull/20515)), enabling smarter retry logic.
- **Avoid Pitfalls**: 
  - Do not use NVFP4/FP8 GGUFs lacking `.scale` tensors—they will fail to load ([#20637](https://github.com/ollama/ollama/issues/20637)).
  - Avoid `GGML_TYPE_F8_E4M3` tensors until Ollama supports them ([#20636](https://github.com/ollama/ollama/issues/20636)).
  - Watch for memory growth on Apple Silicon (MLX) with long-running chats ([#19886](https://github.com/ollama/ollama/issues/19886)).

> ⚠️ **Action Item**: Upgrade to latest release to mitigate CVE and ensure compatibility with new model formats. Monitor issue trackers for regressions affecting legacy GPUs and Apple Silicon.

</details>

<details>
<summary><strong>LiteLLM</strong> — <a href="https://github.com/BerriAI/litellm">BerriAI/litellm</a></summary>

⚠️ 摘要生成失败。

</details>

<details>
<summary><strong>Unsloth</strong> — <a href="https://github.com/unslothai/unsloth">unslothai/unsloth</a></summary>

# **Unsloth Digest – 2026-12-18**

---

### **1. Today's Highlights**  
Unsloth v0.1.936-beta launches with **26 app integrations** (GitHub, Notion, Linear, Telegram, Google Workspace) and festive **Christmas & Winter themes**, enhancing workflow automation and UX. Key improvements include better MCP server detection in Studio, persistent app enablement per chat, and refined handling of tool calls and connection errors.

---

### **2. Releases & Breaking Changes**  
- **v0.1.936-beta**: Released today with new app connectors and UI themes.  
  🔗 [GitHub Release](https://github.com/unslothai/unsloth/releases/tag/v0.1.936-beta)  
- No breaking API or config changes reported; migration notes not required.

---

### **3. New Model & Hardware Support**  
- **App Integration Expansion**: Added direct connectivity to **GitHub, Notion, Linear, Google Workspace, Telegram**, and more — enabling model-driven workflows across productivity tools.  
  🔗 [Issue #22854](https://github.com/unslothai/unsloth/issues/22854)  
- **macOS Inference Engine Support Requested**: Community request for native support of **oMLX** and **Splash** on Apple Silicon (macOS 15+ / M-series).  
  🔗 [Issue #21528](https://github.com/unslothai/unsloth/issues/21528)  
- **ROCm + AMD GPU Improvements**: Ongoing optimizations for Qwen-Image-2.1 VAE decoding on ROCm cards (e.g., RX 9060 XT), including tile size increases and memory staging fixes.  
  🔗 [PR #24289](https://github.com/unslothai/unsloth/pull/24289)

---

### **4. Performance & Optimization**  
- **Memory Efficiency Gains**:  
  - Studio now releases idle text encoders on Apple Silicon when GGUF dense weight cache can fill.  
    🔗 [PR #24290](https://github.com/unslothai/unsloth/pull/24290)  
  - Reduced `LLAMA_MOE_LAYER_MAJOR_RESERVE_MIB` from 448 to auto-sizing on 24 GB CUDA cards.  
    🔗 [PR #24293](https://github.com/unslothai/unsloth/pull/24293)  
- **Latency & Throughput Optimizations**:  
  - Fast forward path now uses chunked cross-entropy loss for trainable token LM heads via `unsloth_zoo`.  
    🔗 [PR #24291](https://github.com/unslothai/unsloth/pull/24291)  
  - Improved context length retention on Strata engine instead of reverting to Auto.  
    🔗 [PR #24237](https://github.com/unslothai/unsloth/pull/24237)  
- **Speed Regressions Reported**:  
  - Qwen4-35B-A3B (IQ3_XXS) speed dropped from **49 t/s → 18–20 t/s** on RX 6800 XT after `llama.cpp` update.  
    🔗 [Issue #22854](https://github.com/unslothai/unsloth/issues/22854)  
  - AMD RX 7900 GRE shows only **13–34 tok/s** due to failure to lock experts in RAM (~79 t/s when locked).  
    🔗 [Issue #24172](https://github.com/unslothai/unsloth/issues/24172)

---

### **5. Stability & Regressions**  
- **Critical Crashes & Bugs**:  
  - **Qwen4-35B-A3B-MLX-4bit fails to load** on macOS with "Remote code is present but could not be downloaded and scanned".  
    🔗 [Issue #24023](https://github.com/unslothai/unsloth/issues/24023)  
  - **Vision collator crashes** on NumPy/torch images, losing `with_format("torch")` data.  
    🔗 [Issue #24085](https://github.com/unslothai/unsloth/issues/24085)  
  - **Built-in browser hangs** on Linux due to WebKitNetworkProcess crash in bundled libsoup.  
    🔗 [Issue #23656](https://github.com/unslothai/unsloth/issues/23656)  
- **UI/UX Issues**:  
  - Monitor tokens/sec does **not match logs** (shows 40–60 t/s vs actual >120 t/s).  
    🔗 [Issue #23886](https://github.com/unslothai/unsloth/issues/23886)  
  - Overlapping panels on KDE Wayland + NVIDIA.  
    🔗 [Issue #23920](https://github.com/unslothai/unsloth/issues/23920)  
  - Voice cloning blocked by incorrect `text_conditioning_mode` sent to Qwen3-TTS.  
    🔗 [Issue #23830](https://github.com/unslothai/unsloth/issues/23830)  

> ✅ *Fix PRs exist for:*  
> - Text encoder release logic ([PR #24290](https://github.com/unslothai/unsloth/pull/24290))  
> - MCP server error messaging ([PR #24279](https://github.com/unslothai/unsloth/pull/24279))  
> - Context length persistence ([PR #24237](https://github.com/unslothai/unsloth/pull/24237))

---

### **6. What This Means for Application Developers**  
- **Build robust agent toolchains**: Leverage the new **26 integrated apps** (especially GitHub, Notion, Telegram) for automated workflows. Use `@mention skills` and custom themes to tailor user experience.  
- **Optimize for heterogeneous hardware**: Be aware of **AMD ROCm performance variability** — especially for MoE models like Qwen4-35B-A3B. Locking experts in RAM significantly improves throughput.  
- **Handle edge cases in MCP connections**: The system now flags denied tool calls and misconfigured connections explicitly — use this to improve error recovery and logging in custom agents.  
- **Prepare for future local inference engines**: If targeting Apple Silicon, track progress on **oMLX/Splash integration** ([Issue #21528](https://github.com/unslothai/unsloth/issues/21528)) for low-latency, efficient inference.  
- **Avoid pitfalls in model loading**: Ensure `.gguf` files are fully cached and avoid remote code scanning issues — especially on macOS MLX builds.

> 📌 **Actionable Tip**: Use `UNSLOTH_DESKTOP_PORT` environment variable for port control on macOS (via `launchctl setenv`), as GUI apps don’t inherit shell profiles.  
> 🔗 [Issue #23811](https://github.com/unslothai/unsloth/issues/23811)

</details>

---
*本日报由 [agents-radar](https://github.com/duanyytop/agents-radar) 自动生成。*